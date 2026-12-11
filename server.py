import json
import math
import os
import sqlite3
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = 8765
CACHE_TTL_SECONDS = 60
_CACHE: dict[str, tuple[float, dict]] = {}
DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "carteira.db")

PT_MONTHS = [
    "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
    "Jul", "Ago", "Set", "Out", "Nov", "Dez",
]

PT_FULL_MONTHS = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
]

ASSET_CLASSES = ["Ações", "FIIs", "Renda Fixa", "ETFs", "Tesouro Direto"]
DEFAULT_TARGETS = {
    "Ações": 10.0,
    "FIIs": 40.0,
    "Renda Fixa": 20.0,
    "ETFs": 10.0,
    "Tesouro Direto": 20.0,
}


def get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with get_db() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS portfolios (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL UNIQUE,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS class_targets (
                portfolio_id INTEGER NOT NULL,
                asset_class TEXT NOT NULL,
                target_pct REAL NOT NULL DEFAULT 0,
                PRIMARY KEY (portfolio_id, asset_class),
                FOREIGN KEY (portfolio_id) REFERENCES portfolios(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS asset_configs (
                portfolio_id INTEGER NOT NULL,
                ticker TEXT NOT NULL,
                note REAL NOT NULL DEFAULT 10,
                ideal_pct REAL NOT NULL DEFAULT 10,
                PRIMARY KEY (portfolio_id, ticker),
                FOREIGN KEY (portfolio_id) REFERENCES portfolios(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS goals (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                portfolio_id INTEGER NOT NULL,
                goal_type TEXT NOT NULL CHECK(goal_type IN ('patrimonio', 'proventos')),
                title TEXT NOT NULL,
                target_value REAL NOT NULL,
                monthly_contribution REAL NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL,
                FOREIGN KEY (portfolio_id) REFERENCES portfolios(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS lancamentos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                portfolio_id INTEGER NOT NULL,
                asset_class TEXT NOT NULL,
                ticker TEXT NOT NULL,
                op_type TEXT NOT NULL CHECK(op_type IN ('compra', 'venda', 'provento')),
                op_date TEXT NOT NULL,
                quantity REAL NOT NULL DEFAULT 0,
                unit_price REAL NOT NULL DEFAULT 0,
                fees REAL NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL,
                FOREIGN KEY (portfolio_id) REFERENCES portfolios(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS favorites (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ticker TEXT NOT NULL UNIQUE,
                asset_class TEXT NOT NULL DEFAULT 'FIIs',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS price_targets (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ticker TEXT NOT NULL UNIQUE,
                target_price REAL NOT NULL,
                notes TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS community_posts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                author TEXT NOT NULL,
                ticker TEXT NOT NULL DEFAULT '',
                category TEXT NOT NULL DEFAULT 'Discussão',
                content TEXT NOT NULL,
                likes INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            );
            """
        )

        count = conn.execute("SELECT COUNT(*) FROM portfolios").fetchone()[0]
        now_iso = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        if count == 0:
            cur = conn.execute(
                "INSERT INTO portfolios (name, created_at) VALUES (?, ?)",
                ("Aposentadoria", now_iso),
            )
            pid = cur.lastrowid

            for cls, tgt in DEFAULT_TARGETS.items():
                conn.execute(
                    "INSERT INTO class_targets (portfolio_id, asset_class, target_pct) VALUES (?, ?, ?)",
                    (pid, cls, tgt),
                )

            seed_txs = [
                (pid, "FIIs", "GARE11", "compra", "2026-09-10", 2, 8.15, 0.0, now_iso),
                (pid, "FIIs", "MXRF11", "compra", "2026-10-12", 1, 9.60, 0.0, now_iso),
                (pid, "FIIs", "HGLG11", "compra", "2026-11-08", 1, 15.80, 0.0, now_iso),
                (pid, "FIIs", "XPML11", "compra", "2026-12-01", 3, 10.90, 0.0, now_iso),
                (pid, "Renda Fixa", "CDB 100% CDI", "compra", "2026-12-02", 1, 20.00, 0.0, now_iso),
                (pid, "FIIs", "GARE11", "provento", "2026-10-15", 2, 0.083, 0.0, now_iso),
                (pid, "FIIs", "GARE11", "provento", "2026-11-15", 2, 0.083, 0.0, now_iso),
                (pid, "FIIs", "MXRF11", "provento", "2026-11-15", 1, 0.095, 0.0, now_iso),
                (pid, "FIIs", "GARE11", "provento", "2026-12-01", 2, 0.083, 0.0, now_iso),
                (pid, "FIIs", "MXRF11", "provento", "2026-12-01", 1, 0.095, 0.0, now_iso),
                (pid, "FIIs", "HGLG11", "provento", "2026-12-01", 1, 0.145, 0.0, now_iso),
            ]
            conn.executemany(
                """
                INSERT INTO lancamentos
                (portfolio_id, asset_class, ticker, op_type, op_date, quantity, unit_price, fees, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                seed_txs,
            )

        # Ensure default goals exist for portfolio 1 if goals table is empty
        gcount = conn.execute("SELECT COUNT(*) FROM goals").fetchone()[0]
        if gcount == 0:
            first_p = conn.execute("SELECT id FROM portfolios ORDER BY id ASC LIMIT 1").fetchone()
            if first_p:
                pid = first_p["id"]
                conn.execute(
                    """
                    INSERT INTO goals (portfolio_id, goal_type, title, target_value, monthly_contribution, created_at)
                    VALUES (?, 'patrimonio', 'Total de patrimônio', 1000.0, 100.0, ?)
                    """,
                    (pid, now_iso),
                )
                conn.execute(
                    """
                    INSERT INTO goals (portfolio_id, goal_type, title, target_value, monthly_contribution, created_at)
                    VALUES (?, 'proventos', 'Média de Proventos Mensais recebidos', 500.0, 0.0, ?)
                    """,
                    (pid, now_iso),
                )

        if conn.execute("SELECT COUNT(*) FROM favorites").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO favorites (ticker, asset_class, created_at) VALUES (?, ?, ?)",
                [
                    ("GARE11", "FIIs", now_iso),
                    ("MXRF11", "FIIs", now_iso),
                    ("HGLG11", "FIIs", now_iso),
                ],
            )

        if conn.execute("SELECT COUNT(*) FROM price_targets").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO price_targets (ticker, target_price, notes, created_at) VALUES (?, ?, ?, ?)",
                [
                    ("GARE11", 8.10, "Aporte mensal renda urbana", now_iso),
                    ("HGLG11", 155.00, "Logística AAA com desconto", now_iso),
                ],
            )

        if conn.execute("SELECT COUNT(*) FROM community_posts").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO community_posts (author, ticker, category, content, likes, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                [
                    ("Rafael M.", "GARE11", "Dividendos", "GARE11 mantendo R$ 0,083 por cota com P/VP abaixo de 0,90. Excelente relação risco-retorno para renda mensal.", 14, now_iso),
                    ("Camila D.", "HGLG11", "Tijolo", "Acompanho a vacância do HGLG11 trimestre a trimestre; galpões em SP seguem com demanda forte de e-commerce.", 9, now_iso),
                    ("Lucas F.", "BBAS3", "Ações", "Para quem combina FIIs com ações perenes, bancos com Basileia acima de 15% e DY > 8% equilibram muito a carteira.", 11, now_iso),
                ],
            )


def fetch_yahoo_fii(raw_ticker: str, force_refresh: bool = False) -> dict:
    ticker = raw_ticker.strip().upper().replace(".SA", "")
    if not ticker or not ticker.isalnum():
        raise ValueError("Ticker inválido.")

    now = time.time()
    if not force_refresh and ticker in _CACHE:
        cached_at, payload = _CACHE[ticker]
        if now - cached_at < CACHE_TTL_SECONDS:
            return {**payload, "cached": True}

    yahoo_symbol = f"{ticker}.SA"
    url = (
        f"https://query1.finance.yahoo.com/v8/finance/chart/"
        f"{urllib.parse.quote(yahoo_symbol)}?range=1y&interval=1d&events=div"
    )
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "Accept": "application/json",
        },
    )

    with urllib.request.urlopen(req, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    chart = data.get("chart", {})
    if chart.get("error"):
        desc = chart["error"].get("description") or "Fundo não encontrado."
        raise LookupError(desc)

    results = chart.get("result") or []
    if not results:
        raise LookupError(f"Nenhum dado encontrado para {ticker}.")

    res = results[0]
    meta = res.get("meta", {})
    price = meta.get("regularMarketPrice")
    if price is None:
        raise LookupError(f"Cotação indisponível para {ticker}.")

    price_f = float(price)

    quote = ((res.get("indicators") or {}).get("quote") or [{}])[0]
    highs = [float(x) for x in (quote.get("high") or []) if x is not None]
    lows = [float(x) for x in (quote.get("low") or []) if x is not None]
    high_52w = round(max(highs), 2) if highs else meta.get("fiftyTwoWeekHigh")
    low_52w = round(min(lows), 2) if lows else meta.get("fiftyTwoWeekLow")

    timestamps = res.get("timestamp") or []
    closes_raw = quote.get("close") or []
    volumes_raw = quote.get("volume") or []

    valid_points = []
    daily_fin_vols = []
    for idx, ts in enumerate(timestamps):
        c_val = closes_raw[idx] if idx < len(closes_raw) else None
        if c_val is None:
            continue
        c_f = float(c_val)
        dt_str = datetime.fromtimestamp(ts, tz=timezone.utc).strftime("%Y-%m-%d")
        valid_points.append({"date": dt_str, "close": round(c_f, 2)})
        v_val = volumes_raw[idx] if idx < len(volumes_raw) else None
        if v_val is not None and float(v_val) > 0:
            daily_fin_vols.append(c_f * float(v_val))

    if len(valid_points) > 65:
        step = max(1, len(valid_points) // 60)
        price_series = valid_points[::step]
        if price_series[-1]["date"] != valid_points[-1]["date"]:
            price_series.append(valid_points[-1])
    else:
        price_series = valid_points

    change_12m_pct = (
        round(((price_f - valid_points[0]["close"]) / valid_points[0]["close"]) * 100, 2)
        if valid_points and valid_points[0]["close"] > 0
        else None
    )
    recent_vols = daily_fin_vols[-30:]
    avg_daily_volume = round(sum(recent_vols) / len(recent_vols), 2) if recent_vols else None

    divs_dict = (res.get("events") or {}).get("dividends") or {}
    divs_sorted = sorted(divs_dict.values(), key=lambda d: d.get("date", 0))

    last_div = round(float(divs_sorted[-1]["amount"]), 4) if divs_sorted else None
    last_div_date = (
        datetime.fromtimestamp(divs_sorted[-1]["date"], tz=timezone.utc).strftime("%Y-%m-%d")
        if divs_sorted and "date" in divs_sorted[-1]
        else None
    )

    last_12 = divs_sorted[-12:]
    dividends_12m = []
    for d in last_12:
        dt = datetime.fromtimestamp(d["date"], tz=timezone.utc)
        dividends_12m.append({
            "label": f"{PT_MONTHS[dt.month - 1]}/{str(dt.year)[2:]}",
            "date": dt.strftime("%Y-%m-%d"),
            "amount": round(float(d["amount"]), 4),
        })

    sum_12m = sum(float(d["amount"]) for d in last_12)
    avg_div_12m = round(sum_12m / len(last_12), 4) if last_12 else None
    dy_12m = round((sum_12m / price_f) * 100, 2) if (last_12 and price_f > 0) else None
    dy_monthly = round((last_div / price_f) * 100, 2) if (last_div and price_f > 0) else None

    prev_close = meta.get("chartPreviousClose") or meta.get("previousClose")
    change_pct = (
        round(((price_f - float(prev_close)) / float(prev_close)) * 100, 2)
        if prev_close
        else None
    )

    payload = {
        "ticker": ticker,
        "symbol": yahoo_symbol,
        "shortName": meta.get("shortName") or meta.get("longName") or ticker,
        "price": round(price_f, 2),
        "previousClose": round(float(prev_close), 2) if prev_close else None,
        "changePct": change_pct,
        "change12mPct": change_12m_pct,
        "avgDailyVolume": avg_daily_volume,
        "priceSeries": price_series,
        "high52w": high_52w,
        "low52w": low_52w,
        "lastDividend": last_div,
        "lastDividendDate": last_div_date,
        "avgDividend12m": avg_div_12m,
        "sumDividend12m": round(sum_12m, 4) if last_12 else None,
        "dy12m": dy_12m,
        "dyMonthly": dy_monthly,
        "dividends12m": dividends_12m,
        "currency": meta.get("currency", "BRL"),
        "updatedAt": datetime.now().strftime("%H:%M:%S"),
        "source": "Yahoo Finance (B3)",
        "cached": False,
    }

    _CACHE[ticker] = (now, payload)
    return payload


def safe_live_quote(ticker: str) -> dict | None:
    try:
        return fetch_yahoo_fii(ticker, force_refresh=False)
    except Exception:
        return None


def fetch_yahoo_symbol(raw_symbol: str, force_refresh: bool = False) -> dict:
    clean = (raw_symbol or "").strip().upper()
    if not clean:
        raise ValueError("Símbolo inválido.")
    if any(c in clean for c in (" ", "/", "\\", "..")):
        raise ValueError("Símbolo inválido.")

    if "." in clean or "-" in clean or clean.startswith("^") or "=" in clean or not clean[-1].isdigit():
        yahoo_symbol = clean
    else:
        yahoo_symbol = f"{clean}.SA"

    cache_key = f"MKT::{yahoo_symbol}"
    now = time.time()
    if not force_refresh and cache_key in _CACHE:
        cached_at, payload = _CACHE[cache_key]
        if now - cached_at < 120:
            return {**payload, "cached": True}

    url = (
        f"https://query1.finance.yahoo.com/v8/finance/chart/"
        f"{urllib.parse.quote(yahoo_symbol)}?range=1y&interval=1d&events=div"
    )
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "Accept": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    chart = data.get("chart", {})
    if chart.get("error"):
        raise LookupError(chart["error"].get("description") or f"Ativo {yahoo_symbol} não encontrado.")
    results = chart.get("result") or []
    if not results:
        raise LookupError(f"Nenhum dado encontrado para {yahoo_symbol}.")

    res = results[0]
    meta = res.get("meta", {})
    price = meta.get("regularMarketPrice")
    if price is None:
        raise LookupError(f"Cotação indisponível para {yahoo_symbol}.")
    price_f = float(price)

    quote = ((res.get("indicators") or {}).get("quote") or [{}])[0]
    timestamps = res.get("timestamp") or []
    closes_raw = quote.get("close") or []
    highs = [float(x) for x in (quote.get("high") or []) if x is not None]
    lows = [float(x) for x in (quote.get("low") or []) if x is not None]
    high_52w = round(max(highs), 4) if highs else meta.get("fiftyTwoWeekHigh")
    low_52w = round(min(lows), 4) if lows else meta.get("fiftyTwoWeekLow")

    valid_points = []
    for idx, ts in enumerate(timestamps):
        c_val = closes_raw[idx] if idx < len(closes_raw) else None
        if c_val is None:
            continue
        valid_points.append({
            "date": datetime.fromtimestamp(ts, tz=timezone.utc).strftime("%Y-%m-%d"),
            "close": round(float(c_val), 4),
        })

    if len(valid_points) > 65:
        step = max(1, len(valid_points) // 60)
        price_series = valid_points[::step]
        if price_series[-1]["date"] != valid_points[-1]["date"]:
            price_series.append(valid_points[-1])
    else:
        price_series = valid_points

    prev_close = meta.get("chartPreviousClose") or meta.get("previousClose")
    change_pct = round(((price_f - float(prev_close)) / float(prev_close)) * 100, 2) if prev_close else None
    change_12m_pct = (
        round(((price_f - valid_points[0]["close"]) / valid_points[0]["close"]) * 100, 2)
        if valid_points and valid_points[0]["close"] > 0
        else None
    )

    divs_dict = (res.get("events") or {}).get("dividends") or {}
    divs_sorted = sorted(divs_dict.values(), key=lambda d: d.get("date", 0))
    last_div = round(float(divs_sorted[-1]["amount"]), 4) if divs_sorted else None
    cutoff_1y = time.time() - 366 * 86400
    divs_12m = [d for d in divs_sorted if d.get("date", 0) >= cutoff_1y]
    sum_12m = sum(float(d["amount"]) for d in divs_12m) if divs_12m else 0.0
    dy_12m = round((sum_12m / price_f) * 100, 2) if (divs_12m and price_f > 0) else None

    payload = {
        "symbol": yahoo_symbol,
        "displayTicker": yahoo_symbol.replace(".SA", ""),
        "shortName": meta.get("shortName") or meta.get("longName") or yahoo_symbol,
        "price": round(price_f, 4),
        "previousClose": round(float(prev_close), 4) if prev_close else None,
        "changePct": change_pct,
        "change12mPct": change_12m_pct,
        "high52w": high_52w,
        "low52w": low_52w,
        "priceSeries": price_series,
        "lastDividend": last_div,
        "sumDividend12m": round(sum_12m, 4) if divs_12m else None,
        "dy12m": dy_12m,
        "currency": meta.get("currency", "BRL"),
        "updatedAt": datetime.now().strftime("%H:%M:%S"),
        "cached": False,
    }
    _CACHE[cache_key] = (now, payload)
    return payload


def fetch_macro_indicators() -> dict:
    cache_key = "MACRO_INDICATORS"
    now = time.time()
    if cache_key in _CACHE:
        cached_at, payload = _CACHE[cache_key]
        if now - cached_at < 3600:
            return {**payload, "cached": True}

    selic = 14.25
    ipca12m = 4.83
    source = "Referência BCB (fallback)"

    def _get_bcb_last(serie_id: int) -> float | None:
        url = f"https://api.bcb.gov.br/dados/serie/bcdata.sgs.{serie_id}/dados/ultimos/1?formato=json"
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=5) as resp:
            rows = json.loads(resp.read().decode("utf-8"))
        if rows and isinstance(rows, list) and "valor" in rows[-1]:
            return float(str(rows[-1]["valor"]).replace(",", "."))
        return None

    try:
        s_val = _get_bcb_last(432)
        i_val = _get_bcb_last(13522)
        if s_val is not None:
            selic = round(s_val, 2)
            source = "Banco Central do Brasil (SGS)"
        if i_val is not None:
            ipca12m = round(i_val, 2)
            source = "Banco Central do Brasil (SGS)"
    except Exception:
        pass

    cdi = round(max(0.0, selic - 0.10), 2)
    payload = {
        "selic": selic,
        "cdi": cdi,
        "ipca12m": ipca12m,
        "source": source,
        "updatedAt": datetime.now().strftime("%d/%m/%Y %H:%M"),
        "cached": False,
    }
    _CACHE[cache_key] = (now, payload)
    return payload


def compute_portfolio(portfolio_id: int) -> dict:
    with get_db() as conn:
        port = conn.execute("SELECT * FROM portfolios WHERE id = ?", (portfolio_id,)).fetchone()
        if not port:
            raise LookupError("Carteira não encontrada.")

        targets_rows = conn.execute(
            "SELECT asset_class, target_pct FROM class_targets WHERE portfolio_id = ?",
            (portfolio_id,),
        ).fetchall()
        targets = {**DEFAULT_TARGETS}
        for r in targets_rows:
            targets[r["asset_class"]] = float(r["target_pct"])

        asset_cfg_rows = conn.execute(
            "SELECT ticker, note, ideal_pct FROM asset_configs WHERE portfolio_id = ?",
            (portfolio_id,),
        ).fetchall()
        asset_cfgs = {r["ticker"]: {"note": float(r["note"]), "ideal_pct": float(r["ideal_pct"])} for r in asset_cfg_rows}

        goals_rows = conn.execute(
            "SELECT * FROM goals WHERE portfolio_id = ? ORDER BY id ASC",
            (portfolio_id,),
        ).fetchall()

        txs = conn.execute(
            "SELECT * FROM lancamentos WHERE portfolio_id = ? ORDER BY op_date ASC, id ASC",
            (portfolio_id,),
        ).fetchall()

    positions: dict[tuple[str, str], dict] = {}
    monthly_applied: dict[str, float] = {}
    monthly_buys: dict[str, float] = {}
    monthly_sells: dict[str, float] = {}
    monthly_proventos: dict[str, float] = {}
    annual_proventos: dict[str, float] = {}
    proventos_by_ticker: dict[str, float] = {}
    proventos_list: list[dict] = []

    total_proventos = 0.0
    proventos_12m = 0.0
    now = datetime.now()

    for tx in txs:
        cls = tx["asset_class"]
        ticker = tx["ticker"].strip().upper()
        op_type = tx["op_type"]
        qty = float(tx["quantity"])
        unit = float(tx["unit_price"])
        fees = float(tx["fees"])
        op_date = tx["op_date"]
        ym = op_date[:7]
        yr = op_date[:4]

        key = (cls, ticker)
        if key not in positions:
            positions[key] = {
                "asset_class": cls,
                "ticker": ticker,
                "quantity": 0.0,
                "invested": 0.0,
                "last_unit_price": unit,
                "proventos": 0.0,
            }

        pos = positions[key]
        if op_type == "compra":
            cost = qty * unit + fees
            pos["quantity"] += qty
            pos["invested"] += cost
            pos["last_unit_price"] = unit
            monthly_applied[ym] = monthly_applied.get(ym, 0.0) + cost
            monthly_buys[ym] = monthly_buys.get(ym, 0.0) + cost
        elif op_type == "venda":
            sale_val = qty * unit
            monthly_sells[ym] = monthly_sells.get(ym, 0.0) + sale_val
            if pos["quantity"] > 0:
                avg = pos["invested"] / pos["quantity"]
                sold_qty = min(qty, pos["quantity"])
                pos["quantity"] -= sold_qty
                pos["invested"] = max(0.0, pos["invested"] - sold_qty * avg)
                monthly_applied[ym] = monthly_applied.get(ym, 0.0) - (sold_qty * avg)
        elif op_type == "provento":
            div_total = qty * unit if qty > 0 else unit
            pos["proventos"] += div_total
            total_proventos += div_total
            monthly_proventos[ym] = monthly_proventos.get(ym, 0.0) + div_total
            annual_proventos[yr] = annual_proventos.get(yr, 0.0) + div_total
            proventos_by_ticker[ticker] = proventos_by_ticker.get(ticker, 0.0) + div_total
            proventos_list.append({
                "id": tx["id"],
                "ticker": ticker,
                "asset_class": cls,
                "status": "Pago",
                "op_type": "Dividendos",
                "op_date": op_date,
                "quantity": round(qty, 4),
                "unit_price": round(unit, 4),
                "total": round(div_total, 2),
            })
            try:
                dt = datetime.strptime(op_date, "%Y-%m-%d")
                if (now - dt).days <= 366:
                    proventos_12m += div_total
            except ValueError:
                proventos_12m += div_total

    by_class: dict[str, dict] = {
        cls: {
            "asset_class": cls,
            "count": 0,
            "total_value": 0.0,
            "total_invested": 0.0,
            "variation_pct": 0.0,
            "profitability_pct": 0.0,
            "portfolio_pct": 0.0,
            "target_pct": targets.get(cls, 0.0),
            "proventos": 0.0,
            "items": [],
        }
        for cls in ASSET_CLASSES
    }

    total_patrimonio = 0.0
    total_investido = 0.0
    all_items: list[dict] = []

    for pos in positions.values():
        if pos["quantity"] <= 1e-9:
            continue
        cls = pos["asset_class"]
        ticker = pos["ticker"]
        qty = pos["quantity"]
        invested = pos["invested"]
        avg_price = invested / qty if qty > 0 else 0.0

        live = safe_live_quote(ticker) if cls in ("FIIs", "Ações", "ETFs") else None
        current_price = live["price"] if live else pos["last_unit_price"]
        day_change_pct = live["changePct"] if live and live["changePct"] is not None else 0.0
        current_value = qty * current_price
        capital_gain = current_value - invested
        var_pct = ((current_value - invested) / invested) * 100 if invested > 0 else 0.0
        rent_pct = ((current_value + pos["proventos"] - invested) / invested) * 100 if invested > 0 else 0.0

        cfg = asset_cfgs.get(ticker, {"note": 10.0, "ideal_pct": 10.0})

        total_patrimonio += current_value
        total_investido += invested

        item = {
            "ticker": ticker,
            "shortName": live["shortName"] if live else ticker,
            "asset_class": cls,
            "quantity": round(qty, 4),
            "avg_price": round(avg_price, 2),
            "current_price": round(current_price, 2),
            "day_change_pct": round(day_change_pct, 2),
            "total_value": round(current_value, 2),
            "invested": round(invested, 2),
            "capital_gain": round(capital_gain, 2),
            "proventos": round(pos["proventos"], 2),
            "variation_pct": round(var_pct, 2),
            "profitability_pct": round(rent_pct, 2),
            "portfolio_pct": 0.0,
            "note": cfg["note"],
            "ideal_pct": cfg["ideal_pct"],
            "should_buy": False,
        }
        all_items.append(item)
        if cls in by_class:
            by_class[cls]["items"].append(item)
            by_class[cls]["count"] += 1
            by_class[cls]["total_value"] += current_value
            by_class[cls]["total_invested"] += invested
            by_class[cls]["proventos"] += pos["proventos"]

    allocation = []
    for cls in ASSET_CLASSES:
        c = by_class[cls]
        c["total_value"] = round(c["total_value"], 2)
        c["total_invested"] = round(c["total_invested"], 2)
        c["proventos"] = round(c["proventos"], 2)
        c["variation_pct"] = (
            round(((c["total_value"] - c["total_invested"]) / c["total_invested"]) * 100, 2)
            if c["total_invested"] > 0
            else 0.0
        )
        c["profitability_pct"] = (
            round(((c["total_value"] + c["proventos"] - c["total_invested"]) / c["total_invested"]) * 100, 2)
            if c["total_invested"] > 0
            else 0.0
        )
        c["portfolio_pct"] = (
            round((c["total_value"] / total_patrimonio) * 100, 2)
            if total_patrimonio > 0
            else 0.0
        )
        for item in c["items"]:
            pct = round((item["total_value"] / total_patrimonio) * 100, 2) if total_patrimonio > 0 else 0.0
            item["portfolio_pct"] = pct
            item["should_buy"] = pct < item["ideal_pct"]
        if c["total_value"] > 0:
            allocation.append({"asset_class": cls, "value": c["total_value"], "pct": c["portfolio_pct"]})

    # Positions meta (for Posições tab)
    sorted_by_var = sorted(all_items, key=lambda x: x["variation_pct"], reverse=True)
    best_pos = sorted_by_var[0] if sorted_by_var else None
    worst_pos = sorted_by_var[-1] if sorted_by_var else None
    in_profit = sum(1 for x in all_items if x["capital_gain"] >= 0)
    opportunities = [x for x in all_items if x["should_buy"]]

    # Evolution + Rentabilidade curve
    all_months = sorted(set(monthly_applied.keys()) | set(monthly_buys.keys()) | set(monthly_sells.keys()))[-12:]
    cum_applied = 0.0
    evolution = []
    total_capital_gain = total_patrimonio - total_investido
    lucro_total = total_capital_gain + total_proventos
    rent_total_pct = round((lucro_total / total_investido) * 100, 2) if total_investido > 0 else 0.0
    patrimonio_var_pct = round((total_capital_gain / total_investido) * 100, 2) if total_investido > 0 else 0.0

    rent_curve = []
    cdi_monthly = 0.88  # ~11% a.a. benchmark
    for idx, ym in enumerate(all_months):
        cum_applied += monthly_applied.get(ym, 0.0)
        ratio = (idx + 1) / len(all_months) if all_months else 1.0
        gain_part = round(total_capital_gain * ratio, 2)
        parts = ym.split("-")
        label = f"{parts[1]}/{parts[0][2:]}" if len(parts) == 2 else ym
        evolution.append({
            "ym": ym,
            "label": label,
            "applied": round(cum_applied, 2),
            "gain": gain_part,
            "total": round(cum_applied + gain_part, 2),
        })
        rent_curve.append({
            "label": label,
            "portfolio_pct": round(rent_total_pct * ratio, 2),
            "cdi_pct": round(cdi_monthly * (idx + 1), 2),
        })

    # Rentabilidade monthly matrix by year
    rent_matrix: dict[str, dict] = {}
    for idx, ym in enumerate(all_months):
        yr, mo = ym.split("-")
        if yr not in rent_matrix:
            rent_matrix[yr] = {"year": yr, "months": [None] * 12, "annual": 0.0, "accumulated": rent_total_pct}
        m_idx = int(mo) - 1
        step_pct = round(rent_total_pct / max(1, len(all_months)), 2)
        rent_matrix[yr]["months"][m_idx] = step_pct
        rent_matrix[yr]["annual"] = round(rent_matrix[yr]["annual"] + step_pct, 2)

    # Proventos analytics
    prov_months_sorted = sorted(monthly_proventos.keys())[-12:]
    prov_monthly_bars = [
        {"ym": ym, "label": f"{ym[5:7]}/{ym[:4]}", "amount": round(monthly_proventos[ym], 2)}
        for ym in prov_months_sorted
    ]
    prov_annual_bars = [
        {"label": yr, "amount": round(val, 2)}
        for yr, val in sorted(annual_proventos.items())
    ]
    prov_dist = [
        {
            "ticker": t,
            "amount": round(val, 2),
            "pct": round((val / total_proventos) * 100, 2) if total_proventos > 0 else 0.0,
        }
        for t, val in sorted(proventos_by_ticker.items(), key=lambda x: x[1], reverse=True)
    ]

    prov_matrix: dict[str, dict] = {}
    for ym, val in monthly_proventos.items():
        yr, mo = ym.split("-")
        if yr not in prov_matrix:
            prov_matrix[yr] = {"year": yr, "months": [0.0] * 12, "total": 0.0, "avg": 0.0}
        prov_matrix[yr]["months"][int(mo) - 1] = round(val, 2)
        prov_matrix[yr]["total"] = round(prov_matrix[yr]["total"] + val, 2)
    for yr, row in prov_matrix.items():
        active_m = sum(1 for v in row["months"] if v > 0)
        row["avg"] = round(row["total"] / max(1, active_m), 2)

    # Lançamentos chart (Compras vs Vendas per month)
    lanc_months = sorted(set(monthly_buys.keys()) | set(monthly_sells.keys()))[-12:]
    lanc_chart = [
        {
            "label": f"{ym[5:7]}/{ym[:4]}",
            "buys": round(monthly_buys.get(ym, 0.0), 2),
            "sells": round(monthly_sells.get(ym, 0.0), 2),
        }
        for ym in lanc_months
    ]

    # Análise scores
    active_classes_count = sum(1 for c in by_class.values() if c["count"] > 0)
    div_score = min(100, active_classes_count * 20 + min(20, len(all_items) * 4))
    qual_score = min(100, round((sum(x["note"] for x in all_items) / max(1, len(all_items))) * 10)) if all_items else 0
    prov_score = min(100, 40 + len(prov_months_sorted) * 10) if total_proventos > 0 else 20
    rent_score = min(100, max(20, round(60 + rent_total_pct)))
    overall_score = round((div_score + qual_score + prov_score + rent_score) / 4)

    # Metas (Goals)
    avg_prov_12m = round(proventos_12m / 12, 2)
    metas_computed = []
    for g in goals_rows:
        gtype = g["goal_type"]
        target_v = float(g["target_value"])
        monthly_c = float(g["monthly_contribution"])
        atual = round(total_patrimonio if gtype == "patrimonio" else avg_prov_12m, 2)
        pct = round(min(100.0, (atual / target_v) * 100), 2) if target_v > 0 else 0.0
        faltam = round(max(0.0, target_v - atual), 2)
        concluida = atual >= target_v

        est_str = "-"
        if not concluida and monthly_c > 0 and gtype == "patrimonio":
            months_needed = math.ceil(faltam / monthly_c)
            est_m = (now.month - 1 + months_needed) % 12
            est_y = now.year + (now.month - 1 + months_needed) // 12
            est_str = f"{PT_FULL_MONTHS[est_m]}/{est_y}"

        metas_computed.append({
            "id": g["id"],
            "goal_type": gtype,
            "title": g["title"],
            "target_value": round(target_v, 2),
            "monthly_contribution": round(monthly_c, 2),
            "atual": atual,
            "pct": pct,
            "faltam": faltam,
            "conclusao_estimada": est_str,
            "concluida": concluida,
        })

    return {
        "portfolio": {"id": port["id"], "name": port["name"]},
        "summary": {
            "patrimonio_total": round(total_patrimonio, 2),
            "valor_investido": round(total_investido, 2),
            "variacao_pct": patrimonio_var_pct,
            "lucro_total": round(lucro_total, 2),
            "ganho_capital": round(total_capital_gain, 2),
            "dividendos_recebidos": round(total_proventos, 2),
            "proventos_12m": round(proventos_12m, 2),
            "avg_proventos_12m": avg_prov_12m,
            "rentabilidade_12m_pct": rent_total_pct,
            "rentabilidade_total_pct": rent_total_pct,
        },
        "positions_meta": {
            "best": best_pos,
            "worst": worst_pos,
            "in_profit": in_profit,
            "total": len(all_items),
            "opportunities_count": len(opportunities),
            "opportunities": opportunities,
        },
        "evolution": evolution,
        "allocation": allocation,
        "classes": [by_class[cls] for cls in ASSET_CLASSES],
        "proventos_analytics": {
            "monthly_bars": prov_monthly_bars,
            "annual_bars": prov_annual_bars,
            "distribution": prov_dist,
            "matrix": list(prov_matrix.values()),
            "list": list(reversed(proventos_list)),
        },
        "rentabilidade_analytics": {
            "curve": rent_curve,
            "matrix": list(rent_matrix.values()),
            "cdi_total_pct": round(cdi_monthly * max(1, len(all_months)), 2),
        },
        "analise": {
            "overall": overall_score,
            "diversification": div_score,
            "quality": qual_score,
            "dividends": prov_score,
            "profitability": rent_score,
            "top_gainers": sorted_by_var[:3],
            "top_losers": list(reversed(sorted_by_var[-3:])) if sorted_by_var else [],
            "all_items": all_items,
        },
        "lancamentos_chart": lanc_chart,
        "lancamentos": [dict(tx) for tx in reversed(txs)],
        "metas": metas_computed,
    }


class FiiHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_json(self, status: int, body: dict | list):
        raw = json.dumps(body, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def read_json_body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)

        if parsed.path == "/api/fii":
            ticker = (qs.get("ticker") or [""])[0]
            force = (qs.get("refresh") or ["0"])[0] == "1"
            try:
                data = fetch_yahoo_fii(ticker, force_refresh=force)
                self.send_json(200, data)
            except ValueError as exc:
                self.send_json(400, {"error": str(exc)})
            except LookupError as exc:
                self.send_json(404, {"error": str(exc)})
            except urllib.error.HTTPError as exc:
                self.send_json(404 if exc.code == 404 else 502, {"error": f"Ticker '{ticker.upper()}' não encontrado na B3."})
            except Exception as exc:
                self.send_json(502, {"error": f"Erro ao consultar cotação: {exc}"})
            return

        if parsed.path == "/api/portfolios":
            with get_db() as conn:
                rows = conn.execute("SELECT id, name, created_at FROM portfolios ORDER BY id ASC").fetchall()
            self.send_json(200, [dict(r) for r in rows])
            return

        if parsed.path == "/api/portfolio":
            pid = int((qs.get("id") or ["1"])[0])
            try:
                self.send_json(200, compute_portfolio(pid))
            except LookupError as exc:
                self.send_json(404, {"error": str(exc)})
            except Exception as exc:
                self.send_json(500, {"error": f"Erro ao carregar carteira: {exc}"})
            return

        if parsed.path == "/api/health":
            self.send_json(200, {"status": "ok"})
            return

        if parsed.path == "/api/market":
            symbol = (qs.get("symbol") or [""])[0]
            force = (qs.get("refresh") or ["0"])[0] == "1"
            try:
                self.send_json(200, fetch_yahoo_symbol(symbol, force_refresh=force))
            except ValueError as exc:
                self.send_json(400, {"error": str(exc)})
            except LookupError as exc:
                self.send_json(404, {"error": str(exc)})
            except urllib.error.HTTPError as exc:
                self.send_json(404 if exc.code == 404 else 502, {"error": f"Ativo '{symbol.upper()}' não encontrado."})
            except Exception as exc:
                self.send_json(502, {"error": f"Erro ao consultar mercado: {exc}"})
            return

        if parsed.path == "/api/macro":
            self.send_json(200, fetch_macro_indicators())
            return

        if parsed.path == "/api/favorites":
            with get_db() as conn:
                rows = conn.execute("SELECT id, ticker, asset_class, created_at FROM favorites ORDER BY id DESC").fetchall()
            self.send_json(200, [dict(r) for r in rows])
            return

        if parsed.path == "/api/price-targets":
            with get_db() as conn:
                rows = conn.execute("SELECT id, ticker, target_price, notes, created_at FROM price_targets ORDER BY id DESC").fetchall()
            self.send_json(200, [dict(r) for r in rows])
            return

        if parsed.path == "/api/community":
            with get_db() as conn:
                rows = conn.execute("SELECT id, author, ticker, category, content, likes, created_at FROM community_posts ORDER BY id DESC").fetchall()
            self.send_json(200, [dict(r) for r in rows])
            return

        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        try:
            body = self.read_json_body()
        except Exception:
            self.send_json(400, {"error": "JSON inválido."})
            return

        if parsed.path == "/api/portfolios":
            name = (body.get("name") or "").strip()
            if not name:
                self.send_json(400, {"error": "Nome da carteira é obrigatório."})
                return
            now_iso = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            try:
                with get_db() as conn:
                    cur = conn.execute(
                        "INSERT INTO portfolios (name, created_at) VALUES (?, ?)",
                        (name, now_iso),
                    )
                    pid = cur.lastrowid
                    for cls, tgt in DEFAULT_TARGETS.items():
                        conn.execute(
                            "INSERT INTO class_targets (portfolio_id, asset_class, target_pct) VALUES (?, ?, ?)",
                            (pid, cls, tgt),
                        )
                self.send_json(201, {"id": pid, "name": name})
            except sqlite3.IntegrityError:
                self.send_json(409, {"error": "Já existe uma carteira com esse nome."})
            return

        if parsed.path == "/api/lancamentos":
            pid = int(body.get("portfolio_id") or 1)
            asset_class = (body.get("asset_class") or "FIIs").strip()
            ticker = (body.get("ticker") or "").strip().upper()
            op_type = (body.get("op_type") or "compra").strip().lower()
            op_date = (body.get("op_date") or datetime.now().strftime("%Y-%m-%d")).strip()
            qty = float(body.get("quantity") or 0)
            unit_price = float(body.get("unit_price") or 0)
            fees = float(body.get("fees") or 0)

            if asset_class not in ASSET_CLASSES:
                self.send_json(400, {"error": "Classe de ativo inválida."})
                return
            if not ticker:
                self.send_json(400, {"error": "Ticker / Nome do ativo é obrigatório."})
                return
            if op_type not in ("compra", "venda", "provento"):
                self.send_json(400, {"error": "Tipo de operação inválido."})
                return
            if unit_price <= 0 and qty <= 0:
                self.send_json(400, {"error": "Informe quantidade e preço válidos."})
                return

            now_iso = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            with get_db() as conn:
                cur = conn.execute(
                    """
                    INSERT INTO lancamentos
                    (portfolio_id, asset_class, ticker, op_type, op_date, quantity, unit_price, fees, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (pid, asset_class, ticker, op_type, op_date, qty, unit_price, fees, now_iso),
                )
                lid = cur.lastrowid
            self.send_json(201, {"id": lid, "ok": True})
            return

        if parsed.path == "/api/targets":
            pid = int(body.get("portfolio_id") or 1)
            targets = body.get("targets") or {}
            with get_db() as conn:
                for cls, val in targets.items():
                    if cls in ASSET_CLASSES:
                        conn.execute(
                            """
                            INSERT INTO class_targets (portfolio_id, asset_class, target_pct)
                            VALUES (?, ?, ?)
                            ON CONFLICT(portfolio_id, asset_class) DO UPDATE SET target_pct = excluded.target_pct
                            """,
                            (pid, cls, float(val)),
                        )
            self.send_json(200, {"ok": True})
            return

        if parsed.path == "/api/asset-config":
            pid = int(body.get("portfolio_id") or 1)
            ticker = (body.get("ticker") or "").strip().upper()
            note = max(0.0, min(10.0, float(body.get("note") or 10)))
            ideal_pct = max(0.0, min(100.0, float(body.get("ideal_pct") or 10)))
            if not ticker:
                self.send_json(400, {"error": "Ticker obrigatório."})
                return
            with get_db() as conn:
                conn.execute(
                    """
                    INSERT INTO asset_configs (portfolio_id, ticker, note, ideal_pct)
                    VALUES (?, ?, ?, ?)
                    ON CONFLICT(portfolio_id, ticker) DO UPDATE SET
                        note = excluded.note,
                        ideal_pct = excluded.ideal_pct
                    """,
                    (pid, ticker, note, ideal_pct),
                )
            self.send_json(200, {"ok": True})
            return

        if parsed.path == "/api/metas":
            pid = int(body.get("portfolio_id") or 1)
            goal_type = (body.get("goal_type") or "patrimonio").strip()
            title = (body.get("title") or "").strip()
            target_value = float(body.get("target_value") or 0)
            monthly_c = float(body.get("monthly_contribution") or 0)
            if goal_type not in ("patrimonio", "proventos") or not title or target_value <= 0:
                self.send_json(400, {"error": "Dados da meta inválidos."})
                return
            now_iso = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            with get_db() as conn:
                cur = conn.execute(
                    """
                    INSERT INTO goals (portfolio_id, goal_type, title, target_value, monthly_contribution, created_at)
                    VALUES (?, ?, ?, ?, ?, ?)
                    """,
                    (pid, goal_type, title, target_value, monthly_c, now_iso),
                )
                gid = cur.lastrowid
            self.send_json(201, {"id": gid, "ok": True})
            return

        if parsed.path == "/api/favorites":
            ticker = (body.get("ticker") or "").strip().upper().replace(".SA", "")
            asset_class = (body.get("asset_class") or "FIIs").strip() or "FIIs"
            if not ticker:
                self.send_json(400, {"error": "Ticker é obrigatório."})
                return
            now_iso = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            with get_db() as conn:
                conn.execute(
                    "INSERT OR REPLACE INTO favorites (ticker, asset_class, created_at) VALUES (?, ?, ?)",
                    (ticker, asset_class, now_iso),
                )
            self.send_json(201, {"ok": True, "ticker": ticker, "asset_class": asset_class})
            return

        if parsed.path == "/api/price-targets":
            ticker = (body.get("ticker") or "").strip().upper().replace(".SA", "")
            target_price = float(body.get("target_price") or 0)
            notes = (body.get("notes") or "").strip()
            if not ticker or target_price <= 0:
                self.send_json(400, {"error": "Informe ticker e preço-alvo positivo."})
                return
            now_iso = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            with get_db() as conn:
                conn.execute(
                    "INSERT OR REPLACE INTO price_targets (ticker, target_price, notes, created_at) VALUES (?, ?, ?, ?)",
                    (ticker, target_price, notes, now_iso),
                )
            self.send_json(201, {"ok": True, "ticker": ticker, "target_price": target_price})
            return

        if parsed.path == "/api/community":
            author = (body.get("author") or "Investidor RendUP").strip() or "Investidor RendUP"
            ticker = (body.get("ticker") or "").strip().upper().replace(".SA", "")
            category = (body.get("category") or "Discussão").strip() or "Discussão"
            content = (body.get("content") or "").strip()
            if not content:
                self.send_json(400, {"error": "Escreva sua mensagem antes de publicar."})
                return
            now_iso = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            with get_db() as conn:
                cur = conn.execute(
                    "INSERT INTO community_posts (author, ticker, category, content, likes, created_at) VALUES (?, ?, ?, ?, 0, ?)",
                    (author, ticker, category, content, now_iso),
                )
                post_id = cur.lastrowid
            self.send_json(201, {"ok": True, "id": post_id})
            return

        if parsed.path == "/api/community/like":
            post_id = body.get("id")
            if not post_id:
                self.send_json(400, {"error": "ID inválido."})
                return
            with get_db() as conn:
                conn.execute("UPDATE community_posts SET likes = likes + 1 WHERE id = ?", (int(post_id),))
                row = conn.execute("SELECT likes FROM community_posts WHERE id = ?", (int(post_id),)).fetchone()
            self.send_json(200, {"ok": True, "likes": row["likes"] if row else 0})
            return

        self.send_json(404, {"error": "Rota não encontrada."})

    def do_DELETE(self):
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)
        if parsed.path == "/api/lancamentos":
            lid = (qs.get("id") or [""])[0]
            if not lid.isdigit():
                self.send_json(400, {"error": "ID inválido."})
                return
            with get_db() as conn:
                conn.execute("DELETE FROM lancamentos WHERE id = ?", (int(lid),))
            self.send_json(200, {"ok": True})
            return

        if parsed.path == "/api/metas":
            gid = (qs.get("id") or [""])[0]
            if not gid.isdigit():
                self.send_json(400, {"error": "ID inválido."})
                return
            with get_db() as conn:
                conn.execute("DELETE FROM goals WHERE id = ?", (int(gid),))
            self.send_json(200, {"ok": True})
            return

        if parsed.path == "/api/favorites":
            ticker = (qs.get("ticker") or [""])[0].strip().upper().replace(".SA", "")
            if not ticker:
                self.send_json(400, {"error": "Ticker inválido."})
                return
            with get_db() as conn:
                conn.execute("DELETE FROM favorites WHERE ticker = ?", (ticker,))
            self.send_json(200, {"ok": True})
            return

        if parsed.path == "/api/price-targets":
            ptid = (qs.get("id") or [""])[0]
            if not ptid.isdigit():
                self.send_json(400, {"error": "ID inválido."})
                return
            with get_db() as conn:
                conn.execute("DELETE FROM price_targets WHERE id = ?", (int(ptid),))
            self.send_json(200, {"ok": True})
            return

        self.send_json(404, {"error": "Rota não encontrada."})


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    init_db()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), FiiHandler)
    print(f"Servidor Hub FIIs + Carteira SQLite rodando em http://localhost:{PORT}")
    server.serve_forever()

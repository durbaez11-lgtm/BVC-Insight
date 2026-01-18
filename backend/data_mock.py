import random

STOCKS = [
    {"symbol": "BPV",   "name": "Banco Provincial", "price": 162.00},
    {"symbol": "BNC",   "name": "Banco Nacional de Credito", "price": 0.05},
    {"symbol": "MVZ.A", "name": "Mercantil Serv. Fin. A", "price": 3500.00},
    {"symbol": "MVZ.B", "name": "Mercantil Serv. Fin. B", "price": 4950.00},
    {"symbol": "BVL",   "name": "Banco de Venezuela", "price": 1000.00},
    {"symbol": "ABC.A", "name": "Banco del Caribe A", "price": 990.00},
    {"symbol": "BVCC",  "name": "Bolsa de Valores de Ccs", "price": 570.00},
    {"symbol": "IMP.B", "name": "Impulsa Venture Capital", "price": 2100.00},
    {"symbol": "PER",   "name": "PC-IBC Fondo Mutual", "price": 13.00},
    {"symbol": "SVS",   "name": "Sivensa", "price": 365.00},
    {"symbol": "FNC",   "name": "Fabrica Nac. de Cementos", "price": 264.00},
    {"symbol": "CRM.A", "name": "Corimon C.A.", "price": 405.00},
    {"symbol": "MPA",   "name": "Manufacturas de Papel", "price": 47.88},
    {"symbol": "ENV",   "name": "Envases Venezolanos", "price": 270.00},
    {"symbol": "EFE",   "name": "Productos EFE", "price": 126.00},
    {"symbol": "DOM",   "name": "Dominguez & Cia", "price": 440.00},
    {"symbol": "CCR",   "name": "Ceramica Carabobo", "price": 2450.00},
    {"symbol": "GZL",   "name": "Grupo Zuliano", "price": 325.00},
    {"symbol": "TDV.D", "name": "CANTV Clase D", "price": 600.00},
    {"symbol": "RST",   "name": "Ron Santa Teresa", "price": 8.20},
    {"symbol": "PGR",   "name": "Proagro", "price": 135.00},
    {"symbol": "CIE",   "name": "Corp. Ind. de Energia", "price": 50.00},
    {"symbol": "CGQ",   "name": "Corp. Grupo Quimico", "price": 902.00},
    {"symbol": "IVC.A", "name": "Invaca Inmuebles A", "price": 320.00},
    {"symbol": "IVC.B", "name": "Invaca Inmuebles B", "price": 390.00},
    {"symbol": "FVI.A", "name": "Fondo de Valores Imm. A", "price": 3.40},
    {"symbol": "FVI.B", "name": "Fondo de Valores Imm. B", "price": 3.10},
    {"symbol": "FFV.A", "name": "Fivenca Fondo Capital A", "price": 39.00},
    {"symbol": "FFV.B", "name": "Fivenca Fondo Capital B", "price": 95.70},
    {"symbol": "ARC.A", "name": "Arca Inmuebles y Val. A", "price": 95.70},
    {"symbol": "ARC.B", "name": "Arca Inmuebles y Val. B", "price": 620.00},
    {"symbol": "PCP.B", "name": "Fondo Petrolia B", "price": 270.00},
    {"symbol": "ALZ.B", "name": "Alalza Inversiones B", "price": 40.70},
    {"symbol": "GMC.B", "name": "Grupo Mantra Corp B", "price": 4250.00},
    {"symbol": "ICP.B", "name": "Inv. Crecepymes B", "price": 34.19},
    {"symbol": "MTC.B", "name": "Montesco Capital B", "price": 145.00}
]

def get_mock_tickers():
    updated_stocks = []
    for stock in STOCKS:
        variation = round(random.uniform(-4, 4), 2)
        volume = random.randint(0, 50000)
        current_price = round(stock["price"] * (1 + variation/100), 2)
        
        updated_stocks.append({
            "symbol": stock["symbol"],
            "name": stock["name"],
            "price": current_price,
            "variation": variation,
            "volume": volume
        })
    return sorted(updated_stocks, key=lambda x: x['symbol'])

def get_mock_history(symbol):
    base_price = next((s["price"] for s in STOCKS if s["symbol"] == symbol), 100)
    history = []
    price = base_price * 0.9
    for i in range(30):
        price = price * (1 + random.uniform(-0.02, 0.03))
        history.append({"day": i, "close": round(price, 2)})
    return history

def get_mock_news():
    return [
        {"id": 1, "tag": "DIVIDENDOS", "title": "BNC decreta pago de dividendos en efectivo", "date": "Hace 2 horas"},
        {"id": 2, "tag": "ASAMBLEA", "title": "CANTV convoca a Asamblea de Accionistas", "date": "Hoy"},
        {"id": 3, "tag": "MERCADO", "title": "Indice Bursatil Caracas cierra con alza", "date": "Ayer"},
        {"id": 4, "tag": "EMPRESAS", "title": "Ron Santa Teresa presenta informe 2026", "date": "Hace 1 dia"},
        {"id": 5, "tag": "ECONOMIA", "title": "Banco Central reporta inflacion controlada", "date": "Hace 2 dias"},
        {"id": 6, "tag": "BVC", "title": "Nueva emision de Papeles Comerciales", "date": "Hace 3 dias"}
    ]
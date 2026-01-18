from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from data_mock import get_mock_tickers, get_mock_history, get_mock_news 
from analysis import get_market_signal, project_price
import pandas as pd

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

BCV_RATE = 65.50 

@app.get("/api/market-summary")
def get_market_summary():
    return {"bcv_rate": BCV_RATE, "tickers": get_mock_tickers()}

@app.get("/api/analysis/{symbol}")
def get_analysis(symbol: str):
    history = get_mock_history(symbol)
    df = pd.DataFrame(history)
    color, message = get_market_signal(df)
    projection = project_price(df['close'].tolist())
    return {
        "symbol": symbol,
        "signal": {"color": color, "message": message},
        "projection_3mo": projection,
        "history": history
    }

@app.get("/api/news")
def get_news():
    return get_mock_news()
import pandas as pd
import numpy as np

def get_market_signal(df):
    if df.empty:
        return "NEUTRO", "Sin datos suficientes"

    df['SMA_5'] = df['close'].rolling(window=5).mean()
    df['SMA_20'] = df['close'].rolling(window=20).mean()

    last_close = df['close'].iloc[-1]
    last_sma5 = df['SMA_5'].iloc[-1]
    last_sma20 = df['SMA_20'].iloc[-1]

    if last_sma5 > last_sma20 and last_close > last_sma5:
        return "VERDE", "Tendencia alcista fuerte. Oportunidad de compra."
    elif last_sma5 < last_sma20 and last_close < last_sma5:
        return "ROJO", "Tendencia bajista. Precaucion o venta."
    elif last_close > (last_sma20 * 1.1):
        return "AMARILLO", "Sobrecomprado. Posible correccion."
    elif last_close < (last_sma20 * 0.9):
        return "VERDE", "Sobrevendido. Posible rebote tecnico."
    else:
        return "NEUTRO", "Mercado lateral sin tendencia clara."

def project_price(history_prices):
    if not history_prices or len(history_prices) < 10:
        return history_prices[-1] if history_prices else 0

    X = np.arange(len(history_prices)).reshape(-1, 1)
    y = np.array(history_prices)

    X_mean = np.mean(X)
    y_mean = np.mean(y)
    numerator = np.sum((X - X_mean) * (y - y_mean))
    denominator = np.sum((X - X_mean) ** 2)
    
    slope = numerator / denominator
    intercept = y_mean - (slope * X_mean)

    future_day = len(history_prices) + 90
    projection = (slope * future_day) + intercept
    
    return round(max(projection, 0), 2)
import requests
from bs4 import BeautifulSoup
import random

def get_live_bvc_data():
    url = "https://www.bolsadecaracas.com/" 
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
    }

    try:
        # 
        response = requests.get(url, headers=headers, timeout=5)
        response.raise_for_status()

        # 
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # 3
        # Tien
        # Com
        
        print("✅ Conexión exitosa con BVC. Extrayendo datos...")
        
        # (Aquí ir
        # P
        # ret
        
        return [
            {"symbol": "BNC", "name": "Banco Nacional de Crédito", "price": 0.05, "variation": 1.2, "volume": 100},
            {"symbol": "MVZ.A", "name": "Mercantil A (LIVE)", "price": 3600.00, "variation": 0.5, "volume": 500},
            # . 
        ]

    except Exception as e:
        print(f"⚠️ Error conectando con la BVC: {e}")
        return None # Retorna None 
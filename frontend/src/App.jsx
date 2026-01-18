import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AnalysisPanel from './components/AnalysisPanel';
import NewsPanel from './components/NewsPanel';
import ChartsPanel from './components/ChartsPanel'; // Importamos el nuevo panel de gráficos
import './App.css';

function App() {
  const [view, setView] = useState('dashboard');
  const [useUSD, setUseUSD] = useState(false);
  const [marketData, setMarketData] = useState([]);
  const [bcvRate, setBcvRate] = useState(1);
  const [loading, setLoading] = useState(true);

  // Función separada para p
  const fetchData = () => {
    fetch('http://127.0.0.1:8000/api/market-summary')
      .then(res => {
        if (!res.ok) throw new Error("Error conectando al servidor Python");
        return res.json();
      })
      .then(data => {
        setMarketData(data.tickers);
        setBcvRate(data.bcv_rate);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData(); // Carga los datos al entrar
  }, []);

  return (
    <div className="layout">
      <Sidebar setView={setView} currentView={view} />
      
      <main className="main-content">
        {loading && <h2>🚀 Conectando con la Bolsa de Caracas...</h2>}
        
        {/* Si hay  */}
        {!loading && marketData.length === 0 && (
            <div style={{textAlign: 'center', marginTop: '50px'}}>
                <h2>⚠️ No se recibieron datos</h2>
                <p>Asegúrate de que la terminal negra (Python) esté corriendo sin errores.</p>
            </div>
        )}

        {!loading && marketData.length > 0 && view === 'dashboard' && (
          <Dashboard 
            data={marketData} 
            useUSD={useUSD} 
            bcvRate={bcvRate}
            toggleCurrency={() => setUseUSD(!useUSD)}
          />
        )}
        
        {!loading && marketData.length > 0 && view === 'analysis' && (
          <AnalysisPanel allTickers={marketData} />
        )}

        {!loading && view === 'news' && (
          <NewsPanel />
        )}

        {/* ✅  */}
        {!loading && marketData.length > 0 && view === 'charts' && (
          <ChartsPanel allTickers={marketData} />
        )}
      </main>
    </div>
  );
}

export default App;
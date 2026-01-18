import React, { useState, useEffect } from 'react';

const AnalysisPanel = ({ allTickers }) => {
  const [selectedSymbol, setSelectedSymbol] = useState("MVZ.A");
  const [analysisData, setAnalysisData] = useState(null);
  const [investment, setInvestment] = useState(1000);

  useEffect(() => {
    if(!selectedSymbol) return;
    fetch(`http://127.0.0.1:8000/api/analysis/${selectedSymbol}`)
      .then(res => res.json())
      .then(data => setAnalysisData(data));
  }, [selectedSymbol]);

  if (!analysisData) return <div className="card"><h3>Cargando...</h3></div>;

  const signalColor = analysisData.signal.color === "VERDE" ? "#00c853" 
                    : analysisData.signal.color === "ROJO" ? "#d50000" 
                    : "#ffd600";
  
  const lastPrice = analysisData.history[analysisData.history.length-1].close;
  const projectedValue = (investment / lastPrice) * analysisData.projection_3mo;

  return (
    <div className="content-wrapper">
      <h1>Algoritmos de Inversion</h1>
      
      <div className="card">
        <label>Analizar Accion:</label>
        <select 
          className="search-input" 
          style={{marginTop: '10px'}}
          value={selectedSymbol}
          onChange={(e) => setSelectedSymbol(e.target.value)}
        >
          {allTickers.map(t => <option key={t.symbol} value={t.symbol}>{t.name} ({t.symbol})</option>)}
        </select>

        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
          <div style={{ flex: 1, border: `2px solid ${signalColor}`, padding: '20px', borderRadius: '12px' }}>
            <h3>Senal Tecnica</h3>
            <h1 style={{ color: signalColor, fontSize: '3rem', margin: '10px 0' }}>{analysisData.signal.color}</h1>
            <p>{analysisData.signal.message}</p>
          </div>

          <div style={{ flex: 1, background: '#252525', padding: '20px', borderRadius: '12px' }}>
            <h3>Proyeccion (3 Meses)</h3>
            <p>Si inviertes hoy:</p>
            <input 
              type="number" value={investment} onChange={(e) => setInvestment(e.target.value)}
              style={{ background: '#333', border: 'none', color: 'white', padding: '5px', width: '100px'}}
            /> Bs.
            <div style={{ marginTop: '15px' }}>
               Tendras aprox: <br/>
               <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2962ff' }}>
                 Bs. {projectedValue.toLocaleString(undefined, {maximumFractionDigits: 2})}
               </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPanel;
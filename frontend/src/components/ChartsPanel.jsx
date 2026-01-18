import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ChartsPanel = ({ allTickers }) => {
  const [selectedSymbol, setSelectedSymbol] = useState(allTickers[0]?.symbol || "MVZ.A");
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if(!selectedSymbol) return;
    // Pedimos backend
    fetch(`http://127.0.0.1:8000/api/analysis/${selectedSymbol}`)
      .then(res => res.json())
      .then(data => {
        // Forma
        const formattedData = data.history.map(day => ({
            name: `Día ${day.day}`,
            Precio: day.close
        }));
        setChartData(formattedData);
      });
  }, [selectedSymbol]);

  return (
    <div className="content-wrapper">
      <h1>📈 Gráficos Históricos (30 Días)</h1>
      
      <div className="card">
        <div style={{marginBottom: '20px'}}>
            <label style={{marginRight: '10px'}}>Acción:</label>
            <select 
                className="search-input" 
                style={{width: 'auto', display: 'inline-block', margin: 0}}
                value={selectedSymbol}
                onChange={(e) => setSelectedSymbol(e.target.value)}
            >
                {allTickers.map(t => <option key={t.symbol} value={t.symbol}>{t.name}</option>)}
            </select>
        </div>

        <div style={{ width: '100%', height: 400 }}>
            <ResponsiveContainer>
            <LineChart
                data={chartData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#666" hide={true}/>
                <YAxis stroke="#666" domain={['auto', 'auto']} />
                <Tooltip 
                    contentStyle={{backgroundColor: '#252525', border: 'none', borderRadius: '8px'}}
                    labelStyle={{color: '#2962ff'}}
                />
                <Line type="monotone" dataKey="Precio" stroke="#2962ff" strokeWidth={3} dot={false} activeDot={{ r: 8 }} />
            </LineChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ChartsPanel;
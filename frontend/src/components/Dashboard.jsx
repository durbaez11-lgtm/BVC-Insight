import React from 'react';

const Dashboard = ({ data, useUSD, bcvRate, toggleCurrency }) => {
  
  const formatPrice = (price) => {
    if (useUSD) return `$ ${(price / bcvRate).toFixed(2)}`;
    return `Bs. ${price.toFixed(2)}`;
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Mercado Hoy</h1>
        <button className="btn-toggle" onClick={toggleCurrency}>
          Ver en: {useUSD ? 'USD ($)' : 'Bolívares (Bs)'}
        </button>
      </div>

      <div className="card">
        <h3>Cotizaciones Oficiales</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #333' }}>
              <th>Ticker</th>
              <th>Precio</th>
              <th>Var %</th>
              <th>Volumen</th>
            </tr>
          </thead>
          <tbody>
            {data.map((stock) => (
              <tr key={stock.symbol} style={{ borderBottom: '1px solid #2a2a2a', height: '40px' }}>
                <td style={{ fontWeight: 'bold' }}>{stock.symbol}</td>
                <td style={{ fontFamily: 'monospace' }}>{formatPrice(stock.price)}</td>
                <td style={{ color: stock.variation >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                  {stock.variation > 0 ? '▲' : '▼'} {stock.variation}%
                </td>
                <td>{stock.volume.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
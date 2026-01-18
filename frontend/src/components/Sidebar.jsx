import React, { useState, useEffect } from 'react';
import '../App.css'; // Aseguramos que carg

const tips = [
  "Nunca inviertas dinero que necesites para comer",
  "La tendencia es tu amiga hasta que se acaba",
  "Compra con el rumor, vende con la noticia",
  "La paciencia paga mas que la inteligencia",
  "No pongas todos los huevos en la misma canasta",
  "El mercado transfiere dinero del impaciente al paciente",
  "Si no entiendes el negocio, no compres la accion",
  "Corta las perdidas rapido y deja correr las ganancias",
  "El riesgo viene de no saber lo que haces",
  "A largo plazo, el mercado siempre sube",
  // ... pu
];

const Sidebar = ({ setView, currentView }) => {
  const [randomTip, setRandomTip] = useState("");

  useEffect(() => {
    // Selecciona un consejo aleatorio al cargar
    const index = Math.floor(Math.random() * tips.length);
    setRandomTip(tips[index]);
  }, []);

  const menuItems = [
    { id: 'dashboard', label: '📊 Mercado Hoy' },
    { id: 'charts', label: '📈 Graficos' },
    { id: 'analysis', label: '🧠 Algoritmos' },
    { id: 'news', label: '📰 Noticias' },
  ];

  return (
    <div className="sidebar">
      <h2 className="brand-title">BVC-Insight</h2>
      
      <div className="menu-container">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-button ${currentView === item.id ? 'active' : ''}`}
            onClick={() => setView(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="tip-box">
        <small style={{ color: '#666' }}>CONSEJO DEL DIA:</small>
        <p style={{ fontStyle: 'italic', marginTop: '5px' }}>
          "{randomTip}"
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
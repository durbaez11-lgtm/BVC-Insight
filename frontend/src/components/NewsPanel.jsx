import React, { useState, useEffect } from 'react';

const NewsPanel = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/news')
      .then(res => res.json())
      .then(data => setNews(data));
  }, []);

  return (
    <div className="content-wrapper">
      <h1 style={{marginBottom: '20px'}}>📰 Noticias Corporativas</h1>
      <div className="news-grid">
        {news.map(item => (
          <div key={item.id} className="news-card">
            <span style={{color: '#2962ff', fontSize: '0.8rem', fontWeight: 'bold'}}>{item.tag}</span>
            <h3>{item.title}</h3>
            <p style={{color: '#888', fontSize: '0.9rem'}}>{item.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsPanel;
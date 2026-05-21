import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './Dashboard.css';

const Dashboard = () => {
  const { carId } = useParams();
  const navigate = useNavigate();
  const [surveyData, setSurveyData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedResult = localStorage.getItem('surveyResult');
    if (savedResult) {
      setSurveyData(JSON.parse(savedResult));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <>
        <Header />
        <div className="dashboard-loading">Загрузка...</div>
        <Footer />
      </>
    );
  }

  if (!surveyData) {
    return (
      <>
        <Header />
        <div className="dashboard-no-data">
          <h2>Результаты не найдены</h2>
          <p>Пройдите опрос для получения диагностики</p>
          <button onClick={() => navigate(`/survey/${carId}`)}>Пройти опрос</button>
        </div>
        <Footer />
      </>
    );
  }

  const getRatingColor = (rating) => {
    if (rating >= 80) return '#4CAF50'; 
    if (rating >= 60) return '#FFC107';
    if (rating >= 40) return '#FF9800';
    return '#F44336'; 
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'critical': return '#F44336';
      case 'high': return '#FF9800';
      case 'medium': return '#FFC107';
      default: return '#4CAF50';
    }
  };

  const getPriorityText = (priority) => {
    switch(priority) {
      case 'critical': return 'СРОЧНО';
      case 'high': return 'Высокий';
      case 'medium': return 'Средний';
      default: return 'Низкий';
    }
  };

  return (
    <>
      <Header />
      <div className="dashboard-page">
        <div className="dashboard-container">
          <h1 className="dashboard-title">Результаты диагностики</h1>
          
          {/* Общий рейтинг */}
          <div className="rating-card">
            <h2>Общий рейтинг автомобиля</h2>
            <div className="rating-circle" style={{ borderColor: getRatingColor(surveyData.rating) }}>
              <span className="rating-value" style={{ color: getRatingColor(surveyData.rating) }}>
                {surveyData.rating.toFixed(1)}
              </span>
              <span className="rating-label">из 100</span>
            </div>
            <div className="risk-info">
              <p>Индекс риска: <strong>{surveyData.risk_index.toFixed(1)}</strong></p>
            </div>
          </div>

          {/* Компоненты */}
          <div className="components-section">
            <h2>Состояние компонентов</h2>
            <div className="components-list">
              {surveyData.components.map((comp) => (
                <div key={comp.id} className="component-item">
                  <div className="component-info">
                    <h3>{comp.name}</h3>
                    <span className="priority-badge" style={{ backgroundColor: getPriorityColor(comp.priority) }}>
                      {getPriorityText(comp.priority)}
                    </span>
                  </div>
                  <div className="component-score">
                    <div className="score-bar">
                      <div 
                        className="score-fill" 
                        style={{ 
                          width: `${comp.score}%`,
                          backgroundColor: getRatingColor(comp.score)
                        }}
                      />
                    </div>
                    <span className="score-text">{comp.score.toFixed(1)} / 100</span>
                  </div>
                  <div className="remaining-resource">
                    Остаточный ресурс: <strong>{Math.round(comp.remaining_km)} км</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Рекомендации */}
          <div className="recommendations-section">
            <h2>Рекомендации</h2>
            {surveyData.components.filter(c => c.priority === 'critical').length > 0 && (
              <div className="recommendation-card critical">
                <h3>🚨 Требуется срочная замена:</h3>
                <ul>
                  {surveyData.components
                    .filter(c => c.priority === 'critical')
                    .map(c => <li key={c.id}>{c.name}</li>)}
                </ul>
              </div>
            )}
            {surveyData.components.filter(c => c.priority === 'high').length > 0 && (
              <div className="recommendation-card high">
                <h3>⚠️ Рекомендуется заменить в ближайшее время:</h3>
                <ul>
                  {surveyData.components
                    .filter(c => c.priority === 'high')
                    .map(c => <li key={c.id}>{c.name}</li>)}
                </ul>
              </div>
            )}
          </div>

          <div className="dashboard-actions">
            <button className="btn-primary" onClick={() => navigate('/profile')}>
              В личный кабинет
            </button>
            <button className="btn-secondary" onClick={() => navigate(`/survey/${carId}`)}>
              Пройти опрос заново
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Dashboard;
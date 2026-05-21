import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './ProfilePage.css';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [cars, setCars] = useState([]);
  const [showAddCar, setShowAddCar] = useState(false);
  const [newCar, setNewCar] = useState({ brand: '', model: '', year: '', vin: '' });
  const [history, setHistory] = useState([]);
  const [showAddHistory, setShowAddHistory] = useState(false);
  const [newHistory, setNewHistory] = useState({ date: '', action: '', result: '' });
  const [hasSurvey, setHasSurvey] = useState(false);
  const [surveyData, setSurveyData] = useState(null);

  // Состояния для добавления по VIN
  const [showVinAddModal, setShowVinAddModal] = useState(false);
  const [vinForSearch, setVinForSearch] = useState('');
  const [vinSearchLoading, setVinSearchLoading] = useState(false);
  const [vinSearchError, setVinSearchError] = useState('');

  useEffect(() => {
    const savedSurvey = localStorage.getItem('surveyResult');
    if (savedSurvey) {
      setHasSurvey(true);
      setSurveyData(JSON.parse(savedSurvey));
    } else {
      setHasSurvey(false);
      setSurveyData(null);
    }

    const loggedUser = localStorage.getItem('userEmail');
    if (!loggedUser) {
      navigate('/login');
    } else {
      setUser(loggedUser);

      const savedCars = localStorage.getItem('userCars');
      if (savedCars) {
        setCars(JSON.parse(savedCars));
      } else {
        setCars([
          { id: 1, brand: 'Toyota', model: 'Camry', year: 2020, vin: 'JTDBE32KX0000001' },
        ]);
      }

      const savedHistory = localStorage.getItem('userHistory');
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      } else {
        setHistory([
          { id: 1, date: '15.04.2026', action: 'Диагностика', result: 'Все в порядке' },
          { id: 2, date: '02.03.2026', action: 'Замена масла', result: 'Рекомендуем заменить через 3000 км' },
          { id: 3, date: '10.01.2026', action: 'Опрос', result: 'Износ тормозных колодок 70%' },
        ]);
      }
    }
  }, [navigate]);

  useEffect(() => {
    if (cars.length) {
      localStorage.setItem('userCars', JSON.stringify(cars));
    } else {
      localStorage.removeItem('userCars');
    }
  }, [cars]);

  useEffect(() => {
    if (history.length) {
      localStorage.setItem('userHistory', JSON.stringify(history));
    } else {
      localStorage.removeItem('userHistory');
    }
  }, [history]);

  const handleAddCar = (e) => {
    e.preventDefault();
    if (!newCar.brand || !newCar.model || !newCar.year || !newCar.vin) {
      alert('Заполните все поля');
      return;
    }
    const newId = Date.now();
    setCars([...cars, { id: newId, ...newCar }]);
    setNewCar({ brand: '', model: '', year: '', vin: '' });
    setShowAddCar(false);
  };

  const handleDeleteCar = (id) => {
    setCars(cars.filter(car => car.id !== id));
  };

  const handleAddHistory = (e) => {
    e.preventDefault();
    if (!newHistory.date || !newHistory.action || !newHistory.result) {
      alert('Заполните все поля');
      return;
    }
    const newId = Date.now();
    setHistory([...history, { id: newId, ...newHistory }]);
    setNewHistory({ date: '', action: '', result: '' });
    setShowAddHistory(false);
  };

  const handleDeleteHistory = (id) => {
    setHistory(history.filter(item => item.id !== id));
  };

  const handleStartDiagnostic = () => {
    if (cars.length === 0) {
      alert('Добавьте хотя бы один автомобиль перед прохождением опроса');
      return;
    }
    const firstCarId = cars[0].id;
    navigate(`/survey/${firstCarId}`);
  };

  const handleManualAdd = () => {
    setShowAddCar(true);
  };

  const handleAddHistoryClick = () => {
    const today = new Date().toLocaleDateString('ru-RU');
    setNewHistory({ date: today, action: '', result: '' });
    setShowAddHistory(true);
  };

  // Функция добавления автомобиля по VIN
  const handleVinSearchSubmit = async (e) => {
    e.preventDefault();
    if (vinForSearch.length !== 17) {
      setVinSearchError('VIN должен содержать 17 символов');
      return;
    }
    setVinSearchLoading(true);
    setVinSearchError('');

    try {
      const response = await fetch('/api/vin/check/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vin: vinForSearch }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Ошибка при проверке VIN');
      }
      // Данные получены, теперь сохраняем автомобиль
      const carResponse = await fetch('/api/cars/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vin: vinForSearch,
          brand: data.brand,
          model: data.model,
          year: data.year,
          color: data.color || '',
          current_mileage: 0,
          last_to_mileage: 0,
          last_to_date: null,
          conditions: 'mixed',
          driving_style: 'moderate',
          usage_type: 'personal',
        }),
      });
      const carData = await carResponse.json();
      if (!carResponse.ok) {
        throw new Error(carData.error || 'Не удалось сохранить автомобиль');
      }
      // Добавляем автомобиль в локальный список (можно также перезапросить список с сервера)
      setCars(prev => [...prev, { id: carData.id, ...carData }]);
      setShowVinAddModal(false);
      setVinForSearch('');
      alert('Автомобиль успешно добавлен!');
    } catch (err) {
      setVinSearchError(err.message);
    } finally {
      setVinSearchLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <Header />
      <main className="profile-main">
        <div className="profile-container">
          <div className="welcome-block">
            <h1 className="welcome-title">Личный кабинет</h1>
            <p className="welcome-email">{user ? `Добро пожаловать, ${user}` : 'Загрузка...'}</p>
          </div>

          <section className="survey-section">
            <div className="section-header">
              <h2 className="section-title-mini">Результаты опроса</h2>
              <button className="add-car-btn" onClick={handleStartDiagnostic}>
                {hasSurvey ? 'Пройти заново' : 'Пройти опрос'}
              </button>
            </div>
            <div className="survey-content">
              {!hasSurvey ? (
                <p className="no-survey-text">Вы ещё не проходили опрос. Нажмите кнопку выше, чтобы оценить состояние автомобиля.</p>
              ) : (
                <div className="survey-results">
                  <p className="survey-info">
                    Последний опрос: <span className="survey-date">{surveyData?.date || '—'}</span>
                  </p>
                  <div className="scores-table">
                    <h4>Баллы по компонентам (0–100):</h4>
                    <ul>
                      {surveyData?.components && surveyData.components.map((comp) => (
                        <li key={comp.id}>
                          <span>{comp.name}</span>
                          <span className="score-value">{comp.score}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="average-score">
                      Средний балл: <strong>{surveyData?.averageScore?.toFixed(1) || '—'}</strong>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="cars-section">
            <div className="section-header">
              <h2 className="section-title-mini">Мои автомобили</h2>
              <div className="button-group">
                <button className="add-car-btn" onClick={handleManualAdd}>
                  + Добавить авто вручную
                </button>
                <button className="add-car-btn vin-add-btn" onClick={() => setShowVinAddModal(true)}>
                  + Добавить по VIN
                </button>
              </div>
            </div>
            {cars.length === 0 ? (
              <p className="no-cars">У вас пока нет добавленных автомобилей.</p>
            ) : (
              <div className="cars-list">
                {cars.map(car => (
                  <div key={car.id} className="car-card">
                    <div className="car-info">
                      <h3>{car.brand} {car.model}</h3>
                      <p>Год: {car.year}</p>
                      <p className="car-vin">VIN: {car.vin}</p>
                    </div>
                    <button className="delete-car-btn" onClick={() => handleDeleteCar(car.id)}>
                      Удалить
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="history-section">
            <div className="section-header">
              <h2 className="section-title-mini">История</h2>
              <button className="add-history-btn" onClick={handleAddHistoryClick}>
                + Добавить запись
              </button>
            </div>
            <div className="history-list">
              {history.length === 0 ? (
                <p>Нет записей</p>
              ) : (
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>Дата</th>
                      <th>Действие</th>
                      <th>Результат</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map(item => (
                      <tr key={item.id}>
                        <td>{item.date}</td>
                        <td>{item.action}</td>
                        <td>{item.result}</td>
                        <td>
                          <button className="delete-history-btn" onClick={() => handleDeleteHistory(item.id)}>
                            ✕
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Модальное окно для ручного добавления авто */}
      {showAddCar && (
        <div className="modal-overlay" onClick={() => setShowAddCar(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Добавить автомобиль вручную</h3>
            <form onSubmit={handleAddCar}>
              <div className="form-group">
                <label>Марка</label>
                <input
                  type="text"
                  value={newCar.brand}
                  onChange={(e) => setNewCar({ ...newCar, brand: e.target.value })}
                  placeholder="Например: Toyota"
                  required
                />
              </div>
              <div className="form-group">
                <label>Модель</label>
                <input
                  type="text"
                  value={newCar.model}
                  onChange={(e) => setNewCar({ ...newCar, model: e.target.value })}
                  placeholder="Например: Camry"
                  required
                />
              </div>
              <div className="form-group">
                <label>Год выпуска</label>
                <input
                  type="number"
                  value={newCar.year}
                  onChange={(e) => setNewCar({ ...newCar, year: e.target.value })}
                  placeholder="2020"
                  required
                />
              </div>
              <div className="form-group">
                <label>VIN номер</label>
                <input
                  type="text"
                  value={newCar.vin}
                  onChange={(e) => setNewCar({ ...newCar, vin: e.target.value.toUpperCase() })}
                  placeholder="17 символов"
                  maxLength="17"
                  required
                />
              </div>
              <div className="modal-buttons">
                <button type="button" className="cancel-btn" onClick={() => setShowAddCar(false)}>
                  Отмена
                </button>
                <button type="submit" className="submit-btn">
                  Сохранить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Модальное окно для добавления по VIN */}
      {showVinAddModal && (
        <div className="modal-overlay" onClick={() => setShowVinAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Добавить автомобиль по VIN</h3>
            <form onSubmit={handleVinSearchSubmit}>
              <div className="form-group">
                <label>VIN номер</label>
                <input
                  type="text"
                  value={vinForSearch}
                  onChange={(e) => setVinForSearch(e.target.value.toUpperCase())}
                  placeholder="Введите 17-значный VIN"
                  maxLength="17"
                  required
                />
              </div>
              {vinSearchError && <div className="error-message">{vinSearchError}</div>}
              <div className="modal-buttons">
                <button type="button" className="cancel-btn" onClick={() => setShowVinAddModal(false)}>
                  Отмена
                </button>
                <button type="submit" className="submit-btn" disabled={vinSearchLoading}>
                  {vinSearchLoading ? 'Поиск...' : 'Найти и добавить'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Модальное окно для добавления записи в историю */}
      {showAddHistory && (
        <div className="modal-overlay" onClick={() => setShowAddHistory(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Добавить запись в историю</h3>
            <form onSubmit={handleAddHistory}>
              <div className="form-group">
                <label>Дата</label>
                <input
                  type="text"
                  value={newHistory.date}
                  onChange={(e) => setNewHistory({ ...newHistory, date: e.target.value })}
                  placeholder="ДД.ММ.ГГГГ"
                  required
                />
              </div>
              <div className="form-group">
                <label>Действие</label>
                <input
                  type="text"
                  value={newHistory.action}
                  onChange={(e) => setNewHistory({ ...newHistory, action: e.target.value })}
                  placeholder="Например: Замена колодок"
                  required
                />
              </div>
              <div className="form-group">
                <label>Результат / Примечание</label>
                <textarea
                  value={newHistory.result}
                  onChange={(e) => setNewHistory({ ...newHistory, result: e.target.value })}
                  placeholder="Что было сделано, рекомендации..."
                  rows="3"
                  required
                />
              </div>
              <div className="modal-buttons">
                <button type="button" className="cancel-btn" onClick={() => setShowAddHistory(false)}>
                  Отмена
                </button>
                <button type="submit" className="submit-btn">
                  Добавить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProfilePage;
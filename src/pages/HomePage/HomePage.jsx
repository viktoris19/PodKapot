import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import VinForm from '../../components/VinForm/VinForm';
import StepCard from '../../components/StepCard/StepCard';
import carImage from '../../assets/images/car.png';
import illustrateImage from '../../assets/images/illustrate.png';
import './HomePage.css';

const HomePage = () => {
  const [vin, setVin] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleVinCheck = async (e) => {
    e.preventDefault();
    if (vin.length !== 17) {
      alert('VIN должен содержать 17 символов');
      return;
    }
    setLoading(true);
    try {
      const vinResponse = await fetch('/api/vin/check/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vin }),
      });
      const vinData = await vinResponse.json();
      if (!vinResponse.ok) {
        alert(vinData.error || 'Ошибка при проверке VIN');
        return;
      }

      const carResponse = await fetch('/api/cars/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vin: vin,
          brand: vinData.brand,
          model: vinData.model,
          year: vinData.year,
          color: vinData.color || '',
          current_mileage: 0,
          last_to_mileage: 0,
          last_to_date: null,
          conditions: 'mixed',
          driving_style: 'moderate',
          usage_type: 'personal',
          user_id: 1
        }),
      });

      const carData = await carResponse.json();
      if (!carResponse.ok) {
        alert('Не удалось сохранить автомобиль');
        return;
      }

      localStorage.setItem('currentCarId', carData.id);
      navigate(`/survey/${carData.id}`);
    } catch (err) {
      console.error(err);
      alert('Сервер недоступен');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { number: '1', title: 'Введите VIN', description: 'Автоматически подгрузим марку, модель и год авто.' },
    { number: '2', title: 'Пройдите опрос', description: '15 вопросов о состоянии деталей (займёт 2–3 минуты).' },
    { number: '3', title: 'Получите отчёт', description: 'Узнаете, какие детали в порядке, а какие пора менять.' },
  ];

  return (
    <div className="homepage">
      <Header />

      <section className="hero">
        <h1 className="hero-title">Диагностика Авто</h1>
        <p className="hero-subtitle">Продли жизнь своему автомобилю</p>
        <VinForm
          vin={vin}
          setVin={setVin}
          loading={loading}
          onSubmit={handleVinCheck}
        />
        <img className="hero-img-car" src={carImage} alt="Автомобиль" />
      </section>

      <section className="utp">
        <h2 className="utp-title">«ПодКапот» — ваш личный помощник в уходе за автомобилем.</h2>
        <p className="utp-text">
          Пройди опрос — и мы покажем состояние деталей твоего авто.<br />
          Без заезда на СТО, без дорогих адаптеров. Только честная оценка на основе ваших ответов, пробега и реальных условий эксплуатации.<br />
          Экономьте на лишних заменах и не пропускайте критические поломки.
        </p>
        <img className="utp-img" src={illustrateImage} alt="Иллюстрация" />
      </section>

      <section className="how-it-works">
        <h2 className="section-title">Как это работает?</h2>
        <div className="steps">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <StepCard
                number={step.number}
                title={step.title}
                description={step.description}
              />
              {index < steps.length - 1 && <div className="step-arrow">→</div>}
            </React.Fragment>
          ))}
        </div>
      </section>

      <section className="about">
        <h2 className="section-title">О нас</h2>
        <p className="about-text">
          Быстрая диагностика проблем – введите данные об авто, пройдите опрос и сервис определит возможные неисправности.
        </p>
        <p className="about-text">
          Сервис «ПодКапот» присылает уведомления с напоминаниями о замене расходников и посещении сервиса.
        </p>
      </section>

      <section className="cta">
        <h2 className="cta-title">Готовы узнать состояние своего авто?</h2>
        <button className="cta-button" onClick={() => document.querySelector('.vin-input')?.focus()}>
          Проверить авто
        </button>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
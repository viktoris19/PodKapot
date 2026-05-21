import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './QuestionPage.css';

const surveyData = [
  {
    id: 1,
    name: 'Моторное масло',
    questions: [
      {
        text: 'Когда последний раз менялось масло?',
        options: [
          { label: '< 6 месяцев', score: 100 },
          { label: '6–12 месяцев', score: 80 },
          { label: '1–2 года', score: 60 },
          { label: '> 2 лет', score: 40 },
        ],
      },
      {
        text: 'Масляный фильтр менялся вместе с маслом?',
        options: [
          { label: 'Да', score: 100 },
          { label: 'Нет', score: 40 },
          { label: 'Не уверен', score: 70 },
        ],
      },
    ],
  },
  {
    id: 2,
    name: 'Масляный фильтр',
    questions: [
      {
        text: 'Состояние фильтра по последней диагностике?',
        options: [
          { label: 'Норма', score: 100 },
          { label: 'Незначительное загрязнение', score: 70 },
          { label: 'Сильное загрязнение', score: 40 },
          { label: 'Не проверялось', score: 50 },
        ],
      },
    ],
  },
  {
    id: 3,
    name: 'Приводной ремень',
    questions: [
      {
        text: 'Срок эксплуатации',
        options: [
          { label: '< 2 лет', score: 100 },
          { label: '2–5 лет', score: 80 },
          { label: '> 5 лет', score: 50 },
        ],
      },
      {
        text: 'Наличие трещин/расслоений',
        options: [
          { label: 'Нет', score: 100 },
          { label: 'Незначительные', score: 70 },
          { label: 'Выраженные', score: 40 },
        ],
      },
    ],
  },
  {
    id: 4,
    name: 'Трансмиссионное масло',
    questions: [
      {
        text: 'Срок замены',
        options: [
          { label: '< 3 лет', score: 100 },
          { label: '3–5 лет', score: 80 },
          { label: '> 5 лет', score: 50 },
        ],
      },
      {
        text: 'Проблемы при переключении',
        options: [
          { label: 'Нет', score: 100 },
          { label: 'Редко', score: 80 },
          { label: 'Часто', score: 40 },
        ],
      },
    ],
  },
  {
    id: 5,
    name: 'Воздушный фильтр',
    questions: [
      {
        text: 'Срок замены',
        options: [
          { label: '< 1 года', score: 100 },
          { label: '1–2 года', score: 80 },
          { label: '> 2 лет', score: 50 },
          { label: 'Не менялся', score: 40 },
        ],
      },
    ],
  },
  {
    id: 6,
    name: 'Салонный фильтр',
    questions: [
      {
        text: 'Срок замены',
        options: [
          { label: '< 1 года', score: 100 },
          { label: '1–2 года', score: 80 },
          { label: '> 2 лет', score: 50 },
          { label: 'Не менялся', score: 40 },
        ],
      },
    ],
  },
  {
    id: 7,
    name: 'Топливный фильтр',
    questions: [
      {
        text: 'Срок замены',
        options: [
          { label: '< 2 лет', score: 100 },
          { label: '2–4 года', score: 80 },
          { label: '> 4 лет', score: 50 },
        ],
      },
      {
        text: 'Заметен рост расхода топлива?',
        options: [
          { label: 'Нет', score: 100 },
          { label: '+5–10%', score: 80 },
          { label: '> 10%', score: 50 },
        ],
      },
    ],
  },
  {
    id: 8,
    name: 'Антифриз',
    questions: [
      {
        text: 'Срок замены',
        options: [
          { label: '< 2 лет', score: 100 },
          { label: '2–4 года', score: 80 },
          { label: '> 4 лет', score: 50 },
        ],
      },
      {
        text: 'Уровень / течь',
        options: [
          { label: 'Норма', score: 100 },
          { label: 'Ниже min', score: 70 },
          { label: 'Заметная течь', score: 40 },
        ],
      },
    ],
  },
  {
    id: 9,
    name: 'Свечи зажигания',
    questions: [
      {
        text: 'Срок эксплуатации',
        options: [
          { label: '< 2 лет', score: 100 },
          { label: '2–4 года', score: 80 },
          { label: '> 4 лет', score: 50 },
        ],
      },
      {
        text: 'Проблемы с запуском',
        options: [
          { label: 'Нет', score: 100 },
          { label: 'Только в мороз', score: 70 },
          { label: 'Регулярно', score: 40 },
        ],
      },
    ],
  },
  {
    id: 10,
    name: 'Тормозная жидкость',
    questions: [
      {
        text: 'Срок замены',
        options: [
          { label: '< 2 лет', score: 100 },
          { label: '2–3 года', score: 80 },
          { label: '> 3 лет', score: 50 },
        ],
      },
      {
        text: 'Состояние педали тормоза',
        options: [
          { label: 'Норма', score: 100 },
          { label: 'Мягкая', score: 70 },
          { label: 'Провалы', score: 40 },
        ],
      },
    ],
  },
  {
    id: 11,
    name: 'Тормозные колодки/диски',
    questions: [
      {
        text: 'Срок эксплуатации',
        options: [
          { label: '< 1 года', score: 100 },
          { label: '1–2 года', score: 80 },
          { label: '> 2 лет', score: 60 },
        ],
      },
      {
        text: 'Звуки/вибрации при торможении',
        options: [
          { label: 'Нет', score: 100 },
          { label: 'Скрип', score: 70 },
          { label: 'Вибрация', score: 40 },
        ],
      },
    ],
  },
  {
    id: 12,
    name: 'Амортизаторы',
    questions: [
      {
        text: 'Срок замены',
        options: [
          { label: '< 5 лет', score: 100 },
          { label: '5–7 лет', score: 80 },
          { label: '> 7 лет', score: 60 },
        ],
      },
      {
        text: 'Течи/стуки',
        options: [
          { label: 'Нет', score: 100 },
          { label: 'Незначительные', score: 70 },
          { label: 'Выраженные', score: 40 },
        ],
      },
    ],
  },
  {
    id: 13,
    name: 'Рулевое управление',
    questions: [
      {
        text: 'Люфт руля',
        options: [
          { label: 'Нет', score: 100 },
          { label: '< 1 см', score: 80 },
          { label: '> 1 см', score: 50 },
        ],
      },
      {
        text: 'Вибрация при скорости > 80 км/ч',
        options: [
          { label: 'Нет', score: 100 },
          { label: 'Редко', score: 80 },
          { label: 'Часто', score: 40 },
        ],
      },
    ],
  },
  {
    id: 14,
    name: 'Аккумулятор',
    questions: [
      {
        text: 'Срок эксплуатации',
        options: [
          { label: '< 2 лет', score: 100 },
          { label: '2–4 года', score: 80 },
          { label: '> 4 лет', score: 50 },
        ],
      },
      {
        text: 'Проблемы с запуском',
        options: [
          { label: 'Нет', score: 100 },
          { label: 'В мороз', score: 70 },
          { label: 'Регулярно', score: 40 },
        ],
      },
    ],
  },
  {
    id: 15,
    name: 'Шины',
    questions: [
      {
        text: 'Глубина протектора',
        options: [
          { label: '> 4 мм', score: 100 },
          { label: '3–4 мм', score: 80 },
          { label: '2–3 мм', score: 60 },
          { label: '< 2 мм', score: 30 },
        ],
      },
      {
        text: 'Балансировка',
        options: [
          { label: 'Норма', score: 100 },
          { label: 'Незначительная вибрация', score: 70 },
          { label: 'Сильная вибрация', score: 40 },
        ],
      },
    ],
  },
]

const SurveyPage = () => {
  const { carId } = useParams();
  const navigate = useNavigate();

  // Состояние для параметров опроса
  const [setupCompleted, setSetupCompleted] = useState(false);
  const [selectedCarId, setSelectedCarId] = useState(carId || '');
  const [carsList, setCarsList] = useState([]);
  const [conditions, setConditions] = useState('mixed');
  const [drivingStyle, setDrivingStyle] = useState('moderate');
  const [usageType, setUsageType] = useState('personal');

  // Состояние опроса
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Загружаем список автомобилей из localStorage
  useEffect(() => {
    const savedCars = localStorage.getItem('userCars');
    if (savedCars) {
      setCarsList(JSON.parse(savedCars));
    } else if (carId) {
      setCarsList([{ id: carId, brand: 'Автомобиль', model: '', vin: '' }]);
      setSelectedCarId(carId);
    }
  }, [carId]);

  const handleSetupSubmit = (e) => {
    e.preventDefault();
    if (!selectedCarId) {
      alert('Выберите автомобиль');
      return;
    }
    // Сохраняем параметры (опционально)
    localStorage.setItem('surveyParams', JSON.stringify({
      conditions, drivingStyle, usageType, carId: selectedCarId
    }));
    setSetupCompleted(true);
  };

  // Форма настроек
  if (!setupCompleted) {
    return (
      <>
        <Header />
        <div className="survey-page">
          <div className="survey-content setup-form">
            <h2 className="component-name">Настройка опроса</h2>
            <form onSubmit={handleSetupSubmit}>
              <div className="form-group">
                <label>Автомобиль</label>
                <select value={selectedCarId} onChange={(e) => setSelectedCarId(e.target.value)} required>
                  <option value="">-- Выберите автомобиль --</option>
                  {carsList.map(car => (
                    <option key={car.id} value={car.id}>
                      {car.brand} {car.model} (VIN: {car.vin})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Условия использования</label>
                <div className="radio-group">
                  <label><input type="radio" value="city" checked={conditions === 'city'} onChange={() => setConditions('city')} /> Город</label>
                  <label><input type="radio" value="highway" checked={conditions === 'highway'} onChange={() => setConditions('highway')} /> Трасса</label>
                  <label><input type="radio" value="offroad" checked={conditions === 'offroad'} onChange={() => setConditions('offroad')} /> Бездорожье</label>
                  <label><input type="radio" value="mixed" checked={conditions === 'mixed'} onChange={() => setConditions('mixed')} /> Смешанный</label>
                </div>
              </div>

              <div className="form-group">
                <label>Стиль вождения</label>
                <div className="radio-group">
                  <label><input type="radio" value="calm" checked={drivingStyle === 'calm'} onChange={() => setDrivingStyle('calm')} /> Спокойный</label>
                  <label><input type="radio" value="moderate" checked={drivingStyle === 'moderate'} onChange={() => setDrivingStyle('moderate')} /> Универсальный</label>
                  <label><input type="radio" value="aggressive" checked={drivingStyle === 'aggressive'} onChange={() => setDrivingStyle('aggressive')} /> Агрессивный</label>
                </div>
              </div>

              <div className="form-group">
                <label>Тип использования</label>
                <div className="radio-group">
                  <label><input type="radio" value="personal" checked={usageType === 'personal'} onChange={() => setUsageType('personal')} /> Личное</label>
                  <label><input type="radio" value="taxi" checked={usageType === 'taxi'} onChange={() => setUsageType('taxi')} /> Такси</label>
                  <label><input type="radio" value="rental" checked={usageType === 'rental'} onChange={() => setUsageType('rental')} /> Прокат</label>
                  <label><input type="radio" value="delivery" checked={usageType === 'delivery'} onChange={() => setUsageType('delivery')} /> Доставка</label>
                </div>
              </div>

              <button type="submit" className="vin-button">Начать опрос</button>
            </form>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // ----- Сам опрос (без изменений, но с использованием selectedCarId) -----
  const currentComponent = surveyData[currentIndex];
  const currentQuestion = currentComponent.questions[currentQuestionIndex];
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastComponent = currentIndex === surveyData.length - 1;
  const isLastQuestion = currentQuestionIndex === currentComponent.questions.length - 1;
  const totalQuestions = surveyData.reduce((sum, comp) => sum + comp.questions.length, 0);
  const questionsAnswered = surveyData.slice(0, currentIndex).reduce((sum, comp) => sum + comp.questions.length, 0) + currentQuestionIndex;
  const progress = (questionsAnswered / totalQuestions) * 100;

  const handleAnswer = async (score) => {
    const currentComponentId = currentComponent.id;
    const existingAnswers = answers[currentComponentId] || [];
    const newAnswers = [...existingAnswers, score];
    setAnswers({ ...answers, [currentComponentId]: newAnswers });

    if (isLastQuestion) {
      const finalScore = newAnswers.reduce((a, b) => a + b, 0) / newAnswers.length;
      setAnswers(prev => ({ ...prev, [currentComponentId]: finalScore }));
    }

    if (!isLastQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      if (!isLastComponent) {
        setCurrentIndex(currentIndex + 1);
        setCurrentQuestionIndex(0);
      } else {
        // Формируем итоговые баллы
        const finalScores = {};
        surveyData.forEach(comp => {
          const compAnswers = answers[comp.id];
          if (compAnswers) {
            if (Array.isArray(compAnswers)) {
              finalScores[comp.id] = compAnswers.reduce((a, b) => a + b, 0) / compAnswers.length;
            } else {
              finalScores[comp.id] = compAnswers;
            }
          }
        });
        setIsSubmitting(true);
        try {
          const response = await fetch('http://127.0.0.1:8000/api/survey/submit/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              car_id: selectedCarId,
              answers: finalScores,
              metrics: {
                conditions: conditions,
                driving_style: drivingStyle,
                usage_type: usageType
              }
            }),
          });
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || 'Ошибка');
          localStorage.setItem('surveyResult', JSON.stringify(result));
          navigate(`/dashboard/${selectedCarId}`);
        } catch (error) {
          console.error(error);
          alert('Не удалось отправить результаты. Попробуйте позже.');
          navigate('/profile');
        } finally {
          setIsSubmitting(false);
        }
      }
    }
  };

  const goBack = () => {
    if (!isFirstQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      const currentComponentId = currentComponent.id;
      const currentAnswers = answers[currentComponentId] || [];
      if (currentAnswers.length > 0) {
        const newAnswers = currentAnswers.slice(0, -1);
        if (newAnswers.length === 0) {
          const { [currentComponentId]: _, ...rest } = answers;
          setAnswers(rest);
        } else {
          setAnswers({ ...answers, [currentComponentId]: newAnswers });
        }
      }
    } else if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      const prevComponent = surveyData[currentIndex - 1];
      setCurrentQuestionIndex(prevComponent.questions.length - 1);
    }
  };

  return (
    <>
      <Header />
      <div className="survey-page">
        <div className="survey-header">
          <button className="back-to-home" onClick={() => window.location.href = '/'}>← На главную</button>
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="progress-text">{Math.round(progress)}% завершено</div>
        </div>
        <div className="survey-content">
          <h2 className="component-name">{currentComponent.name}</h2>
          <div className="question-card">
            <p className="question-text">{currentQuestion.text}</p>
            <div className="options-list">
              {currentQuestion.options.map((opt, idx) => (
                <button key={idx} className="option-btn" onClick={() => handleAnswer(opt.score)} disabled={isSubmitting}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="navigation-buttons">
            {(currentIndex > 0 || !isFirstQuestion) && (
              <button className="nav-btn back-btn" onClick={goBack} disabled={isSubmitting}>← Назад</button>
            )}
            <span className="counter">{currentIndex + 1} / {surveyData.length}</span>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SurveyPage;
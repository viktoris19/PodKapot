import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './RegisterPage.css';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [telegramId, setTelegramId] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || !telegramId) {
      alert('Заполните все поля');
      return;
    }
    setLoading(true);
    // Имитация запроса к API
    setTimeout(() => {
      console.log('Регистрация:', { email, password, telegramId });
      alert('Регистрация прошла успешно! Теперь войдите.');
      setLoading(false);
      navigate('/login'); // перенаправление на страницу входа
    }, 1000);
  };

  return (
    <div className="register-page">
      <Header />
      <main className="register-main">
        <div className="register-card">
          <h1 className="register-title">Регистрация</h1>
          <form className="register-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Электронная почта</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ivan@example.com"
                required
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Пароль</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="telegram">Telegram @id</label>
              <input
                type="text"
                id="telegram"
                value={telegramId}
                onChange={(e) => setTelegramId(e.target.value)}
                placeholder="@username"
                required
                disabled={loading}
              />
            </div>
            <button type="submit" className="register-btn" disabled={loading}>
              {loading ? 'Регистрация...' : 'Зарегистрироваться'}
            </button>
            <div className="login-link">
              <Link to="/login">Уже есть аккаунт? Войти</Link>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RegisterPage;
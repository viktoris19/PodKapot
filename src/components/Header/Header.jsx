import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';
import logoImage from '../../assets/images/logotip.png';

const Header = () => {
  const navigate = useNavigate();
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const user = localStorage.getItem('userEmail');
      setIsAuth(!!user);
    };
    checkAuth();
    window.addEventListener('storage', checkAuth); 
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userCars');
    setIsAuth(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="logo-wrapper" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <img className="logo-image" src={logoImage} alt="Логотип" />
        <div className="logo-text">ПодКапот</div>
      </div>
      <nav className="nav">
        {isAuth ? (
          <>
            <button className="nav-btn" onClick={() => navigate('/profile')}>
              Личный кабинет
            </button>
            <button className="nav-btn logout-btn" onClick={handleLogout}>
              Выйти
            </button>
          </>
        ) : (
          <button className="nav-btn" onClick={() => navigate('/login')}>
            Вход / Регистрация
          </button>
        )}
      </nav>
    </header>
  );
};

export default Header;
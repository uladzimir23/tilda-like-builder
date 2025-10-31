import React from 'react';
import { Link } from 'react-router-dom';
import './Home.scss';

const Home: React.FC = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="container">
          <div className="home-hero__content">
            <h1 className="home-hero__title">
              Sync Agency
              <span className="home-hero__subtitle">Design System</span>
            </h1>
            <p className="home-hero__description">
              Современная система дизайна для создания масштабируемых и адаптивных веб-приложений
            </p>
            <div className="home-hero__actions">
              <Link to="/examples" className="home-hero__button home-hero__button--primary">
                Изучить Design System
              </Link>
              <a href="#features" className="home-hero__button home-hero__button--secondary">
                Возможности
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="home-features">
        <div className="container">
          <h2 className="home-features__title">Возможности системы</h2>
          <div className="grid grid--gap-8 grid--mobile-cols-1 grid--tablet-cols-2 grid--desktop-stretch">
            <div className="feature-card">
              <div className="feature-card__icon">🎨</div>
              <h3 className="feature-card__title">Color System</h3>
              <p className="feature-card__description">
                Полная палитра цветов с CSS переменными и поддержкой темной темы
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-card__icon">📐</div>
              <h3 className="feature-card__title">Typography</h3>
              <p className="feature-card__description">
                Адаптивная типографика с rem/em системой и fluid типами
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-card__icon">🔄</div>
              <h3 className="feature-card__title">Responsive Grid</h3>
              <p className="feature-card__description">
                Современная CSS Grid система с утилитами для любых макетов
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-card__icon">🍎</div>
              <h3 className="feature-card__title">Safari Optimized</h3>
              <p className="feature-card__description">
                Полная оптимизация для Safari на всех устройствах
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-card__icon">⚡</div>
              <h3 className="feature-card__title">Performance</h3>
              <p className="feature-card__description">
                Высокая производительность с современными CSS техниками
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-card__icon">🎯</div>
              <h3 className="feature-card__title">TypeScript</h3>
              <p className="feature-card__description">
                Полная типизация для надежной и масштабируемой разработки
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="home-cta">
        <div className="container">
          <div className="home-cta__content">
            <h2 className="home-cta__title">Готовы начать?</h2>
            <p className="home-cta__description">
              Изучите полную документацию нашей дизайн системы и начните создавать удивительные интерфейсы
            </p>
            <Link to="/examples" className="home-cta__button">
              Перейти к демонстрации
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
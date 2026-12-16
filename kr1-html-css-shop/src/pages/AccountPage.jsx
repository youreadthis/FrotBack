import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, CreditCard, ShieldCheck, UserRound } from 'lucide-react';

const profileKey = 'laybase-profile';

export default function AccountPage({ children }) {
  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(profileKey)) || {};
    } catch {
      return {};
    }
  });
  const [message, setMessage] = useState('');
  const update = (event) => setProfile({ ...profile, [event.target.name]: event.target.value });
  const save = (event) => {
    event.preventDefault();
    try {
      localStorage.setItem(profileKey, JSON.stringify(profile));
      setMessage('Данные сохранены');
    } catch {
      setMessage('Не получилось сохранить данные в браузере');
    }
  };
  return (
    <main className="account page-width">
      <div className="breadcrumbs">
        <Link to="/">Главная</Link>
        <span>/</span>
        <span>Личный кабинет</span>
      </div>
      <div className="account-heading">
        <span className="account-avatar">
          <UserRound size={24} />
        </span>
        <div>
          <span className="eyebrow">ТВОЁ ПРОСТРАНСТВО</span>
          <h1>Личный кабинет</h1>
          <p>Информация хранится только в этом браузере.</p>
        </div>
      </div>
      <div className="account-layout">
        <nav className="account-nav">
          <span>АККАУНТ</span>
          <NavLink to="/account" end>
            <UserRound size={16} />
            Профиль
          </NavLink>
          <NavLink to="/account/payments">
            <CreditCard size={16} />
            Способы оплаты
          </NavLink>
          <a href="#security">
            <ShieldCheck size={16} />
            Безопасность
          </a>
        </nav>
        {children ?? (
          <section className="profile-panel" id="profile">
            <div className="profile-title">
              <div>
                <h2>Личные данные</h2>
                <p>Укажи данные для связи с администрацией серверов.</p>
              </div>
              <span>
                <i /> ЛОКАЛЬНЫЙ ПРОФИЛЬ
              </span>
            </div>
            <form onSubmit={save}>
              <div className="form-row">
                <label>
                  Имя
                  <input
                    name="firstName"
                    value={profile.firstName || ''}
                    onChange={update}
                    placeholder="Например, Алексей"
                    autoComplete="given-name"
                  />
                </label>
                <label>
                  Фамилия
                  <input
                    name="lastName"
                    value={profile.lastName || ''}
                    onChange={update}
                    placeholder="Например, Иванов"
                    autoComplete="family-name"
                  />
                </label>
              </div>
              <label>
                Электронная почта
                <input
                  type="email"
                  name="email"
                  value={profile.email || ''}
                  onChange={update}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>
              <label>
                Игровой никнейм
                <input
                  name="nickname"
                  value={profile.nickname || ''}
                  onChange={update}
                  placeholder="Твой ник в игре"
                />
              </label>
              <div className="form-submit">
                <span>{message}</span>
                <button className="button primary-button">
                  Сохранить данные <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </section>
        )}
      </div>
    </main>
  );
}

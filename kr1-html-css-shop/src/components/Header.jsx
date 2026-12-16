import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Gamepad2, Menu, Moon, Sun, UserRound, X } from 'lucide-react';

export default function Header({ count, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/">
          <span className="brand-mark">
            <Gamepad2 size={20} />
          </span>
          <span>
            lay<span>base</span>
            <i>.</i>
          </span>
        </Link>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          id="main-navigation"
          className={menuOpen ? 'main-nav open' : 'main-nav'}
          aria-label="Основная навигация"
        >
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Главная
          </NavLink>
          <NavLink to="/servers" onClick={() => setMenuOpen(false)}>
            Сервера
          </NavLink>
          <NavLink to="/promotions" onClick={() => setMenuOpen(false)}>
            Акции
          </NavLink>
          <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
            Корзина ({count})
          </NavLink>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
            aria-label="Переключить тему"
          >
            <span>{theme === 'dark' ? <Moon size={14} /> : <Sun size={15} />}</span>
          </button>
          <Link className="profile-link" to="/account" aria-label="Личный кабинет">
            <UserRound size={18} />
            <span>Кабинет</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search, ShieldCheck, X } from 'lucide-react';
import { servers } from '../data.js';
import ServerCard from '../components/ServerCard.jsx';

export default function CatalogPage() {
  const [query, setQuery] = useState('');
  const [game, setGame] = useState('Все игры');
  const filtered = servers.filter(
    (server) =>
      server.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (game === 'Все игры' || server.game === game),
  );
  return (
    <main className="catalog page-width">
      <div className="breadcrumbs">
        <Link to="/">Главная</Link>
        <span>/</span>
        <span>Сервера</span>
      </div>
      <div className="catalog-title">
        <div>
          <span className="eyebrow">ИГРАЙ НА СВОИХ УСЛОВИЯХ</span>
          <h1>
            Выбирай <em>сервер.</em>
          </h1>
          <p>Найди мир, в который захочется возвращаться.</p>
        </div>
        <span className="server-count">
          <b>{String(filtered.length).padStart(2, '0')}</b> СЕРВЕРА
        </span>
      </div>
      <div className="filters">
        <label className="search-field">
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск по названию сервера"
            aria-label="Поиск по названию сервера"
          />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Очистить поиск">
              <X size={16} />
            </button>
          )}
        </label>
        <label className="game-select">
          <select
            value={game}
            onChange={(event) => setGame(event.target.value)}
            aria-label="Фильтр по игре"
          >
            <option>Все игры</option>
            <option>Minecraft</option>
            <option>GTA V</option>
            <option>Rust</option>
          </select>
          <ChevronDown size={16} />
        </label>
      </div>
      {filtered.length ? (
        <div className="server-grid catalog-grid">
          {filtered.map((server, index) => (
            <ServerCard key={server.id} server={server} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <Search size={24} />
          <h2>Серверы не найдены</h2>
          <p>Попробуй изменить запрос или фильтр.</p>
          <button
            className="button outline-button"
            onClick={() => {
              setQuery('');
              setGame('Все игры');
            }}
          >
            Сбросить фильтры
          </button>
        </div>
      )}
      <p className="catalog-note">
        <ShieldCheck size={17} /> Магазины подключены напрямую к администрациям серверов
      </p>
    </main>
  );
}

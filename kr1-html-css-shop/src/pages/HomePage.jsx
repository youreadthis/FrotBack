import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { servers } from '../data.js';
import ServerCard from '../components/ServerCard.jsx';

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-content page-width">
          <div className="hero-copy">
            <span className="eyebrow hero-label">
              <i /> МЕСТО ДЛЯ ТВОЕГО СЛЕДУЮЩЕГО УРОВНЯ
            </span>
            <h1>
              Твоя игра.
              <br />
              Твои <em>правила.</em>
            </h1>
            <p>
              Официальные магазины игровых серверов в одном месте. Найди своё комьюнити и поддержи
              тех, с кем хочется играть.
            </p>
            <div className="hero-actions">
              <Link className="button primary-button" to="/servers">
                Найти сервер <ArrowRight size={17} />
              </Link>
              <a className="text-link" href="#how">
                Как это работает <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="player-note">
              <span className="avatar-stack">
                <i>J</i>
                <i>M</i>
                <i>A</i>
                <i>+</i>
              </span>
              <span>
                <b>12 000+</b> игроков уже с нами
              </span>
            </div>
          </div>
          <span className="hero-side">
            НЕ ПРОСТО ДОНАТ
            <br />
            ВКЛАД В СВОЙ МИР
          </span>
          <span className="hero-number">
            01 <i>/</i> 04
          </span>
        </div>
      </section>
      <section className="stats">
        <div className="page-width stats-grid">
          <div>
            <b>
              48<span>+</span>
            </b>
            <small>проверенных серверов</small>
          </div>
          <div>
            <b>
              12<span>к</span>
            </b>
            <small>игроков в сообществе</small>
          </div>
          <div>
            <b>
              100<span>%</span>
            </b>
            <small>покупки напрямую у сервера</small>
          </div>
          <div className="stats-safe">
            <ShieldCheck size={18} />
            <small>
              Магазины подключены
              <br />
              напрямую к серверам
            </small>
          </div>
        </div>
      </section>
      <section className="featured page-width">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ВЫБИРАЙ СВОЙ МИР</span>
            <h2>С чего начнём?</h2>
          </div>
          <Link className="text-link" to="/servers">
            Все сервера <ArrowRight size={16} />
          </Link>
        </div>
        <div className="server-grid">
          {servers.slice(0, 3).map((server, index) => (
            <ServerCard key={server.id} server={server} index={index} />
          ))}
        </div>
      </section>
      <section className="how" id="how">
        <div className="page-width how-grid">
          <div className="how-intro">
            <span className="eyebrow">ПОДДЕРЖАТЬ ЛЮБИМЫЙ СЕРВЕР</span>
            <h2>
              Пара шагов
              <br />
              до <em>нового уровня.</em>
            </h2>
            <p>Выбери сервер, найди подходящий набор и возвращайся в игру с приятным бонусом.</p>
            <Link className="button dark-button" to="/servers">
              Выбрать сервер <ArrowRight size={16} />
            </Link>
          </div>
          <div className="steps">
            <article>
              <span>01</span>
              <div>
                <h3>Найди своё комьюнити</h3>
                <p>Выбери игру и сервер по стилю, онлайну и атмосфере.</p>
              </div>
              <Search size={18} />
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Выбери то, что нужно</h3>
                <p>Привилегии, внутриигровая валюта и полезные предметы.</p>
              </div>
              <ShoppingBag size={18} />
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Возвращайся в игру</h3>
                <p>Покупка появится в игре после подтверждения платежа.</p>
              </div>
              <Check size={18} />
            </article>
          </div>
        </div>
      </section>
      <section className="closing page-width">
        <span>
          <Sparkles size={17} /> ТВОЯ СЛЕДУЮЩАЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ
        </span>
        <Link to="/servers">
          Исследовать сервера <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}

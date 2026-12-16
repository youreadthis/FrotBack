import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { offers } from '../data.js';

export default function Promotions({ offer, setOffer }) {
  return (
    <main className="page-width deals">
      <span className="eyebrow">LAYBASE / МАГАЗИН</span>
      <h1>Акции</h1>
      <p>Выбери один промокод для всей корзины. Скидки не суммируются.</p>
      <div className="offers">
        {offers.map((deal) => (
          <article key={deal.code}>
            <strong>−{deal.percent}%</strong>
            <h2>{deal.title}</h2>
            <code>{deal.code}</code>
            <Link className="button primary-button" to="/cart" onClick={() => setOffer(deal)}>
              {offer === deal ? 'В корзину' : 'Выбрать промокод'} <ArrowRight size={16} />
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { formatPrice, offers } from '../data.js';

export default function PromoForm({ total, offer, setOffer, discount }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  function apply(event) {
    event.preventDefault();
    const deal = offers.find((item) => item.code === code.trim().toUpperCase());
    if (!deal) return setError('Промокод не найден');
    setOffer(deal);
    setCode('');
    setError('');
  }
  return (
    <section className="promo">
      <Link to="/promotions">Посмотреть акции →</Link>
      <form onSubmit={apply}>
        <input
          aria-label="Промокод"
          placeholder="Промокод"
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            setError('');
          }}
        />
        <button>Применить</button>
      </form>
      {error && <span role="alert">{error}</span>}
      {offer && (
        <div role="status">
          <button
            aria-label="Удалить промокод"
            onClick={() => {
              setOffer(null);
              setError('');
            }}
          >
            <X size={16} />
          </button>
          <b>
            {offer.code} · −{offer.percent}%
          </b>
          <p>
            {total < offer.minimum
              ? 'До скидки осталось ' + formatPrice(offer.minimum - total)
              : 'Скидка ' + formatPrice(discount)}
          </p>
        </div>
      )}
    </section>
  );
}

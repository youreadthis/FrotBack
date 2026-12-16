import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice } from '../data.js';
import PromoForm from './PromoForm.jsx';

export default function Cart({ items, changeItem, offer, setOffer, close, mobile = false }) {
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = offer && total >= offer.minimum ? Math.round(total * offer.percent) / 100 : 0;
  const promo = <PromoForm {...{ total, offer, setOffer, discount }} />;
  return (
    <aside className={`cart ${mobile ? 'cart-mobile' : ''}`}>
      <div className="cart-heading">
        <div>
          <span className="eyebrow">ТВОЯ ПОКУПКА</span>
          <h2>
            Корзина <span>{String(count).padStart(2, '0')}</span>
          </h2>
        </div>
        {mobile && (
          <button className="close-cart" onClick={close} aria-label="Закрыть корзину">
            <X size={19} />
          </button>
        )}
      </div>
      {items.length ? (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.key}>
                <div>
                  <small>{item.server}</small>
                  <b>{item.name}</b>
                  <strong>{formatPrice(item.price)}</strong>
                </div>
                <div className="quantity">
                  <button
                    onClick={() => changeItem(item.key, -1)}
                    aria-label="Уменьшить количество"
                  >
                    <Minus size={12} />
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => changeItem(item.key, 1)} aria-label="Увеличить количество">
                    <Plus size={12} />
                  </button>
                  <button
                    className="remove"
                    onClick={() => changeItem(item.key, 0, true)}
                    aria-label="Удалить товар"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          {promo}
          <div className="cart-total">
            <span>Итого</span>
            <b>{formatPrice(total - discount)}</b>
          </div>
          <button
            className="button primary-button checkout"
            onClick={() => window.alert('Это демонстрационный магазин: оплата пока не подключена.')}
          >
            Перейти к оплате <ArrowRight size={16} />
          </button>
          <small className="secure">
            <ShieldCheck size={14} /> Безопасная оплата сервера
          </small>
        </>
      ) : (
        <>
          <div className="cart-empty">
            <ShoppingBag size={22} />
            <b>Корзина пока пуста</b>
            <p>Добавь товары из магазина сервера.</p>
            <Link className="button primary-button" to="/servers">
              Выбрать сервер
            </Link>
          </div>
          {promo}
        </>
      )}
    </aside>
  );
}

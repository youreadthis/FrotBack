import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Plus, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';
import { formatPrice, servers } from '../data.js';
import Cart from '../components/Cart.jsx';

export default function ServerPage({ cart, setCart, ...controls }) {
  const { serverId } = useParams();
  const [category, setCategory] = useState('Все товары');
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const server = servers.find((item) => item.id === serverId);
  if (!server)
    return (
      <main className="not-found page-width">
        <h1>Сервер не найден</h1>
        <Link className="text-link" to="/servers">
          Вернуться в каталог <ArrowRight size={16} />
        </Link>
      </main>
    );
  const categories = ['Все товары', ...new Set(server.items.map((item) => item.category))];
  const visibleItems =
    category === 'Все товары'
      ? server.items
      : server.items.filter((item) => item.category === category);
  const addItem = (product) => {
    const key = `${server.id}-${product.id}`;
    setCart((current) => {
      const found = current.find((item) => item.key === key);
      return found
        ? current.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...current, { ...product, key, server: server.name, quantity: 1 }];
    });
    setNotice(`${product.name} добавлен в корзину`);
    window.setTimeout(() => setNotice(''), 2200);
  };
  return (
    <main className="server-page">
      <section className="server-banner" style={{ '--banner-image': `url("${server.image}")` }}>
        <div className="banner-overlay" />
        <div className="page-width banner-content">
          <div className="breadcrumbs light-crumbs">
            <Link to="/">Главная</Link>
            <span>/</span>
            <Link to="/servers">Сервера</Link>
            <span>/</span>
            <span>{server.name}</span>
          </div>
          <div className="banner-title">
            <span className="online">
              <i /> Онлайн · {server.players} игроков
            </span>
            <small>
              {server.game} / {server.mode}
            </small>
            <h1>{server.name}</h1>
            <p>{server.description}</p>
          </div>
          <span className="banner-index">SERVER / {server.id.toUpperCase()}</span>
        </div>
      </section>
      <div className="page-width shop-layout">
        <section className="shop-main">
          <div className="shop-heading">
            <div>
              <span className="eyebrow">МАГАЗИН СЕРВЕРА</span>
              <h2>
                Выбери своё <em>усиление.</em>
              </h2>
            </div>
            <button className="mobile-cart-button" onClick={() => setCartOpen(true)}>
              <ShoppingBag size={17} /> Корзина{' '}
              <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
            </button>
          </div>
          <div className="category-tabs" aria-label="Фильтр товаров по категории">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                className={category === item ? 'selected' : ''}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="product-list">
            {visibleItems.map((product, index) => (
              <article
                className="product-row"
                key={product.id}
                style={{ '--delay': `${index * 55}ms` }}
              >
                <span className="product-icon">
                  <Sparkles size={18} />
                </span>
                <div className="product-description">
                  <small>{product.category}</small>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
                <div className="product-buy">
                  <b>{formatPrice(product.price)}</b>
                  <button
                    className="button primary-button add-button"
                    onClick={() => addItem(product)}
                  >
                    <Plus size={15} />
                    <span>В корзину</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="shop-note">
            <ShieldCheck size={17} /> Оплата и выдача товара выполняются администрацией{' '}
            {server.name}.
          </p>
        </section>
        <Cart items={cart} {...controls} />
      </div>
      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <div onClick={(event) => event.stopPropagation()}>
            <Cart items={cart} {...controls} close={() => setCartOpen(false)} mobile />
          </div>
        </div>
      )}
      {notice && (
        <div className="toast">
          <Check size={16} />
          {notice}
        </div>
      )}
    </main>
  );
}

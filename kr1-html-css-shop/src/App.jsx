import React, { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { offers } from './data.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import Promotions from './pages/Promotions.jsx';
import Cart from './components/Cart.jsx';
import ServerPage from './pages/ServerPage.jsx';
import PaymentMethodsPage from './pages/PaymentMethodsPage.jsx';
import AccountPage from './pages/AccountPage.jsx';

const themeKey = 'laybase-theme';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem(themeKey) || 'dark');
  const [cart, setCart] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('laybase-cart'));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [offer, setOffer] = useState(() =>
    offers.find((deal) => deal.code === localStorage.getItem('laybase-code')),
  );
  useEffect(() => {
    localStorage.setItem('laybase-cart', JSON.stringify(cart));
    localStorage.setItem('laybase-code', offer?.code || '');
  }, [cart, offer]);
  const changeItem = (key, amount, remove = false) =>
    setCart((current) =>
      remove
        ? current.filter((item) => item.key !== key)
        : current.map((item) =>
            item.key === key ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item,
          ),
    );
  const controls = { changeItem, offer, setOffer };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.add('theme-changing');
    setTheme(next);
    localStorage.setItem(themeKey, next);
    window.setTimeout(() => document.documentElement.classList.remove('theme-changing'), 650);
  };
  return (
    <>
      <a className="skip-link" href="#main-content">
        Перейти к основному содержимому
      </a>
      <Header
        count={cart.reduce((sum, item) => sum + item.quantity, 0)}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <div id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/servers" element={<CatalogPage />} />
          <Route
            path="/servers/:serverId"
            element={<ServerPage {...controls} cart={cart} setCart={setCart} />}
          />
          <Route path="/promotions" element={<Promotions offer={offer} setOffer={setOffer} />} />
          <Route
            path="/cart"
            element={
              <main className="page-width basket">
                <Cart items={cart} {...controls} />
              </main>
            }
          />
          <Route
            path="/account/payments"
            element={
              <AccountPage>
                <PaymentMethodsPage />
              </AccountPage>
            }
          />
          <Route path="/account" element={<AccountPage />} />
          <Route
            path="*"
            element={
              <main className="not-found page-width">
                <span className="eyebrow">404 / СТРАНИЦА НЕ НАЙДЕНА</span>
                <h1>Кажется, здесь пусто.</h1>
                <Link className="button primary-button" to="/">
                  На главную <ArrowRight size={16} />
                </Link>
              </main>
            }
          />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

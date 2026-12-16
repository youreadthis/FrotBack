import React from 'react';
import { CreditCard } from 'lucide-react';

export default function PaymentMethodsPage() {
  return (
    <section className="profile-panel">
      <div className="profile-title">
        <div>
          <h2>Способы оплаты</h2>
          <p>Здесь появятся твои привязанные карты.</p>
        </div>
        <span>В РАЗРАБОТКЕ</span>
      </div>
      <div className="payment-placeholder">
        <CreditCard size={36} aria-hidden="true" />
        <p>Привязка банковских карт пока недоступна.</p>
        <button type="button" className="button outline-button" disabled>
          Добавить карту
        </button>
      </div>
    </section>
  );
}

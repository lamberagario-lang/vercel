import React from 'react'

export default function App() {
  const handleBuy = () => {
    // Placeholder YooKassa link — замените на реальную ссылку платежа
    const url = 'https://yookassa.ru/pay/your-link-here';
    window.open(url, '_blank');
  };

  return (
    <div className="page">
      <header className="hero">
        <h1>Эскалада Ставрополь</h1>
        <p className="subtitle">Концерт в Rock Bar — Эскалада • Totma • X-Caro</p>
      </header>

      <main className="card">
        <p>📍 <strong>Ставрополь, Rock Bar</strong></p>
        <p>ул. Пирогова 63Б</p>
        <p className="price">🎟 Цена билета: <strong>500 ₽</strong></p>
        <button className="buy" onClick={handleBuy}>Купить билет</button>
      </main>

      <footer className="footer">
        <p>Исполнитель услуг: Ivan Alexandrov, самозанятый.</p>
        <p>Контакт: alexandrov.kl@yandex.ru</p>
        <p>Публичная оферта • Политика конфиденциальности</p>
      </footer>
    </div>
  )
}

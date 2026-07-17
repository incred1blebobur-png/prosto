function App() {
  return (
    <>
      <header className="header">
        <div className="logo">MySite</div>

        <nav>
          <ul className="nav-links">
            <li><a href="#">Главная</a></li>
            <li><a href="#">О нас</a></li>
            <li><a href="#">Услуги</a></li>
            <li><a href="#">Портфолио</a></li>
            <li><a href="#">Контакты</a></li>
          </ul>
        </nav>
      </header>

      <main className="hero">
        <h1>Современные сайты на React</h1>
        <p>
          Красивый, быстрый и адаптивный дизайн для вашего проекта.
        </p>

        <div className="buttons">
          <button className="btn">Начать</button>
          <button className="btn-outline">Подробнее</button>
        </div>
      </main>

      <section className="cards">
        <div className="card">
          <h2>⚡ Быстро</h2>
          <p>Высокая производительность и современный код.</p>
        </div>

        <div className="card">
          <h2>🎨 Красиво</h2>
          <p>Стильный интерфейс с удобной навигацией.</p>
        </div>

        <div className="card">
          <h2>📱 Адаптивно</h2>
          <p>Корректно работает на телефонах и компьютерах.</p>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 MySite. Все права защищены.</p>
      </footer>
    </>
  );
}

export default App;
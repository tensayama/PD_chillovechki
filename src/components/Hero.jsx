import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>
          Видеомонтаж,<br />
          который работает
        </h1>
        <h2 className="hero-brand">КТРЛ Х</h2>
        <p>YouTube • Длинные форматы • Контент под рост канала</p>
        <div className="hero-buttons">
          <a href="#contact" className="btn">Заказать монтаж</a>
          <a href="#portfolio" className="btn">Смотреть работы</a>
        </div>
      </div>

      <div className="hero-image">
        <img src="/Materials/овечка.png" alt="CHILL_OVE4KI" />
      </div>
    </section>
  )
}

export default Hero

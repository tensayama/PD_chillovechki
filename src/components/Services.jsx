import './Services.css'

const services = [
  {
    title: 'Монтаж YouTube',
    description: 'Динамика, ритм и удержание внимания',
  },
  {
    title: 'Цвет и стиль',
    description: 'Чистая картинка и единый визуал',
  },
  {
    title: 'Рост канала',
    description: 'Монтаж, который смотрят до конца',
  },
]

function Services() {
  return (
    <section>
      <h2 className="section-title">Услуги</h2>
      <div className="services">
        {services.map((service) => (
          <div key={service.title} className="service">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services

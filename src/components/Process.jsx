import './Process.css'

const steps = [
  'Ты присылаешь материал',
  'Я делаю монтаж',
  'Вносим правки',
  'Готовое видео',
]

function Process() {
  return (
    <section>
      <h2 className="section-title">Как я работаю</h2>
      <div className="process">
        {steps.map((step, index) => (
          <div key={index} className="step">
            <span>{index + 1}.</span>
            {step}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Process

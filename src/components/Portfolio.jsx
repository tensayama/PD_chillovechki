import './Portfolio.css'

const works = [
  {
    id: 1,
    href: 'https://youtu.be/Bnj-xtyOzg8?si=TysjeO2lE3tKLySV',
    img: '/Materials/козел.jpg',
    alt: 'Работа 1',
  },
  {
    id: 2,
    href: 'https://youtu.be/-G4f5sfVckM?si=HW9U5VlnQaBk0JKN',
    img: '/Materials/груст.png',
    alt: 'Работа 2',
  },
  {
    id: 3,
    href: 'https://youtu.be/VO1lecdHb0Q?si=m-0BCKdZyIGVP4M4',
    img: '/Materials/хсп.jpg',
    alt: 'Работа 3',
  },
  {
    id: 4,
    href: 'https://youtu.be/5xcU1ji51kg?si=9AEY67YStxcxnxNC',
    img: '/Materials/ввниз.png',
    alt: 'Работа 4',
  },
]

function Portfolio() {
  return (
    <section id="portfolio">
      <h2 className="section-title">Портфолио</h2>
      <div className="portfolio-grid">
        {works.map((work) => (
          <a
            key={work.id}
            href={work.href}
            target="_blank"
            rel="noopener noreferrer"
            className="video-card"
          >
            <img src={work.img} alt={work.alt} />
          </a>
        ))}
      </div>
    </section>
  )
}

export default Portfolio

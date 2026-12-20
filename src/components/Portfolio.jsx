import { useEffect, useState } from 'react'
import './Portfolio.css'

const API_URL = import.meta.env.VITE_API_URL || ''

function Portfolio() {
  const [videos, setVideos] = useState([])
  const [status, setStatus] = useState('loading')
  const [errorText, setErrorText] = useState('')

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const res = await fetch(`${API_URL}/api/videos`)
        const data = await res.json()

        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Не удалось загрузить видео')
        }

        if (!cancelled) {
          setVideos(data.videos || [])
          setStatus('success')
        }
      } catch (err) {
        if (!cancelled) {
          setStatus('error')
          setErrorText(err.message || 'Ошибка загрузки портфолио')
        }
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section id="portfolio">
      <h2 className="section-title">Портфолио</h2>

      {status === 'loading' && (
        <p className="portfolio-status">Загрузка видео...</p>
      )}

      {status === 'error' && (
        <p className="portfolio-status portfolio-error">{errorText}</p>
      )}

      {status === 'success' && videos.length === 0 && (
        <p className="portfolio-status">Пока нет видео</p>
      )}

      {status === 'success' && videos.length > 0 && (
        <div className="portfolio-grid">
          {videos.map((video) => (
            <a
              key={video.id}
              href={video.href}
              target="_blank"
              rel="noopener noreferrer"
              className="video-card"
              title={video.title}
            >
              <div className="video-thumb">
                <img src={video.img} alt={video.title} loading="lazy" />
              </div>
              <p className="video-title">{video.title}</p>
            </a>
          ))}
        </div>
      )}
    </section>
  )
}

export default Portfolio

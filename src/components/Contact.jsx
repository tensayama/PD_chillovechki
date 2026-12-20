import { useState } from 'react'
import './Contact.css'

// На Vercel API на том же домене. Локально без api — можно оставить пустым и тестировать после деплоя,
// либо поднять server/ для локальных тестов.
const API_URL = import.meta.env.VITE_API_URL || ''

function Contact() {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle')
  const [errorText, setErrorText] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    setErrorText('')

    try {
      const res = await fetch(`${API_URL}/api/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, contact, message }),
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Ошибка отправки')
      }

      setStatus('success')
      setName('')
      setContact('')
      setMessage('')
    } catch (err) {
      setStatus('error')
      setErrorText(err.message || 'Не удалось отправить заявку')
    }
  }

  return (
    <section id="contact">
      <div className="contact">
        <h2 className="section-title">Связаться</h2>

        <form className="order-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={status === 'loading'}
          />
          <input
            type="text"
            placeholder="Telegram / телефон"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
            disabled={status === 'loading'}
          />
          <textarea
            placeholder="Описание задачи (необязательно)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            disabled={status === 'loading'}
          />
          <button type="submit" className="btn contact-btn" disabled={status === 'loading'}>
            {status === 'loading' ? 'Отправка...' : 'Отправить заявку'}
          </button>

          {status === 'success' && (
            <p className="form-success">Заявка отправлена. Я свяжусь с тобой.</p>
          )}
          {status === 'error' && (
            <p className="form-error">{errorText}</p>
          )}
        </form>

        <div className="contact-links">
          <a
            href="https://t.me/tnsy4m"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            Telegram: @tnsy4m
          </a>
          <a
            href="https://www.youtube.com/@CHILL_OVE4KI"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            Youtube: @CHILL_OVE4KI
          </a>
          <a
            href="https://www.tiktok.com/@chill_ove4ki"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            TikTok: @chill_ove4ki
          </a>
          <a href="mailto:vilanger321@gmail.com" className="contact-item">
            Email: vilanger321@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact

import { useState } from 'react'
import './Contact.css'

const API_URL = import.meta.env.VITE_API_URL || ''


const NAME_RE = /^[A-Za-zА-Яа-яЁё\s\-]+$/

const PHONE_RE = /^(?:\+7|8)\d{10}$/

const TG_RE = /^@[A-Za-z0-9_]{5,32}$/

function validateName(value) {
  const v = value.trim()
  if (!v) return 'Укажите имя'
  if (v.length < 2) return 'Имя слишком короткое'
  if (!NAME_RE.test(v)) return 'Только буквы (русские или латинские), без цифр'
  return ''
}

function validateContact(value) {
  const v = value.trim()
  if (!v) return 'Укажите Telegram или телефон'

  if (v.startsWith('@')) {
    if (!TG_RE.test(v)) {
      return 'Telegram: @ник, например @username'
    }
    return ''
  }

  const digits = v.replace(/[\s\-\(\)]/g, '')
  if (PHONE_RE.test(digits)) {
    return ''
  }

  return 'Телефон: +7XXXXXXXXXX или 8XXXXXXXXXX, либо Telegram: @username'
}

function Contact() {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle')
  const [errorText, setErrorText] = useState('')
  const [nameError, setNameError] = useState('')
  const [contactError, setContactError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    const nErr = validateName(name)
    const cErr = validateContact(contact)
    setNameError(nErr)
    setContactError(cErr)

    if (nErr || cErr) {
      setStatus('idle')
      return
    }

    setStatus('loading')
    setErrorText('')

    try {
      const res = await fetch(`${API_URL}/api/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          message: message.trim(),
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Ошибка отправки')
      }

      setStatus('success')
      setName('')
      setContact('')
      setMessage('')
      setNameError('')
      setContactError('')
    } catch (err) {
      setStatus('error')
      setErrorText(err.message || 'Не удалось отправить заявку')
    }
  }

  return (
    <section id="contact">
      <div className="contact">
        <h2 className="section-title">Связаться</h2>

        <form className="order-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <input
              type="text"
              placeholder="Имя"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (nameError) setNameError('')
              }}
              onBlur={() => setNameError(validateName(name))}
              disabled={status === 'loading'}
              autoComplete="name"
            />
            <span className="field-hint">Например: Иван или Ivan</span>
            {nameError && <span className="field-error">{nameError}</span>}
          </div>

          <div className="field">
            <input
              type="text"
              placeholder="Telegram или телефон"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value)
                if (contactError) setContactError('')
              }}
              onBlur={() => setContactError(validateContact(contact))}
              disabled={status === 'loading'}
              autoComplete="tel"
            />
            <span className="field-hint">
              Например: @username или +79XXXXXXXXX
            </span>
            {contactError && <span className="field-error">{contactError}</span>}
          </div>

          <div className="field">
            <textarea
              placeholder="Описание задачи (необязательно)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              disabled={status === 'loading'}
            />
          </div>

          <button
            type="submit"
            className="btn contact-btn"
            disabled={status === 'loading'}
          >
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
            href="https://t.me/tnsy4me"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            Telegram: @tnsy4me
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

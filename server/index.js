import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'CHILL_OVE4KI API works' })
})

app.post('/api/order', async (req, res) => {
  try {
    const { name, contact, message } = req.body

    if (!name || !contact) {
      return res.status(400).json({
        ok: false,
        error: 'Укажите имя и контакт',
      })
    }

    if (!TELEGRAM_TOKEN || !TELEGRAM_CHAT_ID) {
      console.error('TELEGRAM_TOKEN or TELEGRAM_CHAT_ID is missing')
      return res.status(500).json({
        ok: false,
        error: 'Сервер не настроен',
      })
    }

    const text = [
      '🎬 Новая заявка на монтаж',
      '',
      `👤 Имя: ${name}`,
      `📱 Контакт: ${contact}`,
      message ? `💬 Сообщение: ${message}` : null,
      '',
      `🕐 ${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}`,
    ]
      .filter(Boolean)
      .join('\n')

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`

    const tgResponse = await fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text,
      }),
    })

    const tgData = await tgResponse.json()

    if (!tgData.ok) {
      console.error('Telegram error:', tgData)
      return res.status(500).json({
        ok: false,
        error: 'Не удалось отправить заявку',
      })
    }

    res.json({ ok: true, message: 'Заявка отправлена' })
  } catch (err) {
    console.error(err)
    res.status(500).json({
      ok: false,
      error: 'Ошибка сервера',
    })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

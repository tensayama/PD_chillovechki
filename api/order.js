export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  try {
    const { name, contact, message } = req.body || {}

    if (!name || !contact) {
      return res.status(400).json({
        ok: false,
        error: 'Укажите имя и контакт',
      })
    }

    const token = process.env.TELEGRAM_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    if (!token || !chatId) {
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

    const tgResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      }
    )

    const tgData = await tgResponse.json()

    if (!tgData.ok) {
      console.error('Telegram error:', tgData)
      return res.status(500).json({
        ok: false,
        error: 'Не удалось отправить заявку',
      })
    }

    return res.status(200).json({ ok: true, message: 'Заявка отправлена' })
  } catch (err) {
    console.error(err)
    return res.status(500).json({
      ok: false,
      error: 'Ошибка сервера',
    })
  }
}

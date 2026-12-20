const CHANNEL_HANDLE = 'CHILL_OVE4KI'
const MAX_RESULTS = 6

async function getChannelId(apiKey) {
  const url =
    `https://www.googleapis.com/youtube/v3/channels` +
    `?part=id&forHandle=${CHANNEL_HANDLE}&key=${apiKey}`

  const res = await fetch(url)
  const data = await res.json()

  if (!res.ok) {
    throw new Error(data?.error?.message || 'YouTube channels error')
  }

  const id = data?.items?.[0]?.id
  if (!id) {
    throw new Error('Channel not found')
  }

  return id
}

async function getUploadsPlaylistId(apiKey, channelId) {
  const url =
    `https://www.googleapis.com/youtube/v3/channels` +
    `?part=contentDetails&id=${channelId}&key=${apiKey}`

  const res = await fetch(url)
  const data = await res.json()

  if (!res.ok) {
    throw new Error(data?.error?.message || 'YouTube contentDetails error')
  }

  const playlistId =
    data?.items?.[0]?.contentDetails?.relatedPlaylists?.uploads

  if (!playlistId) {
    throw new Error('Uploads playlist not found')
  }

  return playlistId
}

async function getLatestVideos(apiKey, playlistId) {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems` +
    `?part=snippet&playlistId=${playlistId}` +
    `&maxResults=${MAX_RESULTS}&key=${apiKey}`

  const res = await fetch(url)
  const data = await res.json()

  if (!res.ok) {
    throw new Error(data?.error?.message || 'YouTube playlistItems error')
  }

  const items = data?.items || []

  return items
    .map((item) => {
      const sn = item.snippet
      const videoId = sn?.resourceId?.videoId
      if (!videoId) return null

      const thumbs = sn.thumbnails || {}
      const thumb =
        thumbs.maxres?.url ||
        thumbs.standard?.url ||
        thumbs.high?.url ||
        thumbs.medium?.url ||
        thumbs.default?.url ||
        ''

      return {
        id: videoId,
        title: sn.title || '',
        href: `https://www.youtube.com/watch?v=${videoId}`,
        img: thumb,
        publishedAt: sn.publishedAt || '',
      }
    })
    .filter(Boolean)
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  try {
    const apiKey = process.env.YOUTUBE_API_KEY

    if (!apiKey) {
      return res.status(500).json({
        ok: false,
        error: 'YOUTUBE_API_KEY is not configured',
      })
    }

    const channelId = await getChannelId(apiKey)
    const playlistId = await getUploadsPlaylistId(apiKey, channelId)
    const videos = await getLatestVideos(apiKey, playlistId)

    return res.status(200).json({
      ok: true,
      videos,
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({
      ok: false,
      error: err.message || 'Failed to fetch videos',
    })
  }
}

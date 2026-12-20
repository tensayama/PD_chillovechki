const CHANNEL_HANDLE = 'CHILL_OVE4KI'
const TARGET_COUNT = 6
const FETCH_COUNT = 30 

function parseDurationSec(iso) {
  if (!iso || typeof iso !== 'string') return 0
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!m) return 0
  const h = Number(m[1] || 0)
  const min = Number(m[2] || 0)
  const s = Number(m[3] || 0)
  return h * 3600 + min * 60 + s
}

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
  if (!id) throw new Error('Channel not found')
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

  if (!playlistId) throw new Error('Uploads playlist not found')
  return playlistId
}

async function getPlaylistVideoIds(apiKey, playlistId) {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems` +
    `?part=contentDetails&playlistId=${playlistId}` +
    `&maxResults=${FETCH_COUNT}&key=${apiKey}`

  const res = await fetch(url)
  const data = await res.json()

  if (!res.ok) {
    throw new Error(data?.error?.message || 'YouTube playlistItems error')
  }

  return (data?.items || [])
    .map((item) => item?.contentDetails?.videoId)
    .filter(Boolean)
}

async function getVideosDetails(apiKey, videoIds) {
  if (!videoIds.length) return []

  // liveStreamingDetails — чтобы отсечь стримы (в т.ч. уже завершённые)
  const url =
    `https://www.googleapis.com/youtube/v3/videos` +
    `?part=snippet,contentDetails,liveStreamingDetails` +
    `&id=${videoIds.join(',')}&key=${apiKey}`

  const res = await fetch(url)
  const data = await res.json()

  if (!res.ok) {
    throw new Error(data?.error?.message || 'YouTube videos error')
  }

  return data?.items || []
}

function isShort(video) {
  const durationSec = parseDurationSec(video?.contentDetails?.duration)
  if (durationSec > 0 && durationSec <= 60) return true

  const title = (video?.snippet?.title || '').toLowerCase()
  if (title.includes('#shorts') || title.includes('#short')) return true

  return false
}

function isStream(video) {
 
  const broadcast = video?.snippet?.liveBroadcastContent
  if (broadcast && broadcast !== 'none') return true

  if (video?.liveStreamingDetails) return true

  return false
}

function mapVideo(video) {
  const sn = video.snippet || {}
  const videoId = video.id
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
    durationSec: parseDurationSec(video?.contentDetails?.duration),
  }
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
    const ids = await getPlaylistVideoIds(apiKey, playlistId)
    const details = await getVideosDetails(apiKey, ids)

    const videos = details
      .filter((v) => !isShort(v) && !isStream(v))
      .map(mapVideo)
      .slice(0, TARGET_COUNT)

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

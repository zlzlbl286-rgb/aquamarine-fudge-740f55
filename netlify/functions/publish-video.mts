import type { Context } from '@netlify/functions'

export default async (req: Request, context: Context) => {
  const token = context.cookies.get('tt_access')
  if (!token) return new Response('Não conectado.', { status: 401 })

  const input = await req.json().catch(() => ({}))
  if (!input.video_url) return new Response('video_url obrigatório', { status: 400 })

  const payload = {
    post_info: {
      title: input.title || '',
      privacy_level: input.privacy_level || 'SELF_ONLY',
      disable_comment: !!input.disable_comment,
      disable_duet: !!input.disable_duet,
      disable_stitch: false,
    },
    source_info: {
      source: 'PULL_FROM_URL',
      video_url: input.video_url,
    },
  }

  const r = await fetch('https://open.tiktokapis.com/v2/post/publish/video/init/', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify(payload),
  })
  return new Response(await r.text(), { status: r.status, headers: { 'Content-Type': 'application/json' } })
}

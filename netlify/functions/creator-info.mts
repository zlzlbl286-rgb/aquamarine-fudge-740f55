import type { Context } from '@netlify/functions'

export default async (req: Request, context: Context) => {
  const token = context.cookies.get('tt_access')
  if (!token) return new Response('Não conectado.', { status: 401 })

  const r = await fetch('https://open.tiktokapis.com/v2/post/publish/creator_info/query/', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=UTF-8',
    },
  })
  return new Response(await r.text(), { status: r.status, headers: { 'Content-Type': 'application/json' } })
}

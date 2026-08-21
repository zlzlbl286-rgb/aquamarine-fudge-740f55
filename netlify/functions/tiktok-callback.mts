import type { Context } from '@netlify/functions'

export default async (req: Request, context: Context) => {
  const url = new URL(req.url)
  const code = url.searchParams.get('code')
  const state = url.searchParams.get('state')
  const error = url.searchParams.get('error')
  const errorDescription = url.searchParams.get('error_description')

  if (error) {
    return new Response(`TikTok: ${error} ${errorDescription || ''}`, { status: 400 })
  }

  const expected = context.cookies.get('tt_state')
  if (!state || !expected || state !== expected) {
    return new Response('Falha de segurança: state inválido.', { status: 400 })
  }

  const body = new URLSearchParams({
    client_key: Netlify.env.get('TIKTOK_CLIENT_KEY') || '',
    client_secret: Netlify.env.get('TIKTOK_CLIENT_SECRET') || '',
    code: code || '',
    grant_type: 'authorization_code',
    redirect_uri: Netlify.env.get('TIKTOK_REDIRECT_URI') || '',
  })

  const r = await fetch('https://open.tiktokapis.com/v2/oauth/token/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  })
  const data = await r.json()
  if (!r.ok || !data.access_token) {
    return new Response(JSON.stringify(data), { status: 400, headers: { 'Content-Type': 'application/json' } })
  }

  // Demo only: production should use encrypted/session storage instead of a raw token cookie.
  context.cookies.set({
    name: 'tt_access',
    value: data.access_token,
    path: '/',
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
    maxAge: data.expires_in || 86400,
  })

  return new Response(null, { status: 302, headers: { Location: '/conectar.html?connected=1' } })
}

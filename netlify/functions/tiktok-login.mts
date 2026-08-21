import type { Context } from '@netlify/functions'
import { randomBytes } from 'node:crypto'

export default async (req: Request, context: Context) => {
  const clientKey = Netlify.env.get('TIKTOK_CLIENT_KEY')
  const redirectUri = Netlify.env.get('TIKTOK_REDIRECT_URI')
  if (!clientKey || !redirectUri) {
    return new Response('Configure TIKTOK_CLIENT_KEY e TIKTOK_REDIRECT_URI no Netlify.', { status: 500 })
  }

  const state = randomBytes(20).toString('hex')
  const url = new URL('https://www.tiktok.com/v2/auth/authorize/')
  url.searchParams.set('client_key', clientKey)
  url.searchParams.set('scope', 'user.info.basic,video.publish')
  url.searchParams.set('response_type', 'code')
  url.searchParams.set('redirect_uri', redirectUri)
  url.searchParams.set('state', state)

  context.cookies.set({
    name: 'tt_state',
    value: state,
    path: '/',
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
    maxAge: 600,
  })

  return new Response(null, { status: 302, headers: { Location: url.toString() } })
}

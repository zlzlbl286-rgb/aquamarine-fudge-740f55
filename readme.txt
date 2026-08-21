CONTENTGOLLL — SITE PARA NETLIFY

Arquivos:
- index.html
- conectar.html (fluxo de login e publicação via TikTok)
- terms.html
- privacy.html
- style.css
- netlify/functions/ (tiktok-login, tiktok-callback, creator-info, publish-video)

COMO PUBLICAR NO NETLIFY
1. Faça deploy deste repositório/pasta no Netlify.
2. O Netlify fornecerá um endereço semelhante a:
   https://seu-site.netlify.app

Depois, no TikTok for Developers, use:
Terms of Service URL:
https://SEU-SITE.netlify.app/terms.html

Privacy Policy URL:
https://SEU-SITE.netlify.app/privacy.html

CONECTAR TIKTOK (login + publicação)
No TikTok for Developers:
- Adicione Login Kit e Content Posting API, ative Direct Post.
- Solicite/ative os scopes user.info.basic e video.publish.
- Cadastre exatamente a Redirect URI:
  https://SEU-SITE.netlify.app/.netlify/functions/tiktok-callback

No Netlify > Site configuration > Environment variables, defina:
- TIKTOK_CLIENT_KEY = sua Client Key
- TIKTOK_CLIENT_SECRET = seu Client Secret
- TIKTOK_REDIRECT_URI = https://SEU-SITE.netlify.app/.netlify/functions/tiktok-callback

Depois de configurar as variáveis, faça um novo deploy e abra /conectar.html para testar
"Continuar com TikTok".

IMPORTANTE:
- Antes de enviar o aplicativo para análise, adicione um meio de contato real ao site.
- Não exponha Client Secret, access tokens ou outras credenciais no HTML.
- Para PULL_FROM_URL, o arquivo MP4 deve estar hospedado em domínio/URL prefix verificado no TikTok.
- O token de acesso é guardado em cookie httpOnly apenas para fins de demonstração; em produção,
  substitua por armazenamento de sessão seguro.
- Ajuste o texto conforme o funcionamento real do serviço antes da submissão.

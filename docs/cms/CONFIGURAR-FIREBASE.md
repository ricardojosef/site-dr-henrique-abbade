# Painel /wp-admin — guia de configuração

O painel em `/wp-admin/` reproduz o WordPress 7.0 de um site feito em código (tema próprio "Dr Henrique Abbade", sem Elementor) e permite que qualquer pessoa siga o passo a passo padrão para inserir tags de rastreamento (Google Analytics, Google Ads, Google Tag Manager, Meta Pixel etc.). As tags salvas no painel são inseridas automaticamente em `index.html` e `index2.html` pelo arquivo `assets/js/cms-tags.js`.

**Acesso:** `https://SEU-DOMINIO/wp-admin/` (ou `/wp-login.php`, que redireciona para lá)
**Usuários (administradores):**
- `deckerdigital@gmail.com` (ou `deckerdigital`)
- `sitedrhenriqueabbade@gmail.com` (ou `sitedrhenriqueabbade`) — autor das páginas e posts do site

## Onde a pessoa pode colar a tag (todos funcionam)

| Caminho no painel | Onde o código entra no site |
|---|---|
| Plugins > Adicionar novo plugin > aba **Destaque** > WPCode > Instalar agora > Ativar > Code Snippets > Cabeçalho e rodapé (a pesquisa de plugins mostra o erro de conexão do WordPress.org de propósito) | Campos Cabeçalho (`<head>`), Corpo (logo após `<body>`) e Rodapé (antes de `</body>`) |
| Site Kit (já instalado e ativo no menu lateral) > Painel | IDs `G-`, `AW-` e `GTM-` (gera o gtag.js / GTM). O login com a conta Google foi trocado por campos de ID |
| Snippets (Code Snippets) > Adicionar novo > aba HTML | `<head>`, início do `<body>` ou rodapé |
| Aparência > Editor de arquivo de tema > `header.php` / `footer.php` | Linhas coladas antes de `</head>` vão para o `<head>`; depois de `<body>`, para o início do body; em `footer.php`, para antes de `</body>` |

Tudo o que é salvo fica registrado em **Ferramentas > Histórico de códigos**, com data, usuário e o código completo. A mesma tela mostra o código ativo no site agora e permite exportar tudo em JSON. Use essa tela se quiser fixar uma tag diretamente no HTML.

> Limitação: as tags são inseridas por JavaScript quando a página carrega. Google Analytics, Google Ads, Tag Manager e Meta Pixel funcionam normalmente. A **verificação de propriedade por meta tag** (Search Console, Meta Business) pode exigir a tag no HTML estático; nesse caso, copie-a do Histórico e cole manualmente no `<head>` de `index.html` e `index2.html`.

## Modo local x modo Firebase

Sem configuração, o painel roda em **modo local**: tudo fica salvo no navegador de quem usou o painel. Serve para testar, mas as tags **não aparecem para outros visitantes**. Para valer para todos, configure o Firebase (gratuito no plano Spark):

1. Acesse https://console.firebase.google.com e crie um projeto (o Google Analytics do projeto pode ficar desativado).
2. **Authentication** > Começar > aba *Método de login* > ative **E-mail/senha**.
3. **Authentication** > aba *Usuários* > **Adicionar usuário** duas vezes: `deckerdigital@gmail.com` e `sitedrhenriqueabbade@gmail.com`, cada um com sua senha de acesso ao painel.
4. **Firestore Database** > Criar banco de dados > modo de produção > escolha a região `southamerica-east1 (São Paulo)`.
5. Firestore > aba **Regras** > cole o conteúdo do arquivo `firestore.rules` (na raiz deste projeto) > **Publicar**.
6. Configurações do projeto (engrenagem) > *Seus apps* > ícone **`</>`** (Web) > registre o app (sem Hosting) e copie o objeto `firebaseConfig`.
7. Abra `assets/js/cms-config.js` e troque `firebase: null` pelos dados copiados:
   ```js
   firebase: {
     apiKey: "AIza...",
     authDomain: "seu-projeto.firebaseapp.com",
     projectId: "seu-projeto",
     appId: "1:123:web:abc"
   },
   ```
8. Authentication > Configurações > **Domínios autorizados** > adicione o domínio do site.
9. Publique o site. Acesse `/wp-admin/`, entre e salve qualquer código para testar.

Para trocar a senha: Firebase > Authentication > Usuários > menu do usuário > *Redefinir senha* (ou use "Perdeu a senha?" na tela de login, que envia o e-mail pelo Firebase).

## Segurança

- A senha não aparece em nenhum arquivo. No modo Firebase ela fica só no Firebase Authentication; no modo local, o código guarda apenas um hash SHA-256.
- Tentativas de login erradas não são gravadas em lugar nenhum.
- As regras do Firestore permitem leitura pública só do documento com as tags (`cms/public`); o restante exige o login de um dos dois administradores.
- O painel tem `noindex`, para não aparecer no Google.

## Arquivos

- `wp-admin/` — painel (CSS, fontes e imagens do núcleo do WordPress 7.0.9, licença GPLv2+, e o código do painel em `wp-admin/js/`).
- `wp-login.php/` — atalho que redireciona para `/wp-admin/`.
- `assets/js/cms-config.js` — configuração do Firebase e nome do site.
- `assets/js/cms-tags.js` — insere as tags no site público.
- `firestore.rules` — regras de segurança do Firestore.

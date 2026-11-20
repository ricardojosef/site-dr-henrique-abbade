/*
 * Configuração do painel (wp-admin) e do carregador de tags do site.
 *
 * MODO LOCAL (padrão, firebase: null)
 *   Tudo fica salvo no navegador (localStorage). Serve para testar o painel,
 *   mas as tags salvas só aparecem no site para quem usou aquele mesmo navegador.
 *
 * MODO FIREBASE (produção)
 *   Preencha "firebase" com os dados do app Web do seu projeto Firebase
 *   (Console do Firebase > Configurações do projeto > Seus apps > Config).
 *   Veja o passo a passo em docs/cms/CONFIGURAR-FIREBASE.md
 */
window.CMS_CONFIG = {
  firebase: {
  // Exemplo:
apiKey: "AIzaSyBQgGqVShDUCGI5-tEhs296-lY-QLoXYmc",
  authDomain: "sitehenrique-4d521.firebaseapp.com",
  projectId: "sitehenrique-4d521",
  storageBucket: "sitehenrique-4d521.firebasestorage.app",
  messagingSenderId: "1071950461334",
  appId: "1:1071950461334:web:60987afa0b29bcf67985b7"
   },

  // Nome exibido na barra do painel e na tela de login
  siteName: "Dr Henrique Abbade – Ortopedista",
  // Endereço do site (usado em "Visitar site")
  siteUrl: "../"
};

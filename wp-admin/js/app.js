// Inicialização e roteamento do painel (rotas no formato #arquivo.php?parametros)
import { store } from "./store.js";
import { telaLogin, montarPainel, ligarPainel, ligarAvisos } from "./chrome.js";
import * as P from "./pages.js";
import * as C from "./pages-codigo.js";
import * as CFG from "./pages-config.js";
import * as PL from "./pages-plugins.js";
import { paginaMidia } from "./pages-midia.js";

let avisoPendente = "";
let focoPendente = "";
let semAtrasoPendente = false;
let carregando = null;

// Atraso de carregamento entre telas, como um recarregamento de página do WordPress:
// a tela atual continua visível (com cursor de espera) até a próxima aparecer.
const atraso = () => 450 + Math.round(Math.random() * 650);
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function navegar() {
  const semAtraso = semAtrasoPendente;
  semAtrasoPendente = false;
  if (semAtraso || !document.getElementById("wpwrap")) return renderizar();
  const minha = (carregando = Symbol());
  document.documentElement.classList.add("cms-carregando");
  await espera(atraso());
  if (minha !== carregando) return; // outra navegação começou enquanto esta esperava
  document.documentElement.classList.remove("cms-carregando");
  return renderizar();
}

function rotaAtual() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, "")) || "index.php";
  const [path, qs] = h.split("?");
  return { path: path || "index.php", q: new URLSearchParams(qs || ""), href: h };
}

function ir(href, aviso, opts = {}) {
  avisoPendente = aviso || "";
  focoPendente = opts.manterFoco || "";
  // A busca de plugins é feita por AJAX no WordPress: não recarrega a página
  semAtrasoPendente = !!opts.manterFoco;
  const alvo = `#${href}`;
  if (location.hash === alvo || (!location.hash && href === "index.php")) navegar();
  else location.hash = alvo;
}

function escolherPagina(rota, ctx) {
  const { path, q } = rota;
  const page = q.get("page");
  const tipo = q.get("post_type");
  const ativo = (s) => !!(store.state.plugins[s] && store.state.plugins[s].active);

  if (path === "admin.php" || path === "tools.php" || path === "options-general.php") {
    if (page === "historico-codigos") return P.paginaHistorico(ctx);
    if (page && page.startsWith("wpcode") && ativo("insert-headers-and-footers")) {
      return page === "wpcode-headers-footers" ? C.paginaWpcodeCabecalhoRodape(ctx) : C.paginaWpcodeOutras(ctx);
    }
    if (page && page.startsWith("googlesitekit") && ativo("google-site-kit")) return C.paginaSiteKit(ctx);
    if (page === "snippets" && ativo("code-snippets")) return C.paginaSnippetsLista(ctx);
    if ((page === "add-snippet" || page === "edit-snippet") && ativo("code-snippets")) return C.paginaSnippetEditar(ctx);
    if (page === "import-code-snippets" && ativo("code-snippets")) return PL.paginaSnippetsImportar(ctx);
    if (page === "snippets-settings" && ativo("code-snippets")) return PL.paginaSnippetsConfig(ctx);
    if (page && page.startsWith("rank-math") && ativo("seo-by-rank-math")) return PL.paginaRankMath(ctx);
    if (page === "updraftplus" && ativo("updraftplus")) return PL.paginaUpdraft(ctx);
    if (page && page.startsWith("litespeed") && ativo("litespeed-cache")) return PL.paginaLiteSpeed(ctx);
    if (page) return P.paginaGenerica(ctx, `${path}?page=${page}`);
    if (path === "tools.php") return P.paginaFerramentas(ctx);
    if (path === "options-general.php") return P.paginaConfigGeral(ctx);
  }
  if (path === "post.php") return P.paginaEditarPost(ctx);
  const mapa = {
    "index.php": P.paginaPainel,
    "update-core.php": P.paginaAtualizacoes,
    "edit.php": P.paginaListaPosts,
    "post-new.php": P.paginaEditarPost,
    "upload.php": paginaMidia,
    "options-writing.php": CFG.paginaEscrita,
    "options-reading.php": CFG.paginaLeitura,
    "options-discussion.php": CFG.paginaDiscussao,
    "options-media.php": CFG.paginaConfigMidia,
    "options-permalink.php": CFG.paginaLinksPermanentes,
    "options-privacy.php": CFG.paginaPrivacidade,
    "edit-comments.php": P.paginaComentarios,
    "themes.php": P.paginaTemas,
    "theme-editor.php": C.paginaEditorTema,
    "plugins.php": C.paginaPlugins,
    "plugin-install.php": C.paginaInstalarPlugins,
    "users.php": P.paginaUsuarios,
    "profile.php": P.paginaPerfil,
    "user-edit.php": P.paginaPerfil,
    "about.php": P.paginaSobre
  };
  if (mapa[path]) return mapa[path](ctx);
  return P.paginaGenerica(ctx, path);
}

function alternarCss(contexto) {
  document.querySelectorAll("link[data-css]").forEach((l) => {
    const d = l.dataset.css;
    l.disabled = !(d === "ambos" || d === contexto);
  });
  document.documentElement.classList.toggle("wp-toolbar", contexto === "admin");
}

async function renderizar() {
  if (!store.usuario) {
    mostrarLogin();
    return;
  }
  alternarCss("admin");
  const rota = rotaAtual();
  if (rota.path === "sair") return sair();
  const ctx = { rota, q: rota.q, ir, aviso: avisoPendente, rotaAtual: rota.href };
  avisoPendente = "";
  let pagina;
  try {
    pagina = escolherPagina(rota, ctx);
  } catch (e) {
    console.error(e);
    pagina = { titulo: "Erro", html: `<div class="wrap"><h1>Erro</h1><div class="notice notice-error"><p>Ocorreu um erro crítico nesta tela.</p></div></div>` };
  }
  montarPainel(rota, pagina);
  ligarPainel({ aoSair: sair });
  const raiz = document.getElementById("wpbody-content");
  if (pagina.init) await pagina.init(raiz);
  ligarAvisos(raiz);
  if (focoPendente) {
    const f = raiz.querySelector(focoPendente);
    if (f) { f.focus(); const v = f.value; f.value = ""; f.value = v; }
    focoPendente = "";
  } else {
    window.scrollTo(0, 0);
  }
}

function mostrarLogin(extra = {}) {
  alternarCss("login");
  telaLogin({
    ...extra,
    aoEntrar: async (u, p, lembrar) => {
      document.documentElement.classList.add("cms-carregando");
      const [r] = await Promise.all([store.entrar(u, p, lembrar), espera(atraso() + 300)]);
      document.documentElement.classList.remove("cms-carregando");
      if (r.ok) {
        if (!location.hash || location.hash === "#sair") history.replaceState(null, "", "#index.php");
        renderizar();
      }
      return r;
    },
    aoRecuperar: async (u) => {
      if (!u.trim()) return { erro: "<strong>Erro:</strong> digite um nome de usuário ou endereço de e-mail." };
      if (store.modo === "firebase") {
        try {
          const email = u.includes("@") ? u.trim() : "deckerdigital@gmail.com";
          await store.fb.A.sendPasswordResetEmail(store.fb.auth, email);
          return { ok: true, mensagem: "Verifique seu e-mail para obter o link de confirmação e, depois, acesse a página de login." };
        } catch (e) { /* cai no erro padrão abaixo */ }
      }
      return { erro: "<strong>Erro:</strong> o e-mail não pôde ser enviado. Talvez seu site não esteja configurado corretamente para enviar e-mails. <a href=\"https://wordpress.org/documentation/article/reset-your-password/\">Obtenha suporte para redefinir sua senha</a>." };
    }
  });
}

async function sair() {
  await store.sair();
  history.replaceState(null, "", location.pathname);
  mostrarLogin({ mensagem: "Você saiu." });
}

window.addEventListener("hashchange", () => { if (store.usuario) navegar(); });

(async function iniciar() {
  try {
    await store.init();
  } catch (e) {
    console.error("Falha ao iniciar o armazenamento do painel:", e);
  }
  renderizar();
})();

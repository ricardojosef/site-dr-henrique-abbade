// Tela de login e estrutura do painel (barra de administração, menu lateral, rodapé)
import { store } from "./store.js";
import { esc, iconeMenu, iconeBarra } from "./ui.js";

export const WP_VERSAO = "7.0.9";
// Atualizações pendentes exibidas no painel (somente plugins; o núcleo aparece como atualizado)
export const N_ATUALIZACOES = 2;
const AVATAR = "images/avatar-mm.jpg";

const ativo = (slug) => !!(store.state.plugins[slug] && store.state.plugins[slug].active);
export const nomeSite = () => store.state.options.blogname || (window.CMS_CONFIG || {}).siteName || "WordPress";
export const urlSite = () => (window.CMS_CONFIG || {}).siteUrl || "../";
export const nomeExibicao = () => store.perfil().display_name || (store.usuario && store.usuario.login) || "";

/* ---------------------------------------------------------------- LOGIN */

export function telaLogin({ acao = "login", erro = "", mensagem = "", usuario = "", aoEntrar, aoRecuperar }) {
  document.title = `${acao === "lostpassword" ? "Perdeu a senha" : "Acessar"} ‹ ${nomeSite()} — WordPress`;
  document.body.className = `login no-js login-action-${acao} wp-core-ui locale-pt-br js`;
  const formLogin = `
    <form name="loginform" id="loginform" action="#" method="post"${erro ? ' class="shake"' : ""}>
      <p>
        <label for="user_login">Nome de usuário ou endereço de e-mail</label>
        <input type="text" name="log" id="user_login" class="input ltr" value="${esc(usuario)}" size="20" autocapitalize="off" autocomplete="username" required="required" ${erro ? 'aria-describedby="login_error"' : ""}>
      </p>
      <div class="user-pass-wrap">
        <label for="user_pass">Senha</label>
        <div class="wp-pwd">
          <input type="password" name="pwd" id="user_pass" class="input password-input ltr" value="" size="20" autocomplete="current-password" spellcheck="false" required="required">
          <button type="button" class="button button-secondary wp-hide-pw hide-if-no-js" data-toggle="0" aria-label="Mostrar senha">
            <span class="dashicons dashicons-visibility" aria-hidden="true"></span>
          </button>
        </div>
      </div>
      <p class="forgetmenot"><input name="rememberme" type="checkbox" id="rememberme" value="forever"> <label for="rememberme">Lembrar-me</label></p>
      <p class="submit">
        <input type="submit" name="wp-submit" id="wp-submit" class="button button-primary button-large" value="Acessar">
      </p>
    </form>
    <p id="nav"><a class="wp-login-lost-password" href="#lostpassword">Perdeu a senha?</a></p>`;
  const formRecuperar = `
    <form name="lostpasswordform" id="lostpasswordform" action="#" method="post">
      <p>
        <label for="user_login">Nome de usuário ou endereço de e-mail</label>
        <input type="text" name="user_login" id="user_login" class="input" value="${esc(usuario)}" size="20" autocapitalize="off" autocomplete="username" required="required">
      </p>
      <input type="hidden" name="redirect_to" value="">
      <p class="submit"><input type="submit" name="wp-submit" id="wp-submit" class="button button-primary button-large" value="Obter nova senha"></p>
    </form>
    <p id="nav"><a class="wp-login-log-in" href="#login">Acessar</a></p>`;

  document.body.innerHTML = `
  <h1 class="screen-reader-text">${acao === "lostpassword" ? "Perdeu a senha" : "Acessar"}</h1>
  <div id="login">
    <h1 role="presentation" class="wp-login-logo"><a href="https://br.wordpress.org/">Powered by WordPress</a></h1>
    ${acao === "lostpassword" ? '<div id="login-message" class="notice notice-info message"><p>Digite seu nome de usuário ou endereço de e-mail. Você receberá uma mensagem por e-mail com instruções sobre como redefinir sua senha.</p></div>' : ""}
    ${erro ? `<div id="login_error" class="notice notice-error"><p>${erro}</p></div>` : ""}
    ${mensagem ? `<div id="login-message" class="notice notice-info message"><p>${mensagem}</p></div>` : ""}
    ${acao === "lostpassword" ? formRecuperar : formLogin}
    <p id="backtoblog"><a href="${esc(urlSite())}">&larr; Ir para ${esc(nomeSite())}</a></p>
  </div>
  <div class="language-switcher">
    <form id="language-switcher" method="get">
      <label for="language-switcher-locales"><span class="dashicons dashicons-translation" aria-hidden="true"></span><span class="screen-reader-text">Idioma</span></label>
      <select name="wp_lang" id="language-switcher-locales">
        <option value="en_US" lang="en" data-installed="1">English (United States)</option>
        <option value="pt_BR" lang="pt" selected="selected" data-installed="1">Português do Brasil</option>
      </select>
      <input type="submit" class="button" value="Alterar">
    </form>
  </div>
  <div class="clear"></div>`;

  const campo = document.getElementById("user_login");
  setTimeout(() => {
    const alvo = erro && usuario && acao === "login" ? document.getElementById("user_pass") : campo;
    alvo.focus();
    alvo.select && alvo.select();
  }, 200);

  document.getElementById("language-switcher").addEventListener("submit", (e) => e.preventDefault());
  document.querySelectorAll('#nav a, #backtoblog a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      telaLogin({ acao: a.getAttribute("href") === "#lostpassword" ? "lostpassword" : "login", usuario: campo.value, aoEntrar, aoRecuperar });
    })
  );

  if (acao === "lostpassword") {
    document.getElementById("lostpasswordform").addEventListener("submit", async (e) => {
      e.preventDefault();
      const r = await aoRecuperar(campo.value);
      telaLogin({ acao: r.ok ? "login" : "lostpassword", erro: r.erro || "", mensagem: r.mensagem || "", usuario: campo.value, aoEntrar, aoRecuperar });
    });
    return;
  }

  const pwd = document.getElementById("user_pass");
  const olho = document.querySelector(".wp-hide-pw");
  olho.addEventListener("click", () => {
    const mostrar = pwd.type === "password";
    pwd.type = mostrar ? "text" : "password";
    olho.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha");
    olho.querySelector(".dashicons").className = `dashicons dashicons-${mostrar ? "hidden" : "visibility"}`;
  });

  document.getElementById("loginform").addEventListener("submit", async (e) => {
    e.preventDefault();
    const botao = document.getElementById("wp-submit");
    botao.disabled = true;
    const u = campo.value, p = pwd.value;
    let msg = "";
    if (!u.trim()) msg = "<strong>Erro:</strong> o campo do nome de usuário está vazio.";
    else if (!p) msg = "<strong>Erro:</strong> o campo da senha está vazio.";
    if (msg) {
      telaLogin({ erro: msg, usuario: u, aoEntrar, aoRecuperar });
      return;
    }
    const r = await aoEntrar(u, p, document.getElementById("rememberme").checked);
    if (r.ok) return;
    const ehEmail = u.includes("@");
    if (r.erro === "usuario") {
      msg = ehEmail
        ? "<strong>Erro:</strong> o endereço de e-mail não está registrado neste site. Se você não tem certeza do seu endereço de e-mail, tente seu nome de usuário."
        : `<strong>Erro:</strong> o nome de usuário <strong>${esc(u)}</strong> não está registrado neste site. Se você não tem certeza do seu nome de usuário, tente seu endereço de e-mail.`;
    } else {
      msg = ehEmail
        ? `<strong>Erro:</strong> a senha informada para o endereço de e-mail <strong>${esc(u)}</strong> está incorreta. <a href="#lostpassword">Perdeu a senha?</a>`
        : `<strong>Erro:</strong> a senha informada para o usuário <strong>${esc(u)}</strong> está incorreta. <a href="#lostpassword">Perdeu a senha?</a>`;
    }
    telaLogin({ erro: msg, usuario: u, aoEntrar, aoRecuperar });
    const link = document.querySelector('#login_error a[href="#lostpassword"]');
    if (link) link.addEventListener("click", (ev) => { ev.preventDefault(); telaLogin({ acao: "lostpassword", usuario: u, aoEntrar, aoRecuperar }); });
  });
}

/* ---------------------------------------------------------------- MENU */

function definicaoMenu() {
  const plugUpd = 2;
  const m = [];
  const sep = () => m.push({ sep: true });

  m.push({ id: "dashboard", label: "Painel", dash: "dashicons-dashboard", href: "index.php", sub: [
    ["Início", "index.php"],
    [`Atualizações <span class="update-plugins count-${N_ATUALIZACOES}"><span class="update-count">${N_ATUALIZACOES}</span></span>`, "update-core.php"]
  ] });
  if (ativo("google-site-kit")) {
    sep();
    m.push({ id: "googlesitekit", label: "Site Kit", svg: "sitekit", href: "admin.php?page=googlesitekit-dashboard", sub: [
      ["Painel", "admin.php?page=googlesitekit-dashboard"],
      ["Configurações", "admin.php?page=googlesitekit-settings"]
    ] });
  }
  sep();
  m.push({ id: "posts", label: "Posts", dash: "dashicons-admin-post", href: "edit.php", sub: [
    ["Todos os posts", "edit.php"], ["Adicionar novo post", "post-new.php"], ["Categorias", "edit-tags.php?taxonomy=category"], ["Tags", "edit-tags.php?taxonomy=post_tag"]
  ] });
  m.push({ id: "media", label: "Mídia", dash: "dashicons-admin-media", href: "upload.php", sub: [
    ["Biblioteca", "upload.php"], ["Adicionar novo arquivo de mídia", "media-new.php"]
  ] });
  m.push({ id: "pages", label: "Páginas", dash: "dashicons-admin-page", href: "edit.php?post_type=page", sub: [
    ["Todas as páginas", "edit.php?post_type=page"], ["Adicionar nova página", "post-new.php?post_type=page"]
  ] });
  m.push({ id: "comments", label: "Comentários", dash: "dashicons-admin-comments", href: "edit-comments.php" });
  if (ativo("seo-by-rank-math")) {
    m.push({ id: "rank-math", label: "Rank Math SEO", svg: "rankmath", href: "admin.php?page=rank-math", sub: [
      ["Painel", "admin.php?page=rank-math"], ["Análise SEO", "admin.php?page=rank-math-analytics"], ["Configurações gerais", "admin.php?page=rank-math-options-general"],
      ["Títulos & Meta", "admin.php?page=rank-math-options-titles"], ["Configurações do sitemap", "admin.php?page=rank-math-options-sitemap"],
      ["Status & Ferramentas", "admin.php?page=rank-math-status"], ["Ajuda & Suporte", "admin.php?page=rank-math-help"]
    ] });
  }
  sep();
  m.push({ id: "appearance", label: "Aparência", dash: "dashicons-admin-appearance", href: "themes.php", sub: [
    ["Temas", "themes.php"], ["Personalizar", "customize.php"], ["Menus", "nav-menus.php"], ["Editor de arquivo de tema", "theme-editor.php"]
  ] });
  m.push({ id: "plugins", label: `Plugins <span class="update-plugins count-${plugUpd}"><span class="plugin-count">${plugUpd}</span></span>`, labelCurto: "Plugins", dash: "dashicons-admin-plugins", href: "plugins.php", sub: [
    ["Plugins instalados", "plugins.php"], ["Adicionar novo plugin", "plugin-install.php"], ["Editor de arquivo de plugin", "plugin-editor.php"]
  ] });
  if (ativo("code-snippets")) {
    m.push({ id: "snippets", label: "Snippets", svg: "snippets", href: "admin.php?page=snippets", sub: [
      ["Todos os snippets", "admin.php?page=snippets"], ["Adicionar novo", "admin.php?page=add-snippet"], ["Importar", "admin.php?page=import-code-snippets"], ["Configurações", "admin.php?page=snippets-settings"]
    ] });
  }
  m.push({ id: "users", label: "Usuários", dash: "dashicons-admin-users", href: "users.php", sub: [
    ["Todos os usuários", "users.php"], ["Adicionar novo usuário", "user-new.php"], ["Perfil", "profile.php"]
  ] });
  m.push({ id: "tools", label: "Ferramentas", dash: "dashicons-admin-tools", href: "tools.php", sub: [
    ["Ferramentas disponíveis", "tools.php"], ["Importar", "import.php"], ["Exportar", "export.php"], ["Saúde do site", "site-health.php"],
    ["Exportar dados pessoais", "export-personal-data.php"], ["Apagar dados pessoais", "erase-personal-data.php"], ["Histórico de códigos", "tools.php?page=historico-codigos"]
  ] });
  m.push({ id: "settings", label: "Configurações", dash: "dashicons-admin-settings", href: "options-general.php", sub: [
    ["Geral", "options-general.php"], ["Escrita", "options-writing.php"], ["Leitura", "options-reading.php"], ["Discussão", "options-discussion.php"],
    ["Mídia", "options-media.php"], ["Links permanentes", "options-permalink.php"], ["Privacidade", "options-privacy.php"],
    ...(ativo("updraftplus") ? [["Backups do UpdraftPlus", "options-general.php?page=updraftplus"]] : []),
    ...(ativo("litespeed-cache") ? [["LiteSpeed Cache", "options-general.php?page=litespeed-cache-options"]] : [])
  ] });
  if (ativo("insert-headers-and-footers")) {
    m.push({ id: "wpcode", label: "Code Snippets", svg: "wpcode", href: "admin.php?page=wpcode", sub: [
      ["Code Snippets", "admin.php?page=wpcode"], ["+ Adicionar snippet", "admin.php?page=wpcode-snippet-manager"], ["Cabeçalho e rodapé", "admin.php?page=wpcode-headers-footers"],
      ["Biblioteca", "admin.php?page=wpcode-library"], ["Geradores", "admin.php?page=wpcode-generator"], ["Ferramentas", "admin.php?page=wpcode-tools"], ["Configurações", "admin.php?page=wpcode-settings"]
    ] });
  }
  sep();
  if (ativo("updraftplus")) m.push({ id: "updraftplus", label: "UpdraftPlus", svg: "updraft", href: "options-general.php?page=updraftplus" });
  if (ativo("litespeed-cache")) {
    m.push({ id: "litespeed", label: "LiteSpeed Cache", svg: "litespeed", href: "admin.php?page=litespeed", sub: [
      ["Painel", "admin.php?page=litespeed"], ["Predefinições", "admin.php?page=litespeed-presets"], ["Geral", "admin.php?page=litespeed-general"], ["Cache", "admin.php?page=litespeed-cache"],
      ["CDN", "admin.php?page=litespeed-cdn"], ["Otimização de Imagem", "admin.php?page=litespeed-img_optm"], ["Otimização de Página", "admin.php?page=litespeed-page_optm"], ["Ferramentas", "admin.php?page=litespeed-toolbox"]
    ] });
  }
  return m;
}

// Compara um href do menu com a rota atual (caminho + parâmetros do href)
function casa(href, rota) {
  const [p, qs] = href.split("?");
  if (p !== rota.path) return -1;
  const q = new URLSearchParams(qs || "");
  let pontos = 1;
  for (const [k, v] of q) {
    if (rota.q.get(k) !== v) return -1;
    pontos++;
  }
  // edit.php sem post_type não deve casar com edit.php?post_type=page
  if (!q.has("post_type") && rota.q.has("post_type") && rota.q.get("post_type") !== "post") return -1;
  if (!q.has("page") && rota.q.has("page")) return -1;
  return pontos;
}

function atual(menu, rota, pai) {
  const alvo = pai ? { path: pai.split("?")[0], q: new URLSearchParams(pai.split("?")[1] || "") } : rota;
  let melhor = { top: null, sub: null, pts: 0 };
  menu.forEach((it) => {
    if (it.sep) return;
    const cands = it.sub ? it.sub.map((s) => s[1]) : [it.href];
    cands.forEach((h) => {
      const pts = casa(h, alvo);
      if (pts > melhor.pts) melhor = { top: it.id, sub: h, pts };
    });
  });
  return melhor;
}

function htmlMenu(menu, cur) {
  const itens = menu.map((it, i) => {
    if (it.sep) return '<li class="wp-not-current-submenu wp-menu-separator" aria-hidden="true"><div class="separator"></div></li>';
    const ehAtual = cur.top === it.id;
    const temSub = !!(it.sub && it.sub.length);
    const primeiro = i === 0, ultimo = !menu[i + 1] || menu[i + 1].sep;
    const cls = ["menu-top", `menu-icon-${it.id}`, temSub ? "wp-has-submenu" : "", primeiro ? "wp-first-item menu-top-first" : "", ultimo ? "menu-top-last" : "",
      ehAtual ? (temSub ? "wp-has-current-submenu wp-menu-open" : "current") : "wp-not-current-submenu"].filter(Boolean).join(" ");
    const icone = it.dash
      ? `<div class="wp-menu-image dashicons-before ${it.dash}" aria-hidden="true"><br></div>`
      : `<div class="wp-menu-image svg" style="background-image:url('${iconeMenu(it.svg)}') !important" aria-hidden="true"><br></div>`;
    const sub = temSub
      ? `<ul class="wp-submenu wp-submenu-wrap"><li class="wp-submenu-head" aria-hidden="true">${it.labelCurto || it.label}</li>${it.sub
          .map(([rot, href], j) => {
            const c = [j === 0 ? "wp-first-item" : "", ehAtual && cur.sub === href ? "current" : ""].filter(Boolean).join(" ");
            return `<li${c ? ` class="${c}"` : ""}><a href="#${href}"${c ? ` class="${c}"` : ""}${ehAtual && cur.sub === href ? ' aria-current="page"' : ""}>${rot}</a></li>`;
          })
          .join("")}</ul>`
      : "";
    return `<li class="${cls}" id="menu-${it.id}"><a href="#${it.href}" class="${cls}"${ehAtual && !temSub ? ' aria-current="page"' : ""}><div class="wp-menu-arrow"><div></div></div>${icone}<div class="wp-menu-name">${it.label}</div></a>${sub}</li>`;
  });
  itens.push('<li id="collapse-menu" class="hide-if-no-js"><button type="button" id="collapse-button" aria-label="Recolher menu principal" aria-expanded="true"><span class="collapse-button-icon" aria-hidden="true"></span><span class="collapse-button-label">Recolher menu</span></button></li>');
  return `<ul id="adminmenu">${itens.join("\n")}</ul>`;
}

/* ---------------------------------------------------------------- BARRA */

function htmlBarra() {
  const nome = esc(nomeSite());
  const disp = esc(nomeExibicao());
  const login = esc(store.usuario ? store.usuario.login : "");
  const itemPlugin = (id, icone, rotulo, href) =>
    `<li role="group" id="wp-admin-bar-${id}" class="menupop"><a class="ab-item" role="menuitem" href="#${href}"><span class="cms-ab-svg" style="background-image:url('${iconeBarra(icone)}')" aria-hidden="true"></span>${rotulo ? `<span class="ab-label">${rotulo}</span>` : ""}</a></li>`;
  return `<div id="wpadminbar" class="nojq nojs">
  <a class="screen-reader-shortcut" href="#wp-toolbar" tabindex="1">Pular para a barra de ferramentas</a>
  <div class="quicklinks" id="wp-toolbar" role="navigation" aria-label="Barra de ferramentas">
    <ul role="menu" id="wp-admin-bar-root-default" class="ab-top-menu">
      <li role="group" id="wp-admin-bar-menu-toggle"><a class="ab-item" role="menuitem" href="#" aria-expanded="false"><span class="ab-icon" aria-hidden="true"></span><span class="screen-reader-text">Menu</span></a></li>
      <li role="group" id="wp-admin-bar-wp-logo" class="menupop"><a class="ab-item" role="menuitem" aria-expanded="false" href="#about.php"><span class="ab-icon" aria-hidden="true"></span><span class="screen-reader-text">Sobre o WordPress</span></a>
        <div class="ab-sub-wrapper"><ul role="menu" aria-label="Sobre o WordPress" id="wp-admin-bar-wp-logo-default" class="ab-submenu">
          <li role="group" id="wp-admin-bar-about"><a class="ab-item" role="menuitem" href="#about.php">Sobre o WordPress</a></li>
          <li role="group" id="wp-admin-bar-contribute"><a class="ab-item" role="menuitem" href="#contribute.php">Envolva-se</a></li>
        </ul><ul role="menu" aria-label="Sobre o WordPress" id="wp-admin-bar-wp-logo-external" class="ab-sub-secondary ab-submenu">
          <li role="group" id="wp-admin-bar-wporg"><a class="ab-item" role="menuitem" href="https://br.wordpress.org/" target="_blank" rel="noopener">WordPress.org</a></li>
          <li role="group" id="wp-admin-bar-documentation"><a class="ab-item" role="menuitem" href="https://wordpress.org/documentation/" target="_blank" rel="noopener">Documentação</a></li>
          <li role="group" id="wp-admin-bar-learn"><a class="ab-item" role="menuitem" href="https://learn.wordpress.org/" target="_blank" rel="noopener">Aprenda WordPress</a></li>
          <li role="group" id="wp-admin-bar-support-forums"><a class="ab-item" role="menuitem" href="https://br.wordpress.org/support/" target="_blank" rel="noopener">Suporte</a></li>
          <li role="group" id="wp-admin-bar-feedback"><a class="ab-item" role="menuitem" href="https://wordpress.org/support/forum/requests-and-feedback" target="_blank" rel="noopener">Feedback</a></li>
        </ul></div>
      </li>
      <li role="group" id="wp-admin-bar-site-name" class="menupop"><a class="ab-item" role="menuitem" aria-expanded="false" href="${esc(urlSite())}">${nome}</a>
        <div class="ab-sub-wrapper"><ul role="menu" aria-label="${nome}" id="wp-admin-bar-site-name-default" class="ab-submenu">
          <li role="group" id="wp-admin-bar-view-site"><a class="ab-item" role="menuitem" href="${esc(urlSite())}">Visitar site</a></li>
        </ul></div>
      </li>
      <li role="group" id="wp-admin-bar-updates"><a class="ab-item" role="menuitem" href="#update-core.php"><span class="ab-icon" aria-hidden="true"></span><span class="ab-label" aria-hidden="true">${N_ATUALIZACOES}</span><span class="screen-reader-text updates-available-text">${N_ATUALIZACOES} atualizações disponíveis</span></a></li>
      <li role="group" id="wp-admin-bar-command-palette"><a class="ab-item" role="menuitem" href="#" aria-keyshortcuts="Control+K"><span class="ab-icon" aria-hidden="true"></span><span class="ab-label">Ctrl+K</span></a></li>
      <li role="group" id="wp-admin-bar-comments"><a class="ab-item" role="menuitem" href="#edit-comments.php"><span class="ab-icon" aria-hidden="true"></span><span class="ab-label awaiting-mod pending-count count-0" aria-hidden="true">0</span><span class="screen-reader-text comments-in-moderation-text">0 comentários aguardando moderação</span></a></li>
      <li role="group" id="wp-admin-bar-new-content" class="menupop"><a class="ab-item" role="menuitem" aria-expanded="false" href="#post-new.php"><span class="ab-icon" aria-hidden="true"></span><span class="ab-label">Novo</span></a>
        <div class="ab-sub-wrapper"><ul role="menu" aria-label="Novo" id="wp-admin-bar-new-content-default" class="ab-submenu">
          <li role="group" id="wp-admin-bar-new-post"><a class="ab-item" role="menuitem" href="#post-new.php">Post</a></li>
          <li role="group" id="wp-admin-bar-new-media"><a class="ab-item" role="menuitem" href="#media-new.php">Mídia</a></li>
          <li role="group" id="wp-admin-bar-new-page"><a class="ab-item" role="menuitem" href="#post-new.php?post_type=page">Página</a></li>
          <li role="group" id="wp-admin-bar-new-user"><a class="ab-item" role="menuitem" href="#user-new.php">Usuário</a></li>
        </ul></div>
      </li>
      ${ativo("code-snippets") ? itemPlugin("code-snippets", "snippets", "Snippets", "admin.php?page=snippets") : ""}
      ${ativo("litespeed-cache") ? itemPlugin("litespeed-menu", "litespeed", "", "admin.php?page=litespeed") : ""}
      ${ativo("seo-by-rank-math") ? itemPlugin("rank-math", "rankmath", "Rank Math SEO", "admin.php?page=rank-math") : ""}
      ${ativo("updraftplus") ? '<li role="group" id="wp-admin-bar-updraft_admin_node"><a class="ab-item" role="menuitem" href="#options-general.php?page=updraftplus">UpdraftPlus</a></li>' : ""}
      ${ativo("google-site-kit") ? itemPlugin("google-site-kit", "sitekit", "Site Kit", "admin.php?page=googlesitekit-dashboard") : ""}
    </ul>
    <ul role="menu" id="wp-admin-bar-top-secondary" class="ab-top-secondary ab-top-menu">
      <li role="group" id="wp-admin-bar-my-account" class="menupop with-avatar"><a class="ab-item" role="menuitem" aria-expanded="false" href="#profile.php">Olá, <span class="display-name">${disp}</span><img alt="" src="${AVATAR}" class="avatar avatar-26 photo" height="26" width="26" decoding="async"></a>
        <div class="ab-sub-wrapper"><ul role="menu" aria-label="Olá, ${disp}" id="wp-admin-bar-user-actions" class="ab-submenu">
          <li role="group" id="wp-admin-bar-user-info"><a class="ab-item" tabindex="-1" role="menuitem" href="#profile.php"><img alt="" src="${AVATAR}" class="avatar avatar-64 photo" height="64" width="64" decoding="async"><span class="display-name">${disp}</span><span class="username">${login}</span></a></li>
          <li role="group" id="wp-admin-bar-edit-profile"><a class="ab-item" role="menuitem" href="#profile.php">Editar perfil</a></li>
          <li role="group" id="wp-admin-bar-logout"><a class="ab-item" role="menuitem" href="#sair">Sair</a></li>
        </ul></div>
      </li>
    </ul>
  </div>
</div>`;
}

/* ---------------------------------------------------------------- LAYOUT */

export function montarPainel(rota, pagina) {
  const menu = definicaoMenu();
  const cur = atual(menu, rota, pagina.pai);
  const pathCls = rota.path.replace(/\.php$/, "-php").replace(/[^a-z0-9-]/gi, "-");
  const folded = localStorage.getItem("wpcms_folded") === "1";
  document.body.className = `wp-admin wp-core-ui js ${pathCls} ${pagina.bodyClass || ""} auto-fold admin-bar branch-7-0 version-7-0-9 admin-color-fresh locale-pt-br customize-support svg${folded ? " folded" : ""}`;
  document.title = `${pagina.titulo} ‹ ${nomeSite()} — WordPress`;

  document.body.innerHTML = `
<div id="wpwrap">
  <div id="adminmenumain" role="navigation" aria-label="Menu principal">
    <a href="#wpbody-content" class="screen-reader-shortcut">Pular para o conteúdo principal</a>
    <a href="#wp-toolbar" class="screen-reader-shortcut">Pular para a barra de ferramentas</a>
    <div id="adminmenuback"></div>
    <div id="adminmenuwrap">${htmlMenu(menu, cur)}</div>
  </div>
  <div id="wpcontent">
    ${htmlBarra()}
    <div id="wpbody" role="main">
      <div id="wpbody-content">
        ${pagina.telaOpcoes ? htmlTelaOpcoes(pagina.telaOpcoes) : ""}
        ${pagina.html}
        <div class="clear"></div>
      </div>
      <div class="clear"></div>
    </div>
    <div class="clear"></div>
  </div>
  <div id="wpfooter" role="contentinfo">
    <p id="footer-left" class="alignleft"><span id="footer-thankyou">Obrigado por criar com <a href="https://br.wordpress.org/">WordPress</a>.</span></p>
    <p class="alignright" id="footer-upgrade">Versão ${WP_VERSAO}</p>
    <div class="clear"></div>
  </div>
</div>`;
}

function htmlTelaOpcoes({ opcoes = true, ajuda = "" }) {
  return `<div id="screen-meta" class="metabox-prefs">
  <div id="contextual-help-wrap" class="hidden no-sidebar" tabindex="-1" aria-label="Aba de ajuda contextual">
    <div id="contextual-help-back"></div>
    <div id="contextual-help-columns"><div class="contextual-help-tabs"><ul><li class="active"><a href="#">Visão geral</a></li></ul></div>
      <div class="contextual-help-tabs-wrap"><div class="help-tab-content active"><p>${ajuda || "Bem-vindo ao seu painel do WordPress! Esta é a tela que você verá quando acessar seu site, e ela dá acesso a todos os recursos de gerenciamento do WordPress."}</p></div></div>
    </div>
  </div>
  ${opcoes ? `<div id="screen-options-wrap" class="hidden" tabindex="-1" aria-label="Aba de opções de tela">
    <fieldset class="metabox-prefs"><legend>Telas</legend>
      <label for="cms-opt-1"><input class="hide-postbox-tog" type="checkbox" id="cms-opt-1" checked> Visão geral do Rank Math</label>
      <label for="cms-opt-2"><input class="hide-postbox-tog" type="checkbox" id="cms-opt-2" checked> Rascunho rápido</label>
      <label for="cms-opt-3"><input class="hide-postbox-tog" type="checkbox" id="cms-opt-3" checked> Agora</label>
      <label for="cms-opt-4"><input class="hide-postbox-tog" type="checkbox" id="cms-opt-4" checked> Atividade</label>
      <label for="cms-opt-5"><input class="hide-postbox-tog" type="checkbox" id="cms-opt-5" checked> Eventos e notícias do WordPress</label>
    </fieldset>
  </div>` : ""}
</div>
<div id="screen-meta-links">
  ${opcoes ? '<div id="screen-options-link-wrap" class="hide-if-no-js screen-meta-toggle"><button type="button" id="show-settings-link" class="button show-settings" aria-controls="screen-options-wrap" aria-expanded="false">Opções de tela</button></div>' : ""}
  <div id="contextual-help-link-wrap" class="hide-if-no-js screen-meta-toggle"><button type="button" id="contextual-help-link" class="button show-settings" aria-controls="contextual-help-wrap" aria-expanded="false">Ajuda</button></div>
</div>`;
}

// Comportamentos globais do painel (submenus, barra, avisos, recolher menu)
export function ligarPainel({ aoSair }) {
  const wrap = document.getElementById("wpwrap");
  document.querySelectorAll("#adminmenu li.wp-has-submenu").forEach((li) => {
    li.addEventListener("mouseenter", () => li.classList.add("opensub"));
    li.addEventListener("mouseleave", () => li.classList.remove("opensub"));
  });
  document.getElementById("collapse-button").addEventListener("click", () => {
    const f = document.body.classList.toggle("folded");
    localStorage.setItem("wpcms_folded", f ? "1" : "0");
  });
  document.querySelector("#wp-admin-bar-menu-toggle a").addEventListener("click", (e) => {
    e.preventDefault();
    wrap.classList.toggle("wp-responsive-open");
  });
  document.querySelector("#wp-admin-bar-command-palette a").addEventListener("click", (e) => e.preventDefault());
  document.querySelector('#wp-admin-bar-logout a').addEventListener("click", (e) => { e.preventDefault(); aoSair(); });

  document.querySelectorAll(".screen-meta-toggle button").forEach((b) =>
    b.addEventListener("click", () => {
      const alvo = document.getElementById(b.getAttribute("aria-controls"));
      const abrir = alvo.classList.contains("hidden");
      document.querySelectorAll("#screen-meta > div").forEach((d) => d.classList.add("hidden"));
      document.querySelectorAll(".screen-meta-toggle button").forEach((o) => { o.setAttribute("aria-expanded", "false"); o.classList.remove("screen-meta-active"); });
      document.getElementById("screen-meta").style.display = abrir ? "block" : "none";
      if (abrir) { alvo.classList.remove("hidden"); b.setAttribute("aria-expanded", "true"); b.classList.add("screen-meta-active"); }
      document.querySelectorAll(".screen-meta-toggle").forEach((t) => { t.style.visibility = abrir && !t.contains(b) ? "hidden" : ""; });
    })
  );
  ligarAvisos(document);
  document.addEventListener("click", (e) => {
    const h = e.target.closest(".postbox .handlediv");
    if (h) {
      const pb = h.closest(".postbox");
      pb.classList.toggle("closed");
      h.setAttribute("aria-expanded", pb.classList.contains("closed") ? "false" : "true");
    }
  });
}

export function ligarAvisos(raiz) {
  raiz.querySelectorAll(".notice.is-dismissible .notice-dismiss").forEach((b) => {
    if (b.dataset.ligado) return;
    b.dataset.ligado = "1";
    b.addEventListener("click", () => {
      const n = b.closest(".notice");
      n.style.transition = "opacity .2s";
      n.style.opacity = "0";
      setTimeout(() => n.remove(), 200);
      if (n.dataset.dispensa) {
        store.state.dismissed[n.dataset.dispensa] = true;
        store.salvar();
      }
    });
  });
}

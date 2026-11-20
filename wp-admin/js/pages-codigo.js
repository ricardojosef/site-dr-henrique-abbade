// Páginas que inserem código no site: Plugins, WPCode, Code Snippets, Site Kit
// e Aparência > Editor de arquivo de tema.
import { store, agora } from "./store.js";
import { esc, aviso, postbox, editorCodigo, dataCurta, espera } from "./ui.js";
import { THEME, THEME_FILES, PRISTINE } from "./theme-files.js";

const IMG = "images/plugins/";
const ativo = (slug) => !!(store.state.plugins[slug] && store.state.plugins[slug].active);
const instalado = (slug) => !!store.state.plugins[slug];

/* ================================================================ CATÁLOGO */

export const CATALOGO = {
  "seo-by-rank-math": { nome: "Rank Math SEO", autor: "Rank Math SEO", versao: "1.0.256", nova: "1.0.258", icone: "seo-by-rank-math-icon-256x256.png", config: "admin.php?page=rank-math",
    desc: "Rank Math SEO é o plugin de SEO mais vendido para WordPress, com tudo de que você precisa para otimizar seu site e conquistar mais tráfego orgânico." },
  "code-snippets": { nome: "Code Snippets", autor: "Code Snippets Pro", versao: "3.8.1", icone: "code-snippets-icon.svg", config: "admin.php?page=snippets",
    desc: "Uma maneira fácil, limpa e simples de executar snippets de código no seu site. Não é mais necessário editar o arquivo functions.php do seu tema." },
  "updraftplus": { nome: "UpdraftPlus - Backup/Restore", autor: "TeamUpdraft, DavidAnderson", versao: "1.25.8", icone: "updraftplus-icon-256x256.png", config: "options-general.php?page=updraftplus",
    desc: "Backup e restauração: faça backups de forma local ou em Amazon S3, Dropbox, Google Drive, Rackspace, (S)FTP, WebDAV e e-mail, de forma automática e agendada." },
  "litespeed-cache": { nome: "LiteSpeed Cache", autor: "LiteSpeed Technologies", versao: "7.6.2", nova: "7.6.3", icone: "litespeed-cache-icon-256x256.png", config: "admin.php?page=litespeed",
    desc: "Plugin de aceleração de sites completo, com cache exclusivo no nível do servidor e uma coleção de recursos de otimização." },
  // Repositório (Plugins > Adicionar novo plugin)
  "insert-headers-and-footers": { nome: "WPCode – Insert Headers and Footers + Custom Code Snippets – WordPress Code Manager", curto: "WPCode Lite", autor: "WPCode", versao: "2.3.1",
    icone: "insert-headers-and-footers-icon-256x256.png", config: "admin.php?page=wpcode-headers-footers", nota: 5, avaliacoes: "2.287", instalacoes: "Mais de 2 milhões de instalações ativas", atualizado: "1 semana atrás",
    tags: "insert headers and footers header footer código code snippets snippet google analytics tag manager gtm pixel wpcode cabeçalho rodapé script head",
    desc: "Snippets de código fáceis e seguros para inserir cabeçalho e rodapé. Adicione PHP, JS, CSS, HTML e scripts de rastreamento sem editar os arquivos do tema." },
  "google-site-kit": { nome: "Site Kit by Google – Analytics, Search Console, AdSense, Speed", curto: "Site Kit by Google", autor: "Google", versao: "1.165.0",
    icone: "google-site-kit-icon-256x256.png", config: "admin.php?page=googlesitekit-dashboard", nota: 4, avaliacoes: "1.039", instalacoes: "Mais de 5 milhões de instalações ativas", atualizado: "2 semanas atrás",
    tags: "site kit google analytics search console adsense pagespeed tag manager ads gtag ga4",
    desc: "O Site Kit é uma solução completa para usuários do WordPress usarem tudo o que o Google tem a oferecer para fazer seu site ter sucesso na web." },
  "wordpress-seo": { nome: "Yoast SEO", autor: "Team Yoast", versao: "26.4", icone: "wordpress-seo-icon-256x256.gif", nota: 5, avaliacoes: "27.912", instalacoes: "Mais de 10 milhões de instalações ativas", atualizado: "6 dias atrás",
    tags: "seo xml sitemap google search console content analysis readability", desc: "Melhore seu SEO no WordPress: escreva conteúdos melhores e tenha um site WordPress totalmente otimizado usando o plugin Yoast SEO." },
  "contact-form-7": { nome: "Contact Form 7", autor: "Rock Lobster Inc.", versao: "6.1.3", icone: "contact-form-7-icon-256x256.png", nota: 4, avaliacoes: "2.103", instalacoes: "Mais de 10 milhões de instalações ativas", atualizado: "3 semanas atrás",
    tags: "contact form formulário email", desc: "Apenas outro plugin de formulário de contato. Simples, mas flexível." },
  "akismet": { nome: "Akismet Anti-spam: Spam Protection", autor: "Automattic - Anti-spam Team", versao: "5.5", icone: "akismet-icon-256x256.png", nota: 4.5, avaliacoes: "1.103", instalacoes: "Mais de 6 milhões de instalações ativas", atualizado: "1 mês atrás",
    tags: "anti spam spam comentários formulário", desc: "O melhor plugin anti-spam para WordPress e WooCommerce. Bloqueia comentários e formulários de spam." },
  "classic-editor": { nome: "Classic Editor", autor: "Colaboradores do WordPress", versao: "1.6.7", icone: "classic-editor-icon-256x256.png", nota: 5, avaliacoes: "1.188", instalacoes: "Mais de 9 milhões de instalações ativas", atualizado: "5 meses atrás",
    tags: "editor clássico gutenberg", desc: "Ativa o editor clássico do WordPress e a antiga tela de \"Editar post\" com o TinyMCE, metaboxes etc." },
  "wpforms-lite": { nome: "WPForms – Easy Form Builder for WordPress", autor: "WPForms", versao: "1.9.8", icone: "wpforms-lite-icon-256x256.png", nota: 5, avaliacoes: "13.618", instalacoes: "Mais de 6 milhões de instalações ativas", atualizado: "1 semana atrás",
    tags: "formulário contact form builder", desc: "Construtor de formulários de arrastar e soltar para WordPress. Crie formulários de contato, de pagamento e muito mais." },
  "wordfence": { nome: "Wordfence Security – Firewall, Malware Scan, and Login Security", autor: "Wordfence", versao: "8.1.1", icone: "wordfence-icon-256x256.png", nota: 4.5, avaliacoes: "4.256", instalacoes: "Mais de 5 milhões de instalações ativas", atualizado: "4 dias atrás",
    tags: "segurança security firewall malware", desc: "Firewall, verificação de malware, autenticação em dois fatores e outros recursos de segurança para manter seu site seguro." },
  "really-simple-ssl": { nome: "Really Simple Security – Simple and Performant Security", autor: "Really Simple Plugins", versao: "9.5", icone: "really-simple-ssl-icon-256x256.png", nota: 5, avaliacoes: "4.107", instalacoes: "Mais de 4 milhões de instalações ativas", atualizado: "2 semanas atrás",
    tags: "ssl https segurança security", desc: "Segurança fácil de usar: migre para HTTPS, aplique cabeçalhos de segurança e proteja o login com poucos cliques." },
  "wp-mail-smtp": { nome: "WP Mail SMTP by WPForms", autor: "WP Mail SMTP", versao: "4.6.0", icone: "wp-mail-smtp-icon-256x256.png", nota: 5, avaliacoes: "4.474", instalacoes: "Mais de 4 milhões de instalações ativas", atualizado: "1 semana atrás",
    tags: "smtp email e-mail gmail", desc: "Torne a entrega de e-mails fácil para o WordPress. Conecte-se ao SMTP, Gmail, Outlook, SendGrid, Mailgun e outros." },
  "all-in-one-wp-migration": { nome: "All-in-One WP Migration and Backup", autor: "ServMask", versao: "7.98", icone: "all-in-one-wp-migration-icon-256x256.png", nota: 4.5, avaliacoes: "7.452", instalacoes: "Mais de 5 milhões de instalações ativas", atualizado: "3 semanas atrás",
    tags: "migração backup migration", desc: "Mova, transfira, copie, migre e faça backup de um site com apenas um clique." },
  "woocommerce": { nome: "WooCommerce", autor: "Automattic", versao: "10.3.5", icone: "woocommerce-icon-256x256.png", nota: 4.5, avaliacoes: "4.721", instalacoes: "Mais de 7 milhões de instalações ativas", atualizado: "2 dias atrás",
    tags: "loja ecommerce e-commerce vendas", desc: "Tudo o que você precisa para lançar uma loja virtual em dias e mantê-la crescendo por anos." }
};
const DESTAQUE = ["insert-headers-and-footers", "google-site-kit", "wordpress-seo", "contact-form-7", "akismet", "classic-editor", "wpforms-lite", "wordfence", "really-simple-ssl", "wp-mail-smtp", "all-in-one-wp-migration", "woocommerce"];

function estrelas(nota) {
  let h = "";
  for (let i = 1; i <= 5; i++) h += `<div class="star ${nota >= i ? "star-full" : nota >= i - 0.5 ? "star-half" : "star-empty"}" aria-hidden="true"></div>`;
  return `<div class="star-rating"><span class="screen-reader-text">${String(nota).replace(".", ",")} de 5 estrelas</span>${h}</div>`;
}

/* ================================================================ PLUGINS INSTALADOS */

export function paginaPlugins(ctx) {
  const filtro = ctx.q.get("plugin_status") || "all";
  const busca = (ctx.q.get("s") || "").toLowerCase();
  const slugs = Object.keys(store.state.plugins).filter((s) => CATALOGO[s]);
  const nAtivos = slugs.filter(ativo).length;
  const comUpd = slugs.filter((s) => CATALOGO[s].nova);
  let lista = slugs.filter((s) => (filtro === "active" ? ativo(s) : filtro === "inactive" ? !ativo(s) : filtro === "upgrade" ? CATALOGO[s].nova : true));
  if (busca) lista = lista.filter((s) => (CATALOGO[s].nome + " " + CATALOGO[s].desc).toLowerCase().includes(busca));
  lista.sort((a, b) => CATALOGO[a].nome.localeCompare(CATALOGO[b].nome));

  const link = (st, rot, n) => `<a href="#plugins.php?plugin_status=${st}"${filtro === st ? ' class="current" aria-current="page"' : ""}>${rot} <span class="count">(${n})</span></a>`;
  const filtros = [`<li class="all">${link("all", "Todos", slugs.length)}`];
  if (nAtivos) filtros.push(`<li class="active">${link("active", "Ativos", nAtivos)}`);
  if (slugs.length - nAtivos) filtros.push(`<li class="inactive">${link("inactive", "Inativos", slugs.length - nAtivos)}`);
  if (comUpd.length) filtros.push(`<li class="upgrade">${link("upgrade", "Atualização disponível", comUpd.length)}`);
  filtros.push(`<li class="auto-update-disabled">${link("auto-update-disabled", "Atualizações automáticas desativadas", slugs.length)}`);

  const linhas = lista.map((s) => {
    const p = CATALOGO[s], on = ativo(s);
    const acoes = on
      ? `${p.config ? `<span class="settings"><a href="#${p.config}">Configurações</a> | </span>` : ""}<span class="deactivate"><a href="#" data-acao="desativar" data-slug="${s}" aria-label="Desativar ${esc(p.nome)}">Desativar</a></span>`
      : `<span class="activate"><a href="#" data-acao="ativar" data-slug="${s}" class="edit" aria-label="Ativar ${esc(p.nome)}">Ativar</a> | </span><span class="delete"><a href="#" data-acao="excluir" data-slug="${s}" class="delete" aria-label="Excluir ${esc(p.nome)}">Excluir</a></span>`;
    const upd = p.nova
      ? `<tr class="plugin-update-tr ${on ? "active" : "inactive"}" id="${s}-update" data-slug="${s}"><td colspan="4" class="plugin-update colspanchange"><div class="update-message notice inline notice-warning notice-alt"><p>Há uma nova versão de ${esc(p.nome)} disponível. <a href="#" class="thickbox open-plugin-details-modal">Ver detalhes da versão ${p.nova}</a> ou <a href="#" class="update-link" data-acao="atualizar" data-slug="${s}">atualizar agora</a>.</p></div></td></tr>`
      : "";
    return `<tr class="${on ? "active" : "inactive"}${p.nova ? " update" : ""}" data-slug="${s}">
      <th scope="row" class="check-column"><label class="label-covers-full-cell" for="checkbox_${s}"><span class="screen-reader-text">Selecionar ${esc(p.nome)}</span></label><input type="checkbox" name="checked[]" value="${s}" id="checkbox_${s}"></th>
      <td class="plugin-title column-primary"><strong>${esc(p.nome)}</strong><div class="row-actions visible">${acoes}</div><button type="button" class="toggle-row"><span class="screen-reader-text">Mostrar mais detalhes</span></button></td>
      <td class="column-description desc"><div class="plugin-description"><p>${esc(p.desc)}</p></div><div class="${on ? "active" : "inactive"} second plugin-version-author-uri">Versão ${p.versao} | Por <a href="#">${esc(p.autor)}</a> | <a href="#" class="thickbox open-plugin-details-modal">Ver detalhes</a></div></td>
      <td class="column-auto-updates"><div class="auto-update-status"></div><a href="#" class="toggle-auto-update aria-button-if-js" role="button"><span class="dashicons dashicons-update spin hidden" aria-hidden="true"></span><span class="label">Ativar atualizações automáticas</span></a></td>
    </tr>${upd}`;
  });

  const cabec = `<tr><td id="cb" class="manage-column column-cb check-column"><input id="cb-select-all-1" type="checkbox"><label for="cb-select-all-1"><span class="screen-reader-text">Selecionar tudo</span></label></td><th scope="col" class="manage-column column-name column-primary">Plugin</th><th scope="col" class="manage-column column-description">Descrição</th><th scope="col" class="manage-column column-auto-updates">Atualizações automáticas</th></tr>`;
  const navTabela = (pos) => `<div class="tablenav ${pos}">
    <div class="alignleft actions bulkactions"><label for="bulk-action-selector-${pos}" class="screen-reader-text">Selecionar ação em massa</label>
      <select name="action" id="bulk-action-selector-${pos}"><option value="-1">Ações em massa</option><option value="activate-selected">Ativar</option><option value="deactivate-selected">Desativar</option><option value="update-selected">Atualizar</option><option value="delete-selected">Excluir</option><option value="enable-auto-update-selected">Ativar atualizações automáticas</option><option value="disable-auto-update-selected">Desativar atualizações automáticas</option></select>
      <input type="submit" class="button action" value="Aplicar" data-bulk="${pos}"></div>
    <div class="tablenav-pages one-page"><span class="displaying-num">${lista.length} ${lista.length === 1 ? "item" : "itens"}</span></div><br class="clear"></div>`;

  return {
    titulo: "Plugins",
    telaOpcoes: { opcoes: false, ajuda: "Os plugins estendem e expandem a funcionalidade do WordPress. Depois que um plugin é instalado, você pode ativá-lo ou desativá-lo aqui." },
    html: `<div class="wrap">
  <h1 class="wp-heading-inline">Plugins</h1>
  <a href="#plugin-install.php" class="page-title-action">Adicionar novo plugin</a>
  ${busca ? `<span class="subtitle">Resultados da pesquisa por: <strong>${esc(busca)}</strong></span>` : ""}
  <hr class="wp-header-end">
  ${ctx.aviso || ""}
  <h2 class="screen-reader-text">Filtrar lista de plugins</h2>
  <ul class="subsubsub">${filtros.join(" |</li>")}</li></ul>
  <form class="search-form search-plugins" id="cms-busca-plugins"><p class="search-box"><label class="screen-reader-text" for="plugin-search-input">Pesquisar plugins instalados:</label><input type="search" id="plugin-search-input" class="wp-filter-search" name="s" value="${esc(busca)}" placeholder="Pesquisar plugins instalados..."></p></form>
  <form method="post" id="bulk-action-form">
    ${navTabela("top")}
    <table class="wp-list-table widefat plugins"><thead>${cabec}</thead>
      <tbody id="the-list">${linhas.join("") || '<tr class="no-items"><td class="colspanchange" colspan="4">Nenhum plugin encontrado.</td></tr>'}</tbody>
      <tfoot>${cabec.replace(/id="cb"/, "").replace(/cb-select-all-1/g, "cb-select-all-2")}</tfoot></table>
    ${navTabela("bottom")}
  </form>
</div>`,
    init(raiz) {
      raiz.querySelector("#cms-busca-plugins").addEventListener("submit", (e) => {
        e.preventDefault();
        ctx.ir(`plugins.php?s=${encodeURIComponent(raiz.querySelector("#plugin-search-input").value)}`);
      });
      raiz.querySelectorAll("#cb-select-all-1, #cb-select-all-2").forEach((c) =>
        c.addEventListener("change", () => raiz.querySelectorAll('#the-list input[type="checkbox"]').forEach((x) => (x.checked = c.checked)))
      );
      raiz.addEventListener("click", async (e) => {
        const a = e.target.closest("[data-acao]");
        const bulk = e.target.closest("[data-bulk]");
        if (bulk) {
          e.preventDefault();
          const acao = raiz.querySelector(`#bulk-action-selector-${bulk.dataset.bulk}`).value;
          const marcados = [...raiz.querySelectorAll('#the-list input[type="checkbox"]:checked')].map((x) => x.value);
          if (!marcados.length || acao === "-1") return;
          if (acao === "activate-selected") marcados.forEach((s) => (store.state.plugins[s].active = true));
          if (acao === "deactivate-selected") marcados.forEach((s) => (store.state.plugins[s].active = false));
          await store.salvar({ origem: "Plugins", acao: acao === "activate-selected" ? "Ativou plugins" : "Desativou plugins", titulo: marcados.join(", ") });
          ctx.ir("plugins.php", aviso("success", acao === "activate-selected" ? "Os plugins selecionados foram <strong>ativados</strong>." : "Os plugins selecionados foram <strong>desativados</strong>."));
          return;
        }
        if (!a || !a.dataset.slug) return;
        e.preventDefault();
        const s = a.dataset.slug, p = CATALOGO[s];
        if (a.dataset.acao === "ativar") {
          store.state.plugins[s].active = true;
          await store.salvar({ origem: "Plugins", acao: "Ativou plugin", titulo: p.nome });
          ctx.ir("plugins.php", aviso("success", "Plugin <strong>ativado</strong>."));
        } else if (a.dataset.acao === "desativar") {
          store.state.plugins[s].active = false;
          await store.salvar({ origem: "Plugins", acao: "Desativou plugin", titulo: p.nome });
          ctx.ir("plugins.php", aviso("success", "Plugin <strong>desativado</strong>."));
        } else if (a.dataset.acao === "excluir") {
          if (!confirm(`Tem certeza de que deseja excluir ${p.nome} e seus dados?`)) return;
          delete store.state.plugins[s];
          await store.salvar({ origem: "Plugins", acao: "Excluiu plugin", titulo: p.nome });
          ctx.ir("plugins.php", aviso("success", `<strong>${esc(p.nome)}</strong> foi excluído com sucesso.`));
        } else if (a.dataset.acao === "atualizar") {
          const msg = a.closest(".update-message");
          msg.classList.add("updating-message");
          msg.querySelector("p").textContent = "Atualizando...";
          await espera(1600);
          msg.classList.remove("updating-message", "notice-warning");
          msg.classList.add("updated-message", "notice-success");
          msg.querySelector("p").textContent = "Atualizado!";
        }
      });
    }
  };
}

/* ================================================================ ADICIONAR PLUGINS */

export function paginaInstalarPlugins(ctx) {
  const termo = ctx.q.get("s") || "";
  const aba = termo ? "search" : ctx.q.get("tab") || "featured";
  const repo = Object.keys(CATALOGO).filter((s) => CATALOGO[s].instalacoes);
  // Busca por relevância: ignora palavras curtas/comuns e exige que boa parte dos termos apareça
  const VAZIAS = new Set(["and", "the", "for", "with", "de", "da", "do", "das", "dos", "e", "a", "o", "para", "com", "no", "na", "plugin", "wordpress", "wp"]);
  const filtrar = (t) => {
    const palavras = t.toLowerCase().split(/[\s,]+/).filter((w) => w.length > 1 && !VAZIAS.has(w));
    if (!palavras.length) return [];
    const pontos = (s) => {
      const p = CATALOGO[s];
      const forte = `${p.nome} ${p.tags} ${p.curto || ""}`.toLowerCase();
      const fraco = `${p.desc} ${p.autor}`.toLowerCase();
      return palavras.reduce((n, w) => n + (forte.includes(w) ? 2 : fraco.includes(w) ? 1 : 0), 0);
    };
    const minimo = Math.max(1, Math.ceil(palavras.length * 0.6));
    return repo
      .map((s) => [s, pontos(s)])
      .filter(([s, n]) => palavras.filter((w) => `${CATALOGO[s].nome} ${CATALOGO[s].tags} ${CATALOGO[s].desc}`.toLowerCase().includes(w)).length >= minimo && n > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([s]) => s);
  };
  const ordem = { featured: DESTAQUE, popular: [...DESTAQUE].reverse(), recommended: ["google-site-kit", "insert-headers-and-footers", "wordpress-seo", "wp-mail-smtp", "wordfence"], favorites: [] };
  const lista = aba === "search" ? filtrar(termo) : ordem[aba] || DESTAQUE;

  const card = (s) => {
    const p = CATALOGO[s];
    let botao;
    if (instalado(s) && ativo(s)) botao = '<button type="button" class="button button-disabled" disabled="disabled">Ativo</button>';
    else if (instalado(s)) botao = `<a href="#" class="button activate-now button-primary" data-slug="${s}" aria-label="Ativar ${esc(p.nome)}">Ativar</a>`;
    else botao = `<a class="install-now button" data-slug="${s}" href="#" aria-label="Instalar ${esc(p.nome)} agora" data-name="${esc(p.nome)}" role="button">Instalar agora</a>`;
    return `<div class="plugin-card plugin-card-${s}">
  <div class="plugin-card-top">
    <div class="name column-name"><h3><a href="#" class="thickbox open-plugin-details-modal">${esc(p.nome)}<img src="${IMG}${p.icone}" class="plugin-icon" alt=""></a></h3></div>
    <div class="action-links"><ul class="plugin-action-buttons"><li>${botao}</li><li><a href="#" class="thickbox open-plugin-details-modal" aria-label="Mais informações sobre ${esc(p.nome)}">Mais detalhes</a></li></ul></div>
    <div class="desc column-description"><p>${esc(p.desc)}</p><p class="authors"> <cite>Por <a href="#">${esc(p.autor)}</a></cite></p></div>
  </div>
  <div class="plugin-card-bottom">
    <div class="vers column-rating">${estrelas(p.nota)}<span class="num-ratings" aria-hidden="true">(${p.avaliacoes})</span></div>
    <div class="column-updated"><strong>Última atualização:</strong> ${p.atualizado}</div>
    <div class="column-downloaded">${p.instalacoes}</div>
    <div class="column-compatibility"><span class="compatibility-compatible"><strong>Compatível</strong> com sua versão do WordPress</span></div>
  </div>
</div>`;
  };
  const tab = (id, rot) => `<li class="plugin-install-${id}"><a href="#plugin-install.php?tab=${id}"${aba === id ? ' class="current" aria-current="page"' : ""}>${rot}</a></li>`;

  return {
    titulo: "Adicionar plugins",
    pai: "plugin-install.php",
    bodyClass: "plugin-install-php",
    telaOpcoes: { opcoes: false, ajuda: "Os plugins estendem e expandem a funcionalidade do WordPress. Você pode instalar plugins automaticamente a partir do diretório de plugins do WordPress ou enviar um plugin no formato .zip." },
    html: `<div class="wrap plugin-install-tab-${aba}">
  <h1 class="wp-heading-inline">Adicionar plugins</h1>
  <button type="button" class="upload-view-toggle page-title-action hide-if-no-js" aria-expanded="false">Enviar plugin</button>
  <hr class="wp-header-end">
  <div class="upload-plugin-wrap"><div class="upload-plugin"><p class="install-help">Se você tem um plugin em formato .zip, você pode instalá-lo ou atualizá-lo enviando-o aqui.</p>
    <form class="wp-upload-form"><label class="screen-reader-text" for="pluginzip">Arquivo zip do plugin</label><input type="file" id="pluginzip" name="pluginzip" accept=".zip"><input type="submit" class="button" value="Instalar agora" disabled></form></div></div>
  <div class="wp-filter">
    <ul class="filter-links">
      ${aba === "search" ? '<li class="plugin-install-search"><a href="#" class="current" aria-current="page">Resultados da pesquisa</a></li>' : ""}
      ${tab("featured", "Destaque")}${tab("popular", "Populares")}${tab("recommended", "Recomendados")}${tab("favorites", "Favoritos")}
    </ul>
    <form class="search-form search-plugins" id="cms-busca-repo">
      <label class="screen-reader-text" for="typeselector">Tipo de pesquisa</label>
      <select name="type" id="typeselector"><option value="term" selected>Palavra-chave</option><option value="author">Autor</option><option value="tag">Tag</option></select>
      <label for="search-plugins"><span class="screen-reader-text">Pesquisar plugins</span><input type="search" name="s" id="search-plugins" value="${esc(termo)}" class="wp-filter-search" placeholder="Pesquisar plugins..."></label>
    </form>
  </div>
  <br class="clear">
  ${aba === "favorites" ? '<p>Se você marcou plugins como favoritos no WordPress.org, você pode pesquisá-los aqui.</p><form class="cms-favoritos"><p><label for="user">Seu nome de usuário do WordPress.org:</label> <input type="search" id="user" name="user" value=""> <input type="submit" class="button" value="Obter favoritos"></p></form>' : ""}
  ${aba === "featured" ? '<p>Os plugins estendem e expandem a funcionalidade do WordPress. Você pode instalar plugins automaticamente a partir do <a href="https://br.wordpress.org/plugins/">diretório de plugins do WordPress</a> ou enviar um plugin no formato .zip clicando no botão no topo desta página.</p>' : ""}
  <form id="plugin-filter" method="post">
    <div class="wp-list-table widefat plugin-install">
      <h2 class="screen-reader-text">Lista de plugins</h2>
      <div id="the-list">${aba === "favorites" ? "" : lista.length ? lista.map(card).join("") : '<div class="no-plugin-results">Nenhum plugin encontrado. Tente outra pesquisa.</div>'}</div>
    </div>
  </form>
  <span class="spinner"></span>
</div>`,
    init(raiz) {
      const campo = raiz.querySelector("#search-plugins");
      let t;
      const buscar = () => ctx.ir(campo.value.trim() ? `plugin-install.php?s=${encodeURIComponent(campo.value.trim())}&tab=search&type=term` : "plugin-install.php", null, { manterFoco: "#search-plugins" });
      campo.addEventListener("input", () => { clearTimeout(t); t = setTimeout(buscar, 600); });
      raiz.querySelector("#cms-busca-repo").addEventListener("submit", (e) => { e.preventDefault(); buscar(); });
      raiz.querySelector(".upload-view-toggle").addEventListener("click", (e) => {
        const aberto = document.body.classList.toggle("show-upload-view");
        e.currentTarget.setAttribute("aria-expanded", aberto);
      });
      raiz.addEventListener("click", async (e) => {
        const inst = e.target.closest(".install-now");
        const atv = e.target.closest(".activate-now");
        if (inst && !inst.classList.contains("updating-message")) {
          e.preventDefault();
          const s = inst.dataset.slug;
          inst.classList.add("updating-message");
          inst.textContent = "Instalando...";
          await espera(1800);
          store.state.plugins[s] = { active: false };
          await store.salvar({ origem: "Plugins", acao: "Instalou plugin", titulo: CATALOGO[s].nome });
          inst.classList.remove("updating-message");
          inst.classList.add("updated-message", "installed", "button-disabled");
          inst.textContent = "Instalado!";
          await espera(1000);
          inst.className = "button activate-now button-primary";
          inst.textContent = "Ativar";
          inst.setAttribute("aria-label", `Ativar ${CATALOGO[s].nome}`);
        } else if (atv) {
          e.preventDefault();
          const s = atv.dataset.slug;
          atv.classList.add("updating-message");
          atv.textContent = "Ativando...";
          store.state.plugins[s] = { active: true };
          await store.salvar({ origem: "Plugins", acao: "Ativou plugin", titulo: CATALOGO[s].nome });
          await espera(700);
          ctx.ir("plugins.php", aviso("success", "Plugin <strong>ativado</strong>."));
        }
      });
    }
  };
}

/* ================================================================ WPCODE */

const LOGO_WPCODE = `<svg class="cms-wpcode-logo" viewBox="0 0 148 30" xmlns="http://www.w3.org/2000/svg" aria-label="WPCode"><g fill="#3d3d3d"><path d="M10.5 7.4 3 15l7.5 7.6 2-2L7 15l5.5-5.6-2-2zm9 0-2 2L23 15l-5.5 5.6 2 2L27 15l-7.5-7.6z"/></g><text x="34" y="21" font-family="Inter,Arial,sans-serif" font-size="17" font-weight="700" fill="#3d3d3d">WPCode</text></svg>`;

function cabecalhoWpcode(atual) {
  const abas = [["wpcode", "Code Snippets"], ["wpcode-snippet-manager", "+ Adicionar snippet"], ["wpcode-headers-footers", "Cabeçalho e rodapé"], ["wpcode-library", "Biblioteca"], ["wpcode-generator", "Geradores"], ["wpcode-tools", "Ferramentas"], ["wpcode-settings", "Configurações"]];
  return `<div class="cms-wpcode-header"><div class="cms-wpcode-header-left">${LOGO_WPCODE}<span class="cms-wpcode-sep"></span><span class="cms-wpcode-title">${abas.find((a) => a[0] === atual)[1].replace("+ ", "")}</span></div>
  <div class="cms-wpcode-header-right"><a href="#" class="cms-wpcode-help"><span class="dashicons dashicons-editor-help"></span></a></div></div>
  <div class="cms-wpcode-tabs">${abas.map(([p, r]) => `<a href="#admin.php?page=${p}" class="${p === atual ? "active" : ""}">${r}</a>`).join("")}</div>`;
}

export function paginaWpcodeCabecalhoRodape(ctx) {
  const w = store.state.wpcode;
  const bloco = (id, titulo, ajuda, valor) => `<div class="cms-wpcode-metabox">
    <h2>${titulo}</h2>
    <p class="cms-wpcode-help-text">${ajuda}</p>
    <textarea name="${id}" id="wpcode_${id}" class="widefat" rows="8">${esc(valor)}</textarea>
  </div>`;
  return {
    titulo: "Cabeçalho e rodapé",
    bodyClass: "wpcode-admin-page cms-wpcode",
    html: `${cabecalhoWpcode("wpcode-headers-footers")}
<div class="wrap cms-wpcode-wrap">
  <hr class="wp-header-end">
  ${ctx.aviso || ""}
  <form id="cms-wpcode-form" class="cms-wpcode-content">
    ${bloco("header", "Cabeçalho", "Estes scripts serão impressos na seção <code>&lt;head&gt;</code>.", w.header)}
    ${bloco("body", "Corpo", "Estes scripts serão impressos logo abaixo da tag de abertura <code>&lt;body&gt;</code>.", w.body)}
    ${bloco("footer", "Rodapé", "Estes scripts serão impressos acima da tag de fechamento <code>&lt;/body&gt;</code>.", w.footer)}
    <p class="cms-wpcode-submit"><button type="submit" class="cms-wpcode-button">Salvar alterações</button></p>
  </form>
</div>`,
    init(raiz) {
      const eds = ["header", "body", "footer"].map((k) => [k, editorCodigo(raiz.querySelector(`#wpcode_${k}`), "htmlmixed")]);
      raiz.querySelector("#cms-wpcode-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const antes = { ...store.state.wpcode };
        eds.forEach(([k, ed]) => (store.state.wpcode[k] = ed.getValue()));
        const mudou = eds.filter(([k]) => antes[k] !== store.state.wpcode[k]).map(([k]) => ({ header: "Cabeçalho", body: "Corpo", footer: "Rodapé" }[k]));
        await store.salvar({
          origem: "WPCode > Cabeçalho e rodapé", acao: "Salvou", titulo: mudou.join(", ") || "sem alterações",
          codigo: `<!-- Cabeçalho -->\n${store.state.wpcode.header}\n\n<!-- Corpo -->\n${store.state.wpcode.body}\n\n<!-- Rodapé -->\n${store.state.wpcode.footer}`
        });
        ctx.ir("admin.php?page=wpcode-headers-footers", aviso("success", "Configurações salvas.", { inline: false }));
      });
    }
  };
}

export function paginaWpcodeOutras(ctx) {
  const pagina = ctx.q.get("page");
  const conteudo = {
    "wpcode": `<div class="cms-wpcode-empty"><h2>Você ainda não adicionou nenhum snippet.</h2><p>Use a página <a href="#admin.php?page=wpcode-headers-footers">Cabeçalho e rodapé</a> para inserir scripts de rastreamento (Google Analytics, Google Ads, Tag Manager, Meta Pixel) em todo o site.</p><p><a class="cms-wpcode-button" href="#admin.php?page=wpcode-headers-footers">Ir para Cabeçalho e rodapé</a></p></div>`,
    "wpcode-snippet-manager": `<div class="cms-wpcode-empty"><h2>Adicionar snippet</h2><p>Para scripts de rastreamento que devem aparecer em todas as páginas, use <a href="#admin.php?page=wpcode-headers-footers">Cabeçalho e rodapé</a>: cole o código no campo Cabeçalho (e o segundo bloco do Tag Manager no campo Corpo) e salve.</p></div>`,
    "wpcode-library": `<div class="cms-wpcode-empty"><h2>Biblioteca</h2><p>Conecte-se à biblioteca do WPCode para acessar snippets prontos.</p></div>`,
    "wpcode-generator": `<div class="cms-wpcode-empty"><h2>Geradores</h2><p>Gere snippets a partir de formulários prontos.</p></div>`,
    "wpcode-tools": `<div class="cms-wpcode-empty"><h2>Ferramentas</h2><p>Importe e exporte seus snippets.</p></div>`,
    "wpcode-settings": `<div class="cms-wpcode-empty"><h2>Configurações</h2><p>Nenhuma configuração adicional é necessária para a versão Lite.</p></div>`
  }[pagina] || "";
  return { titulo: "WPCode", bodyClass: "wpcode-admin-page cms-wpcode", html: `${cabecalhoWpcode(pagina)}<div class="wrap cms-wpcode-wrap"><hr class="wp-header-end">${conteudo}</div>` };
}

/* ================================================================ CODE SNIPPETS (menu "Snippets") */

const LOCAIS_SNIPPET = [["site_head", "Exibir na seção &lt;head&gt; do site."], ["body_open", "Exibir logo após a abertura da tag &lt;body&gt;."], ["site_footer", "Exibir no final da seção &lt;body&gt;, no rodapé."], ["shortcode", "Exibir apenas quando inserido em um post ou página."]];
const TIPOS = { php: "PHP", html: "HTML", css: "CSS", js: "JS" };

export function paginaSnippetsLista(ctx) {
  const lista = store.state.snippets;
  const linhas = lista.map((s) => `<tr class="${s.active ? "active-snippet" : "inactive-snippet"}" data-id="${s.id}">
    <th scope="row" class="check-column"><input type="checkbox" value="${s.id}"></th>
    <td class="column-activate"><a class="snippet-activation-switch" href="#" data-acao="alternar" data-id="${s.id}" title="${s.active ? "Desativar" : "Ativar"}" role="switch" aria-checked="${s.active}"></a></td>
    <td class="column-name column-primary"><a class="snippet-name" href="#admin.php?page=edit-snippet&id=${s.id}">${esc(s.title || "Snippet sem título")}</a>
      <div class="row-actions"><span class="edit"><a href="#admin.php?page=edit-snippet&id=${s.id}">Editar</a> | </span><span class="delete"><a href="#" class="delete" data-acao="excluir" data-id="${s.id}">Excluir</a></span></div></td>
    <td class="column-type"><span class="badge ${s.type}-badge">${TIPOS[s.type]}</span></td>
    <td class="column-description">${esc(s.desc || "")}</td>
    <td class="column-date">${dataCurta(s.modificado)}</td>
    <td class="column-priority">${s.priority || 10}</td>
  </tr>`);
  return {
    titulo: "Snippets",
    bodyClass: "code-snippets-admin",
    html: `<div class="wrap">
  <h1 class="wp-heading-inline">Snippets</h1>
  <a href="#admin.php?page=add-snippet" class="page-title-action">Adicionar novo</a>
  <a href="#admin.php?page=import-code-snippets" class="page-title-action">Importar</a>
  <hr class="wp-header-end">
  ${ctx.aviso || ""}
  <ul class="subsubsub"><li class="all"><a href="#admin.php?page=snippets" class="current">Todos <span class="count">(${lista.length})</span></a> |</li><li class="active"><a href="#admin.php?page=snippets">Ativos <span class="count">(${lista.filter((s) => s.active).length})</span></a> |</li><li class="inactive"><a href="#admin.php?page=snippets">Inativos <span class="count">(${lista.filter((s) => !s.active).length})</span></a></li></ul>
  <table class="wp-list-table widefat fixed striped table-view-list snippets"><thead><tr><td class="manage-column column-cb check-column"><input type="checkbox"></td><th class="manage-column column-activate"><span class="screen-reader-text">Ativar</span></th><th class="manage-column column-name column-primary">Nome</th><th class="manage-column column-type">Tipo</th><th class="manage-column column-description">Descrição</th><th class="manage-column column-date">Modificado</th><th class="manage-column column-priority">Prioridade</th></tr></thead>
  <tbody id="the-list">${linhas.join("") || `<tr class="no-items"><td class="colspanchange" colspan="7">Parece que você ainda não adicionou nenhum snippet. <a href="#admin.php?page=add-snippet">Adicione um agora</a>.</td></tr>`}</tbody></table>
</div>`,
    init(raiz) {
      raiz.addEventListener("click", async (e) => {
        const a = e.target.closest("[data-acao]");
        if (!a) return;
        e.preventDefault();
        const s = store.state.snippets.find((x) => x.id == a.dataset.id);
        if (a.dataset.acao === "alternar") {
          if (!s.active && s.type === "php" && /^\s*</.test(s.code)) {
            ctx.ir("admin.php?page=snippets", aviso("error", `Não foi possível ativar o snippet <strong>${esc(s.title)}</strong>: erro de sintaxe, token "&lt;" inesperado na linha 1. Para colar tags HTML/JavaScript use o tipo <strong>HTML</strong>.`));
            return;
          }
          s.active = !s.active;
          await store.salvar({ origem: "Code Snippets", acao: s.active ? "Ativou snippet" : "Desativou snippet", titulo: s.title, codigo: s.code });
          ctx.ir("admin.php?page=snippets", aviso("success", s.active ? "Snippet ativado." : "Snippet desativado."));
        } else if (a.dataset.acao === "excluir") {
          if (!confirm("Tem certeza de que deseja excluir este snippet permanentemente?")) return;
          store.state.snippets = store.state.snippets.filter((x) => x !== s);
          await store.salvar({ origem: "Code Snippets", acao: "Excluiu snippet", titulo: s.title, codigo: s.code });
          ctx.ir("admin.php?page=snippets", aviso("success", "Snippet excluído."));
        }
      });
    }
  };
}

export function paginaSnippetEditar(ctx) {
  const id = ctx.q.get("id");
  const existente = id ? store.state.snippets.find((s) => s.id == id) : null;
  const s = existente || { title: "", code: "", type: ctx.q.get("type") || "php", location: "site_head", priority: 10, active: false, desc: "" };
  const modoCM = { php: "php", html: "htmlmixed", css: "css", js: "javascript" }[s.type];
  return {
    titulo: existente ? "Editar snippet" : "Adicionar novo snippet",
    pai: existente ? "admin.php?page=snippets" : "admin.php?page=add-snippet",
    bodyClass: "code-snippets-admin",
    html: `<div class="wrap">
  <h1 class="wp-heading-inline">${existente ? "Editar snippet" : "Adicionar novo snippet"}</h1>
  ${existente ? '<a href="#admin.php?page=add-snippet" class="page-title-action">Adicionar novo</a>' : ""}
  <hr class="wp-header-end">
  ${ctx.aviso || ""}
  <form id="snippet-form" class="cms-snippet-form snippet-type-${s.type}">
    <div id="titlediv"><div id="titlewrap"><label for="title" class="screen-reader-text">Nome</label><input id="title" type="text" autocomplete="off" name="snippet_name" value="${esc(s.title)}" placeholder="Insira o título aqui"></div></div>
    <h2 class="nav-tab-wrapper" id="snippet-type-tabs">${Object.entries(TIPOS).map(([k, r]) => `<a href="#" class="nav-tab${s.type === k ? " nav-tab-active" : ""}" data-tipo="${k}"${existente ? ' aria-disabled="true"' : ""}>${r} <span class="badge">${k === "html" ? "Conteúdo" : k === "php" ? "Funções" : "Estilos"}</span></a>`).join("")}</h2>
    <h2><label for="snippet_code">Código</label></h2>
    <div class="snippet-editor"><textarea id="snippet_code" name="snippet_code" rows="20">${esc(s.code)}</textarea></div>
    <div class="cms-snippet-locais"${s.type === "html" ? "" : " hidden"}>
      <h2>Local</h2>
      ${LOCAIS_SNIPPET.map(([v, r]) => `<p><label><input type="radio" name="location" value="${v}"${s.location === v ? " checked" : ""}> ${r}</label></p>`).join("")}
    </div>
    <h2><label for="snippet_description">Descrição</label></h2>
    <textarea id="snippet_description" class="large-text" rows="3">${esc(s.desc || "")}</textarea>
    <p><label for="snippet_priority">Prioridade</label> <input type="number" id="snippet_priority" value="${s.priority || 10}" class="small-text"></p>
    <p class="submit">
      <input type="submit" name="save_snippet" class="button button-primary" value="Salvar alterações">
      <input type="submit" name="save_snippet_activate" class="button" value="${s.active ? "Salvar alterações e desativar" : "Salvar alterações e ativar"}">
      ${existente ? '<a href="#" class="button cms-snippet-excluir">Excluir</a>' : ""}
    </p>
  </form>
</div>`,
    init(raiz) {
      const ed = editorCodigo(raiz.querySelector("#snippet_code"), modoCM);
      let tipo = s.type;
      raiz.querySelectorAll("#snippet-type-tabs .nav-tab").forEach((t) =>
        t.addEventListener("click", (e) => {
          e.preventDefault();
          if (existente) return;
          tipo = t.dataset.tipo;
          raiz.querySelectorAll("#snippet-type-tabs .nav-tab").forEach((x) => x.classList.toggle("nav-tab-active", x === t));
          raiz.querySelector(".cms-snippet-locais").hidden = tipo !== "html";
          ed.setOption && ed.setOption("mode", { php: "application/x-httpd-php", html: "htmlmixed", css: "text/css", js: "javascript" }[tipo]);
        })
      );
      let botao = "save_snippet";
      raiz.querySelectorAll('#snippet-form input[type="submit"]').forEach((b) => b.addEventListener("click", () => (botao = b.name)));
      raiz.querySelector("#snippet-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const item = existente || { id: store.novoId(), active: false };
        Object.assign(item, {
          title: raiz.querySelector("#title").value.trim(),
          code: ed.getValue(),
          type: tipo,
          location: (raiz.querySelector('input[name="location"]:checked') || {}).value || "site_head",
          desc: raiz.querySelector("#snippet_description").value,
          priority: Number(raiz.querySelector("#snippet_priority").value) || 10,
          modificado: agora()
        });
        let msg = "Snippet <strong>atualizado</strong>.";
        if (botao === "save_snippet_activate") {
          if (!item.active && item.type === "php" && /^\s*</.test(item.code)) {
            msg = 'O snippet foi salvo, mas <strong>não pôde ser ativado</strong> porque o código contém um erro: erro de sintaxe, token "&lt;" inesperado na linha 1. Para tags HTML/JavaScript, use o tipo <strong>HTML</strong> e escolha o local.';
            if (!existente) store.state.snippets.push(item);
            await store.salvar({ origem: "Code Snippets", acao: "Salvou snippet (erro ao ativar)", titulo: item.title, codigo: item.code });
            ctx.ir(`admin.php?page=edit-snippet&id=${item.id}`, aviso("error", msg));
            return;
          }
          item.active = !item.active;
          msg = item.active ? "Snippet <strong>atualizado e ativado</strong>." : "Snippet <strong>atualizado e desativado</strong>.";
        }
        if (!existente) store.state.snippets.push(item);
        await store.salvar({ origem: "Code Snippets", acao: item.active ? "Salvou snippet ativo" : "Salvou snippet", titulo: `${item.title || "(sem título)"} — ${TIPOS[item.type]}`, codigo: item.code });
        ctx.ir(`admin.php?page=edit-snippet&id=${item.id}`, aviso("success", msg));
      });
      const exc = raiz.querySelector(".cms-snippet-excluir");
      if (exc) exc.addEventListener("click", async (e) => {
        e.preventDefault();
        if (!confirm("Tem certeza de que deseja excluir este snippet permanentemente?")) return;
        store.state.snippets = store.state.snippets.filter((x) => x !== existente);
        await store.salvar({ origem: "Code Snippets", acao: "Excluiu snippet", titulo: existente.title, codigo: existente.code });
        ctx.ir("admin.php?page=snippets", aviso("success", "Snippet excluído."));
      });
    }
  };
}

/* ================================================================ SITE KIT */

export function paginaSiteKit(ctx) {
  const k = store.state.sitekit;
  const config = ctx.q.get("page") === "googlesitekit-settings";
  const campo = (id, rotulo, ph, valor, ajuda) => `<div class="cms-gsk-field"><label for="gsk_${id}">${rotulo}</label><input type="text" id="gsk_${id}" value="${esc(valor)}" placeholder="${ph}" autocomplete="off" spellcheck="false"><p>${ajuda}</p></div>`;
  return {
    titulo: config ? "Configurações" : "Painel",
    bodyClass: "googlesitekit-plugin",
    html: `<div class="cms-gsk-header"><span class="cms-gsk-logo"><svg viewBox="0 0 20 20" width="22" height="22"><path fill="#4285f4" d="M18.2 10.2c0-.6-.1-1.2-.2-1.7H10v3.3h4.6a3.9 3.9 0 0 1-1.7 2.6v2.1h2.8c1.6-1.5 2.5-3.7 2.5-6.3z"/><path fill="#34a853" d="M10 18.5c2.3 0 4.2-.8 5.7-2.1l-2.8-2.1c-.8.5-1.7.8-2.9.8-2.2 0-4.1-1.5-4.8-3.6H2.4v2.2A8.5 8.5 0 0 0 10 18.5z"/><path fill="#fbbc05" d="M5.2 11.5a5.1 5.1 0 0 1 0-3.3V6H2.4a8.5 8.5 0 0 0 0 7.6l2.8-2.1z"/><path fill="#ea4335" d="M10 4.8c1.3 0 2.4.4 3.3 1.3l2.5-2.5A8.5 8.5 0 0 0 2.4 6l2.8 2.2C5.9 6.2 7.8 4.8 10 4.8z"/></svg> Site Kit</span></div>
<div class="wrap cms-gsk-wrap">
  <hr class="wp-header-end">
  ${ctx.aviso || ""}
  <div class="cms-gsk-card">
    <h2>${k.configurado && !config ? "Serviços do Google conectados" : "Configure o Site Kit"}</h2>
    <p>${k.configurado && !config
      ? "As tags abaixo estão sendo inseridas automaticamente em todas as páginas do site."
      : "Informe os IDs dos serviços do Google. O Site Kit vai inserir as tags correspondentes (gtag.js e Google Tag Manager) em todas as páginas do site."}</p>
    <form id="cms-gsk-form">
      ${campo("analytics", "Google Analytics 4 — ID da métrica", "G-XXXXXXXXXX", k.analytics, "Em Analytics: Administrador &gt; Fluxos de dados &gt; seu fluxo &gt; ID da métrica.")}
      ${campo("ads", "Google Ads — ID da tag de conversão", "AW-XXXXXXXXX", k.ads, "No Google Ads: Ferramentas &gt; Conversões &gt; Configurar tag &gt; ID de conversão.")}
      ${campo("tagmanager", "Google Tag Manager — ID do contêiner", "GTM-XXXXXXX", k.tagmanager, "No Tag Manager, ao lado do nome do contêiner.")}
      <p><button type="submit" class="cms-gsk-button">${k.configurado ? "Salvar" : "Concluir configuração"}</button>
      ${k.configurado ? '<button type="button" class="cms-gsk-link" id="cms-gsk-desconectar">Desconectar serviços</button>' : ""}</p>
    </form>
  </div>
</div>`,
    init(raiz) {
      const val = (id) => raiz.querySelector(`#gsk_${id}`).value.trim().toUpperCase();
      raiz.querySelector("#cms-gsk-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const dados = { analytics: val("analytics"), ads: val("ads"), tagmanager: val("tagmanager") };
        const erros = [];
        if (dados.analytics && !/^G-[A-Z0-9]+$/.test(dados.analytics)) erros.push("O ID do Google Analytics deve começar com <strong>G-</strong>.");
        if (dados.ads && !/^AW-[0-9]+$/.test(dados.ads)) erros.push("O ID do Google Ads deve começar com <strong>AW-</strong> seguido de números.");
        if (dados.tagmanager && !/^GTM-[A-Z0-9]+$/.test(dados.tagmanager)) erros.push("O ID do Tag Manager deve começar com <strong>GTM-</strong>.");
        if (erros.length) { ctx.ir(ctx.rotaAtual, aviso("error", erros.join("<br>"))); return; }
        Object.assign(store.state.sitekit, dados, { configurado: !!(dados.analytics || dados.ads || dados.tagmanager) });
        await store.salvar({ origem: "Site Kit by Google", acao: "Salvou IDs", titulo: [dados.analytics, dados.ads, dados.tagmanager].filter(Boolean).join(", ") || "(vazio)", codigo: store.publico().head });
        ctx.ir("admin.php?page=googlesitekit-dashboard", aviso("success", "Configuração do Site Kit salva. As tags do Google já estão ativas no site."));
      });
      const desc = raiz.querySelector("#cms-gsk-desconectar");
      if (desc) desc.addEventListener("click", async () => {
        store.state.sitekit = { analytics: "", tagmanager: "", ads: "", configurado: false };
        await store.salvar({ origem: "Site Kit by Google", acao: "Desconectou serviços", titulo: "" });
        ctx.ir("admin.php?page=googlesitekit-dashboard", aviso("success", "Serviços desconectados."));
      });
    }
  };
}

/* ================================================================ EDITOR DE ARQUIVO DE TEMA */

export function paginaEditorTema(ctx) {
  const arq = THEME_FILES.find((f) => f.file === ctx.q.get("file")) || THEME_FILES[0];
  const conteudo = store.state.themeFiles[arq.file] ?? PRISTINE[arq.file];
  const avisoVisto = sessionStorage.getItem("wpcms_editor_ok") === "1";
  return {
    titulo: "Editar temas",
    pai: "theme-editor.php",
    bodyClass: "theme-editor-php",
    telaOpcoes: { opcoes: false, ajuda: "Você pode usar o editor de arquivos de temas para fazer alterações em qualquer um dos arquivos CSS e PHP do seu tema. Esteja ciente de que, se você fizer alterações, as atualizações do tema substituirão suas personalizações." },
    html: `<div class="wrap">
  <h1>Editar temas</h1>
  ${ctx.aviso || ""}
  <div class="fileedit-sub">
    <h2 class="theme-title">${THEME.name}: ${arq.label} (<span>${arq.file}</span>)</h2>
    <div class="alignright"><form id="cms-tema-sel"><label for="theme" id="theme-plugin-editor-selector">Selecione o tema para editar: </label><select name="theme" id="theme"><option value="${THEME.slug}" selected="selected">${THEME.name}</option><option value="twentytwentyfive">Twenty Twenty-Five</option></select> <input type="submit" class="button" value="Selecionar"></form></div>
    <br class="clear">
  </div>
  <div id="templateside">
    <h2 id="theme-files-label">Arquivos do tema</h2>
    <ul role="tree" aria-labelledby="theme-files-label">
      ${THEME_FILES.map((f) => {
        const rotulo = f.label === f.file ? f.file : `${f.label}<br><span class="nonessential">(${f.file})</span>`;
        return f.file === arq.file
          ? `<li role="treeitem" class="current-file" aria-current="true"><span class="notice notice-info">${rotulo}</span></li>`
          : `<li role="none"><a role="treeitem" tabindex="-1" href="#theme-editor.php?file=${encodeURIComponent(f.file)}&theme=${THEME.slug}">${rotulo}</a></li>`;
      }).join("")}
    </ul>
  </div>
  <form name="template" id="template" method="post">
    <div><label for="newcontent" id="theme-plugin-editor-label">Conteúdo do arquivo selecionado:</label>
      <textarea cols="70" rows="30" name="newcontent" id="newcontent">${esc(conteudo)}</textarea>
    </div>
    <div id="documentation" class="hide-if-no-js"><label for="docs-list">Documentação:</label> <select name="docs-list" id="docs-list"><option value="">Nome da função...</option><option>wp_head</option><option>wp_body_open</option><option>wp_footer</option><option>body_class</option><option>get_template_part</option></select> <input disabled id="docs-lookup" type="button" class="button" value="Consultar"></div>
    <div><div class="editor-notices"></div>
      <p class="submit"><input type="submit" name="submit" id="submit" class="button button-primary" value="Atualizar arquivo"> <span class="spinner"></span></p>
    </div>
  </form>
  <br class="clear">
</div>
${avisoVisto ? "" : `<div id="file-editor-warning" class="notification-dialog-wrap file-editor-warning hide-if-no-js">
  <div class="notification-dialog-background"></div>
  <div class="notification-dialog" role="dialog" aria-labelledby="file-editor-warning-title" tabindex="0">
    <div class="file-editor-warning-content">
      <div class="file-editor-warning-message">
        <h1 id="file-editor-warning-title">Atenção!</h1>
        <p>Você parece estar fazendo edições diretas no seu tema através do painel do WordPress. Recomendamos que não edite seu tema diretamente, pois isso pode quebrar seu site e suas alterações podem ser perdidas em atualizações futuras.</p>
        <p>Se você decidir prosseguir com edições diretas, use um gerenciador de arquivos para criar uma cópia com um novo nome e mantenha o original. Assim, você poderá reativar uma versão funcional, caso algo dê errado.</p>
      </div>
      <p><a class="button file-editor-warning-go-back" href="#index.php">Voltar</a> <button type="button" class="file-editor-warning-dismiss button button-primary">Eu entendo</button></p>
    </div>
  </div>
</div>`}`,
    init(raiz) {
      const ed = editorCodigo(raiz.querySelector("#newcontent"), arq.mode);
      raiz.querySelector("#cms-tema-sel").addEventListener("submit", (e) => e.preventDefault());
      const aviso1 = raiz.querySelector("#file-editor-warning");
      if (aviso1) {
        document.body.classList.add("modal-open");
        aviso1.querySelector(".file-editor-warning-dismiss").addEventListener("click", () => {
          sessionStorage.setItem("wpcms_editor_ok", "1");
          aviso1.remove();
          document.body.classList.remove("modal-open");
          ed.refresh();
          ed.focus && ed.focus();
        });
      }
      raiz.querySelector("#template").addEventListener("submit", async (e) => {
        e.preventDefault();
        const spinner = raiz.querySelector(".submit .spinner");
        spinner.classList.add("is-active");
        const novo = ed.getValue();
        if (novo === PRISTINE[arq.file]) delete store.state.themeFiles[arq.file];
        else store.state.themeFiles[arq.file] = novo;
        await store.salvar({ origem: "Aparência > Editor de arquivo de tema", acao: "Atualizou arquivo", titulo: `${THEME.name}: ${arq.file}`, codigo: novo });
        spinner.classList.remove("is-active");
        raiz.querySelector(".editor-notices").innerHTML = '<div class="notice notice-success is-dismissible"><p>Arquivo editado com sucesso.</p><button type="button" class="notice-dismiss"><span class="screen-reader-text">Dispensar este aviso.</span></button></div>';
        raiz.querySelector(".editor-notices .notice-dismiss").addEventListener("click", (ev) => ev.target.closest(".notice").remove());
      });
    }
  };
}

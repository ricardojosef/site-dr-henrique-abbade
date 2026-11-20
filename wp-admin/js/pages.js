// Páginas gerais do painel (Painel, Atualizações, Posts, Páginas, Mídia, Usuários, Configurações...)
import { store, agora } from "./store.js";
import { esc, aviso, postbox, dataBR, dataCurta, editorCodigo } from "./ui.js";
import { WP_VERSAO, nomeSite, urlSite } from "./chrome.js";
import { CATALOGO } from "./pages-codigo.js";
import { THEME } from "./theme-files.js";

const ativo = (slug) => !!(store.state.plugins[slug] && store.state.plugins[slug].active);
const MIDIA = ["hero-v1.jpg", "hero-v2.jpg", "sobre-dr-henrique.jpg", "protese-joelho.jpg", "modelo-joelho.jpg", "agendamento-dr-henrique.jpg", "fundo-cta-duotone.jpg", "logo-selo.png", "logo-monograma.png", "favicon.png", "hero-v1-mobile.jpg", "hero-v2-mobile.jpg"];

/* ================================================================ PAINEL */

export function paginaPainel(ctx) {
  const s = store.state;
  const posts = s.posts.filter((p) => p.type === "post" && p.status === "publish").length;
  const paginas = s.posts.filter((p) => p.type === "page" && p.status === "publish").length;
  const rascunhos = s.posts.filter((p) => p.status === "draft" && p.type === "post").slice(-3).reverse();

  const updraft = s.dismissed.updraft || !ativo("updraftplus") ? "" : `<div class="updraft-ad-container updated notice is-dismissible" data-dispensa="updraft">
  <div class="cms-updraft-notice">
    <div class="cms-updraft-text">
      <h3 class="updraft-notice-heading">Obrigado por instalar o UpdraftPlus!</h3>
      <p>Se você está satisfeito com o UpdraftPlus, vai adorar o UpdraftPlus Premium! Proteja seu investimento no WordPress, com recursos premium, ou confira abaixo nossos outros plugins com classificação de 5 estrelas:</p>
      <p><a href="#">UpdraftPlus Premium</a>: Atualize para fazer backups automáticos antes das atualizações, backups incrementais, mais locais de armazenamento remoto, suporte premium e <a href="#">mais</a></p>
      <p><a href="#">WP-Optimize</a>: Acelere e otimize seu site WordPress. Armazene seu site em cache, limpe o banco de dados e compacte as imagens.</p>
      <p><a href="#">All-In-One Security (AIOS)</a>: Ainda está indeciso? Proteja seu site WordPress com o AIOS. Completo, econômico, com classificação de 5 estrelas e fácil de usar.</p>
      <p><a href="#">Internal Link Juicer</a>: Automatize a criação de links internos no seu site WordPress. Economize tempo e melhore o SEO! Você não precisa ser um especialista em SEO para usar este plugin.</p>
      <p><a href="#">WP Overnight</a>: Complementos de qualidade para WooCommerce. Desenvolvido para otimizar sua loja, melhorar a experiência do usuário e aumentar a receita!</p>
      <p><a href="#">Burst Statistics</a>: Tenha informações claras e úteis sobre os visitantes do seu site. Respeita a privacidade, é hospedado localmente e foi desenvolvido com foco na clareza.</p>
      <p><strong>Mais plugins de qualidade :</strong> <a href="#">Plugins premium para WooCommerce</a> | <a href="#">Plugin gratuito de segurança de dois fatores</a></p>
    </div>
    <div class="cms-updraft-logo"><img src="images/plugins/updraftplus-icon-256x256.png" alt="UpdraftPlus" width="150" height="150"></div>
    <a class="cms-updraft-dismiss cms-topo" href="#" data-dispensar="updraft">Dispensar (por 12 meses)</a>
    <a class="cms-updraft-dismiss" href="#" data-dispensar="updraft">Dispensar (por 12 meses)</a>
  </div>
  <button type="button" class="notice-dismiss"><span class="screen-reader-text">Dispensar este aviso.</span></button>
</div>`;

  const rankMath = ativo("seo-by-rank-math") ? postbox("rank_math_dashboard_widget", '<span class="cms-rm-title"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path fill="#1d2327" d="M16.8 3.2 12.3 6l1.5 1.1-3.6 4.6-3-2.4-4.9 6.1 1.2 1 3.9-4.9 3 2.4 4.6-5.9 1.4 1z"/><path fill="#1d2327" d="M2 18h16v1.5H2z"/></svg> Visão geral do Rank Math</span>', `
    <div class="rank-math-blog-title">Últimos posts do blog do Rank Math</div>
    <ul class="rank-math-blog-list">
      <li><span class="rank-math-new-badge">Novo</span> <a href="#">Content AI 2.0: Introducing AI SEO Inside WordPress</a></li>
      <li><a href="#">How to Optimize WordPress Category &amp; Tag Pages</a></li>
      <li><a href="#">Best Rank Tracking Tools for Agencies: 8 Top Picks</a></li>
    </ul>
    <div class="rank-math-widget-footer"><a href="#">Blog <span class="dashicons dashicons-external"></span></a> <a href="#">Ajuda <span class="dashicons dashicons-external"></span></a> <a href="#" class="cms-rm-pro">Seja Pro <span class="dashicons dashicons-external"></span></a></div>`) : "";

  const rascunho = postbox("dashboard_quick_press", "Rascunho rápido", `
    <form name="post" id="quick-press" class="initial-form hide-if-no-js">
      <div class="input-text-wrap" id="title-wrap"><label for="cms-qp-title">Título</label><input type="text" name="post_title" id="cms-qp-title" autocomplete="off"></div>
      <div class="textarea-wrap" id="description-wrap"><label for="cms-qp-content">Conteúdo</label><textarea name="content" id="cms-qp-content" placeholder="O que você está pensando?" class="mceEditor" rows="3" cols="15" autocomplete="off"></textarea></div>
      <p class="submit"><input type="submit" name="save" id="save-post" class="button button-primary" value="Salvar rascunho"><br class="clear"></p>
    </form>
    ${rascunhos.length ? `<div class="drafts"><p class="view-all"><a href="#edit.php?post_status=draft">Ver todos os rascunhos</a></p><h2 class="hide-if-no-js">Seus rascunhos recentes</h2><ul>${rascunhos.map((p) => `<li><div class="draft-title"><a href="#post.php?post=${p.id}&action=edit">${esc(p.title || "(sem título)")}</a><time datetime="${p.date}">${dataBR(p.date, false)}</time></div>${p.content ? `<p>${esc(p.content.slice(0, 80))}</p>` : ""}</li>`).join("")}</ul></div>` : ""}`);

  const agoraBox = postbox("dashboard_right_now", "Agora", `
    <div class="main"><ul>
      <li class="post-count"><a href="#edit.php">${posts} Post${posts === 1 ? "" : "s"}</a></li>
      <li class="page-count"><a href="#edit.php?post_type=page">${paginas} Página${paginas === 1 ? "" : "s"}</a></li>
      <li class="comment-count"><a href="#edit-comments.php">1 Comentário</a></li>
    </ul>
    <p id="wp-version-message"><span id="wp-version">WordPress ${WP_VERSAO} executando o tema <a href="#themes.php">${THEME.name}</a>.</span></p>
    <p class="search-engines-info"><a href="#options-reading.php">Mecanismos de pesquisa desencorajados</a></p></div>`);

  const atividade = postbox("dashboard_activity", "Atividade", `
    <div id="activity-widget"><div id="published-posts" class="activity-block"><h3>Publicados recentemente</h3><ul>${s.posts.filter((p) => p.status === "publish").slice(0, 5).map((p) => `<li><span>${dataBR(p.date)}</span> <a href="#post.php?post=${p.id}&action=edit">${esc(p.title)}</a></li>`).join("")}</ul></div>
    <div id="latest-comments" class="activity-block table-view-list"><h3>Comentários recentes</h3><ul id="the-comment-list"><li class="comment even thread-even depth-1 comment-item approved"><img alt="" src="images/avatar-mm.jpg" class="avatar avatar-50 photo" height="50" width="50"><div class="dashboard-comment-wrap has-row-actions"><p class="comment-meta">De <cite class="comment-author"><a href="https://br.wordpress.org/" class="url">Um comentarista do WordPress</a></cite> em <a href="#">Olá, mundo!</a></p><blockquote><p>Olá, isso é um comentário. Para começar a moderar, editar e excluir comentários, visite a tela de Comentários no painel.</p></blockquote></div></li></ul>
    <h3 class="screen-reader-text">Ver mais comentários</h3><ul class="subsubsub"><li class="all"><a href="#edit-comments.php">Todos <span class="count">(1)</span></a> |</li><li class="mine"><a href="#edit-comments.php">Meus <span class="count">(0)</span></a> |</li><li class="moderated"><a href="#edit-comments.php">Pendentes <span class="count">(0)</span></a> |</li><li class="approved"><a href="#edit-comments.php">Aprovados <span class="count">(1)</span></a> |</li><li class="spam"><a href="#edit-comments.php">Spam <span class="count">(0)</span></a> |</li><li class="trash"><a href="#edit-comments.php">Lixeira <span class="count">(0)</span></a></li></ul></div></div>`);

  const eventos = postbox("dashboard_primary", "Eventos e notícias do WordPress", `
    <div class="wordpress-news hide-if-no-js"><div class="community-events"><div class="activity-block"><p><strong>Participe de um próximo evento perto de você.</strong> <button class="button-link community-events-toggle-location" aria-expanded="false"><span class="dashicons dashicons-location" aria-hidden="true"></span> Selecionar local</button></p></div>
    <ul class="community-events-results activity-block last"><li class="event-none">Não há eventos agendados perto de você no momento. Gostaria de <a href="https://make.wordpress.org/community/handbook/meetup-organizer/welcome/">organizar um</a>?</li></ul></div>
    <div class="rss-widget"><ul><li><a class="rsswidget" href="https://br.wordpress.org/news/">WordPress ${WP_VERSAO} — versão de manutenção e segurança</a></li><li><a class="rsswidget" href="https://br.wordpress.org/news/">WP Café: novidades da comunidade WordPress no Brasil</a></li></ul></div></div>
    <p class="community-events-footer"><a href="https://br.wordpress.org/events/" target="_blank">Encontros <span class="screen-reader-text"> (abre em uma nova aba)</span><span aria-hidden="true" class="dashicons dashicons-external"></span></a> | <a href="https://central.wordcamp.org/schedule/" target="_blank">WordCamps <span aria-hidden="true" class="dashicons dashicons-external"></span></a> | <a href="https://br.wordpress.org/news/" target="_blank">Notícias <span aria-hidden="true" class="dashicons dashicons-external"></span></a></p>`);

  return {
    titulo: "Painel",
    pai: "index.php",
    bodyClass: "index-php",
    telaOpcoes: { opcoes: true },
    html: `<div class="wrap">
  <h1>Painel</h1>
  ${ctx.aviso || ""}
  ${updraft}
  <div id="dashboard-widgets-wrap"><div id="dashboard-widgets" class="metabox-holder">
    <div id="postbox-container-1" class="postbox-container"><div id="normal-sortables" class="meta-box-sortables">${rankMath}${agoraBox}${atividade}</div></div>
    <div id="postbox-container-2" class="postbox-container"><div id="side-sortables" class="meta-box-sortables">${rascunho}${eventos}</div></div>
    <div id="postbox-container-3" class="postbox-container"><div id="column3-sortables" class="meta-box-sortables empty-container" data-emptystring="Arraste caixas aqui"></div></div>
    <div id="postbox-container-4" class="postbox-container"><div id="column4-sortables" class="meta-box-sortables empty-container" data-emptystring="Arraste caixas aqui"></div></div>
  </div></div>
</div>`,
    init(raiz) {
      const qp = raiz.querySelector("#quick-press");
      qp.addEventListener("submit", async (e) => {
        e.preventDefault();
        const t = raiz.querySelector("#cms-qp-title").value.trim(), c = raiz.querySelector("#cms-qp-content").value.trim();
        if (!t && !c) return;
        store.state.posts.push({ id: store.novoId(), type: "post", title: t, content: c, status: "draft", date: agora(), author: store.usuario.login, categories: ["Sem categoria"] });
        await store.salvar();
        ctx.ir("index.php");
      });
      raiz.querySelectorAll("[data-dispensar]").forEach((d) =>
        d.addEventListener("click", (e) => { e.preventDefault(); d.closest(".notice").querySelector(".notice-dismiss").click(); })
      );
    }
  };
}

/* ================================================================ ATUALIZAÇÕES */

export function paginaAtualizacoes() {
  const comUpd = Object.keys(store.state.plugins).filter((s) => CATALOGO[s] && CATALOGO[s].nova);
  return {
    titulo: "Atualizações do WordPress",
    pai: "update-core.php",
    html: `<div class="wrap">
  <h1>Atualizações do WordPress</h1>
  <p>Aqui você pode encontrar informações sobre atualizações, definir atualizações automáticas e ver o que vem por aí no WordPress.</p>
  <h2 class="wp-current-version">Versão atual: ${WP_VERSAO}</h2>
  <p class="update-last-checked">Última verificação em ${dataBR(agora())}. <a href="#update-core.php">Verificar novamente</a></p>
  <p class="auto-update-status">Este site é atualizado automaticamente apenas com versões de manutenção e segurança do WordPress.</p>
  <h2 class="response">Você tem a versão mais recente do WordPress.</h2>
  <ul class="core-updates"><li><p>Se precisar reinstalar a versão ${WP_VERSAO}–pt_BR, você pode fazer isso aqui:</p>
    <form class="upgrade"><p><input type="button" class="button" value="Reinstalar a versão ${WP_VERSAO}–pt_BR"></p></form></li></ul>
  <h2>Plugins</h2>
  <p>Os plugins a seguir têm novas versões disponíveis. Marque os que deseja atualizar e clique em "Atualizar plugins".</p>
  <table class="widefat updates-table" id="update-plugins-table"><thead><tr><td class="manage-column check-column"><input type="checkbox" id="plugins-select-all"></td><td class="manage-column"><label for="plugins-select-all">Selecionar tudo</label></td></tr></thead>
  <tbody class="plugins">${comUpd.map((s) => `<tr><td class="check-column"><input type="checkbox" name="checked[]" value="${s}"></td><td class="plugin-title"><p><img src="images/plugins/${CATALOGO[s].icone}" width="85" height="85" class="updates-table-screenshot" alt=""><strong>${esc(CATALOGO[s].nome)}</strong>Você tem a versão ${CATALOGO[s].versao} instalada. Atualize para ${CATALOGO[s].nova}. <a href="#">Ver detalhes da versão ${CATALOGO[s].nova}.</a><br>Compatibilidade com o WordPress ${WP_VERSAO}: 100% (de acordo com o autor)</p></td></tr>`).join("")}</tbody></table>
  <p><input class="button" type="button" value="Atualizar plugins"></p>
  <h2>Temas</h2><p>Seus temas estão todos atualizados.</p>
  <h2>Traduções</h2><p>Suas traduções estão todas atualizadas.</p>
</div>`
  };
}

/* ================================================================ POSTS / PÁGINAS */

export function paginaListaPosts(ctx) {
  const tipo = ctx.q.get("post_type") === "page" ? "page" : "post";
  const status = ctx.q.get("post_status") || "all";
  const todos = store.state.posts.filter((p) => p.type === tipo);
  const autor = ctx.q.get("author");
  const lista = todos.filter((p) => (status === "all" ? p.status !== "trash" : p.status === status) && (!autor || p.author === autor));
  const n = (st) => todos.filter((p) => (st === "all" ? p.status !== "trash" : p.status === st)).length;
  const base = tipo === "page" ? "edit.php?post_type=page" : "edit.php";
  const titulo = tipo === "page" ? "Páginas" : "Posts";
  const filtro = (st, rot) => (n(st) ? `<li class="${st}"><a href="#${base}${st === "all" ? "" : `${tipo === "page" ? "&" : "?"}post_status=${st}`}"${status === st ? ' class="current" aria-current="page"' : ""}>${rot} <span class="count">(${n(st)})</span></a>` : "");
  const estados = (p) => [p.status === "draft" ? "Rascunho" : "", p.front ? "Página inicial" : "", p.privacy ? "Página de política de privacidade" : ""].filter(Boolean);
  const linhas = lista.map((p) => `<tr id="post-${p.id}" class="iedit author-self level-0 type-${tipo} status-${p.status} hentry">
    <th scope="row" class="check-column"><input id="cb-select-${p.id}" type="checkbox" value="${p.id}"></th>
    <td class="title column-title has-row-actions column-primary page-title"><strong><a class="row-title" href="#post.php?post=${p.id}&action=edit">${esc(p.title || "(sem título)")}</a>${estados(p).length ? ` — <span class="post-state">${estados(p).join("</span>, <span class=\"post-state\">")}</span>` : ""}</strong>
      <div class="row-actions"><span class="edit"><a href="#post.php?post=${p.id}&action=edit">Editar</a> | </span><span class="trash"><a href="#" class="submitdelete" data-lixeira="${p.id}">Lixeira</a> | </span><span class="view"><a href="${esc(urlSite())}" rel="bookmark">Ver</a></span></div></td>
    <td class="author column-author"><a href="#${base}${tipo === "page" ? "&" : "?"}author=${esc(p.author)}">${esc(store.perfil(p.author).display_name)}</a></td>
    ${tipo === "post" ? `<td class="categories column-categories"><a href="#">${(p.categories || ["Sem categoria"]).join(", ")}</a></td><td class="tags column-tags"><span aria-hidden="true">—</span></td>` : ""}
    <td class="comments column-comments"><div class="post-com-count-wrapper"><span aria-hidden="true">—</span></div></td>
    <td class="rank_math_seo_details column-rank_math_seo_details">${ativo("seo-by-rank-math") ? '<span class="rank-math-seo-score"><strong>N/A</strong></span>' : ""}</td>
    <td class="date column-date">${p.status === "publish" ? "Publicado" : "Última modificação"}<br>${dataCurta(p.date)}</td>
  </tr>`);
  const colspan = tipo === "post" ? 8 : 6;
  return {
    titulo,
    pai: base,
    bodyClass: tipo === "page" ? "post-type-page" : "post-type-post",
    html: `<div class="wrap">
  <h1 class="wp-heading-inline">${titulo}</h1>
  <a href="#post-new.php${tipo === "page" ? "?post_type=page" : ""}" class="page-title-action">${tipo === "page" ? "Adicionar nova página" : "Adicionar novo post"}</a>
  <hr class="wp-header-end">
  ${ctx.aviso || ""}
  <ul class="subsubsub">${[filtro("all", "Todos"), filtro("publish", "Publicados"), filtro("draft", "Rascunhos"), filtro("trash", "Lixeira")].filter(Boolean).join(" |</li>")}</li></ul>
  <p class="search-box"><label class="screen-reader-text" for="post-search-input">Pesquisar ${titulo.toLowerCase()}:</label><input type="search" id="post-search-input" name="s" value=""> <input type="button" class="button" value="Pesquisar ${titulo.toLowerCase()}"></p>
  <div class="tablenav top"><div class="alignleft actions bulkactions"><select><option>Ações em massa</option><option>Editar</option><option>Mover para a lixeira</option></select> <input type="button" class="button action" value="Aplicar"></div>
    <div class="tablenav-pages one-page"><span class="displaying-num">${lista.length} ${lista.length === 1 ? "item" : "itens"}</span></div><br class="clear"></div>
  <table class="wp-list-table widefat fixed striped table-view-list ${tipo === "page" ? "pages" : "posts"}"><thead><tr>
    <td class="manage-column column-cb check-column"><input type="checkbox"></td><th scope="col" class="manage-column column-title column-primary sortable desc"><a href="#"><span>Título</span><span class="sorting-indicators"><span class="sorting-indicator asc" aria-hidden="true"></span><span class="sorting-indicator desc" aria-hidden="true"></span></span></a></th>
    <th scope="col" class="manage-column column-author">Autor</th>${tipo === "post" ? '<th scope="col" class="manage-column column-categories">Categorias</th><th scope="col" class="manage-column column-tags">Tags</th>' : ""}
    <th scope="col" class="manage-column column-comments num"><span class="vers comment-grey-bubble" title="Comentários"><span class="screen-reader-text">Comentários</span></span></th>
    <th scope="col" class="manage-column column-rank_math_seo_details">${ativo("seo-by-rank-math") ? "Detalhes de SEO" : ""}</th>
    <th scope="col" class="manage-column column-date sortable asc"><a href="#"><span>Data</span></a></th></tr></thead>
    <tbody id="the-list">${linhas.join("") || `<tr class="no-items"><td class="colspanchange" colspan="${colspan}">Nenhum${tipo === "page" ? "a página encontrada" : " post encontrado"}.</td></tr>`}</tbody></table>
</div>`,
    init(raiz) {
      raiz.addEventListener("click", async (e) => {
        const a = e.target.closest("[data-lixeira]");
        if (!a) return;
        e.preventDefault();
        const p = store.state.posts.find((x) => x.id == a.dataset.lixeira);
        p.status = "trash";
        await store.salvar();
        ctx.ir(base, aviso("success", `1 ${tipo === "page" ? "página movida" : "post movido"} para a lixeira.`));
      });
    }
  };
}

export function paginaEditarPost(ctx) {
  const id = ctx.q.get("post");
  const existente = id ? store.state.posts.find((p) => p.id == id) : null;
  const tipo = existente ? existente.type : ctx.q.get("post_type") === "page" ? "page" : "post";
  const p = existente || { title: "", content: "", status: "draft", type: tipo };
  const novo = !existente;
  const nomeTipo = tipo === "page" ? "página" : "post";
  return {
    titulo: novo ? `Adicionar ${tipo === "page" ? "nova página" : "novo post"}` : `Editar ${nomeTipo}`,
    pai: tipo === "page" ? (novo ? "post-new.php?post_type=page" : "edit.php?post_type=page") : novo ? "post-new.php" : "edit.php",
    bodyClass: `${novo ? "post-new-php" : "post-php"} post-type-${tipo}`,
    html: `<div class="wrap">
  <h1 class="wp-heading-inline">${novo ? `Adicionar ${tipo === "page" ? "nova página" : "novo post"}` : `Editar ${nomeTipo}`}</h1>
  <hr class="wp-header-end">
  ${ctx.aviso || ""}
  <form id="post">
  <div id="poststuff"><div id="post-body" class="metabox-holder columns-2">
    <div id="post-body-content">
      <div id="titlediv"><div id="titlewrap"><label class="screen-reader-text" for="title">Adicionar título</label><input type="text" name="post_title" size="30" value="${esc(p.title)}" id="title" spellcheck="true" autocomplete="off" placeholder="Adicionar título"></div></div>
      <div id="postdivrich" class="postarea wp-editor-expand"><div id="wp-content-wrap" class="wp-core-ui wp-editor-wrap html-active"><div id="wp-content-editor-container" class="wp-editor-container"><textarea class="wp-editor-area" rows="18" autocomplete="off" cols="40" name="content" id="content" style="width:100%">${esc(p.content)}</textarea></div></div></div>
    </div>
    <div id="postbox-container-1" class="postbox-container"><div class="meta-box-sortables">
      ${postbox("submitdiv", "Publicar", `<div class="submitbox" id="submitpost"><div id="minor-publishing"><div id="minor-publishing-actions"><div id="save-action"><input type="button" id="save-post" value="Salvar rascunho" class="button"></div><div class="clear"></div></div>
        <div id="misc-publishing-actions"><div class="misc-pub-section misc-pub-post-status">Status: <span id="post-status-display">${p.status === "publish" ? "Publicado" : "Rascunho"}</span></div><div class="misc-pub-section misc-pub-visibility">Visibilidade: <span>Público</span></div></div><div class="clear"></div></div>
        <div id="major-publishing-actions"><div id="publishing-action"><input type="submit" id="publish" class="button button-primary button-large" value="${p.status === "publish" ? "Atualizar" : "Publicar"}"></div><div class="clear"></div></div></div>`, { semAcoes: true })}
    </div></div>
  </div><br class="clear"></div></form>
</div>`,
    init(raiz) {
      const gravar = async (status) => {
        const item = existente || { id: store.novoId(), type: tipo, author: store.usuario.login, categories: ["Sem categoria"] };
        Object.assign(item, { title: raiz.querySelector("#title").value, content: raiz.querySelector("#content").value, status, date: item.date || agora() });
        if (!existente) store.state.posts.push(item);
        await store.salvar();
        ctx.ir(`post.php?post=${item.id}&action=edit`, aviso("success", status === "publish" ? `${tipo === "page" ? "Página publicada" : "Post publicado"}. <a href="${esc(urlSite())}">Ver ${nomeTipo}</a>` : `Rascunho de ${nomeTipo} atualizado.`));
      };
      raiz.querySelector("#post").addEventListener("submit", (e) => { e.preventDefault(); gravar("publish"); });
      raiz.querySelector("#save-post").addEventListener("click", () => gravar("draft"));
    }
  };
}

/* ================================================================ MÍDIA, COMENTÁRIOS, TEMAS */

export function paginaMidia() {
  return {
    titulo: "Biblioteca de mídia",
    pai: "upload.php",
    html: `<div class="wrap" id="wp-media-grid">
  <h1 class="wp-heading-inline">Biblioteca de mídia</h1>
  <a href="#media-new.php" class="page-title-action">Adicionar novo arquivo de mídia</a>
  <hr class="wp-header-end">
  <div class="media-frame mode-grid"><div class="media-toolbar wp-filter"><div class="media-toolbar-secondary"><div class="view-switch media-grid-view-switch"><a href="#upload.php" class="view-list"><span class="screen-reader-text">Exibir em lista</span></a><a href="#upload.php" class="view-grid current" aria-current="page"><span class="screen-reader-text">Exibir em grade</span></a></div>
    <select class="attachment-filters"><option>Todos os itens de mídia</option><option>Imagens</option></select> <select class="attachment-filters"><option>Todas as datas</option></select> <button type="button" class="button media-button select-mode-toggle-button">Selecionar em massa</button></div>
    <div class="media-toolbar-primary search-form"><label for="media-search-input" class="media-search-input-label">Pesquisar</label><input type="search" id="media-search-input" class="search"></div></div>
  <ul class="cms-media-grid">${MIDIA.map((f) => `<li class="attachment"><div class="attachment-preview"><div class="thumbnail"><div class="centered"><img src="../assets/img/${f}" alt="${f}" loading="lazy"></div></div></div></li>`).join("")}</ul>
  <p class="cms-media-count">Mostrando ${MIDIA.length} de ${MIDIA.length} itens de mídia</p></div>
</div>`
  };
}

export function paginaComentarios() {
  return {
    titulo: "Comentários",
    pai: "edit-comments.php",
    html: `<div class="wrap"><h1 class="wp-heading-inline">Comentários</h1><hr class="wp-header-end">
  <ul class="subsubsub"><li class="all"><a href="#edit-comments.php" class="current" aria-current="page">Todos <span class="count">(1)</span></a> |</li><li class="mine"><a href="#edit-comments.php">Meus <span class="count">(0)</span></a> |</li><li class="moderated"><a href="#edit-comments.php">Pendentes <span class="count">(0)</span></a> |</li><li class="approved"><a href="#edit-comments.php">Aprovados <span class="count">(1)</span></a> |</li><li class="spam"><a href="#edit-comments.php">Spam <span class="count">(0)</span></a> |</li><li class="trash"><a href="#edit-comments.php">Lixeira <span class="count">(0)</span></a></li></ul>
  <table class="wp-list-table widefat fixed striped table-view-list comments"><thead><tr><td class="manage-column column-cb check-column"><input type="checkbox"></td><th class="manage-column column-author">Autor</th><th class="manage-column column-comment column-primary">Comentário</th><th class="manage-column column-response">Em resposta a</th><th class="manage-column column-date">Enviado em</th></tr></thead>
  <tbody id="the-comment-list"><tr class="comment approved"><th class="check-column"><input type="checkbox"></th><td class="author column-author"><strong><img alt="" src="images/avatar-mm.jpg" class="avatar avatar-32 photo" height="32" width="32"> Um comentarista do WordPress</strong><br><a href="https://br.wordpress.org/">br.wordpress.org/</a><br>wapuu@wordpress.example</td>
  <td class="comment column-comment has-row-actions column-primary"><p>Olá, isso é um comentário.<br>Para começar a moderar, editar e excluir comentários, visite a tela de Comentários no painel.</p></td><td class="response column-response"><div class="response-links"><a href="#post.php?post=1&action=edit" class="comments-edit-item-link">Olá, mundo!</a></div></td><td class="date column-date">19/10/2025 às 17:51</td></tr></tbody></table></div>`
  };
}

export function paginaTemas() {
  return {
    titulo: "Temas",
    pai: "themes.php",
    html: `<div class="wrap"><h1 class="wp-heading-inline">Temas <span class="title-count theme-count">2</span></h1><a href="#theme-install.php" class="hide-if-no-js page-title-action">Adicionar novo tema</a><hr class="wp-header-end">
  <div class="theme-browser rendered"><div class="themes wp-clearfix">
    <div class="theme active" tabindex="0"><div class="theme-screenshot cms-theme-site"><img src="../assets/img/hero-v1.jpg" alt=""></div><div class="theme-id-container"><h2 class="theme-name" id="${THEME.slug}-name"><span>Ativo:</span> ${THEME.name}</h2><div class="theme-actions"><a class="button button-primary customize load-customize hide-if-no-customize" href="#customize.php">Personalizar</a></div></div></div>
    <div class="theme" tabindex="0"><div class="theme-screenshot cms-theme-shot cms-theme-ttf"><span>Twenty Twenty-Five</span></div><div class="theme-id-container"><h2 class="theme-name">Twenty Twenty-Five</h2><div class="theme-actions"><a class="button activate" href="#themes.php">Ativar</a> <a class="button button-primary load-customize hide-if-no-customize" href="#customize.php">Visualização ao vivo</a></div></div></div>
    <div class="theme add-new-theme"><a href="#theme-install.php"><div class="theme-screenshot"><span></span></div><h2 class="theme-name">Adicionar novo tema</h2></a></div>
  </div></div><br class="clear"></div>`
  };
}

/* ================================================================ USUÁRIOS */

export function paginaUsuarios() {
  const eu = store.usuario.login;
  const logins = Object.keys(store.state.users).sort();
  const linhas = logins.map((login) => {
    const p = store.perfil(login);
    const link = login === eu ? "profile.php" : `user-edit.php?user=${encodeURIComponent(login)}`;
    const nPosts = store.state.posts.filter((x) => x.type === "post" && x.author === login && x.status !== "trash").length;
    return `<tr><th scope="row" class="check-column"><input type="checkbox"${login === eu ? " disabled" : ""}></th>
  <td class="username column-username has-row-actions column-primary"><img alt="" src="images/avatar-mm.jpg" class="avatar avatar-32 photo" height="32" width="32"> <strong><a href="#${link}">${esc(login)}</a></strong><br><div class="row-actions"><span class="edit"><a href="#${link}">Editar</a></span></div></td>
  <td class="name column-name">${esc(`${p.first_name} ${p.last_name}`.trim()) || '<span aria-hidden="true">—</span>'}</td><td class="email column-email"><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></td><td class="role column-role">${esc(p.role || "Administrador")}</td><td class="posts column-posts num">${nPosts ? `<a href="#edit.php?author=${esc(login)}" class="edit"><span aria-hidden="true">${nPosts}</span></a>` : "0"}</td></tr>`;
  });
  return {
    titulo: "Usuários",
    pai: "users.php",
    html: `<div class="wrap"><h1 class="wp-heading-inline">Usuários</h1><a href="#user-new.php" class="page-title-action">Adicionar novo usuário</a><hr class="wp-header-end">
  <ul class="subsubsub"><li class="all"><a href="#users.php" class="current" aria-current="page">Todos <span class="count">(${logins.length})</span></a> |</li><li class="administrator"><a href="#users.php">Administrador <span class="count">(${logins.length})</span></a></li></ul>
  <table class="wp-list-table widefat fixed striped table-view-list users"><thead><tr><td class="manage-column column-cb check-column"><input type="checkbox"></td><th class="manage-column column-username column-primary">Nome de usuário</th><th class="manage-column column-name">Nome</th><th class="manage-column column-email">E-mail</th><th class="manage-column column-role">Função</th><th class="manage-column column-posts num">Posts</th></tr></thead>
  <tbody id="the-list">${linhas.join("")}</tbody></table>
  <div class="tablenav bottom"><div class="tablenav-pages one-page"><span class="displaying-num">${logins.length} itens</span></div><br class="clear"></div></div>`
  };
}

// Perfil do usuário logado (profile.php) ou edição de outro usuário (user-edit.php?user=login)
export function paginaPerfil(ctx) {
  const outro = ctx.rota.path === "user-edit.php" ? ctx.q.get("user") : null;
  const login = outro && store.state.users[outro] ? outro : store.usuario.login;
  const proprio = login === store.usuario.login;
  const p = store.perfil(login), u = { login, email: p.email || store.usuario.email };
  const opcoesNome = [u.login, p.nickname, p.first_name, p.last_name, `${p.first_name} ${p.last_name}`.trim(), `${p.last_name} ${p.first_name}`.trim()].filter((v, i, a) => v && a.indexOf(v) === i);
  return {
    titulo: proprio ? "Perfil" : "Editar usuário",
    pai: proprio ? "profile.php" : "users.php",
    html: `<div class="wrap" id="profile-page"><h1 class="wp-heading-inline">${proprio ? "Perfil" : `Editar usuário ${esc(login)}`}</h1>${proprio ? "" : '<a href="#user-new.php" class="page-title-action">Adicionar novo usuário</a>'}<hr class="wp-header-end">${ctx.aviso || ""}
  <form id="your-profile">
  <h2>Opções pessoais</h2>
  <table class="form-table" role="presentation"><tr class="user-admin-color-wrap"><th scope="row">Esquema de cores do painel</th><td><fieldset id="color-picker" class="scheme-list"><div class="color-option selected"><input name="admin_color" type="radio" value="fresh" class="tog" checked><label>Padrão</label><table class="color-palette"><tr><td style="background-color:#1d2327">&nbsp;</td><td style="background-color:#2c3338">&nbsp;</td><td style="background-color:#2271b1">&nbsp;</td><td style="background-color:#72aee6">&nbsp;</td></tr></table></div></fieldset></td></tr>
  <tr class="show-admin-bar user-admin-bar-front-wrap"><th scope="row">Barra de ferramentas</th><td><label for="admin_bar_front"><input name="admin_bar_front" type="checkbox" id="admin_bar_front" checked> Mostrar a barra de ferramentas ao visualizar o site</label></td></tr>
  <tr class="user-language-wrap"><th scope="row"><label for="locale">Idioma</label></th><td><select name="locale" id="locale"><option>Padrão do site</option><option selected>Português do Brasil</option></select></td></tr></table>
  <h2>Nome</h2>
  <table class="form-table" role="presentation">
    <tr class="user-user-login-wrap"><th><label for="user_login">Nome de usuário</label></th><td><input type="text" id="user_login" value="${esc(u.login)}" disabled class="regular-text"> <span class="description">Nomes de usuário não podem ser alterados.</span></td></tr>
    <tr class="user-first-name-wrap"><th><label for="first_name">Nome</label></th><td><input type="text" id="first_name" value="${esc(p.first_name)}" class="regular-text"></td></tr>
    <tr class="user-last-name-wrap"><th><label for="last_name">Sobrenome</label></th><td><input type="text" id="last_name" value="${esc(p.last_name)}" class="regular-text"></td></tr>
    <tr class="user-nickname-wrap"><th><label for="nickname">Apelido <span class="description">(obrigatório)</span></label></th><td><input type="text" id="nickname" value="${esc(p.nickname)}" class="regular-text"></td></tr>
    <tr class="user-display-name-wrap"><th><label for="display_name">Exibir nome publicamente como</label></th><td><select id="display_name">${opcoesNome.map((o) => `<option${o === p.display_name ? " selected" : ""}>${esc(o)}</option>`).join("")}</select></td></tr>
  </table>
  <h2>Informações de contato</h2>
  <table class="form-table" role="presentation"><tr class="user-email-wrap"><th><label for="email">E-mail <span class="description">(obrigatório)</span></label></th><td><input type="email" id="email" value="${esc(u.email)}" class="regular-text ltr" disabled></td></tr><tr class="user-url-wrap"><th><label for="url">Site</label></th><td><input type="url" id="url" value="" class="regular-text code"></td></tr></table>
  <h2>Sobre você</h2>
  <table class="form-table" role="presentation"><tr class="user-description-wrap"><th><label for="description">Biografia</label></th><td><textarea id="description" rows="5" cols="30">${esc(p.description)}</textarea><p class="description">Compartilhe algumas informações biográficas para preencher seu perfil. Isso pode ser mostrado publicamente.</p></td></tr>
  <tr class="user-profile-picture"><th>Foto do perfil</th><td><img alt="" src="images/avatar-mm.jpg" class="avatar avatar-96 photo" height="96" width="96"><p class="description"><a href="https://br.gravatar.com/">Você pode alterar sua foto de perfil no Gravatar</a>.</p></td></tr></table>
  <p class="submit"><input type="submit" class="button button-primary" value="${proprio ? "Atualizar perfil" : "Atualizar usuário"}"></p>
  </form></div>`,
    init(raiz) {
      raiz.querySelector("#your-profile").addEventListener("submit", async (e) => {
        e.preventDefault();
        Object.assign(store.state.users[login], {
          first_name: raiz.querySelector("#first_name").value, last_name: raiz.querySelector("#last_name").value,
          nickname: raiz.querySelector("#nickname").value || u.login, display_name: raiz.querySelector("#display_name").value,
          description: raiz.querySelector("#description").value
        });
        await store.salvar();
        ctx.ir(proprio ? "profile.php" : `user-edit.php?user=${encodeURIComponent(login)}`, aviso("success", proprio ? "<strong>Perfil atualizado.</strong>" : "<strong>Usuário atualizado.</strong>"));
      });
    }
  };
}

/* ================================================================ CONFIGURAÇÕES / FERRAMENTAS */

export function paginaConfigGeral(ctx) {
  const o = store.state.options;
  const linha = (id, rot, campo, desc = "") => `<tr><th scope="row"><label for="${id}">${rot}</label></th><td>${campo}${desc ? `<p class="description">${desc}</p>` : ""}</td></tr>`;
  return {
    titulo: "Configurações gerais",
    pai: "options-general.php",
    html: `<div class="wrap"><h1>Configurações gerais</h1>${ctx.aviso || ""}
  <form id="cms-opcoes"><table class="form-table" role="presentation">
    ${linha("blogname", "Título do site", `<input name="blogname" type="text" id="blogname" value="${esc(o.blogname)}" class="regular-text">`)}
    ${linha("blogdescription", "Descrição", `<input name="blogdescription" type="text" id="blogdescription" value="${esc(o.blogdescription)}" class="regular-text">`, "Em poucas palavras, explique sobre o que é este site. Exemplo: “Apenas outro site WordPress.”")}
    ${linha("siteurl", "Endereço do WordPress (URL)", `<input type="url" id="siteurl" value="${esc(o.siteurl)}" class="regular-text code" disabled>`)}
    ${linha("home", "Endereço do site (URL)", `<input type="url" id="home" value="${esc(o.home)}" class="regular-text code" disabled>`, "Digite aqui o endereço se você quiser que a página inicial do seu site seja diferente do diretório de instalação do WordPress.")}
    ${linha("new_admin_email", "Endereço de e-mail de administração", `<input type="email" id="new_admin_email" value="${esc(o.admin_email)}" class="regular-text ltr">`, "Este endereço é usado para fins de administração. Se você alterá-lo, um e-mail será enviado para o novo endereço para confirmação. <strong>O novo endereço só será ativado após a confirmação.</strong>")}
    <tr><th scope="row">Membros</th><td><fieldset><label for="users_can_register"><input name="users_can_register" type="checkbox" id="users_can_register"${o.users_can_register ? " checked" : ""}> Qualquer pessoa pode se registrar</label></fieldset></td></tr>
    ${linha("default_role", "Função padrão para novos usuários", '<select id="default_role"><option selected>Assinante</option><option>Colaborador</option><option>Autor</option><option>Editor</option><option>Administrador</option></select>')}
    ${linha("WPLANG", "Idioma do site <span class=\"dashicons dashicons-translation\" aria-hidden=\"true\"></span>", '<select id="WPLANG"><option>English (United States)</option><option selected>Português do Brasil</option></select>')}
    ${linha("timezone_string", "Fuso horário", '<select id="timezone_string"><option selected>São Paulo</option><option>UTC+0</option></select>', `Escolha uma cidade no mesmo fuso horário que você. Hora universal (UTC) é <code>${new Date().toISOString().slice(0, 16).replace("T", " ")}</code>.`)}
    <tr><th scope="row">Formato de data</th><td><fieldset><label><input type="radio" name="date_format" checked> <span class="date-time-text format-i18n">${dataBR(agora(), false)}</span><code>j \\d\\e F \\d\\e Y</code></label><br><label><input type="radio" name="date_format"> <span class="date-time-text">${new Date().toLocaleDateString("pt-BR")}</span><code>d/m/Y</code></label></fieldset></td></tr>
    <tr><th scope="row">Formato de hora</th><td><fieldset><label><input type="radio" name="time_format" checked> <span class="date-time-text">${new Date().toTimeString().slice(0, 5)}</span><code>H:i</code></label></fieldset></td></tr>
    ${linha("start_of_week", "Semana começa em", '<select id="start_of_week"><option>Domingo</option><option selected>Segunda-feira</option></select>')}
  </table><p class="submit"><input type="submit" class="button button-primary" value="Salvar alterações"></p></form></div>`,
    init(raiz) {
      raiz.querySelector("#cms-opcoes").addEventListener("submit", async (e) => {
        e.preventDefault();
        Object.assign(store.state.options, {
          blogname: raiz.querySelector("#blogname").value, blogdescription: raiz.querySelector("#blogdescription").value,
          admin_email: raiz.querySelector("#new_admin_email").value, users_can_register: raiz.querySelector("#users_can_register").checked
        });
        await store.salvar();
        ctx.ir("options-general.php", aviso("success", "<strong>Configurações salvas.</strong>"));
      });
    }
  };
}

export function paginaFerramentas() {
  return {
    titulo: "Ferramentas",
    pai: "tools.php",
    html: `<div class="wrap"><h1>Ferramentas</h1>
  <div class="card"><h2 class="title">Conversor de categorias e tags</h2><p>Se você deseja converter suas categorias em tags (ou vice-versa), use o <a href="#import.php">Conversor de categorias e tags</a> disponível na tela de importação.</p></div>
  ${ativo("seo-by-rank-math") ? '<div class="card"><h2 class="title">Rank Math SEO</h2><p>Importe configurações de outros plugins de SEO e gerencie redirecionamentos em <a href="#admin.php?page=rank-math-status">Status &amp; Ferramentas</a>.</p></div>' : ""}
</div>`
  };
}

// Histórico de tudo o que foi salvo nos locais de código (para aplicar manualmente, se necessário)
export function paginaHistorico() {
  return {
    titulo: "Histórico de códigos",
    pai: "tools.php?page=historico-codigos",
    html: `<div class="wrap"><h1 class="wp-heading-inline">Histórico de códigos</h1> <a href="#" class="page-title-action" id="cms-exportar">Exportar JSON</a><hr class="wp-header-end">
  <p>Registro de cada código salvo pelo painel (WPCode, Snippets, Site Kit e Editor de arquivo de tema), com data e usuário.</p>
  <h2>Código ativo no site agora</h2>
  <div class="cms-publico" id="cms-publico"></div>
  <h2>Registros</h2>
  <table class="wp-list-table widefat fixed striped"><thead><tr><th style="width:15%">Data</th><th style="width:18%">Local</th><th style="width:22%">Ação</th><th>Código</th><th style="width:14%">Usuário</th></tr></thead><tbody id="cms-log"><tr><td colspan="5"><span class="spinner is-active" style="float:none"></span></td></tr></tbody></table></div>`,
    async init(raiz) {
      const pub = store.publico();
      const caixa = (rot, v) => `<div class="cms-publico-bloco"><h3>${rot}</h3>${v.trim() ? `<pre>${esc(v.trim())}</pre>` : '<p class="description">Nenhum código.</p>'}</div>`;
      raiz.querySelector("#cms-publico").innerHTML = caixa("&lt;head&gt;", pub.head) + caixa("Início do &lt;body&gt;", pub.bodyOpen) + caixa("Antes de &lt;/body&gt;", pub.footer);
      let log = [];
      try { log = await store.historico(); } catch (e) { log = []; }
      raiz.querySelector("#cms-log").innerHTML = log.length
        ? log.map((r) => `<tr><td>${dataCurta(r.data)}</td><td>${esc(r.origem)}</td><td>${esc(r.acao)}${r.titulo ? `<br><span class="description">${esc(r.titulo)}</span>` : ""}</td><td>${r.codigo ? `<details><summary>Ver código</summary><pre class="cms-log-code">${esc(r.codigo)}</pre></details>` : "—"}</td><td>${esc(r.usuario)}</td></tr>`).join("")
        : '<tr class="no-items"><td colspan="5">Nenhum registro ainda.</td></tr>';
      raiz.querySelector("#cms-exportar").addEventListener("click", (e) => {
        e.preventDefault();
        const blob = new Blob([JSON.stringify({ publico: pub, registros: log }, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `historico-codigos-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
      });
    }
  };
}

export function paginaSobre() {
  return {
    titulo: "Sobre",
    html: `<div class="wrap about__container"><div class="about__header"><div class="about__header-title"><h1>WordPress ${WP_VERSAO}</h1></div></div>
  <div class="about__section"><div class="column"><p>Obrigado por atualizar para a versão mais recente! O WordPress ${WP_VERSAO} traz melhorias de desempenho, acessibilidade e segurança.</p></div></div></div>`
  };
}

/* ================================================================ PÁGINAS GENÉRICAS (plugins e telas secundárias) */

const GENERICAS = {
  "admin.php?page=rank-math": ["Rank Math SEO", "Painel do Rank Math", "Módulos: Análise SEO, Sitemap, Schema, Redirecionamentos, Monitor 404, Imagem SEO."],
  "options-general.php?page=updraftplus": ["UpdraftPlus Backup/Restore", "Backup / Restaurar", "Próximos backups agendados: <strong>Arquivos:</strong> Nada agendado atualmente. <strong>Banco de dados:</strong> Nada agendado atualmente.", '<a class="button button-primary" href="#">Fazer backup agora</a>'],
  "admin.php?page=litespeed": ["LiteSpeed Cache", "Painel do LiteSpeed Cache", "Cache de página: <strong>Ativado</strong> · Otimização de imagem: aguardando · CDN: desativado."],
  "admin.php?page=import-code-snippets": ["Importar snippets", "Importar snippets", "Envie um arquivo JSON ou XML exportado pelo Code Snippets."],
  "admin.php?page=snippets-settings": ["Configurações", "Configurações dos Snippets", "Configurações gerais, do editor e de modo de segurança."]
};

export function paginaGenerica(ctx, chave) {
  const g = GENERICAS[chave];
  const titulo = g ? g[0] : ctx.rota.path.replace(/\.php$/, "").replace(/[-_]/g, " ").replace(/^\w/, (c) => c.toUpperCase());
  return {
    titulo,
    html: `<div class="wrap"><h1>${esc(g ? g[1] : titulo)}</h1>${ctx.aviso || ""}
  <div class="card"><p>${g ? g[2] : "Não há itens para exibir nesta tela."}</p>${g && g[3] ? `<p>${g[3]}</p>` : ""}</div></div>`
  };
}

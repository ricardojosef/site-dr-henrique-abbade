// Configurações > Escrita, Leitura, Discussão, Mídia, Links permanentes e Privacidade
import { store } from "./store.js";
import { esc, aviso } from "./ui.js";
import { urlSite } from "./chrome.js";

// Valores padrão do WordPress para as opções destas telas
export const PADROES = {
  default_category: "1", default_post_format: "0", mailserver_url: "mail.example.com", mailserver_port: "110",
  mailserver_login: "login@example.com", mailserver_pass: "", default_email_category: "1", ping_sites: "https://rpc.pingomatic.com/",
  show_on_front: "page", page_on_front: "2", page_for_posts: "0", posts_per_page: "10", posts_per_rss: "10", rss_use_excerpt: "0", blog_public: "1",
  default_pingback_flag: true, default_ping_status: true, default_comment_status: true, require_name_email: true, comment_registration: false,
  close_comments_for_old_posts: false, close_comments_days_old: "14", show_comments_cookies_opt_in: true, thread_comments: true, thread_comments_depth: "5",
  page_comments: false, comments_per_page: "50", default_comments_page: "newest", comment_order: "asc", comments_notify: true, moderation_notify: true,
  comment_moderation: false, comment_previously_approved: true, comment_max_links: "2", moderation_keys: "", disallowed_keys: "",
  show_avatars: true, avatar_rating: "G", avatar_default: "mystery",
  thumbnail_size_w: "150", thumbnail_size_h: "150", thumbnail_crop: true, medium_size_w: "300", medium_size_h: "300",
  large_size_w: "1024", large_size_h: "1024", uploads_use_yearmonth_folders: true,
  permalink_structure: "/%postname%/", category_base: "", tag_base: "", wp_page_for_privacy_policy: "3"
};

const op = (k) => (store.state.options[k] !== undefined ? store.state.options[k] : PADROES[k]);
const chk = (k) => (op(k) === true || op(k) === "1" ? " checked" : "");
const sel = (k, v) => (String(op(k)) === String(v) ? " selected" : "");
const rad = (k, v) => (String(op(k)) === String(v) ? " checked" : "");
const caixa = (k, rotulo) => `<label for="${k}"><input name="${k}" type="checkbox" id="${k}" value="1"${chk(k)}> ${rotulo}</label>`;
const linha = (rotulo, campo, { para = "", desc = "" } = {}) =>
  `<tr><th scope="row">${para ? `<label for="${para}">${rotulo}</label>` : rotulo}</th><td>${campo}${desc ? `<p class="description">${desc}</p>` : ""}</td></tr>`;
const paginas = () => store.state.posts.filter((p) => p.type === "page" && p.status !== "trash");

// Monta a tela e salva todos os campos com "name" em store.state.options
function telaConfig(ctx, { titulo, pai, corpo, msg = "Configurações salvas.", topo = "", antesSalvar }) {
  return {
    titulo,
    pai,
    html: `<div class="wrap">${topo || `<h1>${titulo}</h1>`}
  ${ctx.aviso || ""}
  <form id="cms-config" method="post" novalidate>
    ${corpo}
    <p class="submit"><input type="submit" name="submit" id="submit" class="button button-primary" value="Salvar alterações"></p>
  </form>
</div>`,
    init(raiz) {
      ligarTagsPermalink(raiz);
      raiz.querySelector("#cms-config").addEventListener("submit", async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const novos = {};
        form.querySelectorAll("[name]").forEach((el) => {
          if (el.name === "submit") return;
          if (el.type === "checkbox") novos[el.name] = el.checked;
          else if (el.type === "radio") { if (el.checked) novos[el.name] = el.value; }
          else novos[el.name] = el.value;
        });
        if (antesSalvar) antesSalvar(novos, form);
        Object.assign(store.state.options, novos);
        await store.salvar();
        ctx.ir(ctx.rotaAtual, `<div id="setting-error-settings_updated" class="notice notice-success settings-error is-dismissible"><p><strong>${msg}</strong></p><button type="button" class="notice-dismiss"><span class="screen-reader-text">Dispensar este aviso.</span></button></div>`);
      });
    }
  };
}

/* ---------------------------------------------------------------- ESCRITA */
export function paginaEscrita(ctx) {
  const aleatorio = () => Math.random().toString(36).slice(2, 10);
  const formatos = [["0", "Padrão"], ["aside", "Nota"], ["chat", "Chat"], ["gallery", "Galeria"], ["link", "Link"], ["image", "Imagem"], ["quote", "Citação"], ["status", "Status"], ["video", "Vídeo"], ["audio", "Áudio"]];
  return telaConfig(ctx, {
    titulo: "Configurações de escrita",
    pai: "options-writing.php",
    corpo: `<table class="form-table" role="presentation">
  ${linha("Categoria padrão de posts", `<select name="default_category" id="default_category" class="postform"><option class="level-0" value="1"${sel("default_category", 1)}>Sem categoria</option></select>`, { para: "default_category" })}
  ${linha("Formato padrão de post", `<select name="default_post_format" id="default_post_format">${formatos.map(([v, r]) => `<option value="${v}"${sel("default_post_format", v)}>${r}</option>`).join("")}</select>`, { para: "default_post_format" })}
</table>
<h2 class="title">Postar via e-mail</h2>
<p>Para postar no WordPress por e-mail, você precisa configurar uma conta de e-mail secreta com acesso POP3. Qualquer e-mail recebido neste endereço será publicado, por isso é uma boa ideia manter esse endereço em segredo. Aqui estão três sequências aleatórias que você pode usar: <kbd>${aleatorio()}</kbd>, <kbd>${aleatorio()}</kbd>, <kbd>${aleatorio()}</kbd>.</p>
<table class="form-table" role="presentation">
  ${linha("Servidor de e-mail", `<input name="mailserver_url" type="text" id="mailserver_url" value="${esc(op("mailserver_url"))}" class="regular-text code"> <label for="mailserver_port">Porta</label> <input name="mailserver_port" type="text" id="mailserver_port" value="${esc(op("mailserver_port"))}" class="small-text">`, { para: "mailserver_url" })}
  ${linha("Nome de usuário de acesso", `<input name="mailserver_login" type="text" id="mailserver_login" value="${esc(op("mailserver_login"))}" class="regular-text ltr">`, { para: "mailserver_login" })}
  ${linha("Senha", `<input name="mailserver_pass" type="text" id="mailserver_pass" value="${esc(op("mailserver_pass"))}" class="regular-text ltr">`, { para: "mailserver_pass" })}
  ${linha("Categoria padrão de posts por e-mail", `<select name="default_email_category" id="default_email_category" class="postform"><option class="level-0" value="1" selected>Sem categoria</option></select>`, { para: "default_email_category" })}
</table>
<h2 class="title">Serviços de atualização</h2>
<p><label for="ping_sites">Quando você publica um novo post, o WordPress notifica automaticamente os seguintes serviços de atualização de sites. Para mais informações, veja <a href="https://developer.wordpress.org/advanced-administration/wordpress/update-services/">Serviços de atualização</a> na documentação. Separe vários URLs de serviços com quebras de linha.</label></p>
<textarea name="ping_sites" id="ping_sites" class="large-text code" rows="3">${esc(op("ping_sites"))}</textarea>`
  });
}

/* ---------------------------------------------------------------- LEITURA */
export function paginaLeitura(ctx) {
  const opcoesPagina = (nome) => `<option value="0">— Selecionar —</option>${paginas().map((p) => `<option class="level-0" value="${p.id}"${sel(nome, p.id)}>${esc(p.title)}</option>`).join("")}`;
  return telaConfig(ctx, {
    titulo: "Configurações de leitura",
    pai: "options-reading.php",
    corpo: `<table class="form-table" role="presentation">
  <tr><th scope="row">Sua página inicial exibe</th><td id="front-static-pages"><fieldset><legend class="screen-reader-text"><span>Sua página inicial exibe</span></legend>
    <p><label><input name="show_on_front" type="radio" value="posts" class="tog"${rad("show_on_front", "posts")}> Seus posts mais recentes</label></p>
    <p><label><input name="show_on_front" type="radio" value="page" class="tog"${rad("show_on_front", "page")}> Uma <a href="#edit.php?post_type=page">página estática</a> (selecione abaixo)</label></p>
    <ul>
      <li><label for="page_on_front">Página inicial: <select name="page_on_front" id="page_on_front">${opcoesPagina("page_on_front")}</select></label></li>
      <li><label for="page_for_posts">Página de posts: <select name="page_for_posts" id="page_for_posts">${opcoesPagina("page_for_posts")}</select></label></li>
    </ul>
  </fieldset></td></tr>
  ${linha("Páginas do blog mostram no máximo", `<input name="posts_per_page" type="number" step="1" min="1" id="posts_per_page" value="${esc(op("posts_per_page"))}" class="small-text"> posts`, { para: "posts_per_page" })}
  ${linha("Feeds de distribuição mostram os mais recentes", `<input name="posts_per_rss" type="number" step="1" min="1" id="posts_per_rss" value="${esc(op("posts_per_rss"))}" class="small-text"> itens`, { para: "posts_per_rss" })}
  <tr><th scope="row">Para cada post em um feed, incluir</th><td><fieldset><legend class="screen-reader-text"><span>Para cada post em um feed, incluir</span></legend>
    <p><label><input name="rss_use_excerpt" type="radio" value="0"${rad("rss_use_excerpt", "0")}> Texto completo</label><br><label><input name="rss_use_excerpt" type="radio" value="1"${rad("rss_use_excerpt", "1")}> Resumo</label></p>
    <p class="description">Seu tema determina como o conteúdo é exibido nos navegadores. <a href="https://wordpress.org/documentation/article/wordpress-feeds/">Saiba mais sobre feeds</a>.</p>
  </fieldset></td></tr>
  <tr class="option-site-visibility"><th scope="row">Visibilidade nos mecanismos de busca</th><td><fieldset><legend class="screen-reader-text"><span>Visibilidade nos mecanismos de busca</span></legend>
    <label for="blog_public"><input name="blog_public" type="checkbox" id="blog_public" value="0"${op("blog_public") === "0" || op("blog_public") === false ? " checked" : ""}> Evitar que mecanismos de busca indexem este site</label>
    <p class="description">Fica a critério dos mecanismos de busca atender a esse pedido.</p>
  </fieldset></td></tr>
</table>`,
    // A caixa marcada significa "não indexar" (blog_public = 0), como no WordPress
    antesSalvar: (novos) => { novos.blog_public = novos.blog_public ? "0" : "1"; }
  });
}

/* ---------------------------------------------------------------- DISCUSSÃO */
export function paginaDiscussao(ctx) {
  const n = (k, cls = "small-text") => `<input name="${k}" type="number" min="0" step="1" id="${k}" value="${esc(op(k))}" class="${cls}">`;
  const avatares = [["mystery", "Pessoa misteriosa", "mp"], ["blank", "Em branco", "blank"], ["gravatar_default", "Logotipo do Gravatar", ""], ["identicon", "Identicon (gerado)", "identicon"], ["wavatar", "Wavatar (gerado)", "wavatar"], ["monsterid", "MonsterID (gerado)", "monsterid"], ["retro", "Retrô (gerado)", "retro"], ["robohash", "RoboHash (gerado)", "robohash"]];
  const classificacoes = [["G", "G — Adequado para todos os públicos"], ["PG", "PG — Possivelmente ofensivo, geralmente para públicos acima de 13 anos"], ["R", "R — Destinado a públicos adultos acima de 17 anos"], ["X", "X — Ainda mais maduro do que acima"]];
  return telaConfig(ctx, {
    titulo: "Configurações de discussão",
    pai: "options-discussion.php",
    corpo: `<table class="form-table indent-children" role="presentation">
  <tr><th scope="row">Configurações padrão de posts</th><td><fieldset><legend class="screen-reader-text"><span>Configurações padrão de posts</span></legend>
    ${caixa("default_pingback_flag", "Tentar notificar todos os sites linkados no post")}<br>
    ${caixa("default_ping_status", "Permitir notificações de links de outros sites (pingbacks e trackbacks) em novos posts")}<br>
    ${caixa("default_comment_status", "Permitir que as pessoas enviem comentários em novos posts")}
    <p class="description">Os posts individuais podem substituir essas configurações. As alterações feitas aqui só serão aplicadas a novos posts.</p>
  </fieldset></td></tr>
  <tr><th scope="row">Outras configurações de comentários</th><td><fieldset><legend class="screen-reader-text"><span>Outras configurações de comentários</span></legend>
    ${caixa("require_name_email", "O autor do comentário deve preencher o nome e o e-mail")}<br>
    ${caixa("comment_registration", "Os usuários devem estar registrados e conectados para comentar")}<br>
    <label for="close_comments_for_old_posts"><input name="close_comments_for_old_posts" type="checkbox" id="close_comments_for_old_posts" value="1"${chk("close_comments_for_old_posts")}> Fechar automaticamente comentários em posts com mais de </label><label for="close_comments_days_old">${n("close_comments_days_old")} dias</label><br>
    ${caixa("show_comments_cookies_opt_in", "Mostrar a caixa de seleção de consentimento para cookies de comentários, permitindo que os cookies do autor do comentário sejam definidos")}<br>
    <label for="thread_comments"><input name="thread_comments" type="checkbox" id="thread_comments" value="1"${chk("thread_comments")}> Ativar comentários encadeados (aninhados) com </label><label for="thread_comments_depth"><select name="thread_comments_depth" id="thread_comments_depth">${[2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => `<option value="${v}"${sel("thread_comments_depth", v)}>${v}</option>`).join("")}</select> níveis de profundidade</label><br>
    <label for="page_comments"><input name="page_comments" type="checkbox" id="page_comments" value="1"${chk("page_comments")}> Dividir os comentários em páginas com </label><label for="comments_per_page">${n("comments_per_page")} comentários de nível superior por página e a </label><label for="default_comments_page"><select name="default_comments_page" id="default_comments_page"><option value="newest"${sel("default_comments_page", "newest")}>última</option><option value="oldest"${sel("default_comments_page", "oldest")}>primeira</option></select> página exibida por padrão</label><br>
    <label for="comment_order">Os comentários devem ser exibidos com os comentários <select name="comment_order" id="comment_order"><option value="asc"${sel("comment_order", "asc")}>mais antigos</option><option value="desc"${sel("comment_order", "desc")}>mais recentes</option></select> no topo de cada página</label>
  </fieldset></td></tr>
  <tr><th scope="row">Enviar um e-mail sempre que</th><td><fieldset><legend class="screen-reader-text"><span>Enviar um e-mail sempre que</span></legend>
    ${caixa("comments_notify", "Alguém publicar um comentário")}<br>${caixa("moderation_notify", "Um comentário for retido para moderação")}
  </fieldset></td></tr>
  <tr><th scope="row">Antes que um comentário apareça</th><td><fieldset><legend class="screen-reader-text"><span>Antes que um comentário apareça</span></legend>
    ${caixa("comment_moderation", "O comentário deve ser aprovado manualmente")}<br>${caixa("comment_previously_approved", "O autor do comentário deve ter um comentário aprovado anteriormente")}
  </fieldset></td></tr>
  <tr><th scope="row">Moderação de comentários</th><td><fieldset><legend class="screen-reader-text"><span>Moderação de comentários</span></legend>
    <p><label for="comment_max_links">Reter um comentário na fila se ele contiver ${n("comment_max_links")} ou mais links. (Uma característica comum de spam de comentários é um grande número de links.)</label></p>
    <p><label for="moderation_keys">Quando um comentário contiver qualquer uma dessas palavras em seu conteúdo, autor, URL, e-mail, IP ou na string do agente de usuário do navegador, ele será retido na <a href="#edit-comments.php">fila de moderação</a>. Uma palavra ou IP por linha. Também corresponderá dentro de palavras, então “press” corresponderá a “WordPress”.</label></p>
    <p><textarea name="moderation_keys" rows="10" cols="50" id="moderation_keys" class="large-text code">${esc(op("moderation_keys"))}</textarea></p>
  </fieldset></td></tr>
  <tr><th scope="row">Chaves de comentários não permitidas</th><td><fieldset><legend class="screen-reader-text"><span>Chaves de comentários não permitidas</span></legend>
    <p><label for="disallowed_keys">Quando um comentário contiver qualquer uma dessas palavras em seu conteúdo, autor, URL, e-mail, IP ou na string do agente de usuário do navegador, ele será colocado na Lixeira. Uma palavra ou IP por linha. Também corresponderá dentro de palavras, então “press” corresponderá a “WordPress”.</label></p>
    <p><textarea name="disallowed_keys" rows="10" cols="50" id="disallowed_keys" class="large-text code">${esc(op("disallowed_keys"))}</textarea></p>
  </fieldset></td></tr>
</table>
<h2 class="title">Avatares</h2>
<p>Um avatar é uma imagem que pode ser associada a um usuário em diferentes sites. Nesta área, você pode habilitar a exibição de avatares para pessoas que comentam em seu site.</p>
<table class="form-table" role="presentation">
  <tr><th scope="row">Exibição de avatar</th><td><fieldset><legend class="screen-reader-text"><span>Exibição de avatar</span></legend>${caixa("show_avatars", "Mostrar avatares")}</fieldset></td></tr>
  <tr class="avatar-settings"><th scope="row">Classificação máxima</th><td><fieldset><legend class="screen-reader-text"><span>Classificação máxima</span></legend>
    ${classificacoes.map(([v, r]) => `<label><input type="radio" name="avatar_rating" value="${v}"${rad("avatar_rating", v)}> ${r}</label><br>`).join("")}
  </fieldset></td></tr>
  <tr class="avatar-settings"><th scope="row">Avatar padrão</th><td class="defaultavatarpicker"><fieldset><legend class="screen-reader-text"><span>Avatar padrão</span></legend>
    Para usuários sem um avatar personalizado, você pode exibir um logotipo genérico ou um gerado com base no endereço de e-mail.<br>
    ${avatares.map(([v, r, d]) => `<label><input type="radio" name="avatar_default" id="avatar_${v}" value="${v}"${rad("avatar_default", v)}> <img alt="" src="${v === "mystery" ? "images/avatar-mm.jpg" : `https://secure.gravatar.com/avatar/${v === "gravatar_default" ? "" : "?d=" + d + "&"}s=64&f=y`}" class="avatar avatar-32 photo avatar-default" height="32" width="32" loading="lazy"> ${r}</label><br>`).join("")}
  </fieldset></td></tr>
</table>`
  });
}

/* ---------------------------------------------------------------- MÍDIA */
export function paginaConfigMidia(ctx) {
  const tam = (k, rot) => `<label for="${k}">${rot}</label> <input name="${k}" type="number" step="1" min="0" id="${k}" value="${esc(op(k))}" class="small-text">`;
  return telaConfig(ctx, {
    titulo: "Configurações de mídia",
    pai: "options-media.php",
    corpo: `<h2 class="title">Tamanhos de imagem</h2>
<p>Os tamanhos listados abaixo determinam as dimensões máximas, em pixels, para usar ao adicionar uma imagem à biblioteca de mídia.</p>
<table class="form-table" role="presentation">
  <tr><th scope="row">Tamanho da miniatura</th><td>${tam("thumbnail_size_w", "Largura")}<br>${tam("thumbnail_size_h", "Altura")}<br>${caixa("thumbnail_crop", "Recortar a miniatura nas dimensões exatas (normalmente as miniaturas são proporcionais)")}</td></tr>
  <tr><th scope="row">Tamanho médio</th><td><fieldset><legend class="screen-reader-text"><span>Tamanho médio</span></legend>${tam("medium_size_w", "Largura máxima")}<br>${tam("medium_size_h", "Altura máxima")}</fieldset></td></tr>
  <tr><th scope="row">Tamanho grande</th><td><fieldset><legend class="screen-reader-text"><span>Tamanho grande</span></legend>${tam("large_size_w", "Largura máxima")}<br>${tam("large_size_h", "Altura máxima")}</fieldset></td></tr>
</table>
<h2 class="title">Envio de arquivos</h2>
<table class="form-table" role="presentation">
  <tr><td class="td-full">${caixa("uploads_use_yearmonth_folders", "Organizar meus envios em pastas mensais e anuais")}</td></tr>
</table>`
  });
}

/* ---------------------------------------------------------------- LINKS PERMANENTES */
export function paginaLinksPermanentes(ctx) {
  const base = String(urlSite() === "../" ? (store.state.options.home || "https://drhenriqueabbade.com.br") : urlSite()).replace(/\/$/, "");
  const comuns = [
    ["", "Simples", `${base}/?p=123`],
    ["/%year%/%monthnum%/%day%/%postname%/", "Dia e nome", `${base}/2026/11/20/post-de-exemplo/`],
    ["/%year%/%monthnum%/%postname%/", "Mês e nome", `${base}/2026/11/post-de-exemplo/`],
    ["/archives/%post_id%", "Numérico", `${base}/archives/123`],
    ["/%postname%/", "Nome do post", `${base}/post-de-exemplo/`]
  ];
  const atual = op("permalink_structure");
  const personalizada = !comuns.some(([v]) => v === atual);
  const tags = ["%year%", "%monthnum%", "%day%", "%hour%", "%minute%", "%second%", "%post_id%", "%postname%", "%category%", "%author%"];
  return telaConfig(ctx, {
    titulo: "Configurações de links permanentes",
    pai: "options-permalink.php",
    msg: "Estrutura de links permanentes atualizada.",
    corpo: `<p>O WordPress oferece a possibilidade de criar uma estrutura de URLs personalizada para seus links permanentes e arquivos. URLs personalizados podem melhorar a estética, a usabilidade e a compatibilidade futura dos seus links. <a href="https://wordpress.org/documentation/article/customize-permalinks/">Diversas tags estão disponíveis</a>, e aqui estão alguns exemplos para você começar.</p>
<h2 class="title">Estrutura do link permanente</h2>
<table class="form-table permalink-structure" role="presentation"><tr><th scope="row">Selecione a estrutura do link permanente</th><td><fieldset class="structure-selection"><legend class="screen-reader-text">Configurações de links permanentes</legend>
  ${comuns.map(([v, r, ex], i) => `<div class="row"><input id="permalink-input-${i}" name="selection" aria-describedby="permalink-ex-${i}" type="radio" value="${v}"${!personalizada && atual === v ? " checked" : ""}><div><label for="permalink-input-${i}">${r}</label><p><code id="permalink-ex-${i}">${esc(ex)}</code></p></div></div>`).join("")}
  <div class="row"><input id="custom_selection" name="selection" type="radio" value="custom"${personalizada ? " checked" : ""}><div><label for="custom_selection">Estrutura personalizada</label>
    <p><span class="code"><code id="permalink-custom-input-description">${esc(base)}</code> <input name="permalink_structure" id="permalink_structure" type="text" value="${esc(atual)}" aria-describedby="permalink-custom-input-description" class="regular-text code"></span></p>
    <div class="available-structure-tags hide-if-no-js"><fieldset><legend>Tags disponíveis:</legend><ul role="list">${tags.map((t) => `<li><button type="button" class="button button-secondary" data-tag="${t}">${t}</button></li>`).join("")}</ul></fieldset></div>
  </div></div>
</fieldset></td></tr></table>
<h2 class="title">Opcional</h2>
<p>Se quiser, você pode inserir estruturas personalizadas para os URLs de suas categorias e tags aqui. Por exemplo, usar <code>topicos</code> como base de categoria fará com que os links de categoria fiquem como <code>${esc(base)}/topicos/sem-categoria/</code>. Se você deixar estes campos em branco, os padrões serão usados.</p>
<table class="form-table" role="presentation">
  ${linha("Base de categoria", `<input name="category_base" id="category_base" type="text" value="${esc(op("category_base"))}" class="regular-text code">`, { para: "category_base" })}
  ${linha("Base de tag", `<input name="tag_base" id="tag_base" type="text" value="${esc(op("tag_base"))}" class="regular-text code">`, { para: "tag_base" })}
</table>`,
    antesSalvar: (novos) => {
      if (novos.selection !== "custom") novos.permalink_structure = novos.selection;
      delete novos.selection;
    }
  });
}

/* ---------------------------------------------------------------- PRIVACIDADE */
export function paginaPrivacidade(ctx) {
  const pag = store.state.posts.find((p) => p.id == op("wp_page_for_privacy_policy"));
  const tela = telaConfig(ctx, {
    titulo: "Privacidade",
    pai: "options-privacy.php",
    msg: "Página de política de privacidade atualizada com sucesso.",
    topo: `<div class="privacy-settings-header"><div class="privacy-settings-title-section"><h1>Privacidade</h1></div>
  <nav class="privacy-settings-tabs-wrapper" aria-label="Menu secundário"><a href="#options-privacy.php" class="privacy-settings-tab active" aria-current="true">Configurações</a><a href="#options-privacy.php?tab=policyguide" class="privacy-settings-tab">Guia da política</a></nav></div>
  <hr class="wp-header-end">`,
    corpo: `<div class="privacy-settings-body">
  <h2>Configurações</h2>
  <p>Como proprietário de um site, você pode precisar seguir as leis nacionais ou internacionais de privacidade. Por exemplo, você pode precisar criar e exibir uma política de privacidade. Se você já tem uma página de política de privacidade, selecione-a abaixo. Caso contrário, crie uma.</p>
  <p>A nova página incluirá ajuda e sugestões para sua política de privacidade. No entanto, é sua responsabilidade usar esses recursos corretamente, fornecer as informações exigidas por sua política de privacidade e manter essas informações atualizadas e precisas.</p>
  <p>Após a sua página de política de privacidade ser definida, você deverá editá-la. Você também deve revisar sua política de privacidade de tempos em tempos, especialmente após instalar ou atualizar quaisquer temas ou plugins. Pode haver mudanças ou novas informações sugeridas para você considerar adicionar à sua política.</p>
  ${pag ? `<p class="tools-privacy-edit"><strong>${pag.status === "publish" ? "" : "Sua página de política de privacidade ainda não foi publicada. "}<a href="#post.php?post=${pag.id}&action=edit">Editar</a> ou <a href="${esc(urlSite())}">visualizar</a> o conteúdo da sua página de política de privacidade.</strong></p>` : ""}
  <table class="form-table tools-privacy-policy-page" role="presentation"><tr><th scope="row"><label for="page_for_privacy_policy">Alterar sua página de política de privacidade</label></th>
    <td><select name="wp_page_for_privacy_policy" id="page_for_privacy_policy">${paginas().map((p) => `<option value="${p.id}"${sel("wp_page_for_privacy_policy", p.id)}>${esc(p.title)}${p.status === "draft" ? " (Rascunho)" : ""}</option>`).join("")}</select> <input type="submit" name="submit" id="set-page" class="button" value="Usar esta página"></td></tr>
    <tr><th scope="row">Criar uma nova página de política de privacidade</th><td><button type="button" class="button" id="cms-criar-privacidade">Criar</button></td></tr></table>
</div>`
  });
  // No WordPress esta tela usa o botão "Usar esta página" ao lado do seletor, em vez de "Salvar alterações"
  tela.html = tela.html.replace('<p class="submit"><input type="submit" name="submit" id="submit" class="button button-primary" value="Salvar alterações"></p>', "");
  const initPadrao = tela.init;
  tela.init = (raiz) => {
    initPadrao(raiz);
    raiz.querySelector("#cms-criar-privacidade").addEventListener("click", async () => {
      const nova = { id: store.novoId(), type: "page", title: "Política de privacidade", content: "", status: "draft", date: new Date().toISOString(), author: store.usuario.login, privacy: true };
      store.state.posts.forEach((p) => { if (p.type === "page") p.privacy = false; });
      store.state.posts.push(nova);
      store.state.options.wp_page_for_privacy_policy = String(nova.id);
      await store.salvar();
      ctx.ir(`post.php?post=${nova.id}&action=edit`, aviso("success", "Página de política de privacidade criada com sucesso."));
    });
  };
  if (ctx.q.get("tab") === "policyguide") {
    tela.html = `<div class="wrap">${tela.html.match(/<div class="privacy-settings-header">[\s\S]*?<hr class="wp-header-end">/)[0].replace('class="privacy-settings-tab active" aria-current="true">Configurações', 'class="privacy-settings-tab">Configurações').replace('class="privacy-settings-tab">Guia da política', 'class="privacy-settings-tab active" aria-current="true">Guia da política')}
  <div class="privacy-settings-body hide-privacy-policy-tutorial"><h2>Guia da política de privacidade</h2>
  <p>Este texto modelo serve como ponto de partida. Revise-o e adapte-o à realidade do site, incluindo os dados coletados por ferramentas de análise e anúncios (Google Analytics, Google Ads, Tag Manager).</p>
  <div class="privacy-text-box"><h3>Quem somos</h3><p class="privacy-policy-tutorial">Sugestão de texto: O endereço do nosso site é: ${esc(store.state.options.home || "")}.</p>
  <h3>Comentários</h3><p class="privacy-policy-tutorial">Sugestão de texto: Quando os visitantes deixam comentários no site, coletamos os dados mostrados no formulário de comentários, além do endereço de IP e de dados do navegador do visitante, para auxiliar na detecção de spam.</p>
  <h3>Cookies e conteúdo incorporado</h3><p class="privacy-policy-tutorial">Sugestão de texto: Artigos neste site podem incluir conteúdo incorporado e ferramentas de análise que podem coletar dados sobre você, usar cookies e rastrear sua interação.</p></div></div></div>`;
    tela.init = null;
  }
  return tela;
}

// Botões de tags da estrutura personalizada (Links permanentes)
export function ligarTagsPermalink(raiz) {
  const campo = raiz.querySelector("#permalink_structure");
  if (!campo) return;
  raiz.querySelectorAll("[data-tag]").forEach((b) =>
    b.addEventListener("click", () => {
      const t = b.dataset.tag;
      raiz.querySelector("#custom_selection").checked = true;
      if (campo.value.includes(t)) campo.value = campo.value.replace(t + "/", "").replace(t, "");
      else campo.value = (campo.value.replace(/\/$/, "") || "") + "/" + t + "/";
      b.classList.toggle("active", campo.value.includes(t));
    })
  );
  campo.addEventListener("focus", () => (raiz.querySelector("#custom_selection").checked = true));
}

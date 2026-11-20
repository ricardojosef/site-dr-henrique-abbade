// Painéis dos plugins instalados: Rank Math SEO, UpdraftPlus, LiteSpeed Cache, Code Snippets e WPCode
import { store, agora } from "./store.js";
import { esc, aviso, dataBR, dataCurta, espera, iconeMenu } from "./ui.js";
import { CATALOGO } from "./pages-codigo.js";

/* ---------------------------------------------------------------- Opções salvas dos plugins */

const opts = (chave) => ((store.state.pluginOpts || {})[chave] || {});
// Campo salvo: se nunca foi salvo, usa o padrão informado
const val = (chave, nome, padrao) => (opts(chave)[nome] !== undefined ? opts(chave)[nome] : padrao);
const ligado = (v) => v === true || v === "1";

async function salvarForm(form, chave) {
  const dados = {};
  form.querySelectorAll("[name]").forEach((el) => {
    if (el.type === "checkbox") dados[el.name] = el.checked;
    else if (el.type === "radio") { if (el.checked) dados[el.name] = el.value; }
    else if (el.type !== "file" && el.type !== "submit") dados[el.name] = el.value;
  });
  store.state.pluginOpts = store.state.pluginOpts || {};
  store.state.pluginOpts[chave] = { ...opts(chave), ...dados };
  await store.salvar();
}

function ligarForm(raiz, ctx, chave, msg = "Configurações salvas.") {
  const form = raiz.querySelector("form.cms-plugin-form");
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    await salvarForm(form, chave);
    ctx.ir(ctx.rotaAtual, aviso("success", msg));
  });
}

/* ================================================================ RANK MATH SEO */

const RM_LOGO = `<span class="cms-rm-logo"><img src="${iconeMenu("rankmath")}" alt="" width="22" height="22"><b>Rank Math</b></span>`;

function rmCabecalho(titulo) {
  return `<div class="cms-rm-header">${RM_LOGO}<span class="cms-rm-sep">/</span><span class="cms-rm-crumb">${titulo}</span>
  <a href="#admin.php?page=rank-math-help" class="cms-rm-help"><span class="dashicons dashicons-editor-help"></span> Ajuda</a></div>`;
}

const RM_MODULOS = [
  ["analytics", "Análise", "Conecte o Rank Math ao Google Search Console para ver as palavras-chave mais importantes e acompanhar posições.", "chart-area", true],
  ["seo-analysis", "Analisador de SEO", "Analise as páginas do seu site e veja as recomendações de SEO.", "search", true],
  ["sitemap", "Sitemap", "Ativa o sitemap XML do Rank Math. O sitemap ajuda os mecanismos de busca a rastrear o site.", "networking", true],
  ["rich-snippet", "Schema (dados estruturados)", "Adicione marcação Schema para Médico, Organização, Avaliações e muito mais.", "editor-code", true],
  ["local-seo", "SEO local", "Domine os resultados de busca locais com informações do consultório, endereços e horários.", "location", true],
  ["image-seo", "SEO de imagens", "Adicione texto alternativo e título automaticamente às imagens.", "format-image", false],
  ["redirections", "Redirecionamentos", "Redirecione URLs antigas ou quebradas para as páginas certas.", "randomize", true],
  ["404-monitor", "Monitor 404", "Registre as URLs que retornam erro 404 para corrigi-las.", "warning", true],
  ["instant-indexing", "Instant Indexing", "Envie páginas diretamente à API IndexNow para indexação rápida.", "admin-site-alt3", false],
  ["link-counter", "Contador de links", "Conta os links internos e externos em cada post.", "admin-links", true],
  ["role-manager", "Gerenciador de funções", "Controle quais funções de usuário podem acessar cada recurso do Rank Math.", "groups", false],
  ["content-ai", "Content AI", "Receba sugestões de palavras-chave, perguntas e links enquanto escreve.", "lightbulb", false]
];

export function paginaRankMath(ctx) {
  const pagina = ctx.q.get("page");
  const chave = "rank-math";
  if (pagina === "rank-math") {
    const cartoes = RM_MODULOS.map(([id, nome, desc, icone, padrao]) => {
      const on = val(chave, `modulo_${id}`, padrao);
      return `<div class="cms-rm-modulo${on ? " ativo" : ""}"><span class="dashicons dashicons-${icone}"></span><h3>${nome}</h3><p>${desc}</p>
        <div class="cms-rm-modulo-rodape"><a href="#admin.php?page=rank-math-options-general" class="cms-rm-config">Configurações</a>
        <label class="cms-rm-switch"><input type="checkbox" name="modulo_${id}"${on ? " checked" : ""}><span></span></label></div></div>`;
    }).join("");
    return {
      titulo: "Painel", bodyClass: "cms-rm-page",
      html: `${rmCabecalho("Painel")}<div class="wrap cms-rm-wrap"><hr class="wp-header-end">${ctx.aviso || ""}
  <nav class="cms-rm-tabs"><a class="ativo" href="#admin.php?page=rank-math">Módulos</a><a href="#admin.php?page=rank-math-help">Ajuda</a><a href="#admin.php?page=rank-math-status">Status &amp; Ferramentas</a><a href="#admin.php?page=rank-math-status&tab=import_export">Importar &amp; Exportar</a></nav>
  <form class="cms-plugin-form"><div class="cms-rm-modulos">${cartoes}</div></form></div>`,
      init(raiz) {
        const form = raiz.querySelector("form");
        form.addEventListener("change", async (e) => {
          e.target.closest(".cms-rm-modulo").classList.toggle("ativo", e.target.checked);
          await salvarForm(form, chave);
        });
      }
    };
  }
  if (pagina === "rank-math-analytics") {
    return {
      titulo: "Análise de SEO", bodyClass: "cms-rm-page",
      html: `${rmCabecalho("Análise")}<div class="wrap cms-rm-wrap"><hr class="wp-header-end">
  <div class="cms-rm-card cms-rm-centro"><span class="dashicons dashicons-chart-area cms-rm-grande"></span><h2>Conecte sua conta do Google</h2>
  <p>Conecte o Rank Math ao Google Search Console e ao Google Analytics para ver dados de desempenho, palavras-chave e posições diretamente no painel.</p>
  <p><button type="button" class="button button-primary button-large" id="cms-rm-conectar">Conectar com o Google</button></p></div></div>`,
      init(raiz) {
        raiz.querySelector("#cms-rm-conectar").addEventListener("click", async (e) => {
          e.target.disabled = true; e.target.textContent = "Conectando...";
          await espera(1800);
          e.target.closest(".cms-rm-card").insertAdjacentHTML("beforeend", '<div class="notice notice-error inline"><p>Não foi possível conectar ao servidor do Rank Math. Verifique se o servidor permite conexões externas e tente novamente.</p></div>');
          e.target.disabled = false; e.target.textContent = "Conectar com o Google";
        });
      }
    };
  }
  if (pagina === "rank-math-help") {
    return {
      titulo: "Ajuda & Suporte", bodyClass: "cms-rm-page",
      html: `${rmCabecalho("Ajuda")}<div class="wrap cms-rm-wrap"><hr class="wp-header-end"><div class="cms-rm-grade2">
  <div class="cms-rm-card"><h2>Base de conhecimento</h2><p>Encontre respostas para as dúvidas mais comuns sobre o Rank Math.</p><a class="button" href="https://rankmath.com/kb/" target="_blank" rel="noopener">Acessar</a></div>
  <div class="cms-rm-card"><h2>Assistente de configuração</h2><p>Execute novamente o assistente para revisar as configurações essenciais de SEO.</p><a class="button" href="#admin.php?page=rank-math-options-general">Abrir assistente</a></div>
  <div class="cms-rm-card"><h2>Comunidade</h2><p>Participe do grupo de usuários do Rank Math para trocar experiências.</p><a class="button" href="https://www.facebook.com/groups/rankmathseopluginwordpress" target="_blank" rel="noopener">Participar</a></div>
  <div class="cms-rm-card"><h2>Versão</h2><p>Rank Math SEO ${CATALOGO["seo-by-rank-math"].versao}</p><a class="button" href="#plugins.php">Ver plugins</a></div></div></div>`
    };
  }
  if (pagina === "rank-math-status") {
    const ie = ctx.q.get("tab") === "import_export";
    return {
      titulo: "Status & Ferramentas", bodyClass: "cms-rm-page",
      html: `${rmCabecalho("Status &amp; Ferramentas")}<div class="wrap cms-rm-wrap"><hr class="wp-header-end">
  <nav class="cms-rm-tabs"><a${ie ? "" : ' class="ativo"'} href="#admin.php?page=rank-math-status">Status do sistema</a><a href="#admin.php?page=rank-math-status">Ferramentas de banco de dados</a><a href="#admin.php?page=rank-math-status">Gerenciador de versões</a><a${ie ? ' class="ativo"' : ""} href="#admin.php?page=rank-math-status&tab=import_export">Importar &amp; Exportar</a></nav>
  ${ie ? `<div class="cms-rm-card"><h2>Configurações do plugin</h2><p>Importe ou exporte as configurações do Rank Math em um arquivo .json.</p><p><input type="file" accept=".json"></p><p><button class="button button-primary" type="button">Importar</button> <button class="button" type="button">Exportar</button></p></div>`
    : `<div class="cms-rm-card"><h2>Informações do sistema</h2><table class="widefat striped"><tbody>
    <tr><td>Versão do Rank Math</td><td>${CATALOGO["seo-by-rank-math"].versao}</td></tr><tr><td>Versão do banco de dados</td><td>1.0.256</td></tr>
    <tr><td>Plugin instalado em</td><td>${dataBR("2025-10-19T17:55:00Z", false)}</td></tr><tr><td>Tabela de redirecionamentos</td><td>OK</td></tr><tr><td>Tabela do monitor 404</td><td>OK</td></tr><tr><td>Sitemap</td><td>Ativo (${esc(store.state.options.home || "")}/sitemap_index.xml)</td></tr></tbody></table></div>`}</div>`
    };
  }
  // Páginas de opções (Configurações gerais, Títulos & Meta, Sitemap)
  const telas = {
    "rank-math-options-general": ["Configurações gerais", [["links", "Links"], ["breadcrumbs", "Breadcrumbs"], ["webmaster", "Ferramentas para webmasters"], ["robots", "Editar robots.txt"], ["others", "Outros"]]],
    "rank-math-options-titles": ["Títulos & Meta", [["global", "Meta global"], ["local", "SEO local"], ["social", "Meta social"], ["homepage", "Página inicial"], ["author", "Autores"], ["misc", "Páginas diversas"], ["post-type-post", "Posts"], ["post-type-page", "Páginas"]]],
    "rank-math-options-sitemap": ["Configurações do sitemap", [["general", "Geral"], ["html", "Sitemap HTML"], ["authors", "Autores"], ["post-type-post", "Posts"], ["post-type-page", "Páginas"], ["post-type-attachment", "Mídia"]]]
  };
  const [titulo, abas] = telas[pagina] || telas["rank-math-options-general"];
  const aba = ctx.q.get("aba") || abas[0][0];
  const k = `${chave}:${pagina}`;
  const sw = (nome, rot, desc, padrao) => `<div class="cms-rm-campo"><div><h4>${rot}</h4><p>${desc}</p></div><label class="cms-rm-switch"><input type="checkbox" name="${nome}"${val(k, nome, padrao) ? " checked" : ""}><span></span></label></div>`;
  const tx = (nome, rot, desc, padrao, ph = "") => `<div class="cms-rm-campo"><div><h4>${rot}</h4><p>${desc}</p></div><input type="text" class="regular-text" name="${nome}" value="${esc(val(k, nome, padrao))}" placeholder="${ph}"></div>`;
  const campos = {
    links: sw("strip_category_base", "Remover base de categoria", "Remove /category/ dos URLs das categorias.", false) + sw("attachment_redirect", "Redirecionar anexos", "Redireciona as páginas de anexo para o post pai.", true) + sw("nofollow_external", "Nofollow em links externos", "Adiciona rel=\"nofollow\" automaticamente aos links externos.", false) + sw("new_window_external", "Abrir links externos em nova aba", "Adiciona target=\"_blank\" aos links externos.", true),
    breadcrumbs: sw("breadcrumbs", "Ativar breadcrumbs", "Exibe a trilha de navegação no site.", false) + tx("breadcrumbs_separator", "Separador", "Caractere entre os itens.", "-"),
    webmaster: tx("google_verify", "Google Search Console", "Cole o código de verificação (somente o content da meta tag).", "", "Código de verificação") + tx("bing_verify", "Bing Webmaster Tools", "Código de verificação do Bing.", "") + tx("pinterest_verify", "Pinterest", "Código de verificação do Pinterest.", ""),
    robots: `<div class="cms-rm-campo cms-rm-col"><div><h4>Editar robots.txt</h4><p>O conteúdo abaixo é exibido em ${esc(store.state.options.home || "")}/robots.txt.</p></div><textarea name="robots_txt" class="large-text code" rows="8">${esc(val(k, "robots_txt", "User-agent: *\nDisallow: /wp-admin/\nAllow: /wp-admin/admin-ajax.php\n\nSitemap: https://drhenriqueabbade.com.br/sitemap_index.xml"))}</textarea></div>`,
    others: sw("usage_tracking", "Rastreamento de uso", "Ajude a melhorar o Rank Math enviando dados anônimos de uso.", false) + tx("rss_before", "Conteúdo antes do RSS", "Texto adicionado antes de cada item do feed.", ""),
    global: tx("title_separator", "Separador do título", "Caractere entre o título e o nome do site.", "–") + sw("noindex_empty_taxonomies", "Noindex em arquivos vazios", "Evita indexar categorias e tags sem posts.", true) + sw("capitalize_titles", "Iniciais maiúsculas nos títulos", "Converte automaticamente os títulos.", false),
    local: tx("knowledgegraph_name", "Nome", "Nome da pessoa ou organização.", "Dr. Henrique Gardim Abbade") + tx("local_phone", "Telefone", "Telefone principal.", "+55 48 98803-6888") + tx("local_address", "Endereço", "Endereço principal.", "Rua Menino Deus, 63 – Centro, Florianópolis – SC"),
    social: tx("facebook_url", "URL da página do Facebook", "", "") + tx("instagram_url", "URL do Instagram", "", "https://www.instagram.com/drhenriqueabbade"),
    homepage: tx("homepage_title", "Título da página inicial", "Variáveis: %sitename%, %sep%, %sitedesc%.", "%sitename% %page% %sep% %sitedesc%") + `<div class="cms-rm-campo cms-rm-col"><div><h4>Meta descrição da página inicial</h4><p>Exibida nos resultados de busca.</p></div><textarea name="homepage_description" class="large-text" rows="3">${esc(val(k, "homepage_description", "Dr. Henrique Gardim Abbade, ortopedista especialista em cirurgia do joelho em Florianópolis."))}</textarea></div>`,
    author: sw("disable_author_archives", "Arquivos de autor", "Desativa os arquivos de autor (recomendado para sites de um autor).", true),
    misc: tx("date_archive_title", "Título dos arquivos de data", "", "%date% %page% %sep% %sitename%") + sw("noindex_search", "Noindex nas pesquisas", "Evita indexar as páginas de resultados de busca.", true)
  };
  const corpo = campos[aba] || (sw(`${aba}_include`, "Incluir no sitemap", "Inclui este tipo de conteúdo no sitemap XML.", aba !== "post-type-attachment") + tx(`${aba}_title`, "Título padrão", "Modelo de título para este tipo de conteúdo.", "%title% %sep% %sitename%"));
  return {
    titulo, bodyClass: "cms-rm-page",
    html: `${rmCabecalho(titulo)}<div class="wrap cms-rm-wrap"><hr class="wp-header-end">${ctx.aviso || ""}
  <form class="cms-plugin-form cms-rm-opcoes"><nav class="cms-rm-vtabs">${abas.map(([id, rot]) => `<a href="#admin.php?page=${pagina}&aba=${id}"${id === aba ? ' class="ativo"' : ""}>${rot}</a>`).join("")}</nav>
  <div class="cms-rm-painel"><h2>${abas.find((a) => a[0] === aba)[1]}</h2>${corpo}
  <div class="cms-rm-acoes"><button type="button" class="button cms-rm-reset">Redefinir opções</button><button type="submit" class="button button-primary button-large">Salvar alterações</button></div></div></form></div>`,
    init(raiz) {
      ligarForm(raiz, ctx, k, "Configurações atualizadas.");
      raiz.querySelector(".cms-rm-reset").addEventListener("click", async () => {
        if (!confirm("Tem certeza de que deseja redefinir as opções desta seção?")) return;
        if (store.state.pluginOpts) delete store.state.pluginOpts[k];
        await store.salvar();
        ctx.ir(ctx.rotaAtual, aviso("success", "Opções redefinidas."));
      });
    }
  };
}

/* ================================================================ UPDRAFTPLUS */

export function paginaUpdraft(ctx) {
  const chave = "updraftplus";
  const aba = ctx.q.get("tab") || "backups";
  const backups = val(chave, "_backups", []);
  const abas = [["backups", "Backup / Restaurar"], ["migrate", "Migrar / Clonar"], ["settings", "Configurações"], ["expert", "Ferramentas avançadas"], ["addons", "Premium / Extensões"]];
  const agenda = (nome, padrao) => `<select name="${nome}">${[["manual", "Manual"], ["every4hours", "A cada 4 horas"], ["every8hours", "A cada 8 horas"], ["daily", "Diariamente"], ["weekly", "Semanalmente"], ["fortnightly", "Quinzenalmente"], ["monthly", "Mensalmente"]].map(([v, r]) => `<option value="${v}"${val(chave, nome, padrao) === v ? " selected" : ""}>${r}</option>`).join("")}</select>`;
  const destinos = ["UpdraftPlus Vault", "Dropbox", "Amazon S3", "Rackspace Cloud Files", "Google Drive", "FTP", "DreamObjects", "Microsoft OneDrive", "S3-Compatible (Generic)", "Google Cloud", "Backblaze", "E-mail"];
  let conteudo;
  if (aba === "settings") {
    conteudo = `<form class="cms-plugin-form"><table class="form-table" role="presentation">
  <tr><th>Agendamento do backup de arquivos:</th><td>${agenda("files_schedule", "manual")} e reter este número de backups agendados: <input type="number" name="files_retain" min="1" class="small-text" value="${esc(val(chave, "files_retain", "2"))}"></td></tr>
  <tr><th>Agendamento do backup do banco de dados:</th><td>${agenda("db_schedule", "manual")} e reter este número de backups agendados: <input type="number" name="db_retain" min="1" class="small-text" value="${esc(val(chave, "db_retain", "2"))}"></td></tr>
  <tr><th>Escolha seu armazenamento remoto<br><span class="description">(toque em um ícone para selecionar ou desmarcar)</span>:</th><td><ul class="cms-ud-destinos">${destinos.map((d, i) => `<li><label><input type="checkbox" name="dest_${i}"${val(chave, `dest_${i}`, false) ? " checked" : ""}> ${d}</label></li>`).join("")}</ul></td></tr>
  <tr><th>Incluir no backup de arquivos:</th><td><label><input type="checkbox" name="inc_plugins"${val(chave, "inc_plugins", true) ? " checked" : ""}> Plugins</label><br><label><input type="checkbox" name="inc_themes"${val(chave, "inc_themes", true) ? " checked" : ""}> Temas</label><br><label><input type="checkbox" name="inc_uploads"${val(chave, "inc_uploads", true) ? " checked" : ""}> Envios</label><br><label><input type="checkbox" name="inc_others"${val(chave, "inc_others", true) ? " checked" : ""}> Quaisquer outros diretórios encontrados dentro de wp-content</label></td></tr>
  <tr><th>Relatórios por e-mail:</th><td><label><input type="checkbox" name="email_report"${val(chave, "email_report", false) ? " checked" : ""}> Enviar um relatório básico para ${esc(store.state.options.admin_email)}</label></td></tr>
</table><p class="submit"><input type="submit" class="button button-primary" value="Salvar alterações"></p></form>`;
  } else if (aba === "backups") {
    conteudo = `<div class="cms-ud-agenda"><table class="form-table"><tbody>
  <tr><th>Próximos backups agendados:</th><td><div class="cms-ud-proximos"><div><strong>Arquivos:</strong><br>${val(chave, "files_schedule", "manual") === "manual" ? "Nada agendado atualmente" : "Agendado"}</div><div><strong>Banco de dados:</strong><br>${val(chave, "db_schedule", "manual") === "manual" ? "Nada agendado atualmente" : "Agendado"}</div></div><p>Hora atual: ${dataBR(agora())}</p></td>
  <td class="cms-ud-agora"><button type="button" class="button button-primary button-hero" id="cms-ud-backup">Fazer backup agora</button></td></tr>
  <tr><th>Última mensagem do log:</th><td colspan="2"><span id="cms-ud-log">${backups.length ? `O backup foi concluído com sucesso (${dataBR(backups[0].data)})` : "(Nada ainda registrado)"}</span></td></tr></tbody></table></div>
<div id="cms-ud-progresso" hidden><h3>Backup em andamento</h3><div class="cms-ud-barra"><span></span></div><p class="cms-ud-etapa">Iniciando...</p></div>
<h3 class="cms-ud-existentes">Backups existentes <span class="count">(${backups.length})</span></h3>
<p class="cms-ud-tarefas"><strong>Mais tarefas:</strong> <a href="#">Enviar arquivos de backup</a> | <a href="#">Reexaminar armazenamento local para conjuntos de backup</a></p>
<table class="wp-list-table widefat striped cms-ud-tabela"><thead><tr><th>Data do backup</th><th>Dados do backup (clique para baixar)</th><th>Ações</th></tr></thead><tbody>
${backups.length ? backups.map((b) => `<tr><td>${dataCurta(b.data)}</td><td><button type="button" class="button">Banco de dados</button> <button type="button" class="button">Plugins</button> <button type="button" class="button">Temas</button> <button type="button" class="button">Envios</button> <button type="button" class="button">Outros</button></td><td><button type="button" class="button">Restaurar</button> <button type="button" class="button cms-ud-excluir" data-data="${b.data}">Excluir</button></td></tr>`).join("") : '<tr><td colspan="3"><em>Você ainda não fez nenhum backup.</em></td></tr>'}
</tbody></table>`;
  } else {
    const textos = {
      migrate: "<h3>Migrar / Clonar</h3><p>Use o recurso de migração para copiar este site para outro endereço. Para restaurar um backup em outro site, envie os arquivos de backup para o site de destino e use a guia Backup / Restaurar.</p>",
      expert: "<h3>Ferramentas avançadas</h3><p>Informações do site, bloqueio de configurações, pesquisa e substituição no banco de dados, informações de cron, exportação e importação de configurações.</p>",
      addons: "<h3>Premium / Extensões</h3><p>Backups incrementais, mais destinos de armazenamento remoto, migração, suporte prioritário e backups automáticos antes de atualizações.</p>"
    };
    conteudo = `<div class="card">${textos[aba] || ""}</div>`;
  }
  return {
    titulo: "UpdraftPlus Backup/Restore", pai: "options-general.php?page=updraftplus", bodyClass: "cms-ud-page",
    html: `<div class="wrap" id="updraft-wrap"><h1><img src="images/plugins/updraftplus-icon-256x256.png" alt="" width="40" height="40" class="cms-ud-icone"> UpdraftPlus Backup/Restore</h1>
  <p class="cms-ud-links"><a href="https://updraftplus.com" target="_blank" rel="noopener">UpdraftPlus.Com</a> | <a href="#">Premium</a> | <a href="#">Notícias</a> | <a href="#">Twitter</a> | <a href="#">Suporte</a> | <a href="#">Boletim</a> | <a href="#">FAQs</a> | <a href="#">Mais plugins</a> - Versão: ${CATALOGO.updraftplus.versao}</p>
  <hr class="wp-header-end">${ctx.aviso || ""}
  <nav class="nav-tab-wrapper">${abas.map(([id, rot]) => `<a class="nav-tab${id === aba ? " nav-tab-active" : ""}" href="#options-general.php?page=updraftplus&tab=${id}">${rot}</a>`).join("")}</nav>
  <div class="cms-ud-conteudo">${conteudo}</div></div>`,
    init(raiz) {
      ligarForm(raiz, ctx, chave, "Suas configurações foram salvas.");
      const botao = raiz.querySelector("#cms-ud-backup");
      if (botao) botao.addEventListener("click", async () => {
        if (!confirm("Fazer um novo backup agora?\n\nIncluir o banco de dados e todos os arquivos no backup.")) return;
        botao.disabled = true;
        const prog = raiz.querySelector("#cms-ud-progresso"), barra = prog.querySelector(".cms-ud-barra span"), etapa = prog.querySelector(".cms-ud-etapa");
        prog.hidden = false;
        const etapas = ["Criando o backup do banco de dados...", "Criando o backup de plugins...", "Criando o backup de temas...", "Criando o backup de envios...", "Criando o backup de outros arquivos...", "Finalizando..."];
        for (let i = 0; i < etapas.length; i++) {
          etapa.textContent = etapas[i];
          barra.style.width = `${Math.round(((i + 1) / etapas.length) * 100)}%`;
          await espera(700 + Math.random() * 600);
        }
        store.state.pluginOpts = store.state.pluginOpts || {};
        store.state.pluginOpts[chave] = { ...opts(chave), _backups: [{ data: agora() }, ...backups].slice(0, 10) };
        await store.salvar();
        ctx.ir("options-general.php?page=updraftplus&tab=backups", aviso("success", "O backup foi concluído com sucesso."));
      });
      raiz.querySelectorAll(".cms-ud-excluir").forEach((b) => b.addEventListener("click", async () => {
        if (!confirm("Tem certeza de que deseja excluir este conjunto de backup?")) return;
        store.state.pluginOpts[chave]._backups = backups.filter((x) => x.data !== b.dataset.data);
        await store.salvar();
        ctx.ir("options-general.php?page=updraftplus&tab=backups", aviso("success", "Conjunto de backup excluído."));
      }));
    }
  };
}

/* ================================================================ LITESPEED CACHE */

const LS_TELAS = {
  "litespeed": ["Painel", []],
  "litespeed-presets": ["Predefinições", [["standard", "Predefinições padrão"], ["import", "Importar / Exportar"]]],
  "litespeed-general": ["Configurações gerais", [["general", "Geral"], ["tuning", "Ajustes"]]],
  "litespeed-cache": ["Configurações de cache", [["cache", "Cache"], ["ttl", "TTL"], ["purge", "Limpar"], ["excludes", "Excluir"], ["esi", "ESI"], ["object", "Objeto"], ["browser", "Navegador"], ["advanced", "Avançado"]]],
  "litespeed-cdn": ["Configurações de CDN", [["cdn", "Configurações de CDN"], ["qc", "QUIC.cloud"]]],
  "litespeed-img_optm": ["Otimização de imagem", [["summary", "Resumo da otimização de imagem"], ["settings", "Configurações de otimização de imagem"]]],
  "litespeed-page_optm": ["Otimização de página", [["css", "Configurações de CSS"], ["js", "Configurações de JS"], ["html", "Configurações de HTML"], ["media", "Configurações de mídia"], ["vpi", "VPI"], ["tuning", "Ajustes"]]],
  "litespeed-toolbox": ["Ferramentas", [["purge", "Limpar"], ["import_export", "Importar / Exportar"], ["edit_htaccess", "Ver .htaccess"], ["heartbeat", "Heartbeat"], ["report", "Relatório"], ["debug", "Configurações de depuração"], ["log", "Visualizador de log"]]]
};

const LS_CAMPOS = {
  cache: [["cache", "Ativar cache", true], ["cache-priv", "Cache para usuários logados", false], ["cache-commenter", "Cache para quem comentou", true], ["cache-rest", "Cache da API REST", true], ["cache-page_login", "Cache da página de login", true], ["cache-mobile", "Cache para dispositivos móveis", false]],
  ttl: [["cache-ttl_pub", "TTL padrão do cache público", "604800"], ["cache-ttl_priv", "TTL padrão do cache privado", "1800"], ["cache-ttl_frontpage", "TTL padrão da página inicial", "604800"], ["cache-ttl_feed", "TTL padrão do feed", "604800"]],
  purge: [["purge-upgrade", "Limpar tudo ao atualizar", true], ["purge-stale", "Servir conteúdo obsoleto", false]],
  browser: [["cache-browser", "Cache do navegador", true], ["cache-ttl_browser", "TTL do cache do navegador", "31557600"]],
  object: [["object", "Cache de objeto", false], ["object-kind", "Método", "Memcached"]],
  css: [["optm-css_min", "Minificar CSS", true], ["optm-css_comb", "Combinar CSS", false], ["optm-ucss", "Gerar UCSS", false], ["optm-css_async", "Carregar CSS de forma assíncrona", false]],
  js: [["optm-js_min", "Minificar JS", true], ["optm-js_comb", "Combinar JS", false], ["optm-js_defer", "Carregar JS adiado", false]],
  html: [["optm-html_min", "Minificar HTML", true], ["optm-dns_prefetch_ctrl", "Controle de DNS prefetch", true], ["optm-qs_rm", "Remover query strings", false], ["optm-ggfonts_async", "Carregar Google Fonts de forma assíncrona", false]],
  media: [["media-lazy", "Carregamento lento de imagens", true], ["media-lazy_placeholder", "Placeholder básico de imagem", ""], ["media-iframe_lazy", "Carregamento lento de iframes", true], ["media-add_missing_sizes", "Adicionar tamanhos ausentes", true]],
  general: [["auto_upgrade", "Atualização automática", false], ["api_key", "Chave de domínio", ""], ["server_ip", "IP do servidor", ""], ["news", "Notificações", true]],
  cdn: [["cdn", "Usar CDN do QUIC.cloud", false], ["cdn-ori", "URL original", "https://drhenriqueabbade.com.br"]],
  heartbeat: [["misc-heartbeat_front", "Controle do heartbeat no front-end", true], ["misc-heartbeat_back", "Controle do heartbeat no painel", true]],
  debug: [["debug-disable_all", "Desativar tudo", false], ["debug", "Log de depuração", false]],
  settings: [["img_optm-auto", "Envio automático de solicitação", false], ["img_optm-ori", "Otimizar original", true], ["img_optm-webp", "Substituição por WebP/AVIF", false], ["img_optm-exif", "Preservar dados EXIF/XMP", true]]
};

export function paginaLiteSpeed(ctx) {
  let pagina = ctx.q.get("page");
  if (pagina === "litespeed-cache-options") pagina = "litespeed-general";
  const [titulo, abas] = LS_TELAS[pagina] || LS_TELAS.litespeed;
  const chave = `litespeed:${pagina}`;
  const cabecalho = `<div class="cms-ls-header"><h1 class="cms-ls-titulo"><span class="cms-ls-marca">LiteSpeed Cache</span> ${titulo}</h1><span class="cms-ls-versao">v${CATALOGO["litespeed-cache"].versao}</span></div>`;
  if (!abas.length) {
    const cartao = (t, corpo) => `<div class="postbox cms-ls-card"><div class="inside"><h3 class="cms-ls-card-titulo">${t}</h3>${corpo}</div></div>`;
    const status = (rot, on) => `<p><span class="cms-ls-dot ${on ? "on" : "off"}"></span> ${rot} <strong>${on ? "ATIVADO" : "DESATIVADO"}</strong></p>`;
    return {
      titulo, bodyClass: "cms-ls-page",
      html: `<div class="wrap cms-ls-wrap">${cabecalho}<hr class="wp-header-end">${ctx.aviso || ""}
  <div class="cms-ls-grade">
    ${cartao("Status do cache", status("Cache público", ligado(val("litespeed:litespeed-cache", "cache", true))) + status("Cache privado", true) + status("Cache de objeto", ligado(val("litespeed:litespeed-cache", "object", false))) + status("Cache do navegador", ligado(val("litespeed:litespeed-cache", "cache-browser", true))))}
    ${cartao("Otimização de imagem", '<p class="cms-ls-numero">0<span>/12</span></p><p>Imagens otimizadas e recuperadas</p><p><a href="#admin.php?page=litespeed-img_optm" class="button">Enviar solicitação de otimização</a></p>')}
    ${cartao("Velocidade da página", '<p>Tempo médio de carregamento</p><p class="cms-ls-numero">1,4<span> s</span></p><p class="description">Última atualização: ' + dataBR(agora()) + "</p>")}
    ${cartao("Pontuação do PageSpeed", '<div class="cms-ls-score"><span>94</span></div><p class="description">Pontuação para dispositivos móveis</p>')}
    ${cartao("QUIC.cloud", '<p>Conecte-se ao QUIC.cloud para usar otimização de imagem, CDN e geração de CSS crítico.</p><p><a href="#admin.php?page=litespeed-general" class="button button-primary">Vincular ao QUIC.cloud</a></p>')}
    ${cartao("Limpeza", '<p>Limpe todo o cache do LiteSpeed.</p><p><button type="button" class="button" id="cms-ls-limpar">Limpar tudo</button></p>')}
  </div></div>`,
      init(raiz) {
        raiz.querySelector("#cms-ls-limpar").addEventListener("click", () => ctx.ir("admin.php?page=litespeed", aviso("success", "[LiteSpeed Cache] Limpar tudo: notificação enviada ao servidor LiteSpeed.")));
      }
    };
  }
  const aba = ctx.q.get("aba") || abas[0][0];
  const lista = LS_CAMPOS[aba];
  const campo = ([nome, rot, padrao]) => {
    const v = val(chave, nome, padrao);
    const controle = typeof padrao === "boolean"
      ? `<div class="cms-ls-toggle"><label><input type="radio" name="${nome}" value="0"${!ligado(v) ? " checked" : ""}> DESATIVADO</label><label><input type="radio" name="${nome}" value="1"${ligado(v) ? " checked" : ""}> ATIVADO</label></div>`
      : `<input type="text" name="${nome}" value="${esc(v)}" class="regular-text">`;
    return `<tr><th scope="row">${rot}</th><td>${controle}</td></tr>`;
  };
  const corpo = lista
    ? `<form class="cms-plugin-form"><table class="form-table cms-ls-tabela" role="presentation">${lista.map(campo).join("")}</table><p class="submit"><input type="submit" class="button button-primary" value="Salvar alterações"></p></form>`
    : `<div class="cms-ls-vazio"><p>${aba === "purge" && pagina === "litespeed-toolbox" ? '<button type="button" class="button button-primary" id="cms-ls-limpar">Limpar tudo</button> Limpa o cache de todas as páginas do site.' : "Não há configurações adicionais nesta seção."}</p></div>`;
  return {
    titulo, bodyClass: "cms-ls-page",
    html: `<div class="wrap cms-ls-wrap">${cabecalho}<hr class="wp-header-end">${ctx.aviso || ""}
  <h2 class="nav-tab-wrapper cms-ls-abas">${abas.map(([id, rot], i) => `<a class="nav-tab${id === aba ? " nav-tab-active" : ""}" href="#admin.php?page=${pagina}&aba=${id}">${i + 1} - ${rot}</a>`).join("")}</h2>
  <div class="cms-ls-conteudo">${corpo}</div></div>`,
    init(raiz) {
      ligarForm(raiz, ctx, chave, "Opções salvas.");
      const limpar = raiz.querySelector("#cms-ls-limpar");
      if (limpar) limpar.addEventListener("click", () => ctx.ir(ctx.rotaAtual, aviso("success", "[LiteSpeed Cache] Limpar tudo: notificação enviada ao servidor LiteSpeed.")));
    }
  };
}

/* ================================================================ CODE SNIPPETS: importar e configurações */

export function paginaSnippetsImportar(ctx) {
  const chave = "code-snippets:import";
  return {
    titulo: "Importar snippets", bodyClass: "code-snippets-admin",
    html: `<div class="wrap"><h1>Importar snippets <a href="#admin.php?page=snippets" class="page-title-action">Gerenciar</a></h1><hr class="wp-header-end">${ctx.aviso || ""}
  <form class="cms-plugin-form" id="cms-cs-importar"><div class="narrow">
    <p>Envie um ou mais arquivos de exportação do Code Snippets e os snippets serão importados.</p>
    <p>Depois, você precisará visitar a página <a href="#admin.php?page=snippets">Todos os snippets</a> para ativar os snippets importados.</p>
    <fieldset><h2>Snippets duplicados</h2><p class="description">O que deve acontecer se um snippet existente for encontrado com o mesmo nome de um snippet importado?</p>
      <p><label><input type="radio" name="duplicate_action" value="ignore"${val(chave, "duplicate_action", "ignore") === "ignore" ? " checked" : ""}> Ignorar quaisquer snippets duplicados: importar todos os snippets do arquivo, independentemente de conflitos com snippets existentes.</label></p>
      <p><label><input type="radio" name="duplicate_action" value="replace"${val(chave, "duplicate_action", "") === "replace" ? " checked" : ""}> Substituir quaisquer snippets existentes por um snippet importado recentemente com o mesmo nome.</label></p>
      <p><label><input type="radio" name="duplicate_action" value="skip"${val(chave, "duplicate_action", "") === "skip" ? " checked" : ""}> Não importar nenhum snippet duplicado; manter todos os snippets existentes inalterados.</label></p>
    </fieldset>
    <fieldset><h2>Enviar arquivos</h2><p class="description">Escolha um ou mais arquivos de exportação do Code Snippets (.xml ou .json) para enviar e clique em "Enviar arquivos e importar".</p>
      <p><label for="upload">Escolha os arquivos do seu computador:</label> (Tamanho máximo: 64 MB) <input type="file" id="upload" name="code_snippets_import_files" accept=".json,.xml" multiple></p>
    </fieldset>
    <p class="submit"><input type="submit" class="button" value="Enviar arquivos e importar"></p>
  </div></form></div>`,
    init(raiz) {
      raiz.querySelector("#cms-cs-importar").addEventListener("submit", async (e) => {
        e.preventDefault();
        const arquivos = [...raiz.querySelector("#upload").files];
        await salvarForm(e.currentTarget, chave);
        if (!arquivos.length) { ctx.ir(ctx.rotaAtual, aviso("error", "Nenhum arquivo de snippets foi enviado.")); return; }
        let importados = 0;
        for (const arq of arquivos) {
          try {
            const dados = JSON.parse(await arq.text());
            (dados.snippets || []).forEach((sn) => {
              store.state.snippets.push({ id: store.novoId(), title: sn.name || "Snippet importado", code: sn.code || "", type: sn.scope === "content" ? "html" : ["php", "html", "css", "js"].includes(sn.type) ? sn.type : "php", location: "site_head", desc: sn.desc || "", priority: sn.priority || 10, active: false, modificado: agora() });
              importados++;
            });
          } catch { /* arquivo inválido: ignorado */ }
        }
        if (importados) await store.salvar({ origem: "Code Snippets", acao: "Importou snippets", titulo: `${importados} snippet(s)` });
        ctx.ir(ctx.rotaAtual, importados ? aviso("success", `Importação concluída. ${importados} snippet(s) importado(s). <a href="#admin.php?page=snippets">Ver snippets</a>`) : aviso("error", "Nenhum snippet foi importado. Verifique se o arquivo é uma exportação válida do Code Snippets."));
      });
    }
  };
}

export function paginaSnippetsConfig(ctx) {
  const chave = "code-snippets:settings";
  const aba = ctx.q.get("section") || "general";
  const caixa = (nome, rot, desc, padrao) => `<tr><th scope="row">${rot}</th><td><label><input type="checkbox" name="${nome}"${val(chave, nome, padrao) ? " checked" : ""}> ${desc}</label></td></tr>`;
  const secoes = {
    general: caixa("activate_by_default", "Ativar por padrão", "Tornar o botão “Salvar e ativar” a opção padrão ao salvar um snippet.", true)
      + caixa("enable_tags", "Ativar tags de snippet", "Mostrar tags de snippet na interface do administrador.", true)
      + caixa("enable_description", "Ativar descrições de snippet", "Mostrar descrições de snippet na interface do administrador.", true)
      + caixa("visual_editor_rows", "Editor visual de descrição", "Usar o editor visual na descrição dos snippets.", false)
      + caixa("complete_uninstall", "Desinstalação completa", "Ao desinstalar o plugin, apagar todos os snippets e configurações.", false),
    editor: `<tr><th scope="row">Tema</th><td><select name="theme">${["default", "ambiance", "cobalt", "dracula", "monokai", "solarized"].map((t) => `<option${val(chave, "theme", "default") === t ? " selected" : ""}>${t}</option>`).join("")}</select></td></tr>`
      + caixa("indent_with_tabs", "Recuar com tabulações", "Usar tabulações em vez de espaços para o recuo.", true)
      + `<tr><th scope="row">Tamanho da tabulação</th><td><input type="number" name="tab_size" class="small-text" value="${esc(val(chave, "tab_size", "4"))}"></td></tr>`
      + caixa("wrap_lines", "Quebrar linhas", "Quebrar linhas longas no editor.", true)
      + caixa("line_numbers", "Números de linha", "Mostrar os números das linhas.", true),
    debug: caixa("safe_mode", "Modo de segurança", "Desativar temporariamente a execução de todos os snippets (útil para recuperar o site após um erro).", false)
      + caixa("debug_log", "Registrar erros", "Registrar erros de execução dos snippets no log de depuração.", false)
  };
  const abas = [["general", "Geral"], ["editor", "Editor de código"], ["debug", "Depuração"]];
  return {
    titulo: "Configurações", bodyClass: "code-snippets-admin",
    html: `<div class="wrap"><h1>Configurações <a href="#admin.php?page=snippets" class="page-title-action">Gerenciar</a></h1><hr class="wp-header-end">${ctx.aviso || ""}
  <h2 class="nav-tab-wrapper">${abas.map(([id, rot]) => `<a class="nav-tab${id === aba ? " nav-tab-active" : ""}" href="#admin.php?page=snippets-settings&section=${id}">${rot}</a>`).join("")}</h2>
  <form class="cms-plugin-form"><table class="form-table" role="presentation">${secoes[aba] || secoes.general}</table>
  <p class="submit"><input type="submit" class="button button-primary" value="Salvar alterações"> <button type="button" class="button cms-cs-reset">Restaurar padrões</button></p></form></div>`,
    init(raiz) {
      ligarForm(raiz, ctx, chave, "Configurações salvas.");
      raiz.querySelector(".cms-cs-reset").addEventListener("click", async () => {
        if (!confirm("Tem certeza de que deseja restaurar todas as configurações para os valores padrão?")) return;
        if (store.state.pluginOpts) delete store.state.pluginOpts[chave];
        await store.salvar();
        ctx.ir(ctx.rotaAtual, aviso("success", "Todas as configurações foram restauradas para os valores padrão."));
      });
    }
  };
}

/* ================================================================ WPCODE: Biblioteca, Geradores, Ferramentas, Configurações */

export function conteudoWpcode(pagina, ctx) {
  const chave = "wpcode:settings";
  const cartao = (t, d, botao, href = "#admin.php?page=wpcode-headers-footers") => `<div class="cms-wpcode-card"><h3>${t}</h3><p>${d}</p><a class="cms-wpcode-button cms-wpcode-small" href="${href}">${botao}</a></div>`;
  const conteudos = {
    "wpcode": `<div class="cms-wpcode-empty"><h2>Você ainda não adicionou nenhum snippet.</h2><p>Para scripts de rastreamento (Google Analytics, Google Ads, Tag Manager, Meta Pixel) em todo o site, use <a href="#admin.php?page=wpcode-headers-footers">Cabeçalho e rodapé</a>.</p><p><a class="cms-wpcode-button" href="#admin.php?page=wpcode-snippet-manager">+ Adicionar novo</a></p></div>`,
    "wpcode-snippet-manager": `<div class="cms-wpcode-grid">${cartao("Adicione seu código personalizado (novo snippet)", "Escolha esta opção para colar um código de rastreamento ou script no site.", "Usar snippet")}
      ${cartao("Google Analytics", "Adicione o código do Google Analytics (gtag.js) ao cabeçalho do site.", "Usar snippet")}${cartao("Google Tag Manager", "Cole os dois blocos do Tag Manager: um no cabeçalho e outro no corpo.", "Usar snippet")}
      ${cartao("Meta Pixel", "Adicione o pixel do Facebook/Instagram ao cabeçalho do site.", "Usar snippet")}${cartao("Google Ads", "Tag global do site e eventos de conversão do Google Ads.", "Usar snippet")}${cartao("Verificação do Google", "Meta tag de verificação do Search Console.", "Usar snippet")}</div>`,
    "wpcode-library": `<div class="cms-wpcode-grid">${["Desativar comentários", "Permitir envio de SVG", "Desativar a API REST para visitantes", "Remover a versão do WordPress", "Desativar emojis", "Adicionar Google Analytics"].map((t) => cartao(t, "Snippet pronto da biblioteca do WPCode.", "Usar snippet")).join("")}</div>`,
    "wpcode-generator": `<div class="cms-wpcode-grid">${["Barra de administração", "Tipos de post personalizados", "Tarefa agendada (cron)", "Menu de navegação", "Shortcode", "Widget"].map((t) => cartao(t, "Gere o código preenchendo um formulário simples.", "Gerar", "#admin.php?page=wpcode-generator")).join("")}</div>`,
    "wpcode-tools": `<div class="cms-wpcode-metabox"><h2>Importar</h2><p class="cms-wpcode-help-text">Importe snippets de um arquivo .json exportado pelo WPCode.</p><p><input type="file" accept=".json"></p><p><button type="button" class="cms-wpcode-button cms-wpcode-small">Importar</button></p></div>
      <div class="cms-wpcode-metabox"><h2>Exportar</h2><p class="cms-wpcode-help-text">Exporte seus snippets e configurações para um arquivo .json.</p><p><button type="button" class="cms-wpcode-button cms-wpcode-small">Exportar</button></p></div>`,
    "wpcode-settings": `<form class="cms-plugin-form"><div class="cms-wpcode-metabox"><h2>Configurações</h2>
      <p class="cms-wpcode-help-text">Chave da licença</p><p><input type="text" class="regular-text" name="license" value="${esc(val(chave, "license", ""))}" placeholder="Cole a chave da licença aqui"></p>
      <p><label><input type="checkbox" name="headers_footers_mode"${val(chave, "headers_footers_mode", false) ? " checked" : ""}> Modo Cabeçalho e rodapé (exibe apenas a tela de Cabeçalho e rodapé, como no plugin Insert Headers and Footers original)</label></p>
      <p><label><input type="checkbox" name="admin_bar_info"${val(chave, "admin_bar_info", true) ? " checked" : ""}> Mostrar informações na barra de administração</label></p>
      <p class="cms-wpcode-submit"><button type="submit" class="cms-wpcode-button">Salvar alterações</button></p></div></form>`
  };
  return {
    html: conteudos[pagina] || "",
    init(raiz) { ligarForm(raiz, ctx, chave, "Configurações salvas."); }
  };
}


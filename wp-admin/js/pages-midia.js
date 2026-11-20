// Mídia > Biblioteca (grade) com a janela "Detalhes do anexo" igual à do WordPress
import { store, AUTOR_SITE } from "./store.js";
import { esc, dataBR } from "./ui.js";
import { urlSite } from "./chrome.js";

// arquivo: [largura, altura, bytes, data de envio, título]
const ARQUIVOS = {
  "hero-v1.jpg": [1920, 830, 66276, "2025-10-29T13:27:09Z", "hero-v1"],
  "hero-v2.jpg": [1920, 830, 57785, "2025-10-29T13:27:23Z", "hero-v2"],
  "hero-v1-mobile.jpg": [860, 790, 52066, "2025-10-29T13:30:02Z", "hero-v1-mobile"],
  "hero-v2-mobile.jpg": [860, 918, 48873, "2025-10-29T13:30:05Z", "hero-v2-mobile"],
  "sobre-dr-henrique.jpg": [900, 1242, 88495, "2025-10-21T11:17:03Z", "sobre-dr-henrique"],
  "protese-joelho.jpg": [800, 960, 59314, "2025-10-21T11:17:03Z", "protese-joelho"],
  "modelo-joelho.jpg": [800, 1020, 60143, "2025-10-21T11:17:03Z", "modelo-joelho"],
  "agendamento-dr-henrique.jpg": [800, 960, 61175, "2025-10-21T11:17:03Z", "agendamento-dr-henrique"],
  "fundo-cta-duotone.jpg": [1280, 1152, 49607, "2025-10-21T11:17:03Z", "fundo-cta-duotone"],
  "logo-selo.png": [640, 640, 118439, "2025-10-21T13:51:49Z", "logo-selo"],
  "logo-monograma.png": [256, 256, 24136, "2025-10-21T13:52:08Z", "logo-monograma"],
  "favicon.png": [64, 64, 3471, "2025-10-21T13:52:08Z", "favicon"]
};

const lista = () => Object.keys(ARQUIVOS)
  .filter((f) => !(store.state.midiaExcluida || []).includes(f))
  .sort((a, b) => ARQUIVOS[b][3].localeCompare(ARQUIVOS[a][3]));
const meta = (f) => ({ alt: "", title: ARQUIVOS[f][4], caption: "", description: "", ...((store.state.midia || {})[f] || {}) });
const urlArquivo = (f) => new URL(`../assets/img/${f}`, location.href).href;
const kb = (b) => (b >= 1048576 ? `${(b / 1048576).toFixed(1).replace(".", ",")} MB` : `${Math.round(b / 1024)} KB`);

export function paginaMidia(ctx) {
  const itens = lista();
  const grade = itens.map((f) => {
    const [w, h] = ARQUIVOS[f];
    const orient = w >= h ? "landscape" : "portrait";
    return `<li tabindex="0" role="checkbox" aria-label="${esc(meta(f).title)}" aria-checked="false" data-id="${esc(f)}" class="attachment save-ready">
      <div class="attachment-preview js--select-attachment type-image subtype-${f.endsWith(".png") ? "png" : "jpeg"} ${orient}">
        <div class="thumbnail"><div class="centered"><img src="../assets/img/${f}" draggable="false" alt="" loading="lazy"></div></div>
      </div>
    </li>`;
  }).join("");
  return {
    titulo: "Biblioteca de mídia",
    pai: "upload.php",
    bodyClass: "upload-php",
    html: `<div class="wrap" id="wp-media-grid" data-search="">
  <h1 class="wp-heading-inline">Biblioteca de mídia</h1>
  <a href="#media-new.php" class="page-title-action">Adicionar novo arquivo de mídia</a>
  <hr class="wp-header-end">
  <div class="media-frame wp-core-ui mode-grid mode-edit hide-menu">
    <div class="media-frame-content" data-columns="7"><div class="attachments-browser">
      <div class="media-toolbar wp-filter">
        <div class="media-toolbar-secondary">
          <div class="view-switch media-grid-view-switch"><a href="#upload.php?mode=list" class="view-list"><span class="screen-reader-text">Exibir em lista</span></a><a href="#upload.php?mode=grid" class="view-grid current" aria-current="page"><span class="screen-reader-text">Exibir em grade</span></a></div>
          <label for="media-attachment-filters" class="screen-reader-text">Filtrar por tipo</label><select id="media-attachment-filters" class="attachment-filters"><option value="all">Todos os itens de mídia</option><option value="image">Imagens</option><option value="audio">Áudio</option><option value="video">Vídeo</option><option value="application">Documentos</option><option value="unattached">Não anexado</option></select>
          <label for="media-attachment-date-filters" class="screen-reader-text">Filtrar por data</label><select id="media-attachment-date-filters" class="attachment-filters"><option value="all">Todas as datas</option><option>outubro de 2025</option></select>
          <button type="button" class="button media-button button-large select-mode-toggle-button">Selecionar em massa</button>
          <span class="spinner"></span>
        </div>
        <div class="media-toolbar-primary search-form"><label for="media-search-input" class="media-search-input-label">Pesquisar</label><input type="search" id="media-search-input" class="search"></div>
      </div>
      <h2 class="media-views-heading screen-reader-text">Lista de mídia</h2>
      <ul tabindex="-1" class="attachments cms-media-grid" id="__attachments-view">${grade}</ul>
      <div class="load-more-wrapper"><span class="spinner"></span><p class="load-more-count">Mostrando ${itens.length} de ${itens.length} itens de mídia</p></div>
    </div></div>
  </div>
</div>`,
    init(raiz) {
      const abrir = (f) => abrirDetalhes(f, raiz, ctx);
      raiz.querySelectorAll(".cms-media-grid .attachment").forEach((li) => {
        li.addEventListener("click", () => abrir(li.dataset.id));
        li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(li.dataset.id); } });
      });
      const busca = raiz.querySelector("#media-search-input");
      busca.addEventListener("input", () => {
        const t = busca.value.trim().toLowerCase();
        let n = 0;
        raiz.querySelectorAll(".cms-media-grid .attachment").forEach((li) => {
          const ok = !t || li.dataset.id.toLowerCase().includes(t) || meta(li.dataset.id).title.toLowerCase().includes(t);
          li.style.display = ok ? "" : "none";
          if (ok) n++;
        });
        raiz.querySelector(".load-more-count").textContent = n ? `Mostrando ${n} de ${n} itens de mídia` : "Nenhum item de mídia encontrado.";
      });
      const item = ctx.q.get("item");
      if (item && ARQUIVOS[item]) abrir(item);
    }
  };
}

function abrirDetalhes(f, raiz, ctx) {
  const itens = lista();
  let idx = itens.indexOf(f);
  if (idx < 0) return;
  document.querySelector(".media-modal-wrap-cms")?.remove();
  const wrap = document.createElement("div");
  wrap.className = "media-modal-wrap-cms";
  document.body.appendChild(wrap);
  document.body.classList.add("modal-open");

  const render = () => {
    const f = itens[idx];
    const [w, h, bytes, data] = ARQUIVOS[f];
    const m = meta(f);
    const url = urlArquivo(f);
    const autor = store.perfil(AUTOR_SITE).display_name;
    history.replaceState(null, "", `#upload.php?item=${encodeURIComponent(f)}`);
    wrap.innerHTML = `<div tabindex="0" class="media-modal wp-core-ui" role="dialog" aria-labelledby="media-frame-title">
  <div class="media-modal-content" role="document"><div class="edit-attachment-frame mode-select hide-menu hide-router">
    <div class="edit-media-header">
      <button class="left dashicons${idx === 0 ? " disabled" : ""}"${idx === 0 ? " disabled" : ""}><span class="screen-reader-text">Editar o item de mídia anterior</span></button>
      <button class="right dashicons${idx === itens.length - 1 ? " disabled" : ""}"${idx === itens.length - 1 ? " disabled" : ""}><span class="screen-reader-text">Editar o próximo item de mídia</span></button>
      <button type="button" class="media-modal-close"><span class="media-modal-icon"><span class="screen-reader-text">Fechar a caixa de diálogo</span></span></button>
    </div>
    <div class="media-frame-title"><h1 id="media-frame-title">Detalhes do anexo</h1></div>
    <div class="media-frame-content"><div class="attachment-details save-ready">
      <div class="attachment-media-view ${w >= h ? "landscape" : "portrait"}">
        <h2 class="screen-reader-text">Visualização do anexo</h2>
        <div class="thumbnail thumbnail-image">
          <img class="details-image" src="${esc(url)}" draggable="false" alt="${esc(m.alt)}">
          <div class="attachment-actions"><button type="button" class="button edit-attachment">Editar imagem</button></div>
        </div>
      </div>
      <div class="attachment-info">
        <span class="settings-save-status" role="status"><span class="spinner"></span><span class="saved">Salvo.</span></span>
        <div class="details">
          <h2 class="screen-reader-text">Detalhes</h2>
          <div class="uploaded"><strong>Enviado em:</strong> ${dataBR(data, false)}</div>
          <div class="uploaded-by"><strong>Enviado por:</strong> <a href="#user-edit.php?user=${AUTOR_SITE}">${esc(autor)}</a></div>
          <div class="filename"><strong>Nome do arquivo:</strong> ${esc(f)}</div>
          <div class="file-type"><strong>Tipo de arquivo:</strong> image/${f.endsWith(".png") ? "png" : "jpeg"}</div>
          <div class="file-size"><strong>Tamanho do arquivo:</strong> ${kb(bytes)}</div>
          <div class="dimensions"><strong>Dimensões:</strong> ${w} por ${h} pixels</div>
          <div class="compat-meta"></div>
        </div>
        <div class="settings">
          <span class="setting alt-text has-description" data-setting="alt"><label for="attachment-details-two-column-alt-text" class="name">Texto alternativo</label><textarea id="attachment-details-two-column-alt-text" aria-describedby="alt-text-description">${esc(m.alt)}</textarea></span>
          <p class="description" id="alt-text-description"><a href="https://www.w3.org/WAI/tutorials/images/decision-tree/" target="_blank" rel="noopener">Aprenda como descrever o propósito da imagem<span class="screen-reader-text"> (abre em uma nova aba)</span></a>. Deixe em branco se a imagem for meramente decorativa.</p>
          <span class="setting" data-setting="title"><label for="attachment-details-two-column-title" class="name">Título</label><input type="text" id="attachment-details-two-column-title" value="${esc(m.title)}"></span>
          <span class="setting" data-setting="caption"><label for="attachment-details-two-column-caption" class="name">Legenda</label><textarea id="attachment-details-two-column-caption">${esc(m.caption)}</textarea></span>
          <span class="setting" data-setting="description"><label for="attachment-details-two-column-description" class="name">Descrição</label><textarea id="attachment-details-two-column-description">${esc(m.description)}</textarea></span>
          <span class="setting" data-setting="url"><label for="attachment-details-two-column-copy-link" class="name">URL do arquivo:</label><input type="text" class="attachment-details-copy-link" id="attachment-details-two-column-copy-link" value="${esc(url)}" readonly></span>
          <div class="copy-to-clipboard-container"><button type="button" class="button button-small copy-attachment-url">Copiar URL para a área de transferência</button><span class="success hidden" aria-hidden="true">Copiado!</span></div>
        </div>
        <div class="actions">
          <a class="view-attachment" href="${esc(urlSite())}">Ver página do anexo</a> <span class="links-separator">|</span>
          <a href="#post.php?item=${encodeURIComponent(f)}&action=edit" class="cms-editar-mais">Editar mais detalhes</a> <span class="links-separator">|</span>
          <a href="${esc(url)}" download="${esc(f)}">Baixar arquivo</a> <span class="links-separator">|</span>
          <button type="button" class="button-link delete-attachment">Excluir permanentemente</button>
        </div>
      </div>
    </div></div>
  </div></div>
</div>
<div class="media-modal-backdrop"></div>`;
    ligar();
    wrap.querySelector(".media-modal").focus();
  };

  const fechar = () => {
    wrap.remove();
    document.body.classList.remove("modal-open");
    document.removeEventListener("keydown", teclas);
    history.replaceState(null, "", "#upload.php");
  };
  const teclas = (e) => {
    if (e.target instanceof Element && e.target.matches("input, textarea")) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowLeft" && idx > 0) { idx--; render(); }
    if (e.key === "ArrowRight" && idx < itens.length - 1) { idx++; render(); }
  };
  document.addEventListener("keydown", teclas);

  function ligar() {
    const f = itens[idx];
    wrap.querySelector(".media-modal-close").addEventListener("click", fechar);
    wrap.querySelector(".media-modal-backdrop").addEventListener("click", fechar);
    wrap.querySelector(".edit-media-header .left").addEventListener("click", () => { if (idx > 0) { idx--; render(); } });
    wrap.querySelector(".edit-media-header .right").addEventListener("click", () => { if (idx < itens.length - 1) { idx++; render(); } });
    wrap.querySelector(".edit-attachment").addEventListener("click", () => alert("O editor de imagens não está disponível para este arquivo."));
    wrap.querySelector(".cms-editar-mais").addEventListener("click", (e) => e.preventDefault());

    // Salva título, texto alternativo, legenda e descrição ao sair do campo, como o WordPress
    const detalhes = wrap.querySelector(".attachment-details");
    wrap.querySelectorAll(".settings [data-setting] input:not([readonly]), .settings [data-setting] textarea").forEach((campo) => {
      campo.addEventListener("change", async () => {
        const chave = campo.closest("[data-setting]").dataset.setting;
        store.state.midia = store.state.midia || {};
        store.state.midia[f] = { ...(store.state.midia[f] || {}), [chave]: campo.value };
        detalhes.classList.remove("save-ready", "save-complete");
        detalhes.classList.add("save-waiting");
        await store.salvar();
        detalhes.classList.remove("save-waiting");
        detalhes.classList.add("save-complete");
        if (chave === "title") {
          const li = raiz.querySelector(`.attachment[data-id="${CSS.escape(f)}"]`);
          if (li) li.setAttribute("aria-label", campo.value);
        }
      });
    });

    wrap.querySelector(".copy-attachment-url").addEventListener("click", async () => {
      const campo = wrap.querySelector(".attachment-details-copy-link");
      try { await navigator.clipboard.writeText(campo.value); } catch { campo.select(); document.execCommand("copy"); }
      const ok = wrap.querySelector(".copy-to-clipboard-container .success");
      ok.classList.remove("hidden");
      setTimeout(() => ok.classList.add("hidden"), 3000);
    });

    wrap.querySelector(".delete-attachment").addEventListener("click", async () => {
      if (!confirm("Você está prestes a excluir permanentemente este item do seu site.\nEsta ação não pode ser desfeita.\n 'Cancelar' para parar, 'OK' para excluir.")) return;
      store.state.midiaExcluida = [...(store.state.midiaExcluida || []), f];
      await store.salvar();
      fechar();
      ctx.ir("upload.php");
    });
  }

  render();
}

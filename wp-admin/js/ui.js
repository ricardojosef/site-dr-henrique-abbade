// Utilitários de interface no padrão do WordPress
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const svg = (corpo, cor = "#a7aaad") =>
  "data:image/svg+xml;base64," + btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><g fill="${cor}">${corpo}</g></svg>`);

// Ícones de menu dos plugins (o WordPress os desenha como SVG em background-image)
const CORPOS = {
  rankmath: '<path d="M16.8 3.2 12.3 6l1.5 1.1-3.6 4.6-3-2.4-4.9 6.1 1.2 1 3.9-4.9 3 2.4 4.6-5.9 1.4 1z"/><path d="M2 18h16v1.5H2z"/>',
  snippets: '<path d="M6.3 4.5a2.6 2.6 0 1 0-1.2 4.4l2.2 1.1-2.2 1.1a2.6 2.6 0 1 0 1.2 4.4c.6-.6.9-1.4.8-2.2l2.4-1.2 7.6 3.9h1.9l-8.4-4.2L18.9 6h-1.9l-7.6 3.8-2.3-1.2c.1-.8-.2-1.6-.8-2.1zM5 5.2a1.1 1.1 0 1 1-1.6 1.6A1.1 1.1 0 0 1 5 5.2zm0 8a1.1 1.1 0 1 1-1.6 1.6A1.1 1.1 0 0 1 5 13.2z"/>',
  updraft: '<path d="M10 2a8 8 0 1 0 8 8h-1.8A6.2 6.2 0 1 1 10 3.8V2z"/><path d="M10.7 1.2 15 4.6l-4.3 3.4V5.6A4.5 4.5 0 1 0 14.5 10h1.6A6.1 6.1 0 1 1 10.7 4V1.2z"/>',
  litespeed: '<path d="M10 1 1.5 10 10 19l8.5-9L10 1zm0 2.6 6 6.4-6 6.4-6-6.4 6-6.4z"/><path d="m10.6 5.2-3.4 5.4h2.5l-.4 4.2 3.5-5.5H10.3l.3-4.1z"/>',
  wpcode: '<path d="M7.2 4.6 1.8 10l5.4 5.4 1.3-1.3L4.4 10l4.1-4.1-1.3-1.3zm5.6 0-1.3 1.3 4.1 4.1-4.1 4.1 1.3 1.3 5.4-5.4-5.4-5.4z"/>',
  sitekit: '<path d="M18.2 10.2c0-.6-.1-1.2-.2-1.7H10v3.3h4.6a3.9 3.9 0 0 1-1.7 2.6v2.1h2.8c1.6-1.5 2.5-3.7 2.5-6.3z"/><path d="M10 18.5c2.3 0 4.2-.8 5.7-2.1l-2.8-2.1c-.8.5-1.7.8-2.9.8-2.2 0-4.1-1.5-4.8-3.6H2.4v2.2A8.5 8.5 0 0 0 10 18.5z"/><path d="M5.2 11.5a5.1 5.1 0 0 1 0-3.3V6H2.4a8.5 8.5 0 0 0 0 7.6l2.8-2.1z"/><path d="M10 4.8c1.3 0 2.4.4 3.3 1.3l2.5-2.5A8.5 8.5 0 0 0 2.4 6l2.8 2.2C5.9 6.2 7.8 4.8 10 4.8z"/>'
};
export const iconeMenu = (nome) => svg(CORPOS[nome] || "");
export const iconeBarra = (nome) => svg(CORPOS[nome] || "", "#a7aaad");

export function aviso(tipo, html, { dispensavel = true, inline = false, id = "" } = {}) {
  return `<div ${id ? `id="${id}"` : ""} class="notice notice-${tipo}${dispensavel ? " is-dismissible" : ""}${inline ? " inline" : ""}"><p>${html}</p>${
    dispensavel ? '<button type="button" class="notice-dismiss"><span class="screen-reader-text">Dispensar este aviso.</span></button>' : ""
  }</div>`;
}

export function postbox(id, titulo, interno, { semAcoes = false, classe = "" } = {}) {
  return `<div id="${id}" class="postbox ${classe}">
  <div class="postbox-header"><h2 class="hndle">${titulo}</h2>${
    semAcoes ? "" : `<div class="handle-actions hide-if-no-js">
    <button type="button" class="handle-order-higher" aria-disabled="false"><span class="screen-reader-text">Mover para cima</span><span class="order-higher-indicator" aria-hidden="true"></span></button>
    <button type="button" class="handle-order-lower" aria-disabled="false"><span class="screen-reader-text">Mover para baixo</span><span class="order-lower-indicator" aria-hidden="true"></span></button>
    <button type="button" class="handlediv" aria-expanded="true"><span class="screen-reader-text">Alternar painel: ${titulo}</span><span class="toggle-indicator" aria-hidden="true"></span></button>
  </div>`
  }</div>
  <div class="inside">${interno}</div>
</div>`;
}

// Editor de código (CodeMirror empacotado pelo WordPress em wp.CodeMirror)
export function editorCodigo(textarea, modo = "htmlmixed", extra = {}) {
  const CM = window.wp && window.wp.CodeMirror;
  if (!CM) return { getValue: () => textarea.value, setValue: (v) => (textarea.value = v), refresh() {}, on() {} };
  const modos = { php: "application/x-httpd-php", css: "text/css", json: "application/json", text: "text/plain", htmlmixed: "htmlmixed", javascript: "javascript" };
  const cm = CM.fromTextArea(textarea, {
    mode: modos[modo] || modo,
    lineNumbers: true,
    lineWrapping: true,
    indentUnit: 4,
    indentWithTabs: true,
    inputStyle: "contenteditable",
    styleActiveLine: true,
    ...extra
  });
  cm.on("change", () => cm.save());
  return cm;
}

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
export function dataBR(iso, comHora = true) {
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const hh = String(d.getHours()).padStart(2, "0"), mm = String(d.getMinutes()).padStart(2, "0");
  return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}${comHora ? ` às ${hh}:${mm}` : ""}`;
}
export function dataCurta(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return "";
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()} às ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export const espera = (ms) => new Promise((r) => setTimeout(r, ms));

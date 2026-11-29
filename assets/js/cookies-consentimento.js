/*
 * Consentimento de cookies (LGPD) + Google Consent Mode v2.
 * Carregar no <head> ANTES de cms-tags.js: as tags de rastreamento só são inseridas depois do consentimento.
 *
 * Categorias:
 *   necessarios – sempre ativos (funcionamento do site e registro desta escolha)
 *   analise     – estatísticas de uso (ex.: Google Analytics)         -> analytics_storage
 *   marketing   – anúncios e remarketing (ex.: Google Ads, Meta Pixel) -> ad_storage, ad_user_data, ad_personalization
 *
 * API: window.HAConsent.estado()   -> { analise, marketing, data } ou null (ainda não escolheu)
 *      window.HAConsent.quando(fn) -> chama fn(estado) com a escolha atual e a cada nova escolha
 *      window.HAConsent.abrir()    -> abre as preferências
 */
(function () {
  "use strict";
  var CHAVE = "ha_consentimento_cookies";
  var VERSAO = 1; // aumente para pedir o consentimento de novo após mudar categorias ou finalidades
  var VALIDADE_DIAS = 365;
  var POLITICA = "politica-de-privacidade.html";

  // ---------------------------------------------------------------- Consent Mode v2 (padrão: negado)
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
    wait_for_update: 500
  });

  function ler() {
    try {
      var s = JSON.parse(localStorage.getItem(CHAVE) || "null");
      if (!s || s.v !== VERSAO) return null;
      if (Date.now() - new Date(s.data).getTime() > VALIDADE_DIAS * 864e5) return null;
      return s;
    } catch (e) { return null; }
  }

  function aplicarGoogle(s) {
    gtag("consent", "update", {
      analytics_storage: s.analise ? "granted" : "denied",
      ad_storage: s.marketing ? "granted" : "denied",
      ad_user_data: s.marketing ? "granted" : "denied",
      ad_personalization: s.marketing ? "granted" : "denied"
    });
  }

  // Remove cookies de rastreamento já gravados quando o visitante revoga o consentimento
  function apagarCookiesRastreamento() {
    var dominios = ["", location.hostname, "." + location.hostname.replace(/^www\./, "")];
    document.cookie.split(";").forEach(function (c) {
      var nome = c.split("=")[0].trim();
      if (/^(_ga|_gid|_gat|_gcl|_fbp|_fbc|_uet|IDE|test_cookie)/.test(nome)) {
        dominios.forEach(function (d) {
          document.cookie = nome + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
        });
      }
    });
  }

  var estado = ler();
  var ouvintes = [];
  if (estado) aplicarGoogle(estado);

  function salvar(analise, marketing) {
    var anterior = estado;
    estado = { v: VERSAO, analise: !!analise, marketing: !!marketing, data: new Date().toISOString() };
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) { /* navegação privada: vale só nesta visita */ }
    aplicarGoogle(estado);
    window.dataLayer.push({ event: "consentimento_atualizado", consentimento_analise: estado.analise, consentimento_marketing: estado.marketing });
    // Revogou algo que estava permitido: limpa cookies e recarrega para descarregar as tags já executadas
    if (anterior && ((anterior.analise && !estado.analise) || (anterior.marketing && !estado.marketing))) {
      apagarCookiesRastreamento();
      location.reload();
      return;
    }
    ouvintes.forEach(function (fn) { try { fn(estado); } catch (e) { /* ignora */ } });
  }

  window.HAConsent = {
    estado: function () { return estado; },
    // fn é chamada com a escolha atual (se houver) e a cada nova escolha do visitante
    quando: function (fn) { ouvintes.push(fn); if (estado) fn(estado); },
    abrir: function () { abrirPreferencias(); }
  };

  // ---------------------------------------------------------------- Interface
  var banner, modal, ultimoFoco;

  function criarInterface() {
    banner = document.createElement("section");
    banner.className = "cookies";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Aviso de cookies");
    banner.innerHTML =
      '<div class="cookies__conteudo">' +
        '<p class="cookies__titulo">Sua privacidade importa</p>' +
        '<p class="cookies__texto">Usamos cookies necessários para o funcionamento do site e, com a sua permissão, cookies de análise e de marketing para entender o uso do site e mostrar anúncios relevantes. Você pode aceitar, recusar ou escolher quais categorias permitir, e mudar de ideia a qualquer momento em “Preferências de cookies”, no rodapé. Saiba mais na nossa <a href="' + POLITICA + '">Política de Privacidade</a>.</p>' +
      '</div>' +
      '<div class="cookies__acoes">' +
        '<button type="button" class="cookies__btn cookies__btn--secundario" data-cookies="recusar">Recusar</button>' +
        '<button type="button" class="cookies__btn cookies__btn--primario" data-cookies="aceitar">Aceitar todos</button>' +
        '<button type="button" class="cookies__link" data-cookies="preferencias">Personalizar</button>' +
      '</div>';

    modal = document.createElement("div");
    modal.className = "cookies-modal";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="cookies-modal__fundo" data-cookies="fechar"></div>' +
      '<div class="cookies-modal__caixa" role="dialog" aria-modal="true" aria-labelledby="cookies-modal-titulo">' +
        '<button type="button" class="cookies-modal__fechar" data-cookies="fechar" aria-label="Fechar preferências de cookies">&times;</button>' +
        '<h2 id="cookies-modal-titulo">Preferências de cookies</h2>' +
        '<p>Escolha quais cookies você permite. Os dados de navegação são tratados conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Controlador: Dr. Henrique Gardim Abbade – CRM-SC 28761. Detalhes na <a href="' + POLITICA + '">Política de Privacidade</a>.</p>' +
        '<div class="cookies-cat">' +
          '<div class="cookies-cat__topo"><h3>Necessários</h3><span class="cookies-cat__sempre">Sempre ativos</span></div>' +
          '<p>Essenciais para o site funcionar e para guardar a sua escolha sobre cookies. Não podem ser desativados.</p>' +
        '</div>' +
        '<div class="cookies-cat">' +
          '<div class="cookies-cat__topo"><h3><label for="cookies-analise">Análise</label></h3>' +
          '<label class="cookies-switch"><input type="checkbox" id="cookies-analise"><span aria-hidden="true"></span></label></div>' +
          '<p>Ajudam a entender como os visitantes usam o site (páginas visitadas, tempo de permanência), de forma estatística. Ex.: Google Analytics.</p>' +
        '</div>' +
        '<div class="cookies-cat">' +
          '<div class="cookies-cat__topo"><h3><label for="cookies-marketing">Marketing</label></h3>' +
          '<label class="cookies-switch"><input type="checkbox" id="cookies-marketing"><span aria-hidden="true"></span></label></div>' +
          '<p>Usados para medir campanhas e exibir anúncios relevantes em outros sites e redes sociais. Ex.: Google Ads e Meta (Facebook/Instagram).</p>' +
        '</div>' +
        '<div class="cookies-modal__acoes">' +
          '<button type="button" class="cookies__btn cookies__btn--secundario" data-cookies="salvar">Salvar preferências</button>' +
          '<button type="button" class="cookies__btn cookies__btn--primario" data-cookies="aceitar">Aceitar todos</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(banner);
    document.body.appendChild(modal);
    if (window.ResizeObserver) new ResizeObserver(medirBanner).observe(banner);

    document.addEventListener("click", function (e) {
      var alvo = e.target.closest && e.target.closest("[data-cookies], [data-cookies-preferencias]");
      if (!alvo) return;
      if (alvo.hasAttribute("data-cookies-preferencias")) { e.preventDefault(); abrirPreferencias(); return; }
      var acao = alvo.getAttribute("data-cookies");
      if (acao === "aceitar") { fecharTudo(); salvar(true, true); }
      else if (acao === "recusar") { fecharTudo(); salvar(false, false); }
      else if (acao === "preferencias") abrirPreferencias();
      else if (acao === "salvar") { var a = modal.querySelector("#cookies-analise").checked, m = modal.querySelector("#cookies-marketing").checked; fecharTudo(); salvar(a, m); }
      else if (acao === "fechar") fecharPreferencias();
    });
    modal.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { fecharPreferencias(); return; }
      if (e.key !== "Tab") return;
      var focaveis = modal.querySelectorAll("button, input");
      var primeiro = focaveis[0], ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
    });

    if (!estado) mostrarBanner();
  }

  function mostrarBanner() {
    banner.classList.add("cookies--visivel");
    document.documentElement.classList.add("cookies-aberto");
    medirBanner();
  }

  // Altura real do aviso (muda quando as fontes carregam ou a tela gira): o botão do WhatsApp fica logo acima
  function medirBanner() {
    if (banner) document.documentElement.style.setProperty("--cookies-altura", banner.offsetHeight + "px");
  }

  function fecharTudo() {
    banner.classList.remove("cookies--visivel");
    document.documentElement.classList.remove("cookies-aberto");
    fecharPreferencias();
  }

  function abrirPreferencias() {
    if (!modal) return;
    ultimoFoco = document.activeElement;
    modal.querySelector("#cookies-analise").checked = !!(estado && estado.analise);
    modal.querySelector("#cookies-marketing").checked = !!(estado && estado.marketing);
    modal.hidden = false;
    document.documentElement.classList.add("cookies-modal-aberto");
    modal.querySelector(".cookies-modal__fechar").focus();
  }

  function fecharPreferencias() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.documentElement.classList.remove("cookies-modal-aberto");
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }

  if (document.body) criarInterface();
  else document.addEventListener("DOMContentLoaded", criarInterface);
  window.addEventListener("resize", medirBanner);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(medirBanner);
})();

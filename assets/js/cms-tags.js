/*
 * Carregador de tags do painel (wp-admin).
 * Lê os códigos salvos no painel (WPCode, Elementor > Código Personalizado,
 * Snippets, Site Kit e Editor de arquivo de tema) e os insere no <head>,
 * logo após a abertura do <body> e antes do fechamento do </body>.
 * Precisa de assets/js/cms-config.js carregado antes.
 */
(function () {
  "use strict";
  var cfg = window.CMS_CONFIG || {};

  // Recria <script> para que o navegador execute o código colado
  function ativarScripts(no) {
    if (no.nodeName === "SCRIPT") {
      var s = document.createElement("script");
      for (var i = 0; i < no.attributes.length; i++) s.setAttribute(no.attributes[i].name, no.attributes[i].value);
      s.text = no.textContent;
      return s;
    }
    if (no.childNodes) {
      for (var j = 0; j < no.childNodes.length; j++) {
        var filho = no.childNodes[j];
        var novo = ativarScripts(filho);
        if (novo !== filho) no.replaceChild(novo, filho);
      }
    }
    return no;
  }

  function inserir(html, destino, noInicio) {
    if (!html || !html.trim()) return;
    var tpl = document.createElement("template");
    tpl.innerHTML = html;
    var nos = Array.prototype.slice.call(tpl.content.childNodes).map(ativarScripts);
    var ref = noInicio ? destino.firstChild : null;
    nos.forEach(function (n) { destino.insertBefore(n, ref); });
  }

  // LGPD: as tags só entram depois que o visitante permite análise ou marketing
  // (cookies-consentimento.js). As tags do Google respeitam cada categoria pelo Consent Mode v2.
  var aplicado = false;
  function aplicar(dados) {
    if (!dados) return;
    if (window.HAConsent) {
      window.HAConsent.quando(function (s) {
        if (!aplicado && (s.analise || s.marketing)) { aplicado = true; inserirTudo(dados); }
      });
    } else {
      inserirTudo(dados);
    }
  }

  function inserirTudo(dados) {
    inserir(dados.head, document.head, false);
    var noBody = function () {
      inserir(dados.bodyOpen, document.body, true);
      inserir(dados.footer, document.body, false);
    };
    if (document.body) noBody(); else document.addEventListener("DOMContentLoaded", noBody);
  }

  // Modo Firebase: leitura pública do documento cms/public via REST (sem SDK)
  var fb = cfg.firebase;
  if (fb && fb.apiKey && fb.projectId) {
    var url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(fb.projectId) +
      "/databases/(default)/documents/cms/public?key=" + encodeURIComponent(fb.apiKey);
    fetch(url, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (doc) {
        if (!doc || !doc.fields) return;
        var f = doc.fields, v = function (k) { return f[k] && f[k].stringValue || ""; };
        aplicar({ head: v("head"), bodyOpen: v("bodyOpen"), footer: v("footer") });
      })
      .catch(function () { /* sem tags: o site segue normalmente */ });
    return;
  }

  // Modo local: o painel salvou no localStorage deste navegador
  try { aplicar(JSON.parse(localStorage.getItem("wpcms_public") || "null")); } catch (e) { /* ignora */ }
})();

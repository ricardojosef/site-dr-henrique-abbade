// Camada de dados do painel.
// Modo Firebase (window.CMS_CONFIG.firebase preenchido): login pelo Firebase Auth e dados no Firestore.
// Modo local: dados no localStorage deste navegador (para testes).
import { extrairCodigoDoTema } from "./theme-files.js";

const FB_VER = "10.12.2";
const LS_STATE = "wpcms_state";
const LS_PUBLIC = "wpcms_public";
const LS_LOG = "wpcms_log";
const SS_SESSION = "wpcms_session";

const cfg = window.CMS_CONFIG || {};

// Login do modo local: apenas o hash SHA-256 de "email|senha" fica no código (nunca a senha).
// No modo Firebase, a senha existe só no Firebase Authentication.
export const CONTAS = [
  {
    email: "deckerdigital@gmail.com",
    login: "deckerdigital",
    hash: "9467483cb9c8bbc4fd1b9afeadaa3a86bc803a71edbc2cdf6b4ed06808a12448"
  },
  {
    email: "sitedrhenriqueabbade@gmail.com",
    login: "sitedrhenriqueabbade",
    hash: "dbf7913bba87d4174c71f5eecea4a6cdddce12f8097538df5bcb28feb2c536d7"
  }
];

// Autor das páginas e posts do site
export const AUTOR_SITE = "sitedrhenriqueabbade";

const agora = () => new Date().toISOString();
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

async function sha256(texto) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function estadoInicial() {
  return {
    versao: 1,
    options: {
      blogname: cfg.siteName || "Dr Henrique Abbade – Ortopedista",
      blogdescription: "Ortopedista especialista em cirurgia de joelho em Florianópolis",
      siteurl: "https://drhenriqueabbade.com.br",
      home: "https://drhenriqueabbade.com.br",
      admin_email: "deckerdigital@gmail.com",
      WPLANG: "pt_BR",
      timezone_string: "America/Sao_Paulo",
      date_format: "j \\d\\e F \\d\\e Y",
      time_format: "H:i",
      users_can_register: false
    },
    // Perfis dos usuários (chave = nome de usuário)
    users: {
      deckerdigital: { email: "deckerdigital@gmail.com", first_name: "Decker", last_name: "Digital", nickname: "deckerdigital", display_name: "Decker Digital", description: "", role: "Administrador", registrado: "2025-10-19T17:51:00Z" },
      sitedrhenriqueabbade: { email: "sitedrhenriqueabbade@gmail.com", first_name: "Henrique", last_name: "Abbade", nickname: "sitedrhenriqueabbade", display_name: "Dr. Henrique Abbade", description: "", role: "Administrador", registrado: "2025-10-19T17:52:00Z" }
    },
    dismissed: {},
    // Plugins instalados (slug -> estado). Os do repositório aparecem em Plugins > Adicionar novo.
    plugins: {
      "google-site-kit": { active: true },
      "seo-by-rank-math": { active: true },
      "code-snippets": { active: true },
      "updraftplus": { active: true },
      "litespeed-cache": { active: true }
    },
    wpcode: { header: "", body: "", footer: "" },
    snippets: [],
    sitekit: { analytics: "", tagmanager: "", ads: "", configurado: false },
    themeFiles: {},
    temaSlug: "drhenriqueabbade",
    posts: [
      { id: 1, type: "post", title: "Olá, mundo!", content: "Boas-vindas ao WordPress. Esse é o seu primeiro post. Edite-o ou exclua-o, e então comece a escrever!", status: "publish", date: "2025-10-19T17:51:00Z", author: AUTOR_SITE, categories: ["Sem categoria"], comments: 1 },
      { id: 2, type: "page", title: "Início", content: "", status: "publish", date: "2025-10-21T11:27:00Z", author: AUTOR_SITE, front: true },
      { id: 3, type: "page", title: "Política de privacidade", content: "", status: "draft", date: "2025-10-19T17:51:00Z", author: AUTOR_SITE, privacy: true }
    ],
    nextId: 100
  };
}

// Junta estado salvo com o padrão (inclui chaves novas sem perder dados)
function mesclar(base, salvo) {
  if (salvo === null || salvo === undefined) return base;
  if (typeof salvo !== "object" || Array.isArray(salvo)) return salvo;
  const out = { ...base };
  Object.keys(salvo).forEach((k) => {
    out[k] = base[k] && typeof base[k] === "object" && !Array.isArray(base[k]) ? mesclar(base[k], salvo[k]) : salvo[k];
  });
  return out;
}

const ativo = (s, slug) => !!(s.plugins[slug] && s.plugins[slug].active);
const bloco = (origem, codigo) => (codigo && codigo.trim() ? `\n<!-- ${origem} -->\n${codigo.trim()}\n<!-- /${origem} -->\n` : "");

// Gera o HTML público que o site injeta (head / início do body / fim do body)
export function compilarPublico(s) {
  const out = { head: "", bodyOpen: "", footer: "" };
  const add = (regiao, origem, codigo) => { out[regiao] += bloco(origem, codigo); };

  if (ativo(s, "google-site-kit") && s.sitekit.configurado) {
    const { analytics, tagmanager, ads } = s.sitekit;
    const ids = [analytics, ads].filter(Boolean);
    if (ids.length) {
      add("head", "Snippet da tag do Google (gtag.js) adicionado pelo Site Kit",
        `<script async src="https://www.googletagmanager.com/gtag/js?id=${ids[0]}"></script>\n<script>\nwindow.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\n${ids.map((id) => `gtag('config', '${id}');`).join("\n")}\n</script>`);
    }
    if (tagmanager) {
      add("head", "Snippet do Google Tag Manager adicionado pelo Site Kit",
        `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${tagmanager}');</script>`);
      add("bodyOpen", "Snippet do Google Tag Manager (noscript) adicionado pelo Site Kit",
        `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${tagmanager}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`);
    }
  }

  if (ativo(s, "insert-headers-and-footers")) {
    add("head", "WPCode - Cabeçalho", s.wpcode.header);
    add("bodyOpen", "WPCode - Corpo", s.wpcode.body);
    add("footer", "WPCode - Rodapé", s.wpcode.footer);
  }

  if (ativo(s, "code-snippets")) {
    const regiao = { site_head: "head", body_open: "bodyOpen", site_footer: "footer" };
    s.snippets
      .filter((sn) => sn.active && sn.type === "html")
      .forEach((sn) => add(regiao[sn.location] || "head", `Code Snippets: ${sn.title || "(sem título)"}`, sn.code));
  }

  const tema = extrairCodigoDoTema(s.themeFiles);
  add("head", "Tema Dr Henrique Abbade: header.php", tema.head);
  add("bodyOpen", "Tema Dr Henrique Abbade: header.php", tema.bodyOpen);
  add("footer", "Tema Dr Henrique Abbade: footer.php", tema.footer);

  return out;
}

class Store {
  constructor() {
    this.modo = "local";
    this.usuario = null; // { email, login }
    this.state = estadoInicial();
    this.fb = null;
  }

  get firebaseConfigurado() {
    return !!(cfg.firebase && cfg.firebase.apiKey && cfg.firebase.projectId);
  }

  async init() {
    if (this.firebaseConfigurado) {
      this.modo = "firebase";
      const base = `https://www.gstatic.com/firebasejs/${FB_VER}`;
      const [app, auth, fs] = await Promise.all([
        import(`${base}/firebase-app.js`),
        import(`${base}/firebase-auth.js`),
        import(`${base}/firebase-firestore.js`)
      ]);
      const fbApp = app.initializeApp(cfg.firebase);
      this.fb = { auth: auth.getAuth(fbApp), db: fs.getFirestore(fbApp), A: auth, F: fs };
      await new Promise((res) => {
        const parar = auth.onAuthStateChanged(this.fb.auth, (u) => {
          this.usuario = u ? { email: u.email, login: (u.email || "").split("@")[0] } : null;
          parar();
          res();
        });
      });
    } else {
      const sess = sessionStorage.getItem(SS_SESSION) || localStorage.getItem(SS_SESSION);
      this.usuario = sess ? JSON.parse(sess) : null;
    }
    if (this.usuario) await this.carregar();
  }

  // Aceita nome de usuário ou e-mail. Tentativas erradas não são gravadas em lugar nenhum.
  async entrar(loginOuEmail, senha, lembrar) {
    const ident = (loginOuEmail || "").trim().toLowerCase();
    const conta = CONTAS.find((c) => c.email === ident || c.login === ident);
    const email = conta ? conta.email : ident;
    if (!ident || !senha) return { erro: "vazio" };

    if (this.modo === "firebase") {
      const { A, auth } = this.fb;
      try {
        await A.setPersistence(auth, lembrar ? A.browserLocalPersistence : A.browserSessionPersistence);
        const cred = await A.signInWithEmailAndPassword(auth, email, senha);
        this.usuario = { email: cred.user.email, login: conta ? conta.login : cred.user.email.split("@")[0] };
      } catch (e) {
        return { erro: /user-not-found|invalid-email/.test(e.code) && !conta ? "usuario" : "senha", conta: !!conta, ident };
      }
    } else {
      if (!conta) return { erro: "usuario", ident };
      if ((await sha256(`${email}|${senha}`)) !== conta.hash) return { erro: "senha", conta: true, ident };
      this.usuario = { email: conta.email, login: conta.login };
      (lembrar ? localStorage : sessionStorage).setItem(SS_SESSION, JSON.stringify(this.usuario));
    }
    await this.carregar();
    return { ok: true };
  }

  async sair() {
    if (this.modo === "firebase") await this.fb.A.signOut(this.fb.auth);
    sessionStorage.removeItem(SS_SESSION);
    localStorage.removeItem(SS_SESSION);
    this.usuario = null;
  }

  async carregar() {
    let salvo = null;
    if (this.modo === "firebase") {
      const { F, db } = this.fb;
      const snap = await F.getDoc(F.doc(db, "cms", "state"));
      salvo = snap.exists() ? JSON.parse(snap.data().json || "null") : null;
    } else {
      salvo = JSON.parse(localStorage.getItem(LS_STATE) || "null");
    }
    this.state = mesclar(estadoInicial(), salvo);
    this.migrar();
  }

  // Ajusta dados salvos por versões anteriores do painel
  migrar() {
    const s = this.state;
    delete s.plugins["elementor"];
    delete s.plugins["elementor-pro"];
    delete s.elementorCode;
    if (s.profile) {
      Object.assign(s.users.deckerdigital, s.profile);
      delete s.profile;
    }
    s.posts.forEach((p) => {
      if (p.id <= 3) p.author = AUTOR_SITE;
      delete p.elementor;
    });
    // Tema anterior (Hello Elementor) tinha outros arquivos: começa limpo no tema próprio
    if (s.temaSlug !== "drhenriqueabbade") {
      s.themeFiles = {};
      s.temaSlug = "drhenriqueabbade";
    }
  }

  // Perfil do usuário logado (ou de outro usuário pelo login)
  perfil(login) {
    const l = login || (this.usuario && this.usuario.login);
    return this.state.users[l] || { display_name: l || "", first_name: "", last_name: "", nickname: l || "", email: "", role: "Administrador" };
  }

  // Salva o estado, recompila o código público e registra o histórico (se houver)
  async salvar(registro) {
    const publico = compilarPublico(this.state);
    const entrada = registro ? { data: agora(), usuario: this.usuario ? this.usuario.email : "", ...registro } : null;
    if (this.modo === "firebase") {
      const { F, db } = this.fb;
      await F.setDoc(F.doc(db, "cms", "state"), { json: JSON.stringify(this.state), atualizado: agora() });
      await F.setDoc(F.doc(db, "cms", "public"), { ...publico, atualizado: agora() });
      if (entrada) await F.addDoc(F.collection(db, "cms_log"), entrada);
    } else {
      localStorage.setItem(LS_STATE, JSON.stringify(this.state));
      localStorage.setItem(LS_PUBLIC, JSON.stringify(publico));
      if (entrada) {
        const log = JSON.parse(localStorage.getItem(LS_LOG) || "[]");
        log.unshift(entrada);
        localStorage.setItem(LS_LOG, JSON.stringify(log.slice(0, 300)));
      }
    }
  }

  async historico() {
    if (this.modo === "firebase") {
      const { F, db } = this.fb;
      const q = F.query(F.collection(db, "cms_log"), F.orderBy("data", "desc"), F.limit(200));
      return (await F.getDocs(q)).docs.map((d) => d.data());
    }
    return JSON.parse(localStorage.getItem(LS_LOG) || "[]");
  }

  publico() {
    return compilarPublico(this.state);
  }

  novoId() {
    this.state.nextId = (this.state.nextId || 100) + 1;
    return this.state.nextId;
  }
}

export const store = new Store();
export { uid, agora };

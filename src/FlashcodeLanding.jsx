import { useState, useRef, useEffect } from "react";

const LANGUAGES = [
  { code: "es", label: "ES", name: "Español" },
  { code: "en", label: "EN", name: "English" },
  { code: "pt", label: "PT", name: "Português" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "ca", label: "CA", name: "Català" },
];

const UI_TEXT = {
  es: {
    skip: "Saltar al contenido principal",
    navHome: "Inicio",
    navExamples: "Ejemplos",
    navCommunity: "Comunidad",
    navOpenSource: "Open Source",
    navStart: "Comenzar",
    a11yBtn: "Accesibilidad",
    a11yTitle: "Opciones de accesibilidad",
    a11ySize: "Tamaño de texto",
    a11yContrast: "Alto contraste",
    a11yFont: "Fuente legible",
    a11yMotion: "Reducir movimiento",
    a11yReset: "Restablecer",
    heroTitle1: "Ideas claras,",
    heroTitle2: "sin rodeos",
    heroDesc:
      "Prompts claros y directos para comunidad, profesionales, autónomos, empresas y organizaciones. 100% Open Source y accesible.",
    ctaPrimary: "Ir al generador",
    ctaSecondary: "Ver ejemplos",
    examplesTitle: "Ejemplos",
    showingFor: "Mostrando prompts optimizados para:",
    copyBtn: "Copiar prompt",
    copiedBtn: "¡Copiado!",
    communities: {
      general: "Comunidad / General",
      profesionales: "Profesionales y Autónomos",
      empresas: "Empresas y Orgs",
      dev: "Diseño y Desarrollo",
      imagen: "Creadores e Imágenes",
    },
  },
  en: {
    skip: "Skip to main content",
    navHome: "Home",
    navExamples: "Examples",
    navCommunity: "Community",
    navOpenSource: "Open Source",
    navStart: "Start",
    a11yBtn: "Accessibility",
    a11yTitle: "Accessibility options",
    a11ySize: "Text size",
    a11yContrast: "High contrast",
    a11yFont: "Readable font",
    a11yMotion: "Reduce motion",
    a11yReset: "Reset",
    heroTitle1: "Clear ideas,",
    heroTitle2: "no fluff",
    heroDesc:
      "Clear, direct prompts for communities, professionals, freelancers, companies, and organizations. 100% Open Source and accessible.",
    ctaPrimary: "Go to generator",
    ctaSecondary: "See examples",
    examplesTitle: "Examples",
    showingFor: "Showing prompts optimized for:",
    copyBtn: "Copy prompt",
    copiedBtn: "Copied!",
    communities: {
      general: "Community / General",
      profesionales: "Professionals & Freelancers",
      empresas: "Companies & Orgs",
      dev: "Design & Development",
      imagen: "Creators & Images",
    },
  },
  pt: {
    skip: "Saltar para o conteúdo principal",
    navHome: "Início",
    navExamples: "Exemplos",
    navCommunity: "Comunidade",
    navOpenSource: "Open Source",
    navStart: "Começar",
    a11yBtn: "Acessibilidade",
    a11yTitle: "Opções de acessibilidade",
    a11ySize: "Tamanho do texto",
    a11yContrast: "Alto contraste",
    a11yFont: "Fonte legível",
    a11yMotion: "Reduzir movimento",
    a11yReset: "Repor",
    heroTitle1: "Ideias claras,",
    heroTitle2: "sem rodeios",
    heroDesc:
      "Prompts claros e diretos para comunidade, profissionais, autónomos, empresas e organizações. 100% Open Source e acessível.",
    ctaPrimary: "Ir para o gerador",
    ctaSecondary: "Ver exemplos",
    examplesTitle: "Exemplos",
    showingFor: "A mostrar prompts otimizados para:",
    copyBtn: "Copiar prompt",
    copiedBtn: "Copiado!",
    communities: {
      general: "Comunidade / Geral",
      profesionales: "Profissionais e Autónomos",
      empresas: "Empresas e Orgs",
      dev: "Design e Desenvolvimento",
      imagen: "Criadores e Imagens",
    },
  },
  fr: {
    skip: "Aller au contenu principal",
    navHome: "Accueil",
    navExamples: "Exemples",
    navCommunity: "Communauté",
    navOpenSource: "Open Source",
    navStart: "Commencer",
    a11yBtn: "Accessibilité",
    a11yTitle: "Options d'accessibilité",
    a11ySize: "Taille du texte",
    a11yContrast: "Contraste élevé",
    a11yFont: "Police lisible",
    a11yMotion: "Réduire les animations",
    a11yReset: "Réinitialiser",
    heroTitle1: "Idées claires,",
    heroTitle2: "sans détour",
    heroDesc:
      "Des prompts clairs et directs pour communautés, professionnels, indépendants, entreprises et organisations. 100% Open Source et accessible.",
    ctaPrimary: "Ouvrir le générateur",
    ctaSecondary: "Voir les exemples",
    examplesTitle: "Exemples",
    showingFor: "Prompts optimisés pour :",
    copyBtn: "Copier le prompt",
    copiedBtn: "Copié !",
    communities: {
      general: "Communauté / Général",
      profesionales: "Professionnels et Indépendants",
      empresas: "Entreprises et Orgs",
      dev: "Design et Développement",
      imagen: "Créateurs et Images",
    },
  },
  ca: {
    skip: "Salta al contingut principal",
    navHome: "Inici",
    navExamples: "Exemples",
    navCommunity: "Comunitat",
    navOpenSource: "Open Source",
    navStart: "Començar",
    a11yBtn: "Accessibilitat",
    a11yTitle: "Opcions d'accessibilitat",
    a11ySize: "Mida del text",
    a11yContrast: "Alt contrast",
    a11yFont: "Font llegible",
    a11yMotion: "Reduir moviment",
    a11yReset: "Restablir",
    heroTitle1: "Idees clares,",
    heroTitle2: "sense voltes",
    heroDesc:
      "Prompts clars i directes per a comunitat, professionals, autònoms, empreses i organitzacions. 100% Open Source i accessible.",
    ctaPrimary: "Anar al generador",
    ctaSecondary: "Veure exemples",
    examplesTitle: "Exemples",
    showingFor: "Mostrant prompts optimitzats per a:",
    copyBtn: "Copiar prompt",
    copiedBtn: "Copiat!",
    communities: {
      general: "Comunitat / General",
      profesionales: "Professionals i Autònoms",
      empresas: "Empreses i Orgs",
      dev: "Disseny i Desenvolupament",
      imagen: "Creadors i Imatges",
    },
  },
};

const EXAMPLES_BY_COMMUNITY = {
  general: [
    {
      title: "Resumen rápido de un tema",
      prompt: `ROL: Asistente claro y directo.
OBJETIVO: Resumir el tema en 5 viñetas.
CONTEXTO: [pega aquí el texto o tema]
REGLAS:
- Sin relleno ni saludos.
- Si falta contexto clave, pregúntamelo antes.`,
    },
    {
      title: "Comparar opciones antes de decidir",
      prompt: `ROL: Asesor práctico.
OBJETIVO: Comparar opciones en una tabla corta.
CONTEXTO: [opción A vs opción B]
REGLAS:
- No inventes datos ni precios.
- Pregunta mi prioridad si no está clara.`,
    },
  ],
  profesionales: [
    {
      title: "Propuesta breve para cliente",
      prompt: `ROL: Consultor ejecutivo.
OBJETIVO: Redactar propuesta de 1 página.
CONTEXTO: [servicio y cliente]
REGLAS:
- Incluye alcance, plazos y siguiente paso.
- Pregunta presupuesto o fecha si faltan.`,
    },
    {
      title: "Responder correo difícil",
      prompt: `ROL: Especialista en comunicación laboral.
OBJETIVO: Responder con firmeza y respeto.
CONTEXTO: [pega el correo recibido]
REGLAS:
- Máximo 8 líneas.
- No asumas acuerdos previos; pregúntamelos.`,
    },
  ],
  empresas: [
    {
      title: "Estandarizar proceso interno (SOP)",
      prompt: `ROL: Especialista en operaciones.
OBJETIVO: Crear guía paso a paso reutilizable.
CONTEXTO: [proceso actual del equipo]
REGLAS:
- Pasos numerados cortos y responsables.
- Pregunta herramientas internas si no las indiqué.`,
    },
    {
      title: "Minuta y acciones de reunión",
      prompt: `ROL: Coordinador de proyecto.
OBJETIVO: Extraer decisiones, responsables y fechas.
CONTEXTO: [notas o transcripción]
REGLAS:
- Formato tabla.
- Marca como [POR DEFINIR] lo que falte.`,
    },
  ],
  dev: [
    {
      title: "Componente accesible y ligero",
      prompt: `ROL: Arquitecto software y diseñador UI/UX senior.
OBJETIVO: Crear componente accesible (teclado + contraste).
CONTEXTO: [describe la vista o flujo]
REGLAS:
- Sugiere primero las librerías/stack con pros breves.
- No asumas versiones ni arquitectura; pregúntamelas.`,
    },
    {
      title: "Revisar bug sin rodeos",
      prompt: `ROL: Ingeniero de debugging senior.
OBJETIVO: Encontrar causa raíz y dar el parche mínimo.
CONTEXTO: [error exacto y archivo]
REGLAS:
- No reescribas todo el proyecto.
- Pide el log faltante si no basta para diagnosticar.`,
    },
  ],
  imagen: [
    {
      title: "Escena pixel art coherente",
      prompt: `ROL: Director de arte pixel art.
OBJETIVO: Prompt visual listo para generar.
CONTEXTO: [sujeto principal y uso]
REGLAS:
- Especifica paleta, resolución y luz.
- Pregunta relación de aspecto y estilo exacto antes de cerrar.`,
    },
    {
      title: "Asset para web o icono PWA",
      prompt: `ROL: Diseñador de identidad visual.
OBJETIVO: Prompt para icono limpio y legible en 192px.
CONTEXTO: [marca o concepto]
REGLAS:
- Fondo sólido, sin texto ilegible.
- Sugiere herramientas/modelos óptimos y pregunta paleta.`,
    },
  ],
};

const COMMUNITY_IDS = ["general", "profesionales", "empresas", "dev", "imagen"];

export default function FlashcodeLanding({ onStart }) {
  const [lang, setLang] = useState(() => localStorage.getItem("pc_lang") || "es");
  const [activeCommunity, setActiveCommunity] = useState("general");
  const [menuOpen, setMenuOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const [a11y, setA11y] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pc_a11y")) || {
        fontSize: "md",
        highContrast: false,
        readableFont: false,
        reducedMotion: false,
      };
    } catch {
      return {
        fontSize: "md",
        highContrast: false,
        readableFont: false,
        reducedMotion: false,
      };
    }
  });

  const menuRef = useRef(null);
  const a11yRef = useRef(null);

  const t = UI_TEXT[lang] || UI_TEXT.es;

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("pc_lang", lang);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fontSize = a11y.fontSize;
    root.dataset.highContrast = String(a11y.highContrast);
    root.dataset.readableFont = String(a11y.readableFont);
    root.dataset.reducedMotion = String(a11y.reducedMotion);
    localStorage.setItem("pc_a11y", JSON.stringify(a11y));
  }, [a11y]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
      if (a11yRef.current && !a11yRef.current.contains(e.target)) setA11yOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const handleSelectCommunity = (id) => {
    setActiveCommunity(id);
    setMenuOpen(false);
    const section = document.getElementById("ejemplos");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const handleStart = (e) => {
    if (onStart) {
      e.preventDefault();
      onStart();
      return;
    }
    const gen = document.getElementById("generador");
    if (gen) {
      e.preventDefault();
      gen.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyPrompt = async (text, idx) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    } catch {
      setCopiedIdx(null);
    }
  };

  const currentExamples = EXAMPLES_BY_COMMUNITY[activeCommunity] || [];

  return (
    <div id="inicio" className="min-h-screen bg-[#0d0718] text-slate-50">
      <a href="#generador" className="skip-link">
        {t.skip}
      </a>

      {/* Barra superior unificada */}
      <header
        className={`pixel-nav sticky top-0 z-40 bg-[#0d0718]/95 backdrop-blur ${
          isScrolled ? "pixel-nav-scrolled" : ""
        }`}
      >
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <a
            href="#inicio"
            className="font-pixel flex items-center gap-2 text-xs text-white sm:text-sm"
          >
            <img
              src={`${import.meta.env.BASE_URL}icon.svg`}
              alt="Logo FLASHCODE"
              className="pixel-art h-7 w-7"
            />
            <span>FLASHCODE</span>
          </a>

          <div className="flex flex-wrap items-center gap-4 text-sm sm:text-base">
            <a href="#inicio" className="hover:text-green-400">
              {t.navHome}
            </a>
            <a href="#ejemplos" className="hover:text-green-400">
              {t.navExamples}
            </a>
            <a href="#faq" className="hover:text-[#00A6FF]">
              FAQ
            </a>

            {/* Desplegable Comunidad */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                aria-expanded={menuOpen}
                aria-haspopup="listbox"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-1 hover:text-green-400"
              >
                {t.navCommunity} <span aria-hidden="true">{menuOpen ? "▲" : "▼"}</span>
              </button>

              {menuOpen && (
                <ul
                  role="listbox"
                  aria-label={t.navCommunity}
                  className="pixel-box absolute left-0 top-full z-50 mt-3 w-64 bg-[#180d2e] p-2"
                >
                  {COMMUNITY_IDS.map((id) => {
                    const isSelected = id === activeCommunity;
                    return (
                      <li key={id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => handleSelectCommunity(id)}
                          className={`w-full px-3 py-2 text-left transition-colors ${
                            isSelected
                              ? "bg-green-500 text-black font-bold"
                              : "hover:bg-purple-700/50 text-slate-100"
                          }`}
                        >
                          {t.communities[id]}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <a
              href="https://github.com/Lexluth0rr/promptclaro"
              target="_blank"
              rel="noreferrer"
              className="hover:text-green-400"
            >
              {t.navOpenSource}
            </a>
          </div>

          <div className="flex items-center gap-2">
            {/* Selector de idioma */}
            <label htmlFor="lang-select" className="sr-only">
              Idioma / Language
            </label>
            <select
              id="lang-select"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="pixel-btn bg-[#180d2e] px-2 py-1.5 text-xs font-bold text-slate-100 sm:text-sm"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label} · {l.name}
                </option>
              ))}
            </select>

            {/* Botón de accesibilidad */}
            <div ref={a11yRef} className="relative">
              <button
                type="button"
                aria-expanded={a11yOpen}
                aria-label={t.a11yBtn}
                onClick={() => setA11yOpen((prev) => !prev)}
                className="pixel-btn bg-[#180d2e] px-3 py-1.5 text-xs font-bold text-yellow-300 sm:text-sm"
              >
                ♿
              </button>

              {a11yOpen && (
                <div
                  role="dialog"
                  aria-label={t.a11yTitle}
                  className="pixel-box absolute right-0 top-full z-50 mt-3 w-72 bg-[#180d2e] p-4 text-sm text-slate-100"
                >
                  <p className="font-pixel mb-3 text-[10px] text-green-400">
                    {t.a11yTitle}
                  </p>

                  <div className="mb-3">
                    <span className="mb-1 block text-xs text-slate-300">
                      {t.a11ySize}
                    </span>
                    <div className="flex gap-2">
                      {["md", "lg", "xl"].map((size) => (
                        <button
                          key={size}
                          type="button"
                          aria-pressed={a11y.fontSize === size}
                          onClick={() => setA11y((s) => ({ ...s, fontSize: size }))}
                          className={`pixel-btn flex-1 py-1 text-xs font-bold ${
                            a11y.fontSize === size
                              ? "bg-green-400 text-black"
                              : "bg-[#0d0718] text-slate-200"
                          }`}
                        >
                          {size === "md" ? "A" : size === "lg" ? "A+" : "A++"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      aria-pressed={a11y.highContrast}
                      onClick={() =>
                        setA11y((s) => ({ ...s, highContrast: !s.highContrast }))
                      }
                      className={`pixel-btn px-3 py-1.5 text-left text-xs font-bold ${
                        a11y.highContrast
                          ? "bg-yellow-400 text-black"
                          : "bg-[#0d0718] text-slate-100"
                      }`}
                    >
                      {a11y.highContrast ? "✓ " : ""}
                      {t.a11yContrast}
                    </button>

                    <button
                      type="button"
                      aria-pressed={a11y.readableFont}
                      onClick={() =>
                        setA11y((s) => ({ ...s, readableFont: !s.readableFont }))
                      }
                      className={`pixel-btn px-3 py-1.5 text-left text-xs font-bold ${
                        a11y.readableFont
                          ? "bg-green-400 text-black"
                          : "bg-[#0d0718] text-slate-100"
                      }`}
                    >
                      {a11y.readableFont ? "✓ " : ""}
                      {t.a11yFont}
                    </button>

                    <button
                      type="button"
                      aria-pressed={a11y.reducedMotion}
                      onClick={() =>
                        setA11y((s) => ({ ...s, reducedMotion: !s.reducedMotion }))
                      }
                      className={`pixel-btn px-3 py-1.5 text-left text-xs font-bold ${
                        a11y.reducedMotion
                          ? "bg-green-400 text-black"
                          : "bg-[#0d0718] text-slate-100"
                      }`}
                    >
                      {a11y.reducedMotion ? "✓ " : ""}
                      {t.a11yMotion}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setA11y({
                          fontSize: "md",
                          highContrast: false,
                          readableFont: false,
                          reducedMotion: false,
                        })
                      }
                      className="mt-1 text-left text-xs underline text-slate-300 hover:text-white"
                    >
                      {t.a11yReset}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <a
              href="#generador"
              onClick={handleStart}
              className="pixel-btn bg-green-400 px-3 py-1.5 text-xs font-bold text-black sm:text-sm"
            >
              {t.navStart}
            </a>
            <a
              href="#generador"
              onClick={handleStart}
              aria-label={t.ctaPrimary}
              className="pixel-btn bg-[#180d2e] px-2.5 py-1.5 text-xs text-green-400 sm:text-sm"
            >
              &gt;_
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <section className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="font-pixel text-2xl leading-relaxed text-white sm:text-4xl">
              {t.heroTitle1}
              <br />
              {t.heroTitle2}
            </h1>
            <p className="mt-5 text-xl text-slate-300">{t.heroDesc}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#generador"
                onClick={handleStart}
                className="pixel-btn bg-green-400 px-6 py-3 font-bold text-black"
              >
                {t.ctaPrimary}
              </a>
              <a
                href="#ejemplos"
                className="pixel-btn bg-[#180d2e] px-6 py-3 text-purple-200"
              >
                {t.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="pixel-terminal p-4">
            <div className="pixel-terminal-bar mb-3">
              <span className="h-2.5 w-2.5 bg-pink-500 inline-block" />
              <span className="h-2.5 w-2.5 bg-purple-400 inline-block" />
              <span className="h-2.5 w-2.5 bg-green-400 inline-block" />
              <span className="ml-2">prompt.sh</span>
            </div>
            <pre className="overflow-x-auto text-lg leading-snug text-green-300">
              {`# promptclaro --ready
ROL: Asistente directo
REGLAS:
- Sin relleno
- Pregunta datos faltantes
- Fuentes fiables`}
              <span className="pixel-cursor" aria-hidden="true" />
            </pre>
          </div>
        </section>

        {/* Sección de Ejemplos */}
        <section id="ejemplos" className="mt-16 scroll-mt-24">
          <div>
            <h2 className="font-pixel text-lg text-green-400 sm:text-2xl">
              {t.examplesTitle}
            </h2>
            <p className="mt-2 text-lg text-slate-300">
              {t.showingFor}{" "}
              <strong className="text-pink-400">
                {t.communities[activeCommunity]}
              </strong>
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.navCommunity}
            className="mt-6 flex flex-wrap gap-2"
          >
            {COMMUNITY_IDS.map((id) => {
              const active = id === activeCommunity;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCommunity(id)}
                  className={`pixel-btn px-3 py-1.5 text-sm sm:text-base ${
                    active
                      ? "bg-green-400 text-black font-bold"
                      : "bg-[#180d2e] text-slate-200"
                  }`}
                >
                  {t.communities[id]}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {currentExamples.map((ex, idx) => (
              <article
                key={`${activeCommunity}-${idx}`}
                className="pixel-terminal flex flex-col justify-between p-4"
              >
                <div>
                  <h3 className="font-pixel text-xs text-purple-300 sm:text-sm">
                    {ex.title}
                  </h3>
                  <pre className="mt-4 whitespace-pre-wrap text-base leading-snug text-green-300">
                    {ex.prompt}
                  </pre>
                </div>
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => copyPrompt(ex.prompt, idx)}
                    className="pixel-btn bg-purple-600 px-4 py-1.5 text-sm font-bold text-white"
                  >
                    {copiedIdx === idx ? t.copiedBtn : t.copyBtn}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      
        {/* Confianza y valor */}
        <section aria-label="Indicadores de PromptClaro" className="mt-16 grid gap-6 border-y border-[#6D3BF7]/40 py-8 sm:grid-cols-3">
          <div>
            <p className="font-pixel text-xl text-[#FF8B18]">0 €</p>
            <p className="mt-1 text-sm text-[#9AA3B2]">100% gratuito y Open Source</p>
          </div>
          <div>
            <p className="font-pixel text-xl text-[#00D9A0]">100%</p>
            <p className="mt-1 text-sm text-[#9AA3B2]">Procesado local en tu navegador</p>
          </div>
          <div>
            <p className="font-pixel text-xl text-[#00A6FF]">5</p>
            <p className="mt-1 text-sm text-[#9AA3B2]">Idiomas + accesibilidad WCAG</p>
          </div>
        </section>

        {/* Ayuda y soporte (FAQ) */}
        <section id="faq" className="mt-16 scroll-mt-24">
          <h2 className="font-pixel text-lg text-[#A855F7] sm:text-xl">
            FAQ · Dudas comunes
          </h2>
          <div className="mt-6 divide-y divide-[#6D3BF7]/35 border-y border-[#6D3BF7]/35">
            <details className="group py-4">
              <summary className="cursor-pointer list-none font-bold text-[#E6E6F0] hover:text-[#00A6FF]">
                ¿Mis textos se envían a algún servidor?
              </summary>
              <p className="mt-2 text-base text-[#9AA3B2]">
                No. Todo funciona de forma local en tu navegador. No hay APIs externas ni registro.
              </p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer list-none font-bold text-[#E6E6F0] hover:text-[#00A6FF]">
                ¿Sirve para cualquier IA?
              </summary>
              <p className="mt-2 text-base text-[#9AA3B2]">
                Sí. Los prompts salen estructurados en bloques claros compatibles con ChatGPT, Gemini, Claude o modelos locales.
              </p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer list-none font-bold text-[#E6E6F0] hover:text-[#00A6FF]">
                ¿Cómo evito que la IA invente datos?
              </summary>
              <p className="mt-2 text-base text-[#9AA3B2]">
                Deja activadas las reglas «Evitar inventar datos», «Usar fuentes fiables» y «Preguntar datos faltantes».
              </p>
            </details>
          </div>
        </section>

      </main>
    </div>
  );
}

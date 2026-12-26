import { useState, useRef, useEffect } from "react";

const COMMUNITY_TYPES = [
  { id: "general", label: "Comunidad / General" },
  { id: "profesionales", label: "Profesionales y Autónomos" },
  { id: "empresas", label: "Empresas y Orgs" },
  { id: "dev", label: "Diseño y Desarrollo" },
  { id: "imagen", label: "Creadores e Imágenes" },
];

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

export default function FlashcodeLanding({ onStart }) {
  const [activeCommunity, setActiveCommunity] = useState("general");
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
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

  const currentCommunity = COMMUNITY_TYPES.find((c) => c.id === activeCommunity);
  const currentExamples = EXAMPLES_BY_COMMUNITY[activeCommunity] || [];

  return (
    <div id="inicio" className="min-h-screen bg-[#0d0718] text-slate-50">
      {/* Barra superior */}
      <header className={`pixel-nav sticky top-0 z-40 bg-[#0d0718]/95 backdrop-blur ${isScrolled ? "pixel-nav-scrolled" : ""}`}>
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4"
        >
          <a
            href="#inicio"
            className="font-pixel flex items-center gap-2 text-sm text-white sm:text-base"
          >
            <img src={`${import.meta.env.BASE_URL}logo-pixel.svg`} alt="Logo FLASHCODE" className="pixel-art h-7 w-7" />
            <span>FLASHCODE</span>
          </a>

          <div className="flex flex-wrap items-center gap-5 text-base sm:text-lg">
            <a href="#inicio" className="hover:text-green-400">
              Inicio
            </a>
            <a href="#ejemplos" className="hover:text-green-400">
              Ejemplos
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
                Comunidad <span aria-hidden="true">{menuOpen ? "▲" : "▼"}</span>
              </button>

              {menuOpen && (
                <ul
                  role="listbox"
                  aria-label="Tipo de comunidad"
                  className="pixel-box absolute left-0 top-full z-50 mt-3 w-64 bg-[#180d2e] p-2"
                >
                  {COMMUNITY_TYPES.map((item) => {
                    const isSelected = item.id === activeCommunity;
                    return (
                      <li key={item.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => handleSelectCommunity(item.id)}
                          className={`w-full px-3 py-2 text-left transition-colors ${
                            isSelected
                              ? "bg-green-500 text-black font-bold"
                              : "hover:bg-purple-700/50 text-slate-100"
                          }`}
                        >
                          {item.label}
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
              Open Source
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#generador"
              onClick={handleStart}
              className="pixel-btn bg-green-400 px-4 py-2 text-sm font-bold text-black sm:text-base"
            >
              Comenzar
            </a>
            <a
              href="#generador"
              onClick={handleStart}
              aria-label="Ir al generador de prompts"
              className="pixel-btn bg-[#180d2e] px-3 py-2 text-sm text-green-400"
            >
              &gt;_
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <section className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="font-pixel text-2xl leading-relaxed text-white sm:text-4xl">
              Ideas claras,
              <br />
              sin rodeos
            </h1>
            <p className="mt-5 text-xl text-slate-300">
              Prompts claros y directos para comunidad, profesionales, autónomos,
              empresas y organizaciones. 100% Open Source y accesible.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#generador"
                onClick={handleStart}
                className="pixel-btn bg-green-400 px-6 py-3 font-bold text-black"
              >
                Probar gratis
              </a>
              <a
                href="#ejemplos"
                className="pixel-btn bg-[#180d2e] px-6 py-3 text-purple-200"
              >
                Ver ejemplos
              </a>
            </div>
          </div>

          <div className="pixel-terminal p-4">
            <div className="mb-4 flex items-center gap-2 border-b-2 border-purple-500/40 pb-2 text-sm text-slate-400">
              <span className="h-3 w-3 bg-pink-500 inline-block" />
              <span className="h-3 w-3 bg-purple-400 inline-block" />
              <span className="h-3 w-3 bg-green-400 inline-block" />
              <span className="ml-2">prompt.txt</span>
            </div>
            <pre className="overflow-x-auto text-lg leading-snug text-green-300">
              {`# Entrada clara
ROL: Asistente directo
REGLAS:
- Sin relleno
- Pregunta datos faltantes
- Sugiere librerías`}
            </pre>
          </div>
        </section>

        {/* Sección de Ejemplos filtrados por Comunidad */}
        <section id="ejemplos" className="mt-20 scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-pixel text-lg text-green-400 sm:text-2xl">
                Ejemplos
              </h2>
              <p className="mt-2 text-lg text-slate-300">
                Mostrando prompts optimizados para:{" "}
                <strong className="text-pink-400">
                  {currentCommunity?.label}
                </strong>
              </p>
            </div>
          </div>

          {/* Botones rápidos de comunidad (accesibles también fuera del desplegable) */}
          <div
            role="tablist"
            aria-label="Filtrar ejemplos por tipo de comunidad"
            className="mt-6 flex flex-wrap gap-2"
          >
            {COMMUNITY_TYPES.map((item) => {
              const active = item.id === activeCommunity;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCommunity(item.id)}
                  className={`pixel-btn px-3 py-1.5 text-sm sm:text-base ${
                    active
                      ? "bg-green-400 text-black font-bold"
                      : "bg-[#180d2e] text-slate-200"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Tarjetas de ejemplos */}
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
                  <pre className="mt-4 whitespace-pre-wrap text-base leading-snug text-slate-100">
                    {ex.prompt}
                  </pre>
                </div>
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => copyPrompt(ex.prompt, idx)}
                    className="pixel-btn bg-purple-600 px-4 py-1.5 text-sm font-bold text-white"
                  >
                    {copiedIdx === idx ? "¡Copiado!" : "Copiar prompt"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

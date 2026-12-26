import React, { useState, useEffect } from "react";
import "./FlashcodeLanding.css";

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio", href: "#inicio" },
  { id: "caracteristicas", label: "Características", href: "#caracteristicas" },
  { id: "opensource", label: "Open Source", href: "https://github.com/Lexluth0rr/promptclaro", external: true },
  { id: "comunidad", label: "Comunidad", href: "#comunidad" },
];

const FEATURE_CARDS = [
  {
    id: "traduccion",
    title: "Traducción Instantánea",
    description: "Código complejo a lenguaje claro",
    variant: "bolt",
  },
  {
    id: "resultados",
    title: "Resultados Directos",
    description: "Sin explicaciones confusas ni rodeos",
    variant: "brackets",
  },
];

export default function FlashcodeLanding({
  onStartClick,
  onTryFreeClick,
  onDemoClick,
  onTerminalClick,
  initialActiveNav = "inicio",
  isSubmitting = false,
}) {
  const [activeNav, setActiveNav] = useState(initialActiveNav);
  const [showDemoModal, setShowDemoModal] = useState(false);

  useEffect(() => {
    if (!showDemoModal) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowDemoModal(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showDemoModal]);

  const handleNavClick = (event, item) => {
    event.preventDefault();
    setActiveNav(item.id);
    const target = document.querySelector(item.href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleTryFree = (event) => {
    if (onTryFreeClick) {
      onTryFreeClick(event);
    } else {
      setShowDemoModal(true);
    }
  };

  const handleStart = (event) => {
    if (onStartClick) {
      onStartClick(event);
    } else {
      handleTryFree(event);
    }
  };

  const handleDemo = (event) => {
    if (onDemoClick) {
      onDemoClick(event);
    } else {
      setShowDemoModal((prev) => !prev);
    }
  };

  const handleTerminal = (event) => {
    if (onTerminalClick) {
      onTerminalClick(event);
    } else {
      setShowDemoModal(true);
    }
  };

  return (
    <div className="fc-page">
      <header className="fc-header">
        <div className="fc-container fc-header__inner">
          <a
            href="#inicio"
            className="fc-brand"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
            aria-label="FLASHCODE inicio"
          >
            <span className="fc-brand__mark" aria-hidden="true">
              <svg viewBox="0 0 28 28" fill="none">
                <path
                  d="M7 4h11l-5 8h6L9 24l2-9H5l2-11Z"
                  stroke="url(#fcGrad)"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient id="fcGrad" x1="5" y1="4" x2="22" y2="24">
                    <stop offset="0%" stopColor="#c93be0" />
                    <stop offset="100%" stopColor="#18d88a" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className="fc-brand__name">FLASHCODE</span>
          </a>

          <nav className="fc-nav" aria-label="Navegación principal">
            <ul className="fc-nav__list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <li key={item.id} className="fc-nav__item">
                    <a
                      href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined}
                      className={`fc-nav__link ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(e) => handleNavClick(e, item)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="fc-header__actions">
            <button
              type="button"
              className="fc-btn fc-btn--primary"
              disabled={isSubmitting}
              onClick={handleStart}
            >
              Comenzar
            </button>
            <button
              type="button"
              className="fc-btn fc-btn--icon"
              disabled={isSubmitting}
              onClick={handleTerminal}
              aria-label="Abrir consola rápida"
              title="Consola rápida"
            >
              &gt;_
            </button>
          </div>
        </div>
      </header>

      <main id="inicio" className="fc-main">
        <section className="fc-hero" aria-labelledby="hero-title">
          <div className="fc-container fc-hero__grid">
            <div className="fc-hero__content">
              <h1 id="hero-title" className="fc-hero__title">
                <span className="font-pixel tracking-wider leading-tight">Ideas claras,</span>
                <br />
                sin rodeos
              </h1>
              <p className="fc-hero__subtitle">
                Prompts claros y directos para comunidad, profesionales, autónomos, empresas y organizaciones. 100% Open Source y accesible.
              </p>

              <div className="fc-hero__actions">
                <button
                  type="button"
                  className="fc-btn fc-btn--primary fc-btn--lg"
                  disabled={isSubmitting}
                  onClick={handleTryFree}
                >
                  Probar gratis
                </button>
                <button
                  type="button"
                  className="fc-btn fc-btn--outline fc-btn--lg"
                  disabled={isSubmitting}
                  onClick={handleDemo}
                >
                  Ver demo
                </button>
              </div>
            </div>

            <article className="fc-code-window" aria-label="Vista previa de código">
              <div className="fc-code-window__bar">
                <div className="fc-code-window__dots" aria-hidden="true">
                  <span className="fc-dot fc-dot--red" />
                  <span className="fc-dot fc-dot--yellow" />
                  <span className="fc-dot fc-dot--green" />
                </div>
                <span className="fc-code-window__filename">prompt.py</span>
              </div>

              <pre className="fc-code-window__body">
                <code>
                  <span className="fc-tok-comment"># Entrada técnica</span>
                  {"\n\n"}
                  <span className="fc-tok-keyword">def</span>{" "}
                  <span className="fc-tok-fn">optimizar_codigo</span>():
                  {"\n  "}
                  <span className="fc-tok-keyword">return</span>{" "}
                  <span className="fc-tok-string">&quot;Resultado simple&quot;</span>
                </code>
              </pre>
            </article>
          </div>
        </section>

        <section
          id="caracteristicas"
          className="fc-features"
          aria-label="Características principales"
        >
          <div className="fc-container fc-features__grid">
            {FEATURE_CARDS.map((card) => (
              <article key={card.id} className="fc-feature-card">
                <div className="fc-feature-card__icon" aria-hidden="true">
                  {card.variant === "bolt" ? (
                    <svg viewBox="0 0 36 36" fill="none">
                      <path
                        d="M19 4 8 20h10l-1 12 11-16H18l1-12Z"
                        fill="var(--accent-primary)"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 36 36" fill="none">
                      <path
                        d="M13 11 6 18l7 7M23 11l7 7-7 7M20 9l-4 18"
                        stroke="var(--accent-secondary)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>

                <div className="fc-feature-card__text">
                  <h2 className="fc-feature-card__title">{card.title}</h2>
                  <p className="fc-feature-card__desc">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {showDemoModal && (
        <div
          className="fc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          onClick={() => setShowDemoModal(false)}
        >
          <div className="fc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="fc-modal__header">
              <h2 id="demo-modal-title" className="fc-modal__title">
                Demo rápida
              </h2>
              <button
                type="button"
                className="fc-btn fc-btn--icon"
                onClick={() => setShowDemoModal(false)}
                aria-label="Cerrar demo"
              >
                ×
              </button>
            </div>
            <p className="fc-modal__body">
              Entrada: <code>optimizar_codigo()</code> → Salida: &quot;Resultado
              simple&quot;.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

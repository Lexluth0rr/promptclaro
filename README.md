# PromptClaro

**Convierte tus ideas en lenguaje natural en prompts precisos para cualquier IA.**  
100% gratuito, de código abierto y ejecutado íntegramente en tu navegador.

[![Demo en vivo](https://img.shields.io/badge/Demo-GitHub%20Pages-4f46e5?style=flat-square)](https://lexluth0rr.github.io/promptclaro/)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-059669?style=flat-square)](LICENSE)

---

## 🌐 Demo en vivo

Pruébalo directamente aquí (sin registro ni instalación):  
👉 **[https://lexluth0rr.github.io/promptclaro/](https://lexluth0rr.github.io/promptclaro/)**

---

## ✨ Características principales

* **Limpieza de relleno automática:** Elimina saludos, cortesías y muletillas para ir directo al grano.
* **Estructuración en bloques:** Organiza tu petición en **Rol, Objetivo, Contexto, Reglas y Formato** para evitar respuestas ambiguas.
* **Perfiles e intenciones:** Adaptable a uso *General*, *Estudiantil* o *Profesional*, con 5 intenciones rápidas (*Resumir, Explicar, Redactar, Analizar* e *Ideas*).
* **Privacidad real (0 dependencias externas):** Sin CDN de Tailwind, sin Google Fonts, sin APIs y sin rastreo. Tu texto nunca sale de tu dispositivo.
* **Modo claro/oscuro y accesibilidad:** Soporte completo de temas y etiquetas ARIA (`aria-live`, `aria-pressed`).
* **Listo para offline (PWA):** Incluye `manifest.json` y Service Worker (`sw.js`) para funcionar sin conexión.

---

## 📁 Estructura del proyecto

```text
promptclaro/
├── index.html       # Aplicación completa (HTML + CSS nativo + JS local)
├── manifest.json    # Configuración PWA
├── sw.js            # Service Worker para funcionamiento offline
├── LICENSE          # Licencia MIT
└── README.md        # Documentación del proyecto

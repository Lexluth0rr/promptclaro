# ✨ PromptClaro

Convierte peticiones informales en instrucciones claras y estructuradas para modelos de IA, ejecutado 100% en tu navegador sin enviar datos externos. 🔒

## 🚀 Funciones clave

- 🧹 **Limpieza automática:** Quita saludos y relleno inicial o final para ahorrar tokens.
- 🧩 **Bloques claros:** Separa Rol, Objetivo, Material de referencia, Reglas y Formato.
- 🧠 **Detección inteligente:** Infiere la intención y extrae restricciones de audiencia o longitud.
- 🚫 **Exclusiones y variables:** Permite definir reglas negativas y rellenar campos `[variable]`.
- 📊 **Calidad y biblioteca:** Puntúa el prompt (0-100) y permite guardarlo o exportarlo en JSON y Markdown.
- 🌍 **Multilingüe:** Interfaz y generación adaptadas a Español, Inglés, Portugués, Francés y Catalán.

## 🛠️ Tecnologías

- ⚛️ React, TypeScript y Vite
- 🎨 Tailwind CSS y Lucide React
- 💾 Almacenamiento local (`localStorage`) sin APIs externas

## 📁 Estructura

```text
promptclaro/
├── .github/workflows/
├── public/
├── src/
│   ├── utils/promptData.ts
│   ├── PromptClaroApp.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## 💻 Uso local

```bash
git clone https://github.com/Lexluth0rr/promptclaro.git
cd promptclaro
npm install
npm run dev
```

## 📄 Licencia

Proyecto publicado bajo licencia **MIT**.

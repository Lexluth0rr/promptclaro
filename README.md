README.md

PromptClaro

Transforma peticiones informales en instrucciones claras y estructuradas para cualquier modelo de IA.
Herramienta web gratuita, de código abierto y ejecutada al 100% en el navegador, sin registros ni envío de datos a servidores externos.

🌐 Prueba en vivo

Accede directamente desde cualquier navegador:
👉 github.io

✨ Novedades y funciones principales

• Limpieza recursiva de texto: Elimina saludos, cortesías y muletillas iniciales o finales para ahorrar tokens y evitar ruido.
• Estructuración automática: Divide la petición en bloques claros (Rol, Objetivo, Material de referencia, Reglas y Formato de salida).
• Separación de contexto: Detecta bloques pegados tras dos puntos o saltos de línea y los aísla como material de referencia.
• Detección inteligente: Infiere automáticamente la intención principal (Resumir, Explicar, Redactar, Analizar o Ideas) y extrae restricciones ocultas de audiencia o extensión.
• Exclusiones personalizadas: Permite indicar qué debe evitar la IA mediante texto libre o atajos de un clic.
• Variables dinámicas [corchetes]: Detecta palabras entre corchetes y genera campos interactivos para rellenarlas al instante.
• Medidor de calidad (0–100): Evalúa la claridad, precisión y completitud del prompt en tiempo real.
• Biblioteca local y exportación: Guarda tus prompts en el navegador, expórtalos o impórtalos en JSON y descárgalos en Markdown (.md).
• Soporte multilingüe: Interfaz y generación adaptadas a Español, Inglés, Portugués, Francés y Catalán.

🛠️ Stack tecnológico

• Frontend: React + TypeScript
• Empaquetador: Vite
• Estilos: Tailwind CSS
• Iconografía: Lucide React
• Privacidad: 0 APIs externas, 0 rastreo y almacenamiento 100% local (localStorage).

📁 Estructura del proyecto

promptclaro/
├── .github/workflows/       # Despliegue automático en GitHub Pages
├── public/                  # Recursos estáticos
├── src/
│   ├── utils/
│   │   └── promptData.ts    # Diccionario i18n, motor de limpieza y cálculo de calidad
│   ├── PromptClaroApp.tsx   # Componente principal e interfaz de terminal
│   └── main.tsx             # Punto de entrada de la aplicación
├── index.html               # Documento base y metadatos
├── package.json             # Dependencias y scripts
├── tsconfig.json            # Configuración de TypeScript
└── vite.config.ts           # Configuración de compilación
🚀 Instalación y desarrollo local

1. Clona el repositorio:bash
git clone https://github.com
cd promptclaro
Usa el código con precaución.
2. Instala las dependencias:bash
npm install
Usa el código con precaución.
3. Inicia el servidor de desarrollo:bash
npm run dev
Usa el código con precaución.
4. Genera la versión de producción:bash
npm run build
Usa el código con precaución.

📄 Licencia

Distribuido bajo la licencia MIT. Consulta el archivo LICENSE para más detalles.

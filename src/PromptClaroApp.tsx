import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Zap,
  ShieldCheck,
  Sparkles,
  Copy,
  Check,
  Trash2,
  Bookmark,
  Download,
  Upload,
  Sun,
  Moon,
  Accessibility,
  X,
  ArrowDown,
  FileText,
  Layers,
  BarChart3,
  Lock,
  Wand2,
  AlertCircle,
  Eye,
  Type,
  Minimize2,
  Volume2,
  Globe,
  RotateCcw,
  ChevronUp,
} from 'lucide-react';

// =========================================================================
// STORAGE KEYS & VALIDATORS
// =========================================================================
const STORAGE_KEY = 'promptclaro_saved_v1';
const LANG_KEY = 'promptclaro_lang';
const THEME_KEY = 'promptclaro_theme';
const A11Y_KEY = 'promptclaro_a11y_v1';

const VALID_PROFILES = new Set(['general', 'estudiantil', 'profesional', 'dev', 'imagen']);
const VALID_INTENTS = new Set(['resumir', 'explicar', 'redactar', 'analizar', 'ideas']);

// =========================================================================
// I18N DICTIONARY (ES / EN)
// =========================================================================
const I18N = {
  es: {
    pageTitle: 'PromptClaro — Convierte tu idea en un prompt preciso para IA',
    skipLink: 'Saltar al contenido',
    brandSub: '100% local · Gratis',
    navFeatures: 'Características',
    navHow: 'Cómo funciona',
    navDemo: '',
    navExamples: 'Ejemplos',
    statusBadge: 'Motor interno activo',
    headerCta: 'Probar demo',
    a11yTitle: 'Opciones de Accesibilidad',
    a11yBtnLabel: 'Abrir panel de accesibilidad',
    a11yHighContrast: 'Alto contraste',
    a11yHighContrastDesc: 'Aumenta bordes y contraste de texto para mayor legibilidad.',
    a11yFontSize: 'Tamaño de fuente',
    a11ySizeNormal: 'Normal',
    a11ySizeLarge: 'Grande',
    a11ySizeXL: 'Extra Grande',
    a11yDyslexia: 'Modo lectura / Dislexia',
    a11yDyslexiaDesc: 'Aumenta el espaciado entre letras, palabras y líneas.',
    a11yReduceMotion: 'Reducir animaciones',
    a11yReduceMotionDesc: 'Desactiva movimientos de fondo, pulsos y transiciones.',
    a11yReset: 'Restablecer accesibilidad',
    heroPill: '100% gratuito · Privacidad total · Sin APIs ni tokens',
    heroTitleStart: 'Convierte tus ideas en ',
    heroTitleGradient: 'prompts precisos',
    heroTitleEnd: ' para cualquier IA',
    heroSubtitle:
      'Elimina saludos, cortesías y relleno innecesario de forma automática. Estructuramos tus peticiones en bloques claros para que la IA te entienda a la primera y no invente datos.',
    heroCtaPrimary: 'Probar demo ahora',
    heroCtaSecondary: 'Ver cómo funciona',
    metricCost: 'coste de uso',
    metricBrowser: 'en tu navegador',
    metricDataVal: '0 datos',
    metricDataLabel: 'enviados a servidores',
    featuresTitle: 'Todo lo que necesitas para pedir mejor',
    featuresDesc:
      'Sin complicaciones técnicas ni registros. Diseñado para estudiantes, profesionales y cualquier persona que use IA a diario.',
    feat1Title: 'Limpieza de relleno automática',
    feat1Desc:
      'Quita saludos, cortesías y muletillas para ir directo al grano y ahorrar lectura desde el primer segundo.',
    feat2Title: 'Estructuración en bloques',
    feat2Desc:
      'Ordena tu idea en Rol, Objetivo, Contexto, Reglas y Formato para evitar respuestas ambiguas.',
    feat3Title: 'Privacidad absoluta',
    feat3Desc:
      'Todo se procesa en local en tu dispositivo. Sin librerías externas, fuentes de terceros ni rastreo.',
    feat4Title: 'Ahorro de tokens y claridad',
    feat4Desc:
      'Métricas estimadas para que veas al instante cuánto relleno se eliminó antes de copiar.',
    howTitle: 'Cómo funciona en 3 pasos sencillos',
    howDesc: 'No necesitas aprender ingeniería de prompts. Solo di lo que necesitas.',
    step1Title: 'Escribe como hablas normalmente',
    step1Desc:
      'Pega tu idea en bruto, con saludos o tal como te salga. PromptClaro se encarga de limpiar el ruido.',
    step2Title: 'Elige tu perfil y ajustes rápidos',
    step2Desc:
      'Selecciona General, Estudiantil o Profesional, indica tu intención y marca las casillas de precisión.',
    step3Title: 'Copia y pega en tu IA favorita',
    step3Desc:
      'Obtén una instrucción clara y ordenada al instante, lista para usar en cualquier chat o asistente de IA.',
    demoKicker: '',
    demoTitle: 'Pruébalo aquí mismo',
    demoDesc:
      'Escribe tu petición o carga uno de los ejemplos de más abajo para ver el resultado al instante.',
    demoBarTitle: 'Escribe como hablas normalmente. Obtén una instrucción precisa para tu IA.',
    demoBarDesc:
      'Quitamos saludos y relleno innecesario, y ordenamos tu petición para que la IA entienda mejor a la primera y no invente datos.',
    profileLabel: 'Perfil de uso',
    profGeneral: 'General',
    profStudent: 'Estudiantil',
    profPro: 'Profesional',
    profDev: 'Diseño / Dev',
    profImg: 'Imágenes',
    profDev: 'Diseño / Dev',
    profImg: 'Imágenes',
    panel1Title: 'Tu petición en lenguaje natural',
    clearBtn: 'Limpiar',
    inputAria: 'Escribe lo que quieres pedirle a la IA',
    placeholder:
      'Ejemplo: Hola, ¿me podrías ayudar por favor a resumir estos apuntes de [tema] porque mañana tengo un examen? Gracias...',
    autoUpdate: 'Se actualiza automáticamente',
    varsTitle: 'Variables detectadas (rellena los huecos)',
    intentLabel: '¿Qué necesitas que haga la IA?',
    intSummarize: 'Resumir',
    intExplain: 'Explicar paso a paso',
    intDraft: 'Redactar correo / texto',
    intAnalyze: 'Analizar / Comparar',
    intIdeas: 'Sacar ideas',
    optsLabel: 'Ajustes rápidos de precisión',
    opt1Title: 'Evitar inventar datos',
    opt1Desc: 'Pide a la IA admitir si no sabe algo.',
    opt2Title: 'Ir al grano (sin rodeos)',
    opt2Desc: 'Ahorra lectura y respuesta innecesaria.',
    opt3Title: 'Pedir pasos claros',
    opt3Desc: 'Divide la respuesta en orden lógico.',
    opt4Title: 'Usar tabla o lista',
    opt4Desc: 'Más fácil de leer de un vistazo.',
    opt5Title: 'Preguntar datos faltantes',
    opt5Desc: 'Impide que la IA asuma o invente contexto.',
    opt6Title: 'Sugerir librerías / stack',
    opt6Desc: 'Pide recomendaciones de herramientas antes de ejecutar.',
    optEasyTitle: 'Lenguaje súper fácil',
    optEasyDesc: 'Sin tecnicismos; claro para cualquier persona.',
    optExTitle: 'Con ejemplo práctico',
    optExDesc: 'Añade un caso real corto para entenderlo al instante.',
    optActTitle: 'Solo lo accionable',
    optActDesc: 'Qué hacer ahora mismo, sin teoría de relleno.',
    optShortTitle: 'Ultra corto',
    optShortDesc: 'Máximo 5 viñetas o un párrafo breve.',
    optSourcesTitle: 'Usar fuentes fiables',
    optSourcesDesc: 'Prioriza datos verificables; prohíbe citas inventadas.',
    ruleSources: '- Usa solo fuentes fiables y verificables. Si no puedes comprobar una fuente o fecha, indícalo claramente.',
    impSources: 'Exigencia de fuentes fiables y verificables.',
    optVerifyTitle: 'Verificar antes de responder',
    optVerifyDesc: 'Reduce errores lógicos y de cálculo.',
    ruleVerify: '- Verifica tu lógica, pasos o cálculos antes de dar la respuesta final.',
    impVerify: 'Verificación previa para evitar fallos.',
    optFactsTitle: 'Separar hechos de supuestos',
    optFactsDesc: 'Marca claramente lo que sea estimación o hipótesis.',
    ruleFacts: '- Separa hechos comprobados de estimaciones; etiqueta cualquier suposición como [SUPUESTO].',
    impFacts: 'Separación entre hechos y supuestos.',
    optSycTitle: 'No darme la razón siempre',
    optSycDesc: 'Pide que te corrija si tu idea o dato tiene un fallo.',
    ruleSyc: '- No seas complaciente: si mi premisa tiene un error, corrígeme de forma directa y objetiva.',
    impSyc: 'Filtro anti-adulación para mayor precisión.',
    ruleEasyLang: '- Usa palabras sencillas y claras; si usas un término técnico, explícalo en 1 línea.',
    impEasyLang: 'Lenguaje sencillo y accesible.',
    ruleExamples: '- Incluye 1 ejemplo práctico y corto.',
    impExamples: 'Ejemplo práctico incluido.',
    ruleActionable: '- Prioriza acciones concretas que pueda aplicar hoy.',
    impActionable: 'Enfoque 100% accionable.',
    ruleShortAnswer: '- Límite estricto: máximo 5 viñetas o 1 párrafo corto.',
    impShortAnswer: 'Límite de longitud ultra corto.',
    ruleAskMissing: '- No des por hecho ningún dato: si falta información clave para acertar, pregúntamela antes de ejecutar.',
    impAskMissing: 'Regla anti-suposiciones: obliga a preguntar datos faltantes.',
    ruleSuggestLibs: '- Pregunta y sugiere las librerías, frameworks o herramientas más adecuadas (con pros breves) antes de construir.',
    impSuggestLibs: 'Sugerencia previa de librerías y stack.',
    opt5Title: 'Preguntar datos faltantes',
    opt5Desc: 'Impide que la IA asuma o invente contexto.',
    opt6Title: 'Sugerir librerías / stack',
    opt6Desc: 'Pide recomendaciones de herramientas antes de ejecutar.',
    ruleAskMissing: '- No asumas nada: si falta un dato clave, pregúntamelo antes de responder.',
    impAskMissing: 'Regla anti-suposiciones: obliga a preguntar datos faltantes.',
    ruleSuggestLibs: '- Pregunta y sugiere las librerías, frameworks o herramientas más adecuadas (con pros breves) antes de construir.',
    impSuggestLibs: 'Sugerencia previa de librerías y stack.',
    panel2Title: 'Prompt optimizado',
    saveBtn: 'Guardar',
    downloadBtn: 'Descargar .md',
    copyBtn: 'Copiar prompt',
    copiedBtn: '¡Copiado!',
    loadBtn: 'Cargar',
    deleteBtn: 'Borrar',
    tabPrompt: 'Prompt listo para copiar',
    tabChanges: 'Qué mejoró',
    tabSaved: 'Guardados',
    savedHint: 'Solo en este navegador (localStorage)',
    exportBtn: 'Exportar JSON',
    importBtn: 'Importar JSON',
    mReduction: 'Relleno eliminado',
    mFinal: 'Prompt final (estimado)',
    mStatus: 'Estado de claridad',
    metricNote:
      '* Nota: El conteo de tokens es una estimación aproximada (1 token ≈ 0,75 palabras o ~4 caracteres).',
    exTitle: 'Ejemplos listos para probar',
    exDesc:
      'Haz clic en cualquier tarjeta para cargarlo en la demo y ver cómo se transforma al instante.',
    exTabPro: 'Uso Profesional',
    exTabStu: 'Uso Estudiantil',
    footerText:
      'PromptClaro — 100% local, sin dependencias externas. Tu texto nunca sale de tu dispositivo.',
    backTop: 'Volver arriba',
    wordSing: 'palabra',
    wordPlur: 'palabras',
    estTokens: 'tokens estimados',
    emptyOutput:
      'Escribe una petición a la izquierda o elige uno de los ejemplos de abajo para ver tu prompt optimizado aquí.',
    emptyChanges:
      'Cuando escribas algo o elijas un ejemplo, aquí te explicaremos qué palabras se limpiaron y qué reglas se añadieron.',
    emptySaved: 'Aún no tienes prompts guardados. Pulsa "Guardar" para crear tu biblioteca local.',
    statusWaiting: 'Esperando texto',
    statusBrief: 'Muy breve (añade más detalle)',
    statusClean: '¡Muy limpio y claro!',
    statusReady: 'Estructurado y listo',
    toastLoaded: 'Ejemplo cargado y optimizado',
    toastCopied: 'Prompt copiado al portapapeles',
    toastWriteFirst: 'Primero escribe una petición o elige un ejemplo',
    toastCopyFail: 'No se pudo copiar automáticamente',
    toastSaved: 'Prompt guardado en local',
    toastDownloaded: 'Prompt descargado como .md',
    toastDeleted: 'Prompt eliminado',
    toastExported: 'Biblioteca exportada en JSON',
    toastEmptyExport: 'No hay prompts guardados para exportar',
    toastInvalidJson: 'Archivo JSON no válido o sin prompts válidos',
    toastCleared: 'Campo limpiado',
    blockRole: 'ROL',
    blockGoal: 'OBJETIVO',
    blockContext: 'CONTEXTO / PETICIÓN',
    blockRules: 'REGLAS',
    blockFormat: 'FORMATO DE SALIDA',
    ruleNoHall: '- Prohibido inventar o alucinar datos, cifras, nombres o enlaces. Si no lo sabes con certeza, responde "No lo sé".',
    impNoHall: 'Regla para evitar datos inventados (reduce errores y respuestas falsas).',
    ruleDirect: '- Cero relleno: sin saludos, introducciones ni despedidas. Ve directo al resultado.',
    impDirect: 'Orden de ir al grano (ahorra tokens y tiempo de lectura).',
    ruleSteps: '- Responde en pasos numerados cortos.',
    impSteps: 'Estructura paso a paso para facilitar la comprensión.',
    ruleFallback: '- Responde con claridad y precisión en español.',
    fmtDefault: 'Párrafos cortos, solo lo esencial.',
    fmtTable: 'Presenta una tabla comparativa breve y una conclusión final en 2 o 3 puntos.',
    impTable: 'Formato de tabla comparativa para ver las diferencias de un vistazo.',
    fmtList: 'Lista corta con viñetas (o tabla breve si comparas).',
    impList: 'Formato en lista/tabla para leer más rápido.',
    ch1Title: '1. Se ordenó tu petición en bloques claros',
    ch1Desc:
      'Separar Rol, Objetivo, Contexto, Reglas y Formato evita que la IA mezcle instrucciones o responda algo distinto a lo que pediste.',
    ch2Title: '2. Palabras de relleno y cortesías quitadas',
    ch2Desc:
      'Las IAs no necesitan saludos ni cortesías para trabajar mejor; quitarlos ahorra lectura y hace la orden más directa.',
    ch2CleanTitle: '2. Tu texto ya iba bastante al grano',
    ch2CleanDesc: 'No encontramos saludos ni muletillas innecesarias que quitar.',
    ch3Title: '3. Mejoras de precisión activadas',
    roles: {
      general: 'Asistente directo y práctico.',
      estudiantil: 'Tutor claro que explica con ejemplos breves.',
      profesional: 'Consultor ejecutivo enfocado en resultados.',
      dev: 'Arquitecto de software y diseñador UI/UX senior.',
      imagen: 'Director de arte y especialista en prompts para generación de imágenes.',
    },
    intents: {
      codigo: 'Crear, depurar u optimizar el código indicado.',
      imagen: 'Generar un prompt visual listo para crear imágenes.',
      plan: 'Armar un plan de acción práctico y ordenado por prioridad.',
      revisar: 'Revisar el texto o idea, detectar fallos y mejorarlo.',
      checklist: 'Convertir esto en una lista de verificación (checklist) rápida.',
      resumir: 'Resumir y extraer las ideas principales sin perder información importante.',
      explicar: 'Explicar el tema de forma clara, comprensible y ordenada paso a paso.',
      redactar:
        'Redactar un texto o correo claro, natural y bien estructurado listo para enviar o usar.',
      analizar:
        'Analizar la información, comparar puntos clave y destacar ventajas, riesgos o conclusiones.',
      ideas: 'Proponer ideas prácticas, concretas y fáciles de aplicar.',
    },
    fillerPhrases: [
      /^\s*(hola|buenos días|buenas tardes|buenas noches|qué tal|hey|saludos)[,!.\s]*/gi,
      /\b(por favor|porfa|si no es mucha molestia|si eres tan amable|si puedes|te lo agradecería mucho|muchas gracias de antemano|gracias de antemano|mil gracias|muchas gracias|gracias)\b[,!.\s]*/gi,
      /\b(me podrías ayudar a|podrías ayudarme a|me puedes ayudar a|quisiera que me ayudaras a|necesito que por favor me ayudes a|¿me podrías|¿podrías|me gustaría que|necesitaría que)\b/gi,
      /\b(disculpa la molestia|perdona que te moleste|perdón por molestar)\b[,!.\s]*/gi,
      /\b(bueno|básicamente|en realidad|la verdad es que|o sea|digamos que|como que|un poco|simplemente|solamente quería saber si)\b\s*/gi,
      /\b(para ver si|a ver si puedes|si es posible|cuando puedas)\b[,!.\s]*/gi,
    ],
    examples: {
      profesional: [
        {
          title: 'Correo delicado a cliente',
          tag: 'Redacción',
          intent: 'redactar',
          text: 'Hola buenas tardes, ¿me podrías ayudar por favor a escribir un correo para [cliente] porque se va a retrasar la entrega unos [días] por un problema con el proveedor? Gracias de antemano.',
        },
        {
          title: 'Acta de reunión rápida',
          tag: 'Resumen',
          intent: 'resumir',
          text: 'Hola, por favor necesito que resumas estas notas de una reunión de trabajo en puntos clave, acuerdos tomados y responsables antes del viernes: [pega tus notas aquí].',
        },
        {
          title: 'Comparar dos propuestas',
          tag: 'Análisis',
          intent: 'analizar',
          text: '¿Podrías ayudarme a comparar dos presupuestos para renovar la web? Uno es más barato pero tarda dos meses, el otro es más caro pero incluye soporte y entrega en 3 semanas. Gracias.',
        },
        {
          title: 'Ideas para captar clientes',
          tag: 'Ideas',
          intent: 'ideas',
          text: 'Buenos días, necesito ideas para conseguir más clientes para mi pequeño negocio de [sector] sin gastar mucho dinero en publicidad. ¿Me das algunas sugerencias?',
        },
      ],
      estudiantil: [
        {
          title: 'Resumen de apuntes',
          tag: 'Resumen',
          intent: 'resumir',
          text: 'Hola! Porfa me podrías resumir estos apuntes para mi examen de mañana porque es muchísimo texto y solo quiero lo importante: [pega tus apuntes aquí].',
        },
        {
          title: 'Entender un tema difícil',
          tag: 'Explicación',
          intent: 'explicar',
          text: 'Buenas, disculpa la molestia pero es que no entiendo nada de qué es [tema] y cómo funciona. ¿Me lo podrías explicar fácil como si nunca lo hubiera visto en clase?',
        },
        {
          title: 'Preparar preguntas de examen',
          tag: 'Práctica',
          intent: 'ideas',
          text: 'Hola, quiero practicar para un examen de [asignatura]. ¿Me podrías hacer 5 preguntas tipo test con sus respuestas explicadas al final? Muchas gracias.',
        },
        {
          title: 'Revisar redacción o trabajo',
          tag: 'Análisis',
          intent: 'analizar',
          text: '¿Me puedes ayudar a revisar si este párrafo se entiende bien, tiene faltas o suena muy repetitivo? Dime cómo mejorarlo sin cambiar mi idea: [pega tu texto aquí].',
        },
      ],
    },
  },
  en: {
    pageTitle: 'PromptClaro — Turn your idea into a precise AI prompt',
    skipLink: 'Skip to content',
    brandSub: '100% local · Free',
    navFeatures: 'Features',
    navHow: 'How it works',
    navDemo: 'Live demo',
    navExamples: 'Examples',
    statusBadge: 'Local engine active',
    headerCta: 'Try demo',
    a11yTitle: 'Accessibility Options',
    a11yBtnLabel: 'Open accessibility panel',
    a11yHighContrast: 'High Contrast',
    a11yHighContrastDesc: 'Boosts borders and text contrast for maximum legibility.',
    a11yFontSize: 'Font Size',
    a11ySizeNormal: 'Normal',
    a11ySizeLarge: 'Large',
    a11ySizeXL: 'Extra Large',
    a11yDyslexia: 'Dyslexia-Friendly Mode',
    a11yDyslexiaDesc: 'Increases letter, word, and line spacing for easier reading.',
    a11yReduceMotion: 'Reduce Motion',
    a11yReduceMotionDesc: 'Disables background drift, pulses, and heavy transitions.',
    a11yReset: 'Reset accessibility',
    heroPill: '100% free · Total privacy · No APIs or tokens',
    heroTitleStart: 'Turn your ideas into ',
    heroTitleGradient: 'precise prompts',
    heroTitleEnd: ' for any AI',
    heroSubtitle:
      'Automatically removes greetings, filler, and fluff. We structure your requests into clear blocks so the AI understands you the first time without making things up.',
    heroCtaPrimary: 'Try demo now',
    heroCtaSecondary: 'See how it works',
    metricCost: 'usage cost',
    metricBrowser: 'in your browser',
    metricDataVal: '0 data',
    metricDataLabel: 'sent to servers',
    featuresTitle: 'Everything you need to prompt better',
    featuresDesc:
      'No technical hassle or sign-ups. Built for students, professionals, and anyone using AI daily.',
    feat1Title: 'Automatic fluff removal',
    feat1Desc:
      'Strips greetings, politeness, and filler words so you get straight to the point immediately.',
    feat2Title: 'Block-based structure',
    feat2Desc:
      'Organizes your idea into Role, Goal, Context, Rules, and Output Format to prevent vague answers.',
    feat3Title: 'Total privacy',
    feat3Desc:
      'Everything runs locally on your device. No external libraries, third-party fonts, or tracking.',
    feat4Title: 'Token savings & clarity',
    feat4Desc:
      'Estimated metrics so you can instantly see how much filler was removed before copying.',
    howTitle: 'How it works in 3 simple steps',
    howDesc: 'You don’t need to learn prompt engineering. Just say what you need.',
    step1Title: 'Write as you normally speak',
    step1Desc:
      'Paste your raw idea with greetings or filler. PromptClaro cleans up the noise automatically.',
    step2Title: 'Pick your profile & quick tweaks',
    step2Desc:
      'Choose General, Student, or Professional, pick your goal, and toggle precision rules.',
    step3Title: 'Copy and paste into any AI',
    step3Desc:
      'Get a clean, structured instruction instantly, ready to use in any chat or AI assistant.',
    demoKicker: 'Live demo',
    demoTitle: 'Try it right here',
    demoDesc:
      'Type your request or load one of the examples below to see the transformation instantly.',
    demoBarTitle: 'Write as you normally speak. Get a precise AI instruction.',
    demoBarDesc:
      'We remove greetings and filler, and organize your prompt so the AI gets it right the first time.',
    profileLabel: 'Usage profile',
    profGeneral: 'General',
    profStudent: 'Student',
    profPro: 'Professional',
    panel1Title: 'Your request in plain language',
    clearBtn: 'Clear',
    inputAria: 'Write what you want to ask the AI',
    placeholder:
      'Example: Hi, could you please help me summarize these notes about [topic] for my exam tomorrow? Thanks...',
    autoUpdate: 'Updates automatically',
    varsTitle: 'Detected variables (fill in the blanks)',
    intentLabel: 'What do you need the AI to do?',
    intSummarize: 'Summarize',
    intExplain: 'Explain step by step',
    intDraft: 'Draft email / text',
    intAnalyze: 'Analyze / Compare',
    intIdeas: 'Brainstorm ideas',
    optsLabel: 'Quick precision settings',
    opt1Title: 'Avoid making up facts',
    opt1Desc: 'Tells the AI to admit when it doesn’t know.',
    opt2Title: 'Get straight to the point',
    opt2Desc: 'Saves reading time and unnecessary fluff.',
    opt3Title: 'Ask for clear steps',
    opt3Desc: 'Breaks the answer into logical steps.',
    opt4Title: 'Use a table or list',
    opt4Desc: 'Easier to scan at a glance.',
    panel2Title: 'Optimized prompt',
    saveBtn: 'Save',
    downloadBtn: 'Download .md',
    copyBtn: 'Copy prompt',
    copiedBtn: 'Copied!',
    loadBtn: 'Load',
    deleteBtn: 'Delete',
    tabPrompt: 'Ready-to-copy prompt',
    tabChanges: 'What improved',
    tabSaved: 'Saved',
    savedHint: 'Stored only in this browser (localStorage)',
    exportBtn: 'Export JSON',
    importBtn: 'Import JSON',
    mReduction: 'Fluff removed',
    mFinal: 'Final prompt (est.)',
    mStatus: 'Clarity status',
    metricNote:
      '* Note: Token count is an approximate estimate (1 token ≈ 0.75 words or ~4 characters).',
    exTitle: 'Ready-to-try examples',
    exDesc:
      'Click any card to load it into the demo and see how it transforms instantly.',
    exTabPro: 'Professional',
    exTabStu: 'Student',
    footerText:
      'PromptClaro — 100% local, zero external dependencies. Your text never leaves your device.',
    backTop: 'Back to top',
    wordSing: 'word',
    wordPlur: 'words',
    estTokens: 'estimated tokens',
    emptyOutput:
      'Type a request on the left or pick one of the examples below to see your optimized prompt here.',
    emptyChanges:
      'Once you type something or pick an example, we will show which words were removed and which rules were added.',
    emptySaved: 'No saved prompts yet. Click "Save" to build your local library.',
    statusWaiting: 'Waiting for text',
    statusBrief: 'Very brief (add more detail)',
    statusClean: 'Very clean and clear!',
    statusReady: 'Structured and ready',
    toastLoaded: 'Example loaded and optimized',
    toastCopied: 'Optimized prompt copied to clipboard',
    toastWriteFirst: 'Type a request or pick an example first',
    toastCopyFail: 'Could not copy automatically',
    toastSaved: 'Prompt saved locally',
    toastDownloaded: 'Prompt downloaded as .md',
    toastDeleted: 'Prompt deleted',
    toastExported: 'Library exported as JSON',
    toastEmptyExport: 'No saved prompts to export',
    toastInvalidJson: 'Invalid JSON file or no valid prompts found',
    toastCleared: 'Input cleared',
    blockRole: 'ROLE',
    blockGoal: 'GOAL',
    blockContext: 'CONTEXT / REQUEST',
    blockRules: 'RULES',
    blockFormat: 'OUTPUT FORMAT',
    ruleNoHall:
      '- Do not invent facts, numbers, or sources. If information is missing to answer well, state it clearly.',
    impNoHall: 'Anti-hallucination rule added (reduces made-up facts and errors).',
    ruleDirect: '- Get straight to the point: omit greetings, long intros, and sign-offs.',
    impDirect: 'Directness rule added (saves tokens and reading time).',
    ruleSteps: '- Explain the reasoning or solution in clear, numbered steps.',
    impSteps: 'Step-by-step structure for easier understanding.',
    ruleFallback: '- Respond clearly and accurately in English.',
    fmtDefault:
      'Respond in short, clear paragraphs, using bold only to highlight the most important points.',
    fmtTable:
      'Present a brief comparison table and a final conclusion in 2 or 3 bullet points.',
    impTable: 'Comparison table format to spot differences at a glance.',
    fmtList: 'Use a clear, direct bulleted list (or a table if comparing multiple items).',
    impList: 'List/table format for faster reading.',
    ch1Title: '1. Structured into clear blocks',
    ch1Desc:
      'Separating Role, Goal, Context, Rules, and Output Format prevents the AI from mixing instructions or going off track.',
    ch2Title: '2. Filler words and politeness removed',
    ch2Desc:
      'AIs do not need greetings or filler to perform better; removing them makes the instruction more direct.',
    ch2CleanTitle: '2. Your text was already concise',
    ch2CleanDesc: 'We did not find unnecessary greetings or filler words to remove.',
    ch3Title: '3. Precision rules enabled',
    roles: {
      general:
        'You are a clear, practical, and direct assistant who explains things in plain, easy-to-understand English.',
      estudiantil:
        'You are a patient and clear academic tutor. You adapt explanations for better studying using easy-to-remember examples.',
      profesional:
        'You are a results-oriented professional consultant. You write clearly, precisely, and with an appropriate business tone.',
    },
    intents: {
      resumir: 'Summarize and extract the main ideas without losing important information.',
      explicar: 'Explain the topic clearly, comprehensibly, and step by step.',
      redactar:
        'Draft a clear, natural, well-structured text or email ready to send or use.',
      analizar:
        'Analyze the information, compare key points, and highlight pros, risks, or conclusions.',
      ideas: 'Suggest practical, concrete, and easy-to-apply ideas.',
    },
    fillerPhrases: [
      /^\s*(hi|hello|hey|good morning|good afternoon|good evening|greetings)[,!.\s]*/gi,
      /\b(please|if you don't mind|if possible|thanks in advance|thank you so much|thank you|thanks|many thanks)\b[,!.\s]*/gi,
      /\b(could you please help me|can you please help me|could you help me|can you help me|would you mind helping me|i would like you to|i need you to please)\b/gi,
      /\b(sorry to bother you|excuse me for bothering)\b[,!.\s]*/gi,
      /\b(well|basically|actually|to be honest|i mean|sort of|kind of|just wanted to know if)\b\s*/gi,
    ],
    examples: {
      profesional: [
        {
          title: 'Sensitive client email',
          tag: 'Drafting',
          intent: 'redactar',
          text: 'Hi good afternoon, could you please help me write an email to [client] because their order will be delayed by [days] due to a supplier issue? Thanks in advance.',
        },
        {
          title: 'Quick meeting notes',
          tag: 'Summary',
          intent: 'resumir',
          text: 'Hello, please summarize these work meeting notes into key points, decisions made, and owners before Friday: [paste your notes here].',
        },
        {
          title: 'Compare two proposals',
          tag: 'Analysis',
          intent: 'analizar',
          text: 'Could you help me compare two quotes to redesign my website? One is cheaper but takes two months, the other is pricier but includes support and ships in 3 weeks. Thanks.',
        },
        {
          title: 'Low-cost marketing ideas',
          tag: 'Ideas',
          intent: 'ideas',
          text: 'Good morning, I need ideas to get more clients for my small [industry] business without spending much on ads. Can you give me some suggestions?',
        },
      ],
      estudiantil: [
        {
          title: 'Summarize class notes',
          tag: 'Summary',
          intent: 'resumir',
          text: 'Hi! Could you please summarize these notes for my exam tomorrow because it is way too much text: [paste your notes here].',
        },
        {
          title: 'Understand a hard topic',
          tag: 'Explanation',
          intent: 'explicar',
          text: 'Hey, sorry to bother you but I do not understand what [topic] is. Could you explain it simply as if I had never seen it in class?',
        },
        {
          title: 'Exam practice quiz',
          tag: 'Practice',
          intent: 'ideas',
          text: 'Hi, I want to practice for a [subject] exam. Could you make 5 multiple-choice questions with explained answers at the end? Thank you.',
        },
        {
          title: 'Review my essay paragraph',
          tag: 'Analysis',
          intent: 'analizar',
          text: 'Can you help me check if this paragraph is clear, has errors, or sounds repetitive? Tell me how to improve it without changing my idea: [paste your text here].',
        },
      ],
    },
  },
};

// =========================================================================
// UTILITIES
// =========================================================================
const countWords = (txt: string) => {
  const trimmed = txt.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
};

const estimateTokens = (txt: string) => {
  const trimmed = txt.trim();
  return trimmed
    ? Math.round((Math.ceil(trimmed.length / 4) + Math.ceil(countWords(trimmed) / 0.75)) / 2)
    : 0;
};

const escapeRegex = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const triggerDownload = (content: string, filename: string, mime: string) => {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

const safeStorage = {
  get(key: string, fallback: string | null = null) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch {
      return fallback;
    }
  },
  set(key: string, val: string) {
    try {
      localStorage.setItem(key, val);
    } catch {
      // ignore storage errors
    }
  },
};

// =========================================================================
// MAIN APP COMPONENT
// =========================================================================
export default function PromptClaroApp() {
  const [lang, setLang] = useState<'es' | 'en'>(() => {
    const saved = safeStorage.get(LANG_KEY);
    if (saved === 'es' || saved === 'en') return saved;
    return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('en')
      ? 'en'
      : 'es';
  });

  const [darkMode, setDarkMode] = useState(() => safeStorage.get(THEME_KEY) === 'dark');

  const [a11yOpen, setA11yOpen] = useState(false);
  const [a11y, setA11y] = useState(() => {
    try {
      const parsed = JSON.parse(safeStorage.get(A11Y_KEY, '{}') || '{}');
      return {
        highContrast: !!parsed.highContrast,
        fontSize: parsed.fontSize || 'normal',
        dyslexia: !!parsed.dyslexia,
        reduceMotion: !!parsed.reduceMotion,
      };
    } catch {
      return { highContrast: false, fontSize: 'normal', dyslexia: false, reduceMotion: false };
    }
  });

  const [profile, setProfile] = useState<'general' | 'estudiantil' | 'profesional' | 'dev' | 'imagen'>('general');
  const [intent, setIntent] = useState<'resumir' | 'explicar' | 'redactar' | 'analizar' | 'ideas'>('resumir');
  const [inputText, setInputText] = useState('');
  const [vars, setVars] = useState<Record<string, string>>({});
  const [opts, setOpts] = useState({
    noHallucinate: true,
    direct: true,
    steps: false,
    tableList: true,
    askMissing: true,
    suggestLibs: true,
    easyLang: true,
    examples: false,
    actionable: true,
    shortAnswer: false,
    reliableSources: true,
    verifyFirst: true,
    separateFacts: true,
    noSycophancy: true,
  });

  const [activeTab, setActiveTab] = useState<'prompt' | 'changes' | 'saved'>('prompt');
  const [exampleTab, setExampleTab] = useState<'profesional' | 'estudiantil'>('profesional');
  const [copied, setCopied] = useState(false);
  const [outputFlash, setOutputFlash] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [srAnnouncement, setSrAnnouncement] = useState('');

  const [savedPrompts, setSavedPrompts] = useState<any[]>(() => {
    try {
      const parsed = JSON.parse(safeStorage.get(STORAGE_KEY, '[]') || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const t = useCallback((key: string): string => {
    const dict = I18N[lang] as Record<string, any>;
    const fallback = I18N.es as Record<string, any>;
    return dict?.[key] ?? fallback[key] ?? key;
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = I18N[lang].pageTitle;
    safeStorage.set(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    safeStorage.set(THEME_KEY, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    safeStorage.set(A11Y_KEY, JSON.stringify(a11y));
  }, [a11y]);

  useEffect(() => {
    safeStorage.set(STORAGE_KEY, JSON.stringify(savedPrompts));
  }, [savedPrompts]);

  // Limpieza de timers al desmontar
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setSrAnnouncement(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const triggerFlash = useCallback(() => {
    if (a11y.reduceMotion) return;
    setOutputFlash(false);
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    requestAnimationFrame(() => {
      setOutputFlash(true);
      flashTimerRef.current = setTimeout(() => setOutputFlash(false), 550);
    });
  }, [a11y.reduceMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && a11yOpen) {
        setA11yOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [a11yOpen]);

  const detectedVars = useMemo(() => {
    const matches = inputText.match(/\[([^\[\]]+)\]/g) || [];
    return [...new Set(matches.map((m) => m.slice(1, -1).trim()).filter(Boolean))];
  }, [inputText]);

  const result = useMemo(() => {
    const rawWords = countWords(inputText);
    const rawTokens = estimateTokens(inputText);

    if (!inputText.trim()) {
      return {
        rawWords: 0,
        rawTokens: 0,
        finalPrompt: '',
        finalWords: 0,
        finalTokens: 0,
        reductionPct: 0,
        removedItems: [] as string[],
        addedImprovements: [] as string[],
        status: t('statusWaiting'),
        badgeCount: 0,
      };
    }

    let cleaned = inputText.trim();
    const removedSet = new Set<string>();

    for (const regex of I18N[lang].fillerPhrases) {
      regex.lastIndex = 0;
      const matches = cleaned.match(regex);
      if (matches) {
        for (const m of matches) {
          const item = m.replace(/^[,!.\s]+|[,!.\s]+$/g, '').toLowerCase();
          if (item.length > 1) removedSet.add(item);
        }
        cleaned = cleaned.replace(regex, ' ');
      }
    }

    cleaned = cleaned
      .replace(/\s+/g, ' ')
      .replace(/\s+([,.;:?!])/g, '$1')
      .replace(/^[,.;:\s]+/, '')
      .replace(/[¿?]+$/, '')
      .trim();

    if (cleaned) cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);

    for (const [name, val] of Object.entries(vars)) {
      if (val && val.trim()) {
        cleaned = cleaned.replace(new RegExp(`\\[${escapeRegex(name)}\\]`, 'g'), val.trim());
      }
    }

    const removedItems = Array.from(removedSet);
    const cleanedWords = countWords(cleaned);
    const reductionPct =
      rawWords > 0 ? Math.max(0, Math.round(((rawWords - cleanedWords) / rawWords) * 100)) : 0;

    const rules: string[] = [];
    const addedImprovements: string[] = [];
    if (opts.noHallucinate) {
      rules.push(t('ruleNoHall'));
      addedImprovements.push(t('impNoHall'));
    }
    if (opts.direct) {
      rules.push(t('ruleDirect'));
      addedImprovements.push(t('impDirect'));
    }
    if (opts.steps) {
      rules.push(t('ruleSteps'));
      addedImprovements.push(t('impSteps'));
    }
    if (opts.askMissing) {
      rules.push(t('ruleAskMissing'));
      addedImprovements.push(t('impAskMissing'));
    }
    if (opts.suggestLibs) {
      rules.push(t('ruleSuggestLibs'));
      addedImprovements.push(t('impSuggestLibs'));
    }
    if (opts.easyLang) {
      rules.push(t('ruleEasyLang'));
      addedImprovements.push(t('impEasyLang'));
    }
    if (opts.examples) {
      rules.push(t('ruleExamples'));
      addedImprovements.push(t('impExamples'));
    }
    if (opts.actionable) {
      rules.push(t('ruleActionable'));
      addedImprovements.push(t('impActionable'));
    }
    if (opts.shortAnswer) {
      rules.push(t('ruleShortAnswer'));
      addedImprovements.push(t('impShortAnswer'));
    }
    if (opts.reliableSources) {
      rules.push(t('ruleSources'));
      addedImprovements.push(t('impSources'));
    }
    if (opts.verifyFirst) {
      rules.push(t('ruleVerify'));
      addedImprovements.push(t('impVerify'));
    }
    if (opts.separateFacts) {
      rules.push(t('ruleFacts'));
      addedImprovements.push(t('impFacts'));
    }
    if (opts.noSycophancy) {
      rules.push(t('ruleSyc'));
      addedImprovements.push(t('impSyc'));
    }
    if (opts.askMissing) {
      rules.push(t('ruleAskMissing'));
      addedImprovements.push(t('impAskMissing'));
    }
    if (opts.suggestLibs && (profile === 'dev' || profile === 'imagen' || opts.suggestLibs)) {
      rules.push(t('ruleSuggestLibs'));
      addedImprovements.push(t('impSuggestLibs'));
    }
    if (!rules.length) rules.push(t('ruleFallback'));

    let formatText = t('fmtDefault');
    if (opts.tableList) {
      if (intent === 'analizar') {
        formatText = t('fmtTable');
        addedImprovements.push(t('impTable'));
      } else {
        formatText = t('fmtList');
        addedImprovements.push(t('impList'));
      }
    }

    const finalPrompt = [
      `${t('blockRole')}: ${I18N[lang].roles[profile]}`,
      `${t('blockGoal')}: ${I18N[lang].intents[intent]}`,
      `${t('blockContext')}: ${cleaned || inputText.trim()}`,
      `${t('blockRules')}:\n${rules.join('\n')}`,
      `${t('blockFormat')}: ${formatText}`,
    ].join('\n');

    const finalWords = countWords(finalPrompt);
    const finalTokens = estimateTokens(finalPrompt);
    const status =
      cleanedWords < 6
        ? t('statusBrief')
        : reductionPct >= 15
        ? t('statusClean')
        : t('statusReady');

    return {
      rawWords,
      rawTokens,
      finalPrompt,
      finalWords,
      finalTokens,
      reductionPct,
      removedItems,
      addedImprovements,
      status,
      badgeCount: removedItems.length + addedImprovements.length + 1,
    };
  }, [inputText, vars, opts, profile, intent, lang, t]);

  const handleCopy = () => {
    if (!inputText.trim()) return showToast(t('toastWriteFirst'));
    const onOk = () => {
      setCopied(true);
      showToast(t('toastCopied'));
      setTimeout(() => setCopied(false), 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(result.finalPrompt)
        .then(onOk)
        .catch(() => showToast(t('toastCopyFail')));
    } else {
      const ta = document.createElement('textarea');
      ta.value = result.finalPrompt;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        onOk();
      } catch {
        showToast(t('toastCopyFail'));
      }
      document.body.removeChild(ta);
    }
  };

  const handleSave = () => {
    const raw = inputText.trim();
    if (!raw) return showToast(t('toastWriteFirst'));
    const newItem = {
      id: Date.now(),
      title: raw.slice(0, 44) + (raw.length > 44 ? '...' : ''),
      raw,
      profile,
      intent,
      date: new Date().toLocaleDateString(),
    };
    setSavedPrompts((prev) => [newItem, ...prev].slice(0, 50));
    showToast(t('toastSaved'));
  };

  const handleDownloadMd = () => {
    if (!inputText.trim()) return showToast(t('toastWriteFirst'));
    triggerDownload(result.finalPrompt, `promptclaro-${Date.now()}.md`, 'text/markdown;charset=utf-8');
    showToast(t('toastDownloaded'));
  };

  const handleExportJson = () => {
    if (!savedPrompts.length) return showToast(t('toastEmptyExport'));
    triggerDownload(
      JSON.stringify(savedPrompts, null, 2),
      'promptclaro-biblioteca.json',
      'application/json'
    );
    showToast(t('toastExported'));
  };

  // Validación estricta al importar JSON
  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) {
          showToast(t('toastInvalidJson'));
          return;
        }
        const validItems = parsed
          .filter(
            (item: any) =>
              item &&
              typeof item === 'object' &&
              typeof item.raw === 'string' &&
              item.raw.trim().length > 0
          )
          .map((item: any, idx: number) => {
            const raw = item.raw.trim();
            const safeProfile = VALID_PROFILES.has(item.profile) ? item.profile : 'general';
            const safeIntent = VALID_INTENTS.has(item.intent) ? item.intent : 'resumir';
            return {
              id: typeof item.id === 'number' ? item.id : Date.now() + idx,
              title:
                typeof item.title === 'string' && item.title.trim()
                  ? item.title.trim().slice(0, 60)
                  : raw.slice(0, 44) + (raw.length > 44 ? '...' : ''),
              raw,
              profile: safeProfile,
              intent: safeIntent,
              date: typeof item.date === 'string' ? item.date : new Date().toLocaleDateString(),
            };
          });

        if (!validItems.length) {
          showToast(t('toastInvalidJson'));
          return;
        }
        setSavedPrompts((prev) => [...validItems, ...prev].slice(0, 100));
        showToast(`+${validItems.length} prompts`);
      } catch {
        showToast(t('toastInvalidJson'));
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleLoadExample = (ex: any) => {
    setProfile(exampleTab);
    setIntent(ex.intent);
    setInputText(ex.text);
    setVars({});
    setActiveTab('prompt');
    triggerFlash();
    showToast(t('toastLoaded'));
    document.getElementById('demo')?.scrollIntoView({ behavior: a11y.reduceMotion ? 'auto' : 'smooth' });
  };

  const handleClear = () => {
    setInputText('');
    setVars({});
    showToast(t('toastCleared'));
    inputRef.current?.focus();
  };

  const fontSizeClass =
    a11y.fontSize === 'xl' ? 'text-[19px]' : a11y.fontSize === 'large' ? 'text-[17px]' : 'text-[16px]';
  const dyslexiaClass = a11y.dyslexia ? 'tracking-wide leading-relaxed [word-spacing:0.14em]' : '';
  const motionClass = a11y.reduceMotion ? 'reduce-motion' : '';
  const contrastClass = a11y.highContrast ? 'high-contrast' : '';

  const profiles: Array<{ key: 'general' | 'estudiantil' | 'profesional' | 'dev' | 'imagen'; label: string }> = [
    { key: 'general', label: t('profGeneral') },
    { key: 'estudiantil', label: t('profStudent') },
    { key: 'profesional', label: t('profPro') },
    { key: 'dev', label: t('profDev') },
    { key: 'imagen', label: t('profImg') },
  ];

  const intents: Array<{ key: 'resumir' | 'explicar' | 'redactar' | 'analizar' | 'ideas'; label: string }> = [
    { key: 'resumir', label: t('intSummarize') },
    { key: 'explicar', label: t('intExplain') },
    { key: 'redactar', label: t('intDraft') },
    { key: 'analizar', label: t('intAnalyze') },
    { key: 'ideas', label: t('intIdeas') },
    { key: 'codigo' as const, label: 'Crear / corregir código' },
    { key: 'imagen' as const, label: 'Prompt de imagen' },
    { key: 'plan' as const, label: 'Plan de acción' },
    { key: 'revisar' as const, label: 'Revisar y mejorar' },
    { key: 'checklist' as const, label: 'Hacer checklist' },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${fontSizeClass} ${dyslexiaClass} ${motionClass} ${contrastClass} ${
        a11y.highContrast
          ? 'bg-white text-black dark:bg-black dark:text-white'
          : 'bg-slate-50 text-slate-900 dark:bg-[#050814] dark:text-slate-100'
      }`}
    >
      <style>{`
        @keyframes meshDrift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes outputPulse {
          0% { box-shadow: 0 0 0 0 rgba(6, 182, 212, 0.55); border-color: #06b6d4; }
          100% { box-shadow: 0 0 0 12px rgba(6, 182, 212, 0); }
        }
        .animate-mesh {
          background-size: 200% 200%;
          animation: meshDrift 14s ease infinite;
        }
        .animate-output-flash {
          animation: outputPulse 0.55s ease-out;
        }
        .reduce-motion *, .reduce-motion *::before, .reduce-motion *::after {
          animation-duration: 0.001ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.001ms !important;
        }
        .high-contrast button,
        .high-contrast input,
        .high-contrast textarea,
        .high-contrast select {
          border-width: 2px !important;
        }
      `}</style>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {srAnnouncement}
      </div>

      <a
        href="#demo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:pixel-box focus:bg-indigo-600 focus:text-white focus:font-semibold focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-cyan-400"
      >
        {t('skipLink')}
      </a>

      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors ${
          a11y.highContrast
            ? 'bg-white border-black dark:bg-black dark:border-white'
            : 'bg-white/80 border-slate-200/80 dark:bg-[#080d1e]/80 dark:border-slate-800/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <a href="#inicio" className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 pixel-box p-1">
            <div className="w-9 h-9 pixel-box bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <span className="font-extrabold text-lg tracking-tight">
                Prompt
                <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
                  Claro
                </span>
              </span>
              <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('brandSub')}
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300" aria-label="Main navigation">
            <a href="#caracteristicas" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors">
              {t('navFeatures')}
            </a>
            <a href="#como-funciona" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors">
              {t('navHow')}
            </a>
            <a href="#demo" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors">
              {t('navDemo')}
            </a>
            <a href="#ejemplos" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors">
              {t('navExamples')}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded-none text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-none bg-emerald-500 animate-pulse" aria-hidden="true" />
              {t('statusBadge')}
            </span>

            <div className="relative flex items-center">
              <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" aria-hidden="true" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as 'es' | 'en')}
                aria-label="Language / Idioma"
                className="pl-7 pr-2.5 py-2 pixel-box text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 hover:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-all"
              >
                <option value="es">ES</option>
                <option value="en">EN</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setA11yOpen(true)}
              aria-label={t('a11yBtnLabel')}
              title={t('a11yTitle')}
              className="p-2 pixel-box border border-indigo-200 dark:border-indigo-500/40 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/70 hover:scale-105 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <Accessibility className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 pixel-box border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-amber-300 hover:border-indigo-400 hover:scale-105 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <a
              href="#demo"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 pixel-box text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-md shadow-indigo-500/25 hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              {t('headerCta')}
            </a>
          </div>
        </div>
      </header>

      {a11yOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="a11y-drawer-title"
          onClick={() => setA11yOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white dark:bg-slate-900 h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 pixel-box bg-gradient-to-br from-indigo-500 to-cyan-500 text-white">
                  <Accessibility className="w-5 h-5" />
                </div>
                <h2 id="a11y-drawer-title" className="text-lg font-bold">
                  {t('a11yTitle')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setA11yOpen(false)}
                aria-label="Close accessibility panel"
                className="p-2 pixel-box hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, highContrast: !s.highContrast }))}
                aria-pressed={a11y.highContrast}
                className={`w-full text-left p-4 pixel-box border-2 transition-all flex items-start gap-3 ${
                  a11y.highContrast
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <Eye className="w-5 h-5 mt-0.5 text-indigo-600 dark:text-cyan-400 shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{t('a11yHighContrast')}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-none font-bold ${
                        a11y.highContrast
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {a11y.highContrast ? 'ON' : 'OFF'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {t('a11yHighContrastDesc')}
                  </p>
                </div>
              </button>

              <div className="p-4 pixel-box border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <Type className="w-4 h-4 text-violet-500" />
                  {t('a11yFontSize')}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: 'normal', label: t('a11ySizeNormal') },
                    { key: 'large', label: t('a11ySizeLarge') },
                    { key: 'xl', label: t('a11ySizeXL') },
                  ].map((sz) => (
                    <button
                      key={sz.key}
                      type="button"
                      onClick={() => setA11y((s) => ({ ...s, fontSize: sz.key }))}
                      aria-pressed={a11y.fontSize === sz.key}
                      className={`py-2 px-2 pixel-box text-xs font-bold border transition-all ${
                        a11y.fontSize === sz.key
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-md'
                          : 'border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                      }`}
                    >
                      {sz.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, dyslexia: !s.dyslexia }))}
                aria-pressed={a11y.dyslexia}
                className={`w-full text-left p-4 pixel-box border-2 transition-all flex items-start gap-3 ${
                  a11y.dyslexia
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
                    : 'border-slate-200 dark:border-slate-800 hover:border-emerald-400'
                }`}
              >
                <Volume2 className="w-5 h-5 mt-0.5 text-emerald-500 shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{t('a11yDyslexia')}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-none font-bold ${
                        a11y.dyslexia
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {a11y.dyslexia ? 'ON' : 'OFF'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {t('a11yDyslexiaDesc')}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, reduceMotion: !s.reduceMotion }))}
                aria-pressed={a11y.reduceMotion}
                className={`w-full text-left p-4 pixel-box border-2 transition-all flex items-start gap-3 ${
                  a11y.reduceMotion
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40'
                    : 'border-slate-200 dark:border-slate-800 hover:border-amber-400'
                }`}
              >
                <Minimize2 className="w-5 h-5 mt-0.5 text-amber-500 shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{t('a11yReduceMotion')}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-none font-bold ${
                        a11y.reduceMotion
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {a11y.reduceMotion ? 'ON' : 'OFF'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {t('a11yReduceMotionDesc')}
                  </p>
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setA11y({ highContrast: false, fontSize: 'normal', dyslexia: false, reduceMotion: false })
              }
              className="mt-auto w-full py-3 pixel-box border border-slate-200 dark:border-slate-700 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {t('a11yReset')}
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        <section
          id="inicio"
          className={`relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 py-16 sm:py-24 ${
            a11y.highContrast
              ? ''
              : 'bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-[#070b1a] dark:via-[#0d1026] dark:to-[#061822] animate-mesh'
          }`}
        >
          {!a11y.highContrast && (
            <>
              <div className="absolute -top-24 -left-24 w-72 h-72 bg-indigo-500/20 rounded-none blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-cyan-500/20 rounded-none blur-3xl pointer-events-none" />
            </>
          )}

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-indigo-500/10 border border-indigo-500/30 text-indigo-700 dark:text-cyan-300 text-xs font-bold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
              {t('heroPill')}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] max-w-4xl">
              {t('heroTitleStart')}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
                {t('heroTitleGradient')}
              </span>
              {t('heroTitleEnd')}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {t('heroSubtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 w-full sm:w-auto">
              <a
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 pixel-box text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-500/30 hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                {t('heroCtaPrimary')}
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#como-funciona"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 pixel-box text-sm font-bold border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 hover:border-indigo-400 hover:-translate-y-0.5 transition-all"
              >
                {t('heroCtaSecondary')}
              </a>
            </div>

            <div className="w-full max-w-3xl pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 pixel-box bg-white/80 dark:bg-slate-900/75 border border-indigo-200/70 dark:border-indigo-500/20 shadow-sm hover:-translate-y-1 transition-transform">
                <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">0 €</p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                  {t('metricCost')}
                </p>
              </div>
              <div className="p-4 pixel-box bg-white/80 dark:bg-slate-900/75 border border-emerald-200/70 dark:border-emerald-500/20 shadow-sm hover:-translate-y-1 transition-transform">
                <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">100%</p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                  {t('metricBrowser')}
                </p>
              </div>
              <div className="p-4 pixel-box bg-white/80 dark:bg-slate-900/75 border border-cyan-200/70 dark:border-cyan-500/20 shadow-sm hover:-translate-y-1 transition-transform">
                <p className="text-2xl font-extrabold text-cyan-600 dark:text-cyan-400">
                  {t('metricDataVal')}
                </p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                  {t('metricDataLabel')}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="caracteristicas" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t('featuresTitle')}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">{t('featuresDesc')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Trash2, color: 'from-indigo-500 to-violet-500', title: t('feat1Title'), desc: t('feat1Desc') },
              { icon: Layers, color: 'from-cyan-500 to-blue-500', title: t('feat2Title'), desc: t('feat2Desc') },
              { icon: Lock, color: 'from-emerald-500 to-teal-500', title: t('feat3Title'), desc: t('feat3Desc') },
              { icon: BarChart3, color: 'from-amber-500 to-orange-500', title: t('feat4Title'), desc: t('feat4Desc') },
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <article
                  key={idx}
                  className="p-6 pixel-box bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-indigo-400/60 hover:-translate-y-1.5 hover:shadow-xl transition-all"
                >
                  <div className={`w-11 h-11 pixel-box bg-gradient-to-br ${feat.color} text-white flex items-center justify-center shadow-md mb-4`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base mb-2">{feat.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="como-funciona"
          className="py-16 border-y border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{t('howTitle')}</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">{t('howDesc')}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { num: '1', bg: 'from-indigo-600 to-violet-600', title: t('step1Title'), desc: t('step1Desc') },
                { num: '2', bg: 'from-cyan-500 to-blue-600', title: t('step2Title'), desc: t('step2Desc') },
                { num: '3', bg: 'from-emerald-500 to-teal-600', title: t('step3Title'), desc: t('step3Desc') },
              ].map((st) => (
                <article
                  key={st.num}
                  className="p-6 pixel-box bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:-translate-y-1 transition-all"
                >
                  <div className={`w-10 h-10 pixel-box bg-gradient-to-br ${st.bg} text-white font-extrabold flex items-center justify-center shadow-md mb-4`}>
                    {st.num}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{st.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{st.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-cyan-400 mb-2">
              {t('demoKicker')}
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight">{t('demoTitle')}</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">{t('demoDesc')}</p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 pixel-box bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-6">
            <div>
              <h3 className="font-bold text-base">{t('demoBarTitle')}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{t('demoBarDesc')}</p>
            </div>
            <div className="shrink-0">
              <span className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                {t('profileLabel')}
              </span>
              <div
                className="inline-flex p-1 pixel-box bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                role="group"
                aria-label={t('profileLabel')}
              >
                {profiles.map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    aria-pressed={profile === p.key}
                    onClick={() => {
                      setProfile(p.key);
                      triggerFlash();
                    }}
                    className={`px-3.5 py-2 pixel-box text-xs font-bold transition-all active:scale-95 ${
                      profile === p.key
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 pixel-box bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-extrabold text-xs flex items-center justify-center">
                    1
                  </span>
                  <h3 className="font-bold text-base">{t('panel1Title')}</h3>
                </div>
                <button
                  type="button"
                  onClick={handleClear}
                  className="text-xs font-bold px-3 py-1.5 pixel-box text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                >
                  {t('clearBtn')}
                </button>
              </div>

              <div>
                <label htmlFor="prompt-input" className="sr-only">
                  {t('inputAria')}
                </label>
                <textarea
                  ref={inputRef}
                  id="prompt-input"
                  rows={6}
                  value={inputText}
                  onChange={(e) => {
                    setInputText(e.target.value);
                    triggerFlash();
                  }}
                  placeholder={t('placeholder')}
                  className="w-full pixel-box border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-y"
                />
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {result.rawWords} {result.rawWords === 1 ? t('wordSing') : t('wordPlur')} · ~
                    {result.rawTokens} {t('estTokens')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                    <Wand2 className="w-3.5 h-3.5" />
                    {t('autoUpdate')}
                  </span>
                </div>
              </div>

              {detectedVars.length > 0 && (
                <div className="p-4 pixel-box bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-500/30 space-y-3">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-cyan-300">
                    {t('varsTitle')}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {detectedVars.map((name) => (
                      <div key={name}>
                        <label
                          htmlFor={`var-${name}`}
                          className="block text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1"
                        >
                          [{name}]
                        </label>
                        <input
                          id={`var-${name}`}
                          type="text"
                          value={vars[name] || ''}
                          onChange={(e) => {
                            setVars((prev) => ({ ...prev, [name]: e.target.value }));
                            triggerFlash();
                          }}
                          placeholder={`${name}...`}
                          className="w-full px-3 py-2 pixel-box border border-indigo-300 dark:border-indigo-500/40 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  {t('intentLabel')}
                </p>
                <div className="flex flex-wrap gap-2" role="group" aria-label={t('intentLabel')}>
                  {intents.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      aria-pressed={intent === item.key}
                      onClick={() => {
                        setIntent(item.key);
                        triggerFlash();
                      }}
                      className={`px-3.5 py-2 pixel-box text-xs font-bold border transition-all active:scale-95 ${
                        intent === item.key
                          ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white border-transparent shadow-md shadow-cyan-500/20'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:border-indigo-400'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  {t('optsLabel')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { key: 'noHallucinate' as const, title: t('opt1Title'), desc: t('opt1Desc') },
                    { key: 'direct' as const, title: t('opt2Title'), desc: t('opt2Desc') },
                    { key: 'steps' as const, title: t('opt3Title'), desc: t('opt3Desc') },
                    { key: 'tableList' as const, title: t('opt4Title'), desc: t('opt4Desc') },
                    { key: 'askMissing' as const, title: t('opt5Title'), desc: t('opt5Desc') },
                    { key: 'suggestLibs' as const, title: t('opt6Title'), desc: t('opt6Desc') },
                    { key: 'easyLang' as const, title: t('optEasyTitle'), desc: t('optEasyDesc') },
                    { key: 'examples' as const, title: t('optExTitle'), desc: t('optExDesc') },
                    { key: 'actionable' as const, title: t('optActTitle'), desc: t('optActDesc') },
                    { key: 'shortAnswer' as const, title: t('optShortTitle'), desc: t('optShortDesc') },
                    { key: 'reliableSources' as const, title: t('optSourcesTitle'), desc: t('optSourcesDesc') },
                    { key: 'verifyFirst' as const, title: t('optVerifyTitle'), desc: t('optVerifyDesc') },
                    { key: 'separateFacts' as const, title: t('optFactsTitle'), desc: t('optFactsDesc') },
                    { key: 'noSycophancy' as const, title: t('optSycTitle'), desc: t('optSycDesc') },

                  ].map((opt) => (
                    <label
                      key={opt.key}
                      className={`flex items-start gap-2.5 p-3 pixel-box border cursor-pointer transition-all ${
                        opts[opt.key]
                          ? 'border-indigo-400 bg-indigo-50/70 dark:bg-indigo-950/40 dark:border-indigo-500/50'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={opts[opt.key]}
                        onChange={(e) => {
                          setOpts((prev) => ({ ...prev, [opt.key]: e.target.checked }));
                          triggerFlash();
                        }}
                        className="mt-0.5 accent-indigo-600 w-4 h-4 rounded shrink-0"
                      />
                      <span>
                        <strong className="block text-xs font-bold">{opt.title}</strong>
                        <span className="block text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                          {opt.desc}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 pixel-box bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-extrabold text-xs flex items-center justify-center">
                    2
                  </span>
                  <h3 className="font-bold text-base">{t('panel2Title')}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 pixel-box text-xs font-bold border border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-all active:scale-95"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    {t('saveBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadMd}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 pixel-box text-xs font-bold border border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {t('downloadBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 pixel-box text-xs font-bold text-white shadow-md transition-all active:scale-95 ${
                      copied
                        ? 'bg-emerald-600 shadow-emerald-500/30'
                        : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-indigo-500/25'
                    }`}
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? t('copiedBtn') : t('copyBtn')}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 border-b border-slate-200 dark:border-slate-800" role="tablist">
                {[
                  { key: 'prompt' as const, label: t('tabPrompt'), badge: null },
                  { key: 'changes' as const, label: t('tabChanges'), badge: result.badgeCount },
                  { key: 'saved' as const, label: t('tabSaved'), badge: savedPrompts.length },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`pb-2.5 text-sm font-bold border-b-2 inline-flex items-center gap-1.5 transition-all ${
                      activeTab === tab.key
                        ? 'border-indigo-600 text-indigo-600 dark:border-cyan-400 dark:text-cyan-400'
                        : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                    {tab.badge !== null && (
                      <span className="text-[11px] px-2 py-0.5 rounded-none bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {activeTab === 'prompt' && (
                <div role="tabpanel" className="space-y-4">
                  <pre
                    aria-live="polite"
                    className={`min-h-[260px] max-h-[380px] overflow-y-auto whitespace-pre-wrap break-words pixel-box border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-sm leading-relaxed font-sans ${
                      outputFlash ? 'animate-output-flash' : ''
                    }`}
                  >
                    {result.finalPrompt || t('emptyOutput')}
                  </pre>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 pixel-box bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30">
                      <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        {t('mReduction')}
                      </p>
                      <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
                        {result.reductionPct}%
                      </p>
                    </div>
                    <div className="p-3.5 pixel-box bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {t('mFinal')}
                      </p>
                      <p className="text-sm font-bold mt-1">
                        {result.finalWords} {result.finalWords === 1 ? t('wordSing') : t('wordPlur')} · ~
                        {result.finalTokens} tokens
                      </p>
                    </div>
                    <div className="p-3.5 pixel-box bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-500/30">
                      <p className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                        {t('mStatus')}
                      </p>
                      <p className="text-sm font-bold text-indigo-600 dark:text-cyan-400 mt-1">
                        {result.status}
                      </p>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400">{t('metricNote')}</p>
                </div>
              )}

              {activeTab === 'changes' && (
                <div role="tabpanel" className="min-h-[260px] max-h-[380px] overflow-y-auto space-y-3">
                  {!inputText.trim() ? (
                    <div className="text-center py-14 text-sm text-slate-500 dark:text-slate-400">
                      <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-40" />
                      {t('emptyChanges')}
                    </div>
                  ) : (
                    <>
                      <div className="p-4 pixel-box bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-500/30 text-xs">
                        <p className="font-bold text-indigo-700 dark:text-indigo-300 mb-1">
                          {t('ch1Title')}
                        </p>
                        <p className="text-slate-600 dark:text-slate-300">{t('ch1Desc')}</p>
                      </div>

                      {result.removedItems.length > 0 ? (
                        <div className="p-4 pixel-box bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
                          <p className="font-bold mb-2">
                            {t('ch2Title')} ({result.removedItems.length})
                          </p>
                          <div className="flex flex-wrap gap-1.5 mb-2">
                            {result.removedItems.map((item, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 line-through font-medium"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                          <p className="text-slate-500 dark:text-slate-400">{t('ch2Desc')}</p>
                        </div>
                      ) : (
                        <div className="p-4 pixel-box bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
                          <p className="font-bold mb-1">{t('ch2CleanTitle')}</p>
                          <p className="text-slate-500 dark:text-slate-400">{t('ch2CleanDesc')}</p>
                        </div>
                      )}

                      {result.addedImprovements.length > 0 && (
                        <div className="p-4 pixel-box bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 text-xs">
                          <p className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">
                            {t('ch3Title')}
                          </p>
                          <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
                            {result.addedImprovements.map((imp, idx) => (
                              <li key={idx}>{imp}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {activeTab === 'saved' && (
                <div role="tabpanel" className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {t('savedHint')}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 pixel-box text-xs font-bold border border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-all"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {t('exportBtn')}
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 pixel-box text-xs font-bold border border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-all"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        {t('importBtn')}
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".json,application/json"
                        onChange={handleImportJson}
                        className="hidden"
                      />
                    </div>
                  </div>

                  <div className="min-h-[220px] max-h-[340px] overflow-y-auto space-y-2.5">
                    {!savedPrompts.length ? (
                      <div className="text-center py-12 text-sm text-slate-500 dark:text-slate-400">
                        <FileText className="w-8 h-8 mx-auto mb-2 opacity-40" />
                        {t('emptySaved')}
                      </div>
                    ) : (
                      savedPrompts.map((item, idx) => (
                        <div
                          key={item.id || idx}
                          className="p-4 pixel-box border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-col gap-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-xs">{item.title}</span>
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-none bg-indigo-500/10 text-indigo-600 dark:text-cyan-400 shrink-0">
                              {item.profile} · {item.intent}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400">{item.date}</span>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                setProfile(item.profile);
                                setIntent(item.intent);
                                setInputText(item.raw);
                                setActiveTab('prompt');
                                triggerFlash();
                                showToast(t('toastLoaded'));
                              }}
                              className="px-3 py-1 pixel-box text-xs font-bold border border-indigo-300 dark:border-indigo-500/40 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors"
                            >
                              {t('loadBtn')}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSavedPrompts((prev) => prev.filter((_, i) => i !== idx));
                                showToast(t('toastDeleted'));
                              }}
                              className="px-3 py-1 pixel-box text-xs font-bold border border-rose-200 dark:border-rose-800/60 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                            >
                              {t('deleteBtn')}
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="ejemplos" className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold">{t('exTitle')}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('exDesc')}</p>
              </div>
              <div className="inline-flex p-1 pixel-box bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start">
                <button
                  type="button"
                  onClick={() => setExampleTab('profesional')}
                  className={`px-4 py-2 pixel-box text-xs font-bold transition-all ${
                    exampleTab === 'profesional'
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t('exTabPro')}
                </button>
                <button
                  type="button"
                  onClick={() => setExampleTab('estudiantil')}
                  className={`px-4 py-2 pixel-box text-xs font-bold transition-all ${
                    exampleTab === 'estudiantil'
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t('exTabStu')}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {I18N[lang].examples[exampleTab].map((ex, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleLoadExample(ex)}
                  className="text-left p-5 pixel-box border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-indigo-400 dark:hover:border-cyan-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 hover:-translate-y-1 hover:shadow-lg transition-all flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="font-bold text-sm leading-snug">{ex.title}</span>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-none bg-indigo-500/10 text-indigo-600 dark:text-cyan-300 border border-indigo-500/20 shrink-0">
                      {ex.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {ex.text}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 pixel-box bg-gradient-to-br from-indigo-600 to-cyan-500 text-white flex items-center justify-center">
              <Zap className="w-3.5 h-3.5" />
            </div>
            <span>{t('footerText')}</span>
          </div>
          <div className="flex items-center gap-5 font-semibold">
            <a href="#inicio" className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-cyan-400">
              <ChevronUp className="w-3.5 h-3.5" />
              {t('backTop')}
            </a>
            <a href="#demo" className="hover:text-indigo-600 dark:hover:text-cyan-400">
              {t('navDemo')}
            </a>
          </div>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 pixel-box bg-slate-900 dark:bg-indigo-600 text-white text-sm font-semibold shadow-2xl border border-white/10"
        >
          <Check className="w-4 h-4 text-emerald-400 dark:text-white shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

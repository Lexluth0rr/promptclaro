(() => {
  'use strict';

  const STORAGE_KEY = 'promptclaro_saved_v1';
  const LANG_KEY = 'promptclaro_lang';
  const THEME_KEY = 'promptclaro_theme';

  const I18N = {
    es: {
      pageTitle: 'PromptClaro — Convierte tu idea en un prompt preciso para IA',
      skipLink: 'Saltar al contenido', brandSub: '100% local · Gratis',
      navFeatures: 'Características', navHow: 'Cómo funciona', navDemo: 'Demo en vivo', navExamples: 'Ejemplos',
      statusBadge: 'Motor interno activo', headerCta: 'Probar demo',
      heroPill: '100% gratuito · Privacidad total · Sin APIs ni tokens',
      heroTitleHTML: 'Convierte tus ideas en <span class="gradient-text">prompts precisos</span> para cualquier IA',
      heroSubtitle: 'Elimina saludos, cortesías y relleno innecesario de forma automática. Estructuramos tus peticiones en bloques claros para que la IA te entienda a la primera y no invente datos.',
      heroCtaPrimary: 'Probar demo ahora', heroCtaSecondary: 'Ver cómo funciona',
      metricCost: 'coste de uso', metricBrowser: 'en tu navegador', metricDataVal: '0 datos', metricDataLabel: 'enviados a servidores',
      featuresTitle: 'Todo lo que necesitas para pedir mejor', featuresDesc: 'Sin complicaciones técnicas ni registros. Diseñado para estudiantes, profesionales y cualquier persona que use IA a diario.',
      feat1Title: 'Limpieza de relleno automática', feat1Desc: 'Quita saludos, cortesías y muletillas para ir directo al grano y ahorrar lectura desde el primer segundo.',
      feat2Title: 'Estructuración en bloques', feat2Desc: 'Ordena tu idea en Rol, Objetivo, Contexto, Reglas y Formato para evitar respuestas ambiguas.',
      feat3Title: 'Privacidad absoluta', feat3Desc: 'Todo se procesa en local en tu dispositivo. Sin librerías externas, fuentes de terceros ni rastreo.',
      feat4Title: 'Ahorro de tokens y claridad', feat4Desc: 'Métricas estimadas para que veas al instante cuánto relleno se eliminó antes de copiar.',
      howTitle: 'Cómo funciona en 3 pasos sencillos', howDesc: 'No necesitas aprender ingeniería de prompts. Solo di lo que necesitas.',
      step1Title: 'Escribe como hablas normalmente', step1Desc: 'Pega tu idea en bruto, con saludos o tal como te salga. PromptClaro se encarga de limpiar el ruido.',
      step2Title: 'Elige tu perfil y ajustes rápidos', step2Desc: 'Selecciona General, Estudiantil o Profesional, indica tu intención y marca las casillas de precisión.',
      step3Title: 'Copia y pega en tu IA favorita', step3Desc: 'Obtén una instrucción clara y ordenada al instante, lista para usar en cualquier chat o asistente de IA.',
      demoKicker: 'Demo en vivo', demoTitle: 'Pruébalo aquí mismo', demoDesc: 'Escribe tu petición o carga uno de los ejemplos de más abajo para ver el resultado al instante.',
      demoBarTitle: 'Escribe como hablas normalmente. Obtén una instrucción precisa para tu IA.',
      demoBarDesc: 'Quitamos saludos y relleno innecesario, y ordenamos tu petición para que la IA entienda mejor a la primera y no invente datos.',
      profileLabel: 'Perfil de uso', profGeneral: 'General', profStudent: 'Estudiantil', profPro: 'Profesional',
      panel1Title: 'Tu petición en lenguaje natural', clearBtn: 'Limpiar', inputAria: 'Escribe lo que quieres pedirle a la IA',
      placeholder: 'Ejemplo: Hola, ¿me podrías ayudar por favor a resumir estos apuntes de [tema] porque mañana tengo un examen? Gracias...',
      autoUpdate: 'Se actualiza automáticamente', varsTitle: 'Variables detectadas (rellena los huecos)',
      intentLabel: '¿Qué necesitas que haga la IA?', intSummarize: 'Resumir', intExplain: 'Explicar paso a paso', intDraft: 'Redactar correo / texto', intAnalyze: 'Analizar / Comparar', intIdeas: 'Sacar ideas',
      optsLabel: 'Ajustes rápidos de precisión',
      opt1Title: 'Evitar inventar datos', opt1Desc: 'Pide a la IA admitir si no sabe algo.',
      opt2Title: 'Ir al grano (sin rodeos)', opt2Desc: 'Ahorra lectura y respuesta innecesaria.',
      opt3Title: 'Pedir pasos claros', opt3Desc: 'Divide la respuesta en orden lógico.',
      opt4Title: 'Usar tabla o lista', opt4Desc: 'Más fácil de leer de un vistazo.',
      panel2Title: 'Prompt optimizado', saveBtn: 'Guardar', downloadBtn: 'Descargar .md',
      copyBtn: 'Copiar prompt', copiedBtn: '¡Copiado!',
      loadBtn: 'Cargar', deleteBtn: 'Borrar',
      tabPrompt: 'Prompt listo para copiar', tabChanges: 'Qué mejoró', tabSaved: 'Guardados',
      savedHint: 'Solo en este navegador (localStorage)', exportBtn: 'Exportar JSON', importBtn: 'Importar JSON',
      mReduction: 'Relleno eliminado', mFinal: 'Prompt final (estimado)', mStatus: 'Estado de claridad',
      metricNote: '* Nota: El conteo de tokens es una estimación aproximada (1 token ≈ 0,75 palabras o ~4 caracteres).',
      exTitle: 'Ejemplos listos para probar', exDesc: 'Haz clic en cualquier tarjeta para cargarlo en la demo y ver cómo se transforma al instante.',
      exTabPro: 'Uso Profesional', exTabStu: 'Uso Estudiantil',
      footerText: 'PromptClaro — 100% local, sin dependencias externas. Tu texto nunca sale de tu dispositivo.', backTop: 'Volver arriba',
      wordSing: 'palabra', wordPlur: 'palabras', estTokens: 'tokens estimados',
      emptyOutput: 'Escribe una petición a la izquierda o elige uno de los ejemplos de abajo para ver tu prompt optimizado aquí.',
      emptyChanges: 'Cuando escribas algo o elijas un ejemplo, aquí te explicaremos qué palabras se limpiaron y qué reglas se añadieron.',
      emptySaved: 'Aún no tienes prompts guardados. Pulsa "Guardar" para crear tu biblioteca local.',
      statusWaiting: 'Esperando texto', statusBrief: 'Muy breve (añade más detalle)', statusClean: '¡Muy limpio y claro!', statusReady: 'Estructurado y listo',
      toastLoaded: 'Ejemplo cargado y optimizado', toastCopied: 'Prompt copiado al portapapeles',
      toastWriteFirst: 'Primero escribe una petición o elige un ejemplo', toastCopyFail: 'No se pudo copiar automáticamente',
      toastSaved: 'Prompt guardado en local', toastDownloaded: 'Prompt descargado como .md', toastDeleted: 'Prompt eliminado',
      toastExported: 'Biblioteca exportada en JSON', toastEmptyExport: 'No hay prompts guardados para exportar', toastInvalidJson: 'Archivo JSON no válido',
      blockRole: 'ROL', blockGoal: 'OBJETIVO', blockContext: 'CONTEXTO / PETICIÓN', blockRules: 'REGLAS', blockFormat: 'FORMATO DE SALIDA',
      ruleNoHall: '- No inventes datos, cifras ni fuentes. Si falta información para responder bien, dilo claramente.',
      impNoHall: 'Regla para evitar datos inventados (reduce errores y respuestas falsas).',
      ruleDirect: '- Ve directo al grano: omite saludos, introducciones largas y despedidas.',
      impDirect: 'Orden de ir al grano (ahorra tokens y tiempo de lectura).',
      ruleSteps: '- Explica el razonamiento o la solución en pasos claros y numerados.',
      impSteps: 'Estructura paso a paso para facilitar la comprensión.',
      ruleFallback: '- Responde con claridad y precisión en español.',
      fmtDefault: 'Responde con párrafos cortos y claros, usando negritas solo para destacar lo más importante.',
      fmtTable: 'Presenta una tabla comparativa breve y una conclusión final en 2 o 3 puntos.',
      impTable: 'Formato de tabla comparativa para ver las diferencias de un vistazo.',
      fmtList: 'Usa una lista con viñetas claras y directas (o una tabla si hay varios elementos para comparar).',
      impList: 'Formato en lista/tabla para leer más rápido.',
      ch1Title: '1. Se ordenó tu petición en bloques claros',
      ch1Desc: 'Separar <strong>Rol, Objetivo, Contexto, Reglas y Formato</strong> evita que la IA mezcle instrucciones o responda algo distinto a lo que pediste.',
      ch2Title: '2. Palabras de relleno y cortesías quitadas',
      ch2Desc: 'Las IAs no necesitan saludos ni cortesías para trabajar mejor; quitarlos ahorra lectura y hace la orden más directa.',
      ch2CleanTitle: '2. Tu texto ya iba bastante al grano', ch2CleanDesc: 'No encontramos saludos ni muletillas innecesarias que quitar.',
      ch3Title: '3. Mejoras de precisión activadas',
      roles: {
        general: 'Eres un asistente claro, práctico y directo que explica las cosas en un español sencillo y fácil de entender.',
        estudiantil: 'Eres un tutor académico paciente y claro. Adaptas las explicaciones para estudiar mejor, usando ejemplos fáciles de recordar.',
        profesional: 'Eres un consultor profesional orientado a resultados. Redactas con claridad, precisión y un tono laboral adecuado.'
      },
      intents: {
        resumir: 'Resumir y extraer las ideas principales sin perder información importante.',
        explicar: 'Explicar el tema de forma clara, comprensible y ordenada paso a paso.',
        redactar: 'Redactar un texto o correo claro, natural y bien estructurado listo para enviar o usar.',
        analizar: 'Analizar la información, comparar puntos clave y destacar ventajas, riesgos o conclusiones.',
        ideas: 'Proponer ideas prácticas, concretas y fáciles de aplicar.'
      },
      fillerPhrases: [
        /^\s*(hola|buenos días|buenas tardes|buenas noches|qué tal|hey|saludos)[,!.\s]*/gi,
        /\b(por favor|porfa|si no es mucha molestia|si eres tan amable|si puedes|te lo agradecería mucho|muchas gracias de antemano|gracias de antemano|mil gracias|muchas gracias|gracias)\b[,!.\s]*/gi,
        /\b(me podrías ayudar a|podrías ayudarme a|me puedes ayudar a|quisiera que me ayudaras a|necesito que por favor me ayudes a|¿me podrías|¿podrías|me gustaría que|necesitaría que)\b/gi,
        /\b(disculpa la molestia|perdona que te moleste|perdón por molestar)\b[,!.\s]*/gi,
        /\b(bueno|básicamente|en realidad|la verdad es que|o sea|digamos que|como que|un poco|simplemente|solamente quería saber si)\b\s*/gi,
        /\b(para ver si|a ver si puedes|si es posible|cuando puedas)\b[,!.\s]*/gi
      ],
      examples: {
        profesional: [
          { title: 'Correo delicado a cliente', tag: 'Redacción', intent: 'redactar', text: 'Hola buenas tardes, ¿me podrías ayudar por favor a escribir un correo para [cliente] porque se va a retrasar la entrega unos [días] por un problema con el proveedor? Gracias de antemano.' },
          { title: 'Acta de reunión rápida', tag: 'Resumen', intent: 'resumir', text: 'Hola, por favor necesito que resumas estas notas de una reunión de trabajo en puntos clave, acuerdos tomados y responsables antes del viernes: [pega tus notas aquí].' },
          { title: 'Comparar dos propuestas', tag: 'Análisis', intent: 'analizar', text: '¿Podrías ayudarme a comparar dos presupuestos para renovar la web? Uno es más barato pero tarda dos meses, el otro es más caro pero incluye soporte y entrega en 3 semanas. Gracias.' },
          { title: 'Ideas para captar clientes', tag: 'Ideas', intent: 'ideas', text: 'Buenos días, necesito ideas para conseguir más clientes para mi pequeño negocio de [sector] sin gastar mucho dinero en publicidad. ¿Me das algunas sugerencias?' }
        ],
        estudiantil: [
          { title: 'Resumen de apuntes', tag: 'Resumen', intent: 'resumir', text: 'Hola! Porfa me podrías resumir estos apuntes para mi examen de mañana porque es muchísimo texto y solo quiero lo importante: [pega tus apuntes aquí].' },
          { title: 'Entender un tema difícil', tag: 'Explicación', intent: 'explicar', text: 'Buenas, disculpa la molestia pero es que no entiendo nada de qué es [tema] y cómo funciona. ¿Me lo podrías explicar fácil como si nunca lo hubiera visto en clase?' },
          { title: 'Preparar preguntas de examen', tag: 'Práctica', intent: 'ideas', text: 'Hola, quiero practicar para un examen de [asignatura]. ¿Me podrías hacer 5 preguntas tipo test con sus respuestas explicadas al final? Muchas gracias.' },
          { title: 'Revisar redacción o trabajo', tag: 'Análisis', intent: 'analizar', text: '¿Me puedes ayudar a revisar si este párrafo se entiende bien, tiene faltas o suena muy repetitivo? Dime cómo mejorarlo sin cambiar mi idea: [pega tu texto aquí].' }
        ]
      }
    },
    en: {
      pageTitle: 'PromptClaro — Turn your idea into a precise AI prompt',
      skipLink: 'Skip to content', brandSub: '100% local · Free',
      navFeatures: 'Features', navHow: 'How it works', navDemo: 'Live demo', navExamples: 'Examples',
      statusBadge: 'Local engine active', headerCta: 'Try demo',
      heroPill: '100% free · Total privacy · No APIs or tokens',
      heroTitleHTML: 'Turn your ideas into <span class="gradient-text">precise prompts</span> for any AI',
      heroSubtitle: 'Automatically removes greetings, filler, and fluff. We structure your requests into clear blocks so the AI understands you the first time without making things up.',
      heroCtaPrimary: 'Try demo now', heroCtaSecondary: 'See how it works',
      metricCost: 'usage cost', metricBrowser: 'in your browser', metricDataVal: '0 data', metricDataLabel: 'sent to servers',
      featuresTitle: 'Everything you need to prompt better', featuresDesc: 'No technical hassle or sign-ups. Built for students, professionals, and anyone using AI daily.',
      feat1Title: 'Automatic fluff removal', feat1Desc: 'Strips greetings, politeness, and filler words so you get straight to the point immediately.',
      feat2Title: 'Block-based structure', feat2Desc: 'Organizes your idea into Role, Goal, Context, Rules, and Output Format to prevent vague answers.',
      feat3Title: 'Total privacy', feat3Desc: 'Everything runs locally on your device. No external libraries, third-party fonts, or tracking.',
      feat4Title: 'Token savings & clarity', feat4Desc: 'Estimated metrics so you can instantly see how much filler was removed before copying.',
      howTitle: 'How it works in 3 simple steps', howDesc: 'You don’t need to learn prompt engineering. Just say what you need.',
      step1Title: 'Write as you normally speak', step1Desc: 'Paste your raw idea with greetings or filler. PromptClaro cleans up the noise automatically.',
      step2Title: 'Pick your profile & quick tweaks', step2Desc: 'Choose General, Student, or Professional, pick your goal, and toggle precision rules.',
      step3Title: 'Copy and paste into any AI', step3Desc: 'Get a clean, structured instruction instantly, ready to use in any chat or AI assistant.',
      demoKicker: 'Live demo', demoTitle: 'Try it right here', demoDesc: 'Type your request or load one of the examples below to see the transformation instantly.',
      demoBarTitle: 'Write as you normally speak. Get a precise AI instruction.',
      demoBarDesc: 'We remove greetings and filler, and organize your prompt so the AI gets it right the first time.',
      profileLabel: 'Usage profile', profGeneral: 'General', profStudent: 'Student', profPro: 'Professional',
      panel1Title: 'Your request in plain language', clearBtn: 'Clear', inputAria: 'Write what you want to ask the AI',
      placeholder: 'Example: Hi, could you please help me summarize these notes about [topic] for my exam tomorrow? Thanks...',
      autoUpdate: 'Updates automatically', varsTitle: 'Detected variables (fill in the blanks)',
      intentLabel: 'What do you need the AI to do?', intSummarize: 'Summarize', intExplain: 'Explain step by step', intDraft: 'Draft email / text', intAnalyze: 'Analyze / Compare', intIdeas: 'Brainstorm ideas',
      optsLabel: 'Quick precision settings',
      opt1Title: 'Avoid making up facts', opt1Desc: 'Tells the AI to admit when it doesn’t know.',
      opt2Title: 'Get straight to the point', opt2Desc: 'Saves reading time and unnecessary fluff.',
      opt3Title: 'Ask for clear steps', opt3Desc: 'Breaks the answer into logical steps.',
      opt4Title: 'Use a table or list', opt4Desc: 'Easier to scan at a glance.',
      panel2Title: 'Optimized prompt', saveBtn: 'Save', downloadBtn: 'Download .md',
      copyBtn: 'Copy prompt', copiedBtn: 'Copied!',
      loadBtn: 'Load', deleteBtn: 'Delete',
      tabPrompt: 'Ready-to-copy prompt', tabChanges: 'What improved', tabSaved: 'Saved',
      savedHint: 'Stored only in this browser (localStorage)', exportBtn: 'Export JSON', importBtn: 'Import JSON',
      mReduction: 'Fluff removed', mFinal: 'Final prompt (est.)', mStatus: 'Clarity status',
      metricNote: '* Note: Token count is an approximate estimate (1 token ≈ 0.75 words or ~4 characters).',
      exTitle: 'Ready-to-try examples', exDesc: 'Click any card to load it into the demo and see how it transforms instantly.',
      exTabPro: 'Professional', exTabStu: 'Student',
      footerText: 'PromptClaro — 100% local, zero external dependencies. Your text never leaves your device.', backTop: 'Back to top',
      wordSing: 'word', wordPlur: 'words', estTokens: 'estimated tokens',
      emptyOutput: 'Type a request on the left or pick one of the examples below to see your optimized prompt here.',
      emptyChanges: 'Once you type something or pick an example, we will show which words were removed and which rules were added.',
      emptySaved: 'No saved prompts yet. Click "Save" to build your local library.',
      statusWaiting: 'Waiting for text', statusBrief: 'Very brief (add more detail)', statusClean: 'Very clean and clear!', statusReady: 'Structured and ready',
      toastLoaded: 'Example loaded and optimized', toastCopied: 'Optimized prompt copied to clipboard',
      toastWriteFirst: 'Type a request or pick an example first', toastCopyFail: 'Could not copy automatically',
      toastSaved: 'Prompt saved locally', toastDownloaded: 'Prompt downloaded as .md', toastDeleted: 'Prompt deleted',
      toastExported: 'Library exported as JSON', toastEmptyExport: 'No saved prompts to export', toastInvalidJson: 'Invalid JSON file',
      blockRole: 'ROLE', blockGoal: 'GOAL', blockContext: 'CONTEXT / REQUEST', blockRules: 'RULES', blockFormat: 'OUTPUT FORMAT',
      ruleNoHall: '- Do not invent facts, numbers, or sources. If information is missing to answer well, state it clearly.',
      impNoHall: 'Anti-hallucination rule added (reduces made-up facts and errors).',
      ruleDirect: '- Get straight to the point: omit greetings, long intros, and sign-offs.',
      impDirect: 'Directness rule added (saves tokens and reading time).',
      ruleSteps: '- Explain the reasoning or solution in clear, numbered steps.',
      impSteps: 'Step-by-step structure for easier understanding.',
      ruleFallback: '- Respond clearly and accurately in English.',
      fmtDefault: 'Respond in short, clear paragraphs, using bold only to highlight the most important points.',
      fmtTable: 'Present a brief comparison table and a final conclusion in 2 or 3 bullet points.',
      impTable: 'Comparison table format to spot differences at a glance.',
      fmtList: 'Use a clear, direct bulleted list (or a table if comparing multiple items).',
      impList: 'List/table format for faster reading.',
      ch1Title: '1. Structured into clear blocks',
      ch1Desc: 'Separating <strong>Role, Goal, Context, Rules, and Output Format</strong> prevents the AI from mixing instructions or going off track.',
      ch2Title: '2. Filler words and politeness removed',
      ch2Desc: 'AIs do not need greetings or filler to perform better; removing them makes the instruction more direct.',
      ch2CleanTitle: '2. Your text was already concise', ch2CleanDesc: 'We did not find unnecessary greetings or filler words to remove.',
      ch3Title: '3. Precision rules enabled',
      roles: {
        general: 'You are a clear, practical, and direct assistant who explains things in plain, easy-to-understand English.',
        estudiantil: 'You are a patient and clear academic tutor. You adapt explanations for better studying using easy-to-remember examples.',
        profesional: 'You are a results-oriented professional consultant. You write clearly, precisely, and with an appropriate business tone.'
      },
      intents: {
        resumir: 'Summarize and extract the main ideas without losing important information.',
        explicar: 'Explain the topic clearly, comprehensibly, and step by step.',
        redactar: 'Draft a clear, natural, well-structured text or email ready to send or use.',
        analizar: 'Analyze the information, compare key points, and highlight pros, risks, or conclusions.',
        ideas: 'Suggest practical, concrete, and easy-to-apply ideas.'
      },
      fillerPhrases: [
        /^\s*(hi|hello|hey|good morning|good afternoon|good evening|greetings)[,!.\s]*/gi,
        /\b(please|if you don't mind|if possible|thanks in advance|thank you so much|thank you|thanks|many thanks)\b[,!.\s]*/gi,
        /\b(could you please help me|can you please help me|could you help me|can you help me|would you mind helping me|i would like you to|i need you to please)\b/gi,
        /\b(sorry to bother you|excuse me for bothering)\b[,!.\s]*/gi,
        /\b(well|basically|actually|to be honest|i mean|sort of|kind of|just wanted to know if)\b\s*/gi
      ],
      examples: {
        profesional: [
          { title: 'Sensitive client email', tag: 'Drafting', intent: 'redactar', text: 'Hi good afternoon, could you please help me write an email to [client] because their order will be delayed by [days] due to a supplier issue? Thanks in advance.' },
          { title: 'Quick meeting notes', tag: 'Summary', intent: 'resumir', text: 'Hello, please summarize these work meeting notes into key points, decisions made, and owners before Friday: [paste your notes here].' },
          { title: 'Compare two proposals', tag: 'Analysis', intent: 'analizar', text: 'Could you help me compare two quotes to redesign my website? One is cheaper but takes two months, the other is pricier but includes support and ships in 3 weeks. Thanks.' },
          { title: 'Low-cost marketing ideas', tag: 'Ideas', intent: 'ideas', text: 'Good morning, I need ideas to get more clients for my small [industry] business without spending much on ads. Can you give me some suggestions?' }
        ],
        estudiantil: [
          { title: 'Summarize class notes', tag: 'Summary', intent: 'resumir', text: 'Hi! Could you please summarize these notes for my exam tomorrow because it is way too much text: [paste your notes here].' },
          { title: 'Understand a hard topic', tag: 'Explanation', intent: 'explicar', text: 'Hey, sorry to bother you but I do not understand what [topic] is. Could you explain it simply as if I had never seen it in class?' },
          { title: 'Exam practice quiz', tag: 'Practice', intent: 'ideas', text: 'Hi, I want to practice for a [subject] exam. Could you make 5 multiple-choice questions with explained answers at the end? Thank you.' },
          { title: 'Review my essay paragraph', tag: 'Analysis', intent: 'analizar', text: 'Can you help me check if this paragraph is clear, has errors, or sounds repetitive? Tell me how to improve it without changing my idea: [paste your text here].' }
        ]
      }
    }
  };

  // Estado
  const state = { lang: 'es', profile: 'general', intent: 'resumir', exampleTab: 'profesional', vars: {} };

  // Referencias DOM en caché (evita consultas repetidas)
  const dom = {
    langSelect: document.getElementById('langSelect'),
    themeToggle: document.getElementById('themeToggle'),
    heroTitle: document.getElementById('heroTitle'),
    inputText: document.getElementById('inputText'),
    inputStats: document.getElementById('inputStats'),
    varsBox: document.getElementById('varsBox'),
    varsGrid: document.getElementById('varsGrid'),
    clearBtn: document.getElementById('clearBtn'),
    optNoHallucinate: document.getElementById('optNoHallucinate'),
    optDirect: document.getElementById('optDirect'),
    optSteps: document.getElementById('optSteps'),
    optTableList: document.getElementById('optTableList'),
    savePromptBtn: document.getElementById('savePromptBtn'),
    downloadMdBtn: document.getElementById('downloadMdBtn'),
    copyBtn: document.getElementById('copyBtn'),
    copyBtnText: document.getElementById('copyBtnText'),
    tabPrompt: document.getElementById('tabPrompt'),
    tabChanges: document.getElementById('tabChanges'),
    tabSaved: document.getElementById('tabSaved'),
    viewPrompt: document.getElementById('viewPrompt'),
    viewChanges: document.getElementById('viewChanges'),
    viewSaved: document.getElementById('viewSaved'),
    outputText: document.getElementById('outputText'),
    metricReduction: document.getElementById('metricReduction'),
    metricTokens: document.getElementById('metricTokens'),
    metricStatus: document.getElementById('metricStatus'),
    changesBadge: document.getElementById('changesBadge'),
    changesContent: document.getElementById('changesContent'),
    savedBadge: document.getElementById('savedBadge'),
    savedList: document.getElementById('savedList'),
    exportJsonBtn: document.getElementById('exportJsonBtn'),
    importJsonInput: document.getElementById('importJsonInput'),
    exTabPro: document.getElementById('exTabPro'),
    exTabStu: document.getElementById('exTabStu'),
    examplesGrid: document.getElementById('examplesGrid'),
    toast: document.getElementById('toast'),
    toastMsg: document.getElementById('toastMsg'),
    profileBtns: document.querySelectorAll('.profile-btn'),
    intentBtns: document.querySelectorAll('.intent-btn'),
    i18nEls: document.querySelectorAll('[data-i18n]')
  };

  // Utilidades
  const t = (key) => I18N[state.lang]?.[key] ?? I18N.es[key] ?? key;
  const countWords = (txt) => {
    const trimmed = txt.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  };
  const estimateTokens = (txt) => {
    const trimmed = txt.trim();
    return trimmed ? Math.round((Math.ceil(trimmed.length / 4) + Math.ceil(countWords(trimmed) / 0.75)) / 2) : 0;
  };
  const escapeHTML = (str) => String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  let toastTimer = null;
  const showToast = (msg) => {
    dom.toastMsg.textContent = msg;
    dom.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.add('hidden'), 2400);
  };

  const triggerDownload = (content, filename, mime) => {
    const url = URL.createObjectURL(new Blob([content], { type: mime }));
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Storage seguro
  const storage = {
    get(key, fallback = null) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : v; }
      catch { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem(key, val); } catch {}
    }
  };

  const getSavedPrompts = () => {
    try {
      const parsed = JSON.parse(storage.get(STORAGE_KEY, '[]'));
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  };

  const setSavedPrompts = (list) => {
    storage.set(STORAGE_KEY, JSON.stringify(list));
    renderSavedPrompts();
  };

  // Limpieza y generación
  const cleanNaturalText = (raw) => {
    let cleaned = raw.trim();
    const removedSet = new Set();
    for (const regex of I18N[state.lang].fillerPhrases) {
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
    cleaned = cleaned.replace(/\s+/g, ' ').replace(/\s+([,.;:?!])/g, '$1').replace(/^[,.;:\s]+/, '').replace(/[¿?]+$/, '').trim();
    if (cleaned) cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    return { cleaned, removedItems: Array.from(removedSet) };
  };

  const syncVariablesUI = () => {
    const matches = dom.inputText.value.match(/\[([^\[\]]+)\]/g) || [];
    const uniqueVars = [...new Set(matches.map((m) => m.slice(1, -1).trim()).filter(Boolean))];
    if (!uniqueVars.length) {
      dom.varsBox.classList.add('hidden');
      dom.varsGrid.innerHTML = '';
      return;
    }
    dom.varsBox.classList.remove('hidden');
    dom.varsGrid.innerHTML = uniqueVars.map((name, i) => `
      <div class="var-field">
        <label for="var_${i}">[${escapeHTML(name)}]</label>
        <input id="var_${i}" type="text" data-var="${escapeHTML(name)}" value="${escapeHTML(state.vars[name] || '')}" placeholder="${escapeHTML(name)}..." />
      </div>
    `).join('');
  };

  const generateOptimizedPrompt = () => {
    const raw = dom.inputText.value;
    const rawWords = countWords(raw);
    const rawTokens = estimateTokens(raw);
    dom.inputStats.textContent = `${rawWords} ${rawWords === 1 ? t('wordSing') : t('wordPlur')} · ~${rawTokens} ${t('estTokens')}`;

    if (!raw.trim()) {
      dom.outputText.textContent = t('emptyOutput');
      dom.metricReduction.textContent = '0%';
      dom.metricTokens.textContent = `0 ${t('wordPlur')} · ~0 tokens`;
      dom.metricStatus.textContent = t('statusWaiting');
      dom.changesBadge.textContent = '0';
      dom.changesContent.innerHTML = `<p class="empty-changes">${escapeHTML(t('emptyChanges'))}</p>`;
      return;
    }

    let { cleaned, removedItems } = cleanNaturalText(raw);
    for (const [name, val] of Object.entries(state.vars)) {
      if (val && val.trim()) {
        cleaned = cleaned.replace(new RegExp(`\\[${escapeRegex(name)}\\]`, 'g'), val.trim());
      }
    }

    const cleanedWords = countWords(cleaned);
    const reductionPct = rawWords > 0 ? Math.max(0, Math.round(((rawWords - cleanedWords) / rawWords) * 100)) : 0;

    const rules = [];
    const addedImprovements = [];
    if (dom.optNoHallucinate.checked) { rules.push(t('ruleNoHall')); addedImprovements.push(t('impNoHall')); }
    if (dom.optDirect.checked) { rules.push(t('ruleDirect')); addedImprovements.push(t('impDirect')); }
    if (dom.optSteps.checked) { rules.push(t('ruleSteps')); addedImprovements.push(t('impSteps')); }
    if (!rules.length) rules.push(t('ruleFallback'));

    let formatText = t('fmtDefault');
    if (dom.optTableList.checked) {
      if (state.intent === 'analizar') { formatText = t('fmtTable'); addedImprovements.push(t('impTable')); }
      else { formatText = t('fmtList'); addedImprovements.push(t('impList')); }
    }

    const finalPrompt = [
      `${t('blockRole')}:\n${I18N[state.lang].roles[state.profile]}`,
      `${t('blockGoal')}:\n${I18N[state.lang].intents[state.intent]}`,
      `${t('blockContext')}:\n${cleaned || raw.trim()}`,
      `${t('blockRules')}:\n${rules.join('\n')}`,
      `${t('blockFormat')}:\n${formatText}`
    ].join('\n\n');

    dom.outputText.textContent = finalPrompt;
    const finalWords = countWords(finalPrompt);
    dom.metricReduction.textContent = `${reductionPct}%`;
    dom.metricTokens.textContent = `${finalWords} ${finalWords === 1 ? t('wordSing') : t('wordPlur')} · ~${estimateTokens(finalPrompt)} tokens`;
    dom.metricStatus.textContent = cleanedWords < 6 ? t('statusBrief') : (reductionPct >= 15 ? t('statusClean') : t('statusReady'));

    dom.changesBadge.textContent = String(removedItems.length + addedImprovements.length + 1);
    let html = `<div class="change-box indigo"><p class="change-box-title">${t('ch1Title')}</p><p>${t('ch1Desc')}</p></div>`;
    html += removedItems.length
      ? `<div class="change-box"><p class="change-box-title">${t('ch2Title')} (${removedItems.length})</p><div class="pills-wrap">${removedItems.map((i) => `<span class="pill-removed">${escapeHTML(i)}</span>`).join('')}</div><p style="margin-top:0.5rem;">${t('ch2Desc')}</p></div>`
      : `<div class="change-box"><p class="change-box-title">${t('ch2CleanTitle')}</p><p>${t('ch2CleanDesc')}</p></div>`;
    if (addedImprovements.length) {
      html += `<div class="change-box emerald"><p class="change-box-title">${t('ch3Title')}</p><ul>${addedImprovements.map((i) => `<li>${escapeHTML(i)}</li>`).join('')}</ul></div>`;
    }
    dom.changesContent.innerHTML = html;
  };

  // Renderizados con delegación de eventos
  const renderSavedPrompts = () => {
    const list = getSavedPrompts();
    dom.savedBadge.textContent = String(list.length);
    if (!list.length) {
      dom.savedList.innerHTML = `<p class="empty-changes">${escapeHTML(t('emptySaved'))}</p>`;
      return;
    }
    dom.savedList.innerHTML = list.map((item, idx) => `
      <div class="saved-item">
        <div class="saved-item-top">
          <span class="saved-item-title">${escapeHTML(item.title)}</span>
          <span class="saved-item-meta">${escapeHTML(item.profile)} · ${escapeHTML(item.intent)}</span>
        </div>
        <div class="saved-item-meta">${escapeHTML(item.date)}</div>
        <div class="saved-item-actions">
          <button type="button" class="btn-outline-sm" data-load="${idx}">${escapeHTML(t('loadBtn'))}</button>
          <button type="button" class="btn-outline-sm btn-danger" data-del="${idx}">${escapeHTML(t('deleteBtn'))}</button>
        </div>
      </div>
    `).join('');
  };

  const renderExamples = () => {
    const list = I18N[state.lang].examples[state.exampleTab];
    dom.examplesGrid.innerHTML = list.map((ex, idx) => `
      <button type="button" data-idx="${idx}" class="example-card">
        <div class="example-card-top">
          <span class="example-title">${escapeHTML(ex.title)}</span>
          <span class="example-tag">${escapeHTML(ex.tag)}</span>
        </div>
        <p class="example-text">${escapeHTML(ex.text)}</p>
      </button>
    `).join('');
  };

  const setProfile = (p) => {
    state.profile = p;
    dom.profileBtns.forEach((b) => {
      const active = b.dataset.profile === p;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.classList.toggle('active', active);
    });
  };

  const setIntent = (i) => {
    state.intent = i;
    dom.intentBtns.forEach((b) => {
      const active = b.dataset.intent === i;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.classList.toggle('active', active);
    });
  };

  const switchRightTab = (activeBtn, activeView) => {
    [dom.tabPrompt, dom.tabChanges, dom.tabSaved].forEach((b) => {
      const isAct = b === activeBtn;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    [dom.viewPrompt, dom.viewChanges, dom.viewSaved].forEach((v) => v.classList.toggle('hidden', v !== activeView));
  };

  const applyLanguage = (lang) => {
    state.lang = I18N[lang] ? lang : 'es';
    document.documentElement.lang = state.lang;
    document.title = t('pageTitle');
    dom.langSelect.value = state.lang;
    dom.heroTitle.innerHTML = t('heroTitleHTML');
    dom.inputText.placeholder = t('placeholder');
    dom.copyBtnText.textContent = t('copyBtn');
    dom.i18nEls.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
    });
    storage.set(LANG_KEY, state.lang);
    renderExamples();
    renderSavedPrompts();
    generateOptimizedPrompt();
  };

  // Listeners (delegados y agrupados)
  dom.profileBtns.forEach((b) => b.addEventListener('click', () => { setProfile(b.dataset.profile); generateOptimizedPrompt(); }));
  dom.intentBtns.forEach((b) => b.addEventListener('click', () => { setIntent(b.dataset.intent); generateOptimizedPrompt(); }));
  dom.langSelect.addEventListener('change', (e) => applyLanguage(e.target.value));

  dom.inputText.addEventListener('input', () => { syncVariablesUI(); generateOptimizedPrompt(); });
  dom.varsGrid.addEventListener('input', (e) => {
    if (e.target.matches('input[data-var]')) {
      state.vars[e.target.dataset.var] = e.target.value;
      generateOptimizedPrompt();
    }
  });

  [dom.optNoHallucinate, dom.optDirect, dom.optSteps, dom.optTableList].forEach((el) => el.addEventListener('change', generateOptimizedPrompt));
  dom.clearBtn.addEventListener('click', () => {
    dom.inputText.value = '';
    state.vars = {};
    syncVariablesUI();
    generateOptimizedPrompt();
    dom.inputText.focus();
  });

  dom.copyBtn.addEventListener('click', () => {
    if (!dom.inputText.value.trim()) return showToast(t('toastWriteFirst'));
    const onOk = () => {
      dom.copyBtnText.textContent = t('copiedBtn');
      showToast(t('toastCopied'));
      setTimeout(() => { dom.copyBtnText.textContent = t('copyBtn'); }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(dom.outputText.textContent).then(onOk).catch(() => showToast(t('toastCopyFail')));
    } else {
      const ta = document.createElement('textarea');
      ta.value = dom.outputText.textContent;
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); onOk(); } catch { showToast(t('toastCopyFail')); }
      document.body.removeChild(ta);
    }
  });

  dom.savePromptBtn.addEventListener('click', () => {
    const raw = dom.inputText.value.trim();
    if (!raw) return showToast(t('toastWriteFirst'));
    const list = getSavedPrompts();
    list.unshift({
      id: Date.now(),
      title: raw.slice(0, 42) + (raw.length > 42 ? '...' : ''),
      raw,
      profile: state.profile,
      intent: state.intent,
      date: new Date().toLocaleDateString()
    });
    setSavedPrompts(list.slice(0, 50));
    showToast(t('toastSaved'));
  });

  dom.downloadMdBtn.addEventListener('click', () => {
    if (!dom.inputText.value.trim()) return showToast(t('toastWriteFirst'));
    triggerDownload(dom.outputText.textContent, `promptclaro-${Date.now()}.md`, 'text/markdown;charset=utf-8');
    showToast(t('toastDownloaded'));
  });

  dom.exportJsonBtn.addEventListener('click', () => {
    const list = getSavedPrompts();
    if (!list.length) return showToast(t('toastEmptyExport'));
    triggerDownload(JSON.stringify(list, null, 2), 'promptclaro-biblioteca.json', 'application/json');
    showToast(t('toastExported'));
  });

  dom.importJsonInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (Array.isArray(imported)) {
          setSavedPrompts([...imported, ...getSavedPrompts()].slice(0, 100));
          showToast(`+${imported.length} prompts`);
        }
      } catch { showToast(t('toastInvalidJson')); }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  dom.savedList.addEventListener('click', (e) => {
    const loadBtn = e.target.closest('[data-load]');
    const delBtn = e.target.closest('[data-del]');
    if (loadBtn) {
      const item = getSavedPrompts()[Number(loadBtn.dataset.load)];
      if (item) {
        setProfile(item.profile);
        setIntent(item.intent);
        dom.inputText.value = item.raw;
        syncVariablesUI();
        generateOptimizedPrompt();
        showToast(t('toastLoaded'));
      }
    } else if (delBtn) {
      const idx = Number(delBtn.dataset.del);
      setSavedPrompts(getSavedPrompts().filter((_, i) => i !== idx));
      showToast(t('toastDeleted'));
    }
  });

  dom.examplesGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.example-card');
    if (!card) return;
    const ex = I18N[state.lang].examples[state.exampleTab][Number(card.dataset.idx)];
    if (!ex) return;
    setProfile(state.exampleTab);
    setIntent(ex.intent);
    dom.inputText.value = ex.text;
    syncVariablesUI();
    generateOptimizedPrompt();
    showToast(t('toastLoaded'));
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  dom.tabPrompt.addEventListener('click', () => switchRightTab(dom.tabPrompt, dom.viewPrompt));
  dom.tabChanges.addEventListener('click', () => switchRightTab(dom.tabChanges, dom.viewChanges));
  dom.tabSaved.addEventListener('click', () => { renderSavedPrompts(); switchRightTab(dom.tabSaved, dom.viewSaved); });

  dom.exTabPro.addEventListener('click', () => {
    state.exampleTab = 'profesional';
    dom.exTabPro.classList.add('active');
    dom.exTabStu.classList.remove('active');
    renderExamples();
  });
  dom.exTabStu.addEventListener('click', () => {
    state.exampleTab = 'estudiantil';
    dom.exTabStu.classList.add('active');
    dom.exTabPro.classList.remove('active');
    renderExamples();
  });

  dom.themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    storage.set(THEME_KEY, isDark ? 'dark' : 'light');
  });

  // Inicialización
  if (storage.get(THEME_KEY) === 'dark') {
    document.documentElement.classList.add('dark');
  }
  const savedLang = storage.get(LANG_KEY);
  const initialLang = (savedLang && I18N[savedLang]) ? savedLang : (navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es');
  applyLanguage(initialLang);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
// =========================================================================
  // ACCESIBILIDAD AVANZADA (ARIA-LIVE + TECLADO) Y ANIMACIONES
  // =========================================================================
  // Garantiza que el toast sea anunciado por lectores de pantalla
  if (dom.toast) {
    dom.toast.setAttribute('role', 'status');
    dom.toast.setAttribute('aria-live', 'polite');
    dom.toast.setAttribute('aria-atomic', 'true');
  }

  // Navegación por teclado (flechas izquierda/derecha) en las pestañas
  const rightTabs = [dom.tabPrompt, dom.tabChanges, dom.tabSaved].filter(Boolean);
  rightTabs.forEach((tab, idx) => {
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const nextTab = rightTabs[(idx + dir + rightTabs.length) % rightTabs.length];
        nextTab.focus();
        nextTab.click();
      }
    });
  });

  // Revelado progresivo al hacer scroll con ligero escalonamiento
  const revealTargets = document.querySelectorAll('.card, .step-card, .demo-bar, .examples-wrap');
  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 55}ms`;
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // Pulso visual violeta-magenta en el cuadro de salida al actualizar
  const pulseOutput = () => {
    dom.outputText.classList.remove('flash');
    void dom.outputText.offsetWidth;
    dom.outputText.classList.add('flash');
  };

  dom.inputText.addEventListener('input', pulseOutput);
  dom.profileBtns.forEach((b) => b.addEventListener('click', pulseOutput));
  dom.intentBtns.forEach((b) => b.addEventListener('click', pulseOutput));
  [dom.optNoHallucinate, dom.optDirect, dom.optSteps, dom.optTableList].forEach((el) => {
    el.addEventListener('change', pulseOutput);
  });
})();
})();

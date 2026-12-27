export type Lang = 'es' | 'en' | 'pt' | 'fr' | 'ca';
export type Profile = 'general' | 'estudiantil' | 'profesional';
export type Intent = 'auto' | 'resumir' | 'explicar' | 'redactar' | 'analizar' | 'ideas';

export interface SavedPrompt {
  id: number;
  title: string;
  raw: string;
  exclusions?: string;
  profile: Profile;
  intent: Intent;
  date: string;
}

export interface QualityReport {
  score: number;
  label: string;
  tips: string[];
}

export const STORAGE_KEY = 'promptclaro_saved_v1';
export const LANG_KEY = 'promptclaro_lang';
export const VALID_PROFILES = new Set<Profile>(['general', 'estudiantil', 'profesional']);
export const VALID_INTENTS = new Set<Intent>(['auto', 'resumir', 'explicar', 'redactar', 'analizar', 'ideas']);

export const I18N: Record<Lang, any> = {
  es: {
    demoKicker: 'Generador local · 100% en tu navegador',
    demoTitle: 'Crea tu prompt claro',
    demoDesc: 'Escribe tu petición en bruto o carga un ejemplo para ver el resultado al instante.',
    profileLabel: 'Perfil',
    profGeneral: 'General',
    profStudent: 'Estudiantil',
    profPro: 'Profesional',
    panel1Title: 'Tu petición',
    clearBtn: 'Limpiar',
    inputAria: 'Escribe lo que quieres pedirle a la IA',
    placeholder: 'Ej: Hola, ¿me podrías ayudar por favor a resumir estos apuntes de [tema] en 5 puntos? Gracias...',
    autoUpdate: 'Actualización en vivo',
    varsTitle: 'Variables detectadas',
    exclusionsLabel: 'Exclusiones (¿Qué debe evitar la IA?)',
    exclusionsPlaceholder: 'Ej: tecnicismos, introducciones largas, emojis...',
    exclusionChips: ['Sin tecnicismos', 'Sin introducciones', 'Sin listas', 'No inventar datos'],
    intentLabel: '¿Qué necesitas?',
    intAuto: '✨ Auto',
    intSummarize: 'Resumir',
    intExplain: 'Explicar paso a paso',
    intDraft: 'Redactar',
    intAnalyze: 'Analizar / Comparar',
    intIdeas: 'Ideas',
    optsLabel: 'Reglas de precisión',
    opt1Title: 'Anti-alucinación',
    opt1Desc: 'Admite si no sabe algo; separa hechos y supuestos.',
    opt2Title: 'Cero relleno',
    opt2Desc: 'Sin saludos, intros largas ni despedidas.',
    opt3Title: 'Pasos claros',
    opt3Desc: 'Divide la respuesta en orden lógico.',
    opt4Title: 'Tabla o lista',
    opt4Desc: 'Más fácil de leer de un vistazo.',
    panel2Title: 'Salida optimizada',
    saveBtn: 'Guardar',
    downloadBtn: '.md',
    copyBtn: 'Copiar prompt',
    copiedBtn: '¡Copiado!',
    loadBtn: 'Cargar',
    deleteBtn: 'Borrar',
    searchSavedPlaceholder: 'Buscar en tus prompts guardados...',
    clearAllSavedBtn: 'Vaciar todo',
    tabPrompt: 'Terminal',
    tabChanges: 'Mejoras',
    tabSaved: 'Guardados',
    savedHint: 'Almacenado solo en este navegador',
    exportBtn: 'Exportar JSON',
    importBtn: 'Importar JSON',
    mReduction: 'Relleno quitado',
    mFinal: 'Tokens (est.)',
    mStatus: 'Estado',
    metricNote: '* Cálculo aproximado (1 token ≈ 0,75 palabras; puede variar según el modelo). Atajo: Ctrl + Enter.',
    tokenTooltip: 'Estimación aproximada; el conteo exacto depende del tokenizador de cada IA.',
    exTitle: 'Ejemplos rápidos',
    exDesc: 'Pulsa cualquiera para probarlo ahora mismo.',
    exTabPro: 'Profesional',
    exTabStu: 'Estudiantil',
    wordSing: 'palabra',
    wordPlur: 'palabras',
    estTokens: 'tokens (est.)',
    emptyOutput: '// Escribe una petición a la izquierda o pulsa un ejemplo abajo para generar tu prompt aquí.',
    emptyChanges: 'Escribe algo o carga un ejemplo para ver qué muletillas iniciales/finales se limpiaron.',
    emptySaved: 'Aún no tienes prompts guardados. Pulsa "Guardar" para crear tu biblioteca.',
    noSearchResults: 'No hay prompts guardados que coincidan con tu búsqueda.',
    statusWaiting: 'Esperando',
    statusBrief: 'Muy breve',
    statusClean: 'Optimizado',
    statusReady: 'Listo',
    toastLoaded: 'Ejemplo cargado',
    toastCopied: '¡Prompt copiado al portapapeles!',
    toastWriteFirst: 'Escribe una petición primero',
    toastCopyBlocked: 'Permiso denegado por el navegador. Usa Ctrl+C en la terminal.',
    toastSaved: 'Guardado en tu biblioteca local',
    toastAlreadySaved: 'Este prompt ya estaba guardado (actualizado)',
    toastDownloaded: 'Descargado como .md',
    toastDeleted: 'Prompt eliminado',
    toastClearedAll: 'Biblioteca vaciada',
    toastExported: 'Biblioteca exportada en JSON',
    toastEmptyExport: 'No hay prompts para exportar',
    toastFileTooLarge: 'El archivo supera el límite permitido (1 MB)',
    toastInvalidJson: 'Archivo JSON inválido o sin prompts válidos',
    toastCleared: 'Campos limpiados',
    blockRole: 'ROL',
    blockGoal: 'OBJETIVO',
    blockContext: 'CONTEXTO / PETICIÓN',
    blockRules: 'REGLAS',
    blockFormat: 'FORMATO DE SALIDA',
    ruleNoHall: '- No inventes datos, cifras ni fuentes. Separa claramente los hechos confirmados de los supuestos. Si falta información, dilo.',
    impNoHall: 'Regla anti-alucinación y separación de hechos/supuestos.',
    ruleDirect: '- Cero relleno: omite saludos, introducciones largas y despedidas.',
    impDirect: 'Regla de cero relleno (ahorra tokens y lectura).',
    ruleSteps: '- Explica la respuesta en pasos claros y numerados.',
    impSteps: 'Estructura paso a paso.',
    ruleFallback: '- Responde con claridad y precisión en español.',
    fmtDefault: 'Párrafos cortos y claros, usando negritas solo para lo esencial.',
    fmtTable: 'Presenta una tabla comparativa breve y una conclusión en 2-3 puntos.',
    impTable: 'Formato de tabla comparativa.',
    fmtList: 'Lista con viñetas claras y directas.',
    impList: 'Formato de lista escaneable.',
    ch1Title: '1. Estructura en bloques claros',
    ch1Desc: 'Separar Rol, Objetivo, Referencia, Reglas y Formato evita respuestas ambiguas.',
    ch2Title: '2. Cortesías iniciales/finales retiradas',
    ch2Desc: 'Se limpiaron únicamente los extremos para conservar intacto el contenido central.',
    ch2CleanTitle: '2. Contenido central intacto',
    ch2CleanDesc: 'No se detectaron saludos ni despedidas innecesarias en los extremos.',
    ch3Title: '3. Reglas y restricciones activadas',
    roles: {
      general: 'Eres un asistente claro, práctico y directo que explica en español sencillo.',
      estudiantil: 'Eres un tutor académico claro. Adaptas explicaciones para estudiar mejor con ejemplos concretos.',
      profesional: 'Eres un consultor profesional orientado a resultados. Redactas con precisión y tono laboral.',
    },
    intents: {
      resumir: 'Resumir y extraer las ideas principales sin perder datos clave.',
      explicar: 'Explicar el tema de forma clara y ordenada paso a paso.',
      redactar: 'Redactar un texto o correo claro, natural y listo para enviar.',
      analizar: 'Analizar, comparar puntos clave y destacar ventajas, riesgos o conclusiones.',
      ideas: 'Proponer ideas prácticas, concretas y aplicables.',
    },
    // Ancladas estrictamente al inicio (^) o al final ($) para no borrar contenido útil
    fillerPhrases: [
      /^\s*(hola|buenos días|buenas tardes|buenas noches|qué tal|hey|saludos|oye|disculpa|perdona)[,!.\s]*/i,
      /^\s*(por favor|porfa|si no es mucha molestia|si eres tan amable|si puedes)[,!\s]*/i,
      /^\s*(me podrías ayudar a|podrías ayudarme a|me puedes ayudar a|quisiera que me ayudaras a|necesito que por favor me ayudes a|¿me podrías|¿podrías|me gustaría que|necesitaría que)\s+/i,
      /^\s*(disculpa la molestia|perdona que te moleste|perdón por molestar)[,!.\s]*/i,
      /[,!.\s]*(muchas gracias de antemano|gracias de antemano|mil gracias|muchas gracias|gracias|por favor|un saludo|saludos cordiales)[.!?\s]*$/i,
    ],
    examples: {
      profesional: [
        {
          title: 'Correo a cliente',
          tag: 'Redacción',
          intent: 'redactar',
          text: 'Hola buenas tardes, ¿me podrías ayudar por favor a escribir un correo para [cliente] porque se va a retrasar la entrega [días] por un problema con el proveedor? Gracias de antemano.',
          exclusions: 'excusas innecesarias, tecnicismos',
        },
        {
          title: 'Acta de reunión',
          tag: 'Resumen',
          intent: 'resumir',
          text: 'Hola, por favor resume estas notas de reunión en 5 puntos clave, acuerdos y responsables antes del viernes:\n\n[notas]',
          exclusions: 'introducciones largas',
        },
        {
          title: 'Comparar presupuestos',
          tag: 'Análisis',
          intent: 'analizar',
          text: '¿Podrías ayudarme a comparar dos presupuestos web? Uno barato en 2 meses, otro más caro con soporte en 3 semanas. Gracias.',
          exclusions: '',
        },
        {
          title: 'Captar clientes',
          tag: 'Ideas',
          intent: 'ideas',
          text: 'Buenos días, necesito ideas para conseguir clientes para mi negocio de [sector] sin gastar mucho en publicidad.',
          exclusions: 'anuncios pagados',
        },
      ],
      estudiantil: [
        {
          title: 'Resumen de apuntes',
          tag: 'Resumen',
          intent: 'resumir',
          text: 'Hola, resúmeme estos apuntes para mi examen de mañana:\n\n[apuntes]',
          exclusions: 'datos fuera del texto',
        },
        {
          title: 'Tema difícil',
          tag: 'Explicación',
          intent: 'explicar',
          text: 'Buenas, disculpa la molestia, explícame qué es [tema] para principiantes en 3 líneas.',
          exclusions: 'tecnicismos, fórmulas complejas',
        },
        {
          title: 'Test de examen',
          tag: 'Práctica',
          intent: 'ideas',
          text: 'Hola, hazme 5 preguntas tipo test con respuestas explicadas para practicar [asignatura]. Gracias.',
          exclusions: '',
        },
        {
          title: 'Revisar redacción',
          tag: 'Análisis',
          intent: 'analizar',
          text: 'Revisa si este párrafo se entiende bien o es repetitivo sin cambiar mi idea:\n\n[texto]',
          exclusions: 'reescribir todo desde cero',
        },
      ],
    },
  },
  en: {
    demoKicker: 'Local engine · 100% in your browser',
    demoTitle: 'Build your clear prompt',
    demoDesc: 'Type your raw request or load an example to see the result instantly.',
    profileLabel: 'Profile',
    profGeneral: 'General',
    profStudent: 'Student',
    profPro: 'Professional',
    panel1Title: 'Your request',
    clearBtn: 'Clear',
    inputAria: 'Write what you want to ask the AI',
    placeholder: 'Ex: Hi, could you please help me summarize these notes about [topic] in 3 lines? Thanks...',
    autoUpdate: 'Live updates',
    varsTitle: 'Detected variables',
    exclusionsLabel: 'Exclusions (What should the AI avoid?)',
    exclusionsPlaceholder: 'Ex: jargon, long intros, emojis...',
    exclusionChips: ['No jargon', 'No intros', 'No bullet lists', 'Do not invent facts'],
    intentLabel: 'What do you need?',
    intAuto: '✨ Auto',
    intSummarize: 'Summarize',
    intExplain: 'Step by step',
    intDraft: 'Draft',
    intAnalyze: 'Analyze / Compare',
    intIdeas: 'Ideas',
    optsLabel: 'Precision rules',
    opt1Title: 'Anti-hallucination',
    opt1Desc: 'Admits unknowns; separates facts & assumptions.',
    opt2Title: 'Zero fluff',
    opt2Desc: 'No greetings, long intros, or sign-offs.',
    opt3Title: 'Clear steps',
    opt3Desc: 'Breaks answer into logical order.',
    opt4Title: 'Table or list',
    opt4Desc: 'Easier to scan at a glance.',
    panel2Title: 'Optimized output',
    saveBtn: 'Save',
    downloadBtn: '.md',
    copyBtn: 'Copy prompt',
    copiedBtn: 'Copied!',
    loadBtn: 'Load',
    deleteBtn: 'Delete',
    searchSavedPlaceholder: 'Search saved prompts...',
    clearAllSavedBtn: 'Clear all',
    tabPrompt: 'Terminal',
    tabChanges: 'Changes',
    tabSaved: 'Saved',
    savedHint: 'Stored locally in this browser only',
    exportBtn: 'Export JSON',
    importBtn: 'Import JSON',
    mReduction: 'Fluff removed',
    mFinal: 'Tokens (est.)',
    mStatus: 'Status',
    metricNote: '* Rough estimate (1 token ≈ 0.75 words; varies by model). Shortcut: Ctrl + Enter.',
    tokenTooltip: 'Approximate estimate; exact count depends on each AI tokenizer.',
    exTitle: 'Quick examples',
    exDesc: 'Click any card to test it right now.',
    exTabPro: 'Professional',
    exTabStu: 'Student',
    wordSing: 'word',
    wordPlur: 'words',
    estTokens: 'tokens (est.)',
    emptyOutput: '// Type a request on the left or click an example below to generate your prompt here.',
    emptyChanges: 'Type something or pick an example to see removed edge filler and active rules.',
    emptySaved: 'No saved prompts yet. Click "Save" to build your library.',
    noSearchResults: 'No saved prompts match your search.',
    statusWaiting: 'Waiting',
    statusBrief: 'Very brief',
    statusClean: 'Optimized',
    statusReady: 'Ready',
    toastLoaded: 'Example loaded',
    toastCopied: 'Prompt copied to clipboard!',
    toastWriteFirst: 'Type a request first',
    toastCopyBlocked: 'Clipboard blocked by browser. Press Ctrl+C in the terminal.',
    toastSaved: 'Saved to local library',
    toastAlreadySaved: 'Prompt already saved (updated)',
    toastDownloaded: 'Downloaded as .md',
    toastDeleted: 'Prompt deleted',
    toastClearedAll: 'Library cleared',
    toastExported: 'Exported as JSON',
    toastEmptyExport: 'No prompts to export',
    toastFileTooLarge: 'File exceeds maximum size (1 MB)',
    toastInvalidJson: 'Invalid JSON file or no valid prompts found',
    toastCleared: 'Fields cleared',
    blockRole: 'ROLE',
    blockGoal: 'GOAL',
    blockContext: 'CONTEXT / REQUEST',
    blockRules: 'RULES',
    blockFormat: 'OUTPUT FORMAT',
    ruleNoHall: '- Do not invent facts, numbers, or sources. Separate confirmed facts from assumptions. If info is missing, state it.',
    impNoHall: 'Anti-hallucination and fact/assumption separation rule.',
    ruleDirect: '- Zero fluff: omit greetings, long intros, and sign-offs.',
    impDirect: 'Zero-fluff rule (saves tokens and reading time).',
    ruleSteps: '- Explain the answer in clear, numbered steps.',
    impSteps: 'Step-by-step structure.',
    ruleFallback: '- Respond clearly and accurately in English.',
    fmtDefault: 'Short, clear paragraphs using bold only for essentials.',
    fmtTable: 'Present a brief comparison table and a 2-3 bullet conclusion.',
    impTable: 'Comparison table format.',
    fmtList: 'Clear, direct bulleted list.',
    impList: 'Scannable list format.',
    ch1Title: '1. Structured in clear blocks',
    ch1Desc: 'Separating Role, Goal, Reference, Rules, and Format avoids vague answers.',
    ch2Title: '2. Edge filler removed',
    ch2Desc: 'Only leading/trailing pleasantries were removed so core content stays intact.',
    ch2CleanTitle: '2. Core content intact',
    ch2CleanDesc: 'No unnecessary leading or trailing filler found.',
    ch3Title: '3. Active rules & constraints',
    roles: {
      general: 'You are a clear, practical, and direct assistant explaining in plain English.',
      estudiantil: 'You are a clear academic tutor. Adapt explanations for studying with concrete examples.',
      profesional: 'You are a results-oriented professional consultant. Write precisely in a business tone.',
    },
    intents: {
      resumir: 'Summarize and extract main ideas without losing key details.',
      explicar: 'Explain the topic clearly step by step.',
      redactar: 'Draft a clear, natural text or email ready to send.',
      analizar: 'Analyze, compare key points, and highlight pros, risks, or conclusions.',
      ideas: 'Propose practical, concrete, actionable ideas.',
    },
    fillerPhrases: [
      /^\s*(hi|hello|hey|good morning|good afternoon|good evening|greetings)[,!.\s]*/i,
      /^\s*(please|if you don't mind|if possible)[,!\s]*/i,
      /^\s*(could you please help me|can you please help me|could you help me|can you help me|would you mind helping me|i would like you to|i need you to please)\s+/i,
      /^\s*(sorry to bother you|excuse me for bothering)[,!.\s]*/i,
      /[,!.\s]*(thanks in advance|thank you so much|thank you|thanks|many thanks|please|best regards)[.!?\s]*$/i,
    ],
    examples: {
      profesional: [
        {
          title: 'Client email',
          tag: 'Draft',
          intent: 'redactar',
          text: 'Hi, could you please help me write an email to [client] because delivery is delayed by [days] due to a supplier issue? Thanks in advance.',
          exclusions: 'unnecessary excuses, jargon',
        },
        {
          title: 'Meeting summary',
          tag: 'Summary',
          intent: 'resumir',
          text: 'Hello, please summarize these meeting notes into 5 bullet points, decisions, and owners before Friday:\n\n[notes]',
          exclusions: 'long intros',
        },
        {
          title: 'Compare quotes',
          tag: 'Analysis',
          intent: 'analizar',
          text: 'Could you help me compare two website quotes? One cheap in 2 months, one pricier with support in 3 weeks. Thanks.',
          exclusions: '',
        },
        {
          title: 'Get clients',
          tag: 'Ideas',
          intent: 'ideas',
          text: 'Good morning, I need ideas to get clients for my [industry] business with low ad budget.',
          exclusions: 'paid ads',
        },
      ],
      estudiantil: [
        {
          title: 'Class notes',
          tag: 'Summary',
          intent: 'resumir',
          text: 'Hi! Please summarize these notes for my exam tomorrow:\n\n[notes]',
          exclusions: 'external facts',
        },
        {
          title: 'Hard topic',
          tag: 'Explain',
          intent: 'explicar',
          text: 'Hey, sorry to bother you, explain [topic] for beginners in 3 lines.',
          exclusions: 'jargon, complex formulas',
        },
        {
          title: 'Practice quiz',
          tag: 'Practice',
          intent: 'ideas',
          text: 'Hi, make 5 multiple-choice questions with explained answers for my [subject] exam. Thank you.',
          exclusions: '',
        },
        {
          title: 'Review paragraph',
          tag: 'Analysis',
          intent: 'analizar',
          text: 'Review if this paragraph is clear or repetitive without changing my idea:\n\n[text]',
          exclusions: 'rewriting from scratch',
        },
      ],
    },
  },
  pt: {
    demoKicker: 'Motor local · 100% no seu navegador',
    demoTitle: 'Crie seu prompt claro',
    demoDesc: 'Escreva seu pedido ou carregue um exemplo para ver o resultado na hora.',
    profileLabel: 'Perfil',
    profGeneral: 'Geral',
    profStudent: 'Estudante',
    profPro: 'Profissional',
    panel1Title: 'Seu pedido',
    clearBtn: 'Limpiar',
    inputAria: 'Escreva o que deseja pedir à IA',
    placeholder: 'Ex: Olá, poderia me ajudar por favor a resumir estas notas sobre [tema]? Obrigado...',
    autoUpdate: 'Atualização ao vivo',
    varsTitle: 'Variáveis detectadas',
    exclusionsLabel: 'Exclusões (O que a IA deve evitar?)',
    exclusionsPlaceholder: 'Ex: jargões, introduções longas, emojis...',
    exclusionChips: ['Sem jargões', 'Sem introduções', 'Sem listas', 'Não inventar dados'],
    intentLabel: 'O que você precisa?',
    intAuto: '✨ Auto',
    intSummarize: 'Resumir',
    intExplain: 'Passo a passo',
    intDraft: 'Redigir',
    intAnalyze: 'Analisar / Comparar',
    intIdeas: 'Ideias',
    optsLabel: 'Regras de precisão',
    opt1Title: 'Anti-alucinação',
    opt1Desc: 'Admite se não souber; separa fatos e suposições.',
    opt2Title: 'Zero enrolação',
    opt2Desc: 'Sem saudações ou despedidas.',
    opt3Title: 'Passos claros',
    opt3Desc: 'Divide a resposta em ordem lógica.',
    opt4Title: 'Tabela ou lista',
    opt4Desc: 'Mais fácil de ler.',
    panel2Title: 'Saída otimizada',
    saveBtn: 'Salvar',
    downloadBtn: '.md',
    copyBtn: 'Copiar prompt',
    copiedBtn: 'Copiado!',
    loadBtn: 'Carregar',
    deleteBtn: 'Apagar',
    searchSavedPlaceholder: 'Buscar nos prompts salvos...',
    clearAllSavedBtn: 'Limpar tudo',
    tabPrompt: 'Terminal',
    tabChanges: 'Melhorias',
    tabSaved: 'Salvos',
    savedHint: 'Salvo apenas neste navegador',
    exportBtn: 'Exportar JSON',
    importBtn: 'Importar JSON',
    mReduction: 'Excesso removido',
    mFinal: 'Tokens (est.)',
    mStatus: 'Status',
    metricNote: '* Estimativa aproximada (1 token ≈ 0,75 palavras; varia por modelo). Atalho: Ctrl + Enter.',
    tokenTooltip: 'Estimativa aproximada; a contagem exata depende de cada modelo.',
    exTitle: 'Exemplos rápidos',
    exDesc: 'Clique para testar agora.',
    exTabPro: 'Profissional',
    exTabStu: 'Estudante',
    wordSing: 'palavra',
    wordPlur: 'palavras',
    estTokens: 'tokens (est.)',
    emptyOutput: '// Escreva um pedido à esquerda ou clique em um exemplo abaixo.',
    emptyChanges: 'Escreva algo para ver o excesso removido nas extremidades.',
    emptySaved: 'Nenhum prompt salvo ainda.',
    noSearchResults: 'Nenhum prompt encontrado para essa busca.',
    statusWaiting: 'Aguardando',
    statusBrief: 'Muito breve',
    statusClean: 'Otimizado',
    statusReady: 'Pronto',
    toastLoaded: 'Exemplo carregado',
    toastCopied: 'Prompt copiado!',
    toastWriteFirst: 'Escreva um pedido primeiro',
    toastCopyBlocked: 'Permissão negada pelo navegador. Use Ctrl+C no terminal.',
    toastSaved: 'Salvo na biblioteca local',
    toastAlreadySaved: 'Prompt já salvo (atualizado)',
    toastDownloaded: 'Baixado como .md',
    toastDeleted: 'Apagado',
    toastClearedAll: 'Biblioteca limpa',
    toastExported: 'Exportado em JSON',
    toastEmptyExport: 'Nada para exportar',
    toastFileTooLarge: 'O arquivo excede o limite (1 MB)',
    toastInvalidJson: 'JSON inválido ou sem prompts válidos',
    toastCleared: 'Limpo',
    blockRole: 'PAPEL',
    blockGoal: 'OBJETIVO',
    blockContext: 'CONTEXTO / PEDIDO',
    blockRules: 'REGRAS',
    blockFormat: 'FORMATO DE SAÍDA',
    ruleNoHall: '- Não invente dados ou fontes. Separe fatos de suposições. Se faltar informação, diga.',
    impNoHall: 'Regra anti-alucinação e separação de fatos/suposições.',
    ruleDirect: '- Zero enrolação: omita saudações e despedidas.',
    impDirect: 'Regra direta (economiza tokens).',
    ruleSteps: '- Explique em passos claros e numerados.',
    impSteps: 'Estrutura passo a passo.',
    ruleFallback: '- Responda com clareza em português.',
    fmtDefault: 'Parágrafos curtos e diretos.',
    fmtTable: 'Tabela comparativa breve e conclusão em 2-3 pontos.',
    impTable: 'Formato de tabela.',
    fmtList: 'Lista com marcadores diretos.',
    impList: 'Formato de lista.',
    ch1Title: '1. Estrutura em blocos',
    ch1Desc: 'Separar Papel, Objetivo, Referência, Regras e Formato evita respostas vagas.',
    ch2Title: '2. Cortesias removidas',
    ch2Desc: 'Apenas as extremidades foram limpas para preservar o conteúdo central.',
    ch2CleanTitle: '2. Conteúdo central intacto',
    ch2CleanDesc: 'Nenhuma saudação desnecessária encontrada.',
    ch3Title: '3. Regras ativadas',
    roles: {
      general: 'Você é um assistente claro, prático e direto.',
      estudiantil: 'Você é um tutor acadêmico claro com exemplos práticos.',
      profesional: 'Você é um consultor profissional objetivo.',
    },
    intents: {
      resumir: 'Resumir e extrair ideias principais.',
      explicar: 'Explicar passo a passo de forma simples.',
      redactar: 'Redigir texto claro pronto para envio.',
      analizar: 'Analisar e comparar pontos-chave.',
      ideas: 'Propor ideias práticas e aplicáveis.',
    },
    fillerPhrases: [
      /^\s*(olá|oi|bom dia|boa tarde|boa noite)[,!.\s]*/i,
      /^\s*(por favor|poderia me ajudar a|pode me ajudar a|eu gostaria que)\s+/i,
      /[,!.\s]*(obrigado|obrigada|muito obrigado|desde já agradeço|por favor)[.!?\s]*$/i,
    ],
    examples: {
      profesional: [
        { title: 'E-mail a cliente', tag: 'Redação', intent: 'redactar', text: 'Olá, poderia me ajudar a escrever um e-mail para [cliente] sobre atraso de [dias]? Obrigado.', exclusions: '' },
        { title: 'Ata de reunião', tag: 'Resumo', intent: 'resumir', text: 'Por favor resuma estas notas em pontos-chave e responsáveis:\n\n[notas]', exclusions: '' },
        { title: 'Comparar propostas', tag: 'Análise', intent: 'analizar', text: 'Compare dois orçamentos de site: um barato em 2 meses e outro com suporte em 3 semanas.', exclusions: '' },
        { title: 'Captar clientes', tag: 'Ideias', intent: 'ideas', text: 'Preciso de ideias para conseguir clientes em [setor] com pouco orçamento.', exclusions: '' },
      ],
      estudiantil: [
        { title: 'Resumo de notas', tag: 'Resumo', intent: 'resumir', text: 'Oi! Resuma estas notas para minha prova de amanhã:\n\n[notas]', exclusions: '' },
        { title: 'Tema difícil', tag: 'Explicar', intent: 'explicar', text: 'Explique [tema] de forma simples desde o zero.', exclusions: '' },
        { title: 'Simulado', tag: 'Prática', intent: 'ideas', text: 'Crie 5 perguntas de múltipla escolha sobre [matéria] com gabarito explicado.', exclusions: '' },
        { title: 'Revisar texto', tag: 'Análise', intent: 'analizar', text: 'Revise se este parágrafo está claro sem mudar minha ideia:\n\n[texto]', exclusions: '' },
      ],
    },
  },
  fr: {
    demoKicker: 'Moteur local · 100% dans votre navigateur',
    demoTitle: 'Créez votre prompt clair',
    demoDesc: 'Saisissez votre demande ou chargez un exemple pour voir le résultat.',
    profileLabel: 'Profil',
    profGeneral: 'Général',
    profStudent: 'Étudiant',
    profPro: 'Professionnel',
    panel1Title: 'Votre demande',
    clearBtn: 'Effacer',
    inputAria: 'Écrivez ce que vous voulez demander à l’IA',
    placeholder: 'Ex: Bonjour, pourriez-vous m’aider à résumer ces notes sur [sujet] ? Merci...',
    autoUpdate: 'Mise à jour en direct',
    varsTitle: 'Variables détectées',
    exclusionsLabel: 'Exclusions (Que doit éviter l’IA ?)',
    exclusionsPlaceholder: 'Ex: jargon, longues intros, emojis...',
    exclusionChips: ['Sans jargon', 'Sans intro', 'Sans listes', 'Ne pas inventer'],
    intentLabel: 'Que voulez-vous ?',
    intAuto: '✨ Auto',
    intSummarize: 'Résumer',
    intExplain: 'Étape par étape',
    intDraft: 'Rédiger',
    intAnalyze: 'Analyser / Comparer',
    intIdeas: 'Idées',
    optsLabel: 'Règles de précision',
    opt1Title: 'Anti-hallucination',
    opt1Desc: 'Admet si inconnu ; sépare faits et hypothèses.',
    opt2Title: 'Zéro blabla',
    opt2Desc: 'Sans salutations ni formules inutiles.',
    opt3Title: 'Étapes claires',
    opt3Desc: 'Réponse structurée et logique.',
    opt4Title: 'Tableau ou liste',
    opt4Desc: 'Lecture rapide.',
    panel2Title: 'Sortie optimisée',
    saveBtn: 'Enregistrer',
    downloadBtn: '.md',
    copyBtn: 'Copier le prompt',
    copiedBtn: 'Copié !',
    loadBtn: 'Charger',
    deleteBtn: 'Supprimer',
    searchSavedPlaceholder: 'Rechercher dans vos prompts...',
    clearAllSavedBtn: 'Tout effacer',
    tabPrompt: 'Terminal',
    tabChanges: 'Améliorations',
    tabSaved: 'Enregistrés',
    savedHint: 'Stocké uniquement dans ce navigateur',
    exportBtn: 'Exporter JSON',
    importBtn: 'Importer JSON',
    mReduction: 'Superflu retiré',
    mFinal: 'Tokens (est.)',
    mStatus: 'Statut',
    metricNote: '* Estimation approximative (1 token ≈ 0,75 mot ; varie selon le modèle). Raccourci : Ctrl + Entrée.',
    tokenTooltip: 'Estimation approximative ; le compte exact dépend de chaque modèle.',
    exTitle: 'Exemples rapides',
    exDesc: 'Cliquez pour tester maintenant.',
    exTabPro: 'Professionnel',
    exTabStu: 'Étudiant',
    wordSing: 'mot',
    wordPlur: 'mots',
    estTokens: 'tokens (est.)',
    emptyOutput: '// Écrivez une demande à gauche ou cliquez sur un exemple ci-dessous.',
    emptyChanges: 'Écrivez un texte pour voir les formules retirées aux extrémités.',
    emptySaved: 'Aucun prompt enregistré.',
    noSearchResults: 'Aucun prompt ne correspond à votre recherche.',
    statusWaiting: 'En attente',
    statusBrief: 'Très bref',
    statusClean: 'Optimisé',
    statusReady: 'Prêt',
    toastLoaded: 'Exemple chargé',
    toastCopied: 'Prompt copié !',
    toastWriteFirst: 'Écrivez une demande d’abord',
    toastCopyBlocked: 'Copie bloquée par le navigateur. Utilisez Ctrl+C.',
    toastSaved: 'Enregistré dans la bibliothèque',
    toastAlreadySaved: 'Prompt déjà enregistré (mis à jour)',
    toastDownloaded: 'Téléchargé en .md',
    toastDeleted: 'Supprimé',
    toastClearedAll: 'Bibliothèque vidée',
    toastExported: 'Exporté en JSON',
    toastEmptyExport: 'Rien à exporter',
    toastFileTooLarge: 'Fichier trop volumineux (max 1 Mo)',
    toastInvalidJson: 'JSON invalide ou aucun prompt valide',
    toastCleared: 'Effacé',
    blockRole: 'RÔLE',
    blockGoal: 'OBJECTIF',
    blockContext: 'CONTEXTE / DEMANDE',
    blockRules: 'RÈGLES',
    blockFormat: 'FORMAT DE SORTIE',
    ruleNoHall: '- N’inventez pas de faits ni de sources. Séparez les faits des hypothèses.',
    impNoHall: 'Règle anti-hallucination.',
    ruleDirect: '- Zéro blabla : omettez salutations et conclusions longues.',
    impDirect: 'Règle directe (économie de tokens).',
    ruleSteps: '- Expliquez en étapes claires et numérotées.',
    impSteps: 'Structure étape par étape.',
    ruleFallback: '- Répondez clairement en français.',
    fmtDefault: 'Paragraphes courts et clairs.',
    fmtTable: 'Tableau comparatif bref et conclusion en 2-3 points.',
    impTable: 'Format tableau.',
    fmtList: 'Liste à puces concise.',
    impList: 'Format liste.',
    ch1Title: '1. Structure en blocs',
    ch1Desc: 'Séparer Rôle, Objectif, Référence, Règles et Format évite le flou.',
    ch2Title: '2. Formules retirées',
    ch2Desc: 'Seules les politesses de début/fin ont été retirées.',
    ch2CleanTitle: '2. Contenu central intact',
    ch2CleanDesc: 'Aucune formule inutile trouvée.',
    ch3Title: '3. Règles activées',
    roles: {
      general: 'Tu es un assistant clair, pratique et direct.',
      estudiantil: 'Tu es un tuteur pédagogique clair avec des exemples simples.',
      profesional: 'Tu es un consultant professionnel orienté résultats.',
    },
    intents: {
      resumir: 'Résumer les idées clés.',
      explicar: 'Expliquer étape par étape.',
      redactar: 'Rédiger un texte clair prêt à l’envoi.',
      analizar: 'Analyser et comparer les points clés.',
      ideas: 'Proposer des idées concrètes.',
    },
    fillerPhrases: [
      /^\s*(bonjour|bonsoir|salut|coucou)[,!.\s]*/i,
      /^\s*(s'il vous plaît|s'il te plaît|pourriez-vous m'aider à|peux-tu m'aider à|j'aimerais que)\s+/i,
      /[,!.\s]*(merci d'avance|merci beaucoup|merci|s'il vous plaît)[.!?\s]*$/i,
    ],
    examples: {
      profesional: [
        { title: 'E-mail client', tag: 'Rédaction', intent: 'redactar', text: 'Bonjour, aidez-moi à écrire un e-mail à [client] pour un retard de [jours]. Merci.', exclusions: '' },
        { title: 'Compte-rendu', tag: 'Résumé', intent: 'resumir', text: 'Résumez ces notes de réunion en points clés et responsables :\n\n[notes]', exclusions: '' },
        { title: 'Comparer devis', tag: 'Analyse', intent: 'analizar', text: 'Comparez deux devis web : un abordable en 2 mois, un autre avec support en 3 semaines.', exclusions: '' },
        { title: 'Trouver clients', tag: 'Idées', intent: 'ideas', text: 'Idées pour trouver des clients en [secteur] avec un petit budget.', exclusions: '' },
      ],
      estudiantil: [
        { title: 'Résumé de cours', tag: 'Résumé', intent: 'resumir', text: 'Salut ! Résume ces notes pour mon examen de demain :\n\n[notes]', exclusions: '' },
        { title: 'Sujet complexe', tag: 'Expliquer', intent: 'explicar', text: 'Explique [sujet] simplement depuis le début.', exclusions: '' },
        { title: 'Quiz examen', tag: 'Pratique', intent: 'ideas', text: 'Crée 5 QCM avec corrections expliquées sur [matière].', exclusions: '' },
        { title: 'Corriger texte', tag: 'Analyse', intent: 'analizar', text: 'Vérifie si ce paragraphe est clair sans changer mon idée :\n\n[texte]', exclusions: '' },
      ],
    },
  },
  ca: {
    demoKicker: 'Motor local · 100% al teu navegador',
    demoTitle: 'Crea el teu prompt clar',
    demoDesc: 'Escriu la teva petició o carrega un exemple per veure el resultat a l’instant.',
    profileLabel: 'Perfil',
    profGeneral: 'General',
    profStudent: 'Estudiant',
    profPro: 'Professional',
    panel1Title: 'La teva petició',
    clearBtn: 'Netejar',
    inputAria: 'Escriu el que vols demanar a la IA',
    placeholder: 'Ex: Hola, em podries ajudar si us plau a resumir aquests apunts de [tema]? Gràcies...',
    autoUpdate: 'Actualització en directe',
    varsTitle: 'Variables detectades',
    exclusionsLabel: 'Exclusions (Què ha d’evitar la IA?)',
    exclusionsPlaceholder: 'Ex: tecnicismes, introduccions llargues, emojis...',
    exclusionChips: ['Sense tecnicismes', 'Sense introduccions', 'Sense llistes', 'No inventar dades'],
    intentLabel: 'Què necessites?',
    intAuto: '✨ Auto',
    intSummarize: 'Resumir',
    intExplain: 'Pas a pas',
    intDraft: 'Redactar',
    intAnalyze: 'Analitzar / Comparar',
    intIdeas: 'Idees',
    optsLabel: 'Regles de precisió',
    opt1Title: 'Anti-al·lucinació',
    opt1Desc: 'Admet si no sap algo; separa fets i supòsits.',
    opt2Title: 'Zero farciment',
    opt2Desc: 'Sense salutacions ni comiats.',
    opt3Title: 'Passos clars',
    opt3Desc: 'Resposta ordenada i lògica.',
    opt4Title: 'Taula o llista',
    opt4Desc: 'Lectura ràpida.',
    panel2Title: 'Sortida optimitzada',
    saveBtn: 'Desar',
    downloadBtn: '.md',
    copyBtn: 'Copiar prompt',
    copiedBtn: 'Copiat!',
    loadBtn: 'Carregar',
    deleteBtn: 'Esborrar',
    searchSavedPlaceholder: 'Cercar als prompts desats...',
    clearAllSavedBtn: 'Buidar tot',
    tabPrompt: 'Terminal',
    tabChanges: 'Millores',
    tabSaved: 'Desats',
    savedHint: 'Desat només en aquest navegador',
    exportBtn: 'Exportar JSON',
    importBtn: 'Importar JSON',
    mReduction: 'Farciment tret',
    mFinal: 'Tokens (est.)',
    mStatus: 'Estat',
    metricNote: '* Estimació aproximada (1 token ≈ 0,75 paraules; varia segons el model). Drecera: Ctrl + Enter.',
    tokenTooltip: 'Estimació aproximada; el recompte exacte depèn de cada model.',
    exTitle: 'Exemples ràpids',
    exDesc: 'Prem per provar-ho ara mateix.',
    exTabPro: 'Professional',
    exTabStu: 'Estudiant',
    wordSing: 'paraula',
    wordPlur: 'paraules',
    estTokens: 'tokens (est.)',
    emptyOutput: '// Escriu una petició a l’esquerra o prem un exemple a sota.',
    emptyChanges: 'Escriu alguna cosa per veure què s’ha netejat als extrems.',
    emptySaved: 'Encara no tens prompts desats.',
    noSearchResults: 'Cap prompt coincideix amb la cerca.',
    statusWaiting: 'Esperant',
    statusBrief: 'Molt breu',
    statusClean: 'Optimitzat',
    statusReady: 'Llest',
    toastLoaded: 'Exemple carregat',
    toastCopied: 'Prompt copiat!',
    toastWriteFirst: 'Escriu una petició primer',
    toastCopyBlocked: 'Permís denegat pel navegador. Prem Ctrl+C al terminal.',
    toastSaved: 'Desat a la biblioteca local',
    toastAlreadySaved: 'Prompt ja desat (actualitzat)',
    toastDownloaded: 'Descarregat com .md',
    toastDeleted: 'Esborrat',
    toastClearedAll: 'Biblioteca buidada',
    toastExported: 'Exportat en JSON',
    toastEmptyExport: 'Res per exportar',
    toastFileTooLarge: 'L’arxiu supera el límit (1 MB)',
    toastInvalidJson: 'JSON no vàlid o sense prompts vàlids',
    toastCleared: 'Netejat',
    blockRole: 'ROL',
    blockGoal: 'OBJECTIU',
    blockContext: 'CONTEXT / PETICIÓ',
    blockRules: 'REGLES',
    blockFormat: 'FORMAT DE SORTIDA',
    ruleNoHall: '- No inventis dades ni fonts. Separa fets de supòsits. Si falta informació, digues-ho.',
    impNoHall: 'Regla anti-al·lucinació.',
    ruleDirect: '- Zero farciment: omet salutacions i comiats.',
    impDirect: 'Regla directa (estalvia tokens).',
    ruleSteps: '- Explica en passos clars i numerats.',
    impSteps: 'Estructura pas a pas.',
    ruleFallback: '- Respon amb claredat en català.',
    fmtDefault: 'Paràgrafs curts i clars.',
    fmtTable: 'Taula comparativa breu i conclusió en 2-3 punts.',
    impTable: 'Format de taula.',
    fmtList: 'Llista amb vinyetes directes.',
    impList: 'Format de llista.',
    ch1Title: '1. Estructura en blocs',
    ch1Desc: 'Separar Rol, Objectiu, Referència, Regles i Format evita ambigüitats.',
    ch2Title: '2. Farciment retirat',
    ch2Desc: 'Només s’han tret les salutacions dels extrems.',
    ch2CleanTitle: '2. Contingut central intacte',
    ch2CleanDesc: 'No s’han trobat salutacions innecessàries.',
    ch3Title: '3. Regles activades',
    roles: {
      general: 'Ets un assistent clar, pràctic i directe.',
      estudiantil: 'Ets un tutor acadèmic clar amb exemples concrets.',
      profesional: 'Ets un consultor professional orientat a resultats.',
    },
    intents: {
      resumir: 'Resumir idees principals.',
      explicar: 'Explicar pas a pas.',
      redactar: 'Redactar un text clar llest per enviar.',
      analizar: 'Analitzar i comparar punts clau.',
      ideas: 'Proposar idees pràctiques.',
    },
    fillerPhrases: [
      /^\s*(hola|bon dia|bona tarda|bona nit)[,!.\s]*/i,
      /^\s*(si us plau|em podries ajudar a|em pots ajudar a|m'agradaria que)\s+/i,
      /[,!.\s]*(gràcies|moltes gràcies|gràcies per avançat|si us plau)[.!?\s]*$/i,
    ],
    examples: {
      profesional: [
        { title: 'Correu a client', tag: 'Redacció', intent: 'redactar', text: 'Hola, escriu un correu a [client] per un retard de [dies]. Gràcies.', exclusions: '' },
        { title: 'Acta de reunió', tag: 'Resum', intent: 'resumir', text: 'Resumeix aquestes notes en punts clau i responsables:\n\n[notes]', exclusions: '' },
        { title: 'Comparar pressupostos', tag: 'Anàlisi', intent: 'analizar', text: 'Compara dos pressupostos web: un barat en 2 mesos i un amb suport en 3 setmanes.', exclusions: '' },
        { title: 'Captar clients', tag: 'Idees', intent: 'ideas', text: 'Idees per aconseguir clients en [sector] amb poc pressupost.', exclusions: '' },
      ],
      estudiantil: [
        { title: 'Resum d’apunts', tag: 'Resum', intent: 'resumir', text: 'Hola! Resumeix aquests apunts per a l’examen de demà:\n\n[apunts]', exclusions: '' },
        { title: 'Tema difícil', tag: 'Explicar', intent: 'explicar', text: 'Explica [tema] senzill des de zero.', exclusions: '' },
        { title: 'Test d’examen', tag: 'Pràctica', intent: 'ideas', text: 'Fes 5 preguntes tipus test amb respostes explicades sobre [assignatura].', exclusions: '' },
        { title: 'Revisar text', tag: 'Anàlisi', intent: 'analizar', text: 'Revisa si aquest paràgraf s’entén bé sense canviar la idea:\n\n[text]', exclusions: '' },
      ],
    },
  },
};

export const countWords = (txt: string) => {
  const trimmed = txt.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
};

export const estimateTokens = (txt: string) => {
  const trimmed = txt.trim();
  return trimmed
    ? Math.round((Math.ceil(trimmed.length / 4) + Math.ceil(countWords(trimmed) / 0.75)) / 2)
    : 0;
};

export const escapeRegex = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const triggerDownload = (content: string, filename: string, mime: string) => {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export const safeStorage = {
  get(key: string, fallback: string | null = null) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch {
      return fallback;
    }
  },
  set(key: string, val: string): boolean {
    try {
      localStorage.setItem(key, val);
      return true;
    } catch {
      return false;
    }
  },
};

export function inferIntentFromText(text: string): Exclude<Intent, 'auto'> {
  const t = text.toLowerCase();
  if (/^(resum|sinteti|acort|extrae|summar|tl;?dr|résum)/.test(t)) return 'resumir';
  if (/^(explic|qué es|cómo funciona|como funciona|enseñ|define|explain|what is|how does|expliqu)/.test(t)) return 'explicar';
  if (/^(analiz|evalu|compar|revis|critic|diagnosti|analyz|evaluat|vérifi)/.test(t)) return 'analizar';
  if (/^(dame ideas|ide|sugier|propón|lluvia de ideas|lista de|brainstorm|suggest|hazme \d+|make \d+|crie \d+|crée \d+|fes \d+)/.test(t)) return 'ideas';
  return 'redactar';
}

export function extractImplicitConstraints(
  text: string,
  lang: Lang
): { cleanedText: string; extraRules: string[]; extraImprovements: string[] } {
  let current = text;
  const extraRules: string[] = [];
  const extraImprovements: string[] = [];

  if (lang === 'en') {
    const matchAudience = current.match(/\bfor\s+(kids|children|beginners|experts|a client|students|executives|social media)\b/i);
    if (matchAudience) {
      extraRules.push(`- Tailor vocabulary and tone specifically ${matchAudience[0].toLowerCase()}.`);
      extraImprovements.push(`Detected target audience (${matchAudience[0].toLowerCase()}).`);
      current = current.replace(matchAudience[0], '');
    }
    const matchLength = current.match(/\b(in|under|max|maximum)\s+(\d+\s+(lines|words|paragraphs|bullet points|points|ideas)|one paragraph|brief)\b/i);
    if (matchLength) {
      extraRules.push(`- Strictly respect the requested length: ${matchLength[0].toLowerCase()}.`);
      extraImprovements.push(`Detected length constraint (${matchLength[0].toLowerCase()}).`);
      current = current.replace(matchLength[0], '');
    }
  } else {
    const matchAudiencia = current.match(/\bpara\s+(niños|principiantes|expertos|un cliente|estudiantes|directivos|redes sociales|estudantes|iniciantes)\b/i);
    if (matchAudiencia) {
      extraRules.push(`- Adapta el vocabulario y enfoque específicamente ${matchAudiencia[0].toLowerCase()}.`);
      extraImprovements.push(`Audiencia detectada (${matchAudiencia[0].toLowerCase()}).`);
      current = current.replace(matchAudiencia[0], '');
    }
    const matchExtension = current.match(/\b(en|de|máximo)\s+(\d+\s+(líneas|palabras|párrafos|puntos|ideas|linhas|palavras|punts)|un párrafo|breve)\b/i);
    if (matchExtension) {
      extraRules.push(`- Respeta estrictamente la extensión solicitada: ${matchExtension[0].toLowerCase()}.`);
      extraImprovements.push(`Extensión detectada (${matchExtension[0].toLowerCase()}).`);
      current = current.replace(matchExtension[0], '');
    }
  }

  return {
    cleanedText: current.replace(/\s{2,}/g, ' ').replace(/\s+([.,])/g, '$1').trim(),
    extraRules,
    extraImprovements,
  };
}

export function formatCustomExclusions(exclusions: string, lang: Lang): { rules: string[]; improvements: string[] } {
  if (!exclusions.trim()) return { rules: [], improvements: [] };

  const items = exclusions
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const rules = items.map((item) => {
    if (lang === 'en') {
      return /^(do not|don't|avoid|no|never)\b/i.test(item)
        ? `- ${item.charAt(0).toUpperCase() + item.slice(1)}.`
        : `- Strictly avoid: ${item.toLowerCase()}.`;
    }
    return /^(no|evita|sin|nunca|não|sem|sans|ne pas|sense)\b/i.test(item)
      ? `- ${item.charAt(0).toUpperCase() + item.slice(1)}.`
      : `- Evita estrictamente: ${item.toLowerCase()}.`;
  });

  const improvements = items.map((item) => `Exclusión personalizada: "${item}".`);
  return { rules, improvements };
}

export function splitInstructionAndReference(cleanedText: string): {
  instruction: string;
  reference: string;
} {
  const paragraphs = cleanedText.split(/\n{2,}/);
  if (paragraphs.length > 1) {
    return {
      instruction: paragraphs[0].trim(),
      reference: paragraphs.slice(1).join('\n\n').trim(),
    };
  }

  const colonIndex = cleanedText.indexOf(':');
  if (colonIndex > 8 && colonIndex < 140 && cleanedText.length - colonIndex > 50) {
    return {
      instruction: cleanedText.slice(0, colonIndex).trim(),
      reference: cleanedText.slice(colonIndex + 1).trim(),
    };
  }

  return {
    instruction: cleanedText,
    reference: '',
  };
}

export function calculatePromptQuality(params: {
  instruction: string;
  reference: string;
  unresolvedVarsCount: number;
  rulesCount: number;
  exclusions: string;
  lang: Lang;
}): QualityReport {
  const { instruction, reference, unresolvedVarsCount, rulesCount, exclusions, lang } = params;
  const isEn = lang === 'en';
  let score = 0;
  const tips: string[] = [];

  const words = countWords(instruction);
  if (words >= 4) {
    score += 35;
  } else if (words > 0) {
    score += 15;
    tips.push(isEn ? 'Add more detail to your main action.' : 'Añade más detalle a tu petición principal.');
  }

  if (unresolvedVarsCount === 0) {
    score += 25;
  } else {
    tips.push(
      isEn
        ? 'Fill in the remaining [bracketed] variables.'
        : 'Rellena las variables entre [corchetes] pendientes.'
    );
  }

  if (rulesCount >= 2) score += 15;
  if (exclusions.trim().length > 0) {
    score += 10;
  } else {
    tips.push(
      isEn
        ? 'Add exclusions (what the AI should avoid) for sharper output.'
        : 'Añade exclusiones (qué evitar) para afinar la respuesta.'
    );
  }

  score += reference.length > 0 ? 15 : 5;

  const finalScore = Math.min(100, score);
  let label = isEn ? 'Basic' : 'Básico';
  if (finalScore >= 85) label = isEn ? 'Optimal' : 'Óptimo';
  else if (finalScore >= 60) label = isEn ? 'Good' : 'Bueno';

  return { score: finalScore, label, tips };
}

export function parseAndValidateSavedPrompts(rawJson: string): SavedPrompt[] | null {
  const parsed = JSON.parse(rawJson);
  if (!Array.isArray(parsed)) return null;

  const validated: SavedPrompt[] = [];
  const seenTexts = new Set<string>();

  for (let i = 0; i < parsed.length; i++) {
    const item = parsed[i];
    if (!item || typeof item !== 'object') continue;
    if (typeof item.raw !== 'string') continue;

    const cleanRaw = item.raw.trim().slice(0, 12000);
    if (!cleanRaw || seenTexts.has(cleanRaw)) continue;
    seenTexts.add(cleanRaw);

    const cleanTitle =
      typeof item.title === 'string' && item.title.trim()
        ? item.title.trim().slice(0, 70)
        : cleanRaw.slice(0, 48) + (cleanRaw.length > 48 ? '...' : '');

    const cleanExclusions =
      typeof item.exclusions === 'string' ? item.exclusions.trim().slice(0, 400) : '';

    const cleanProfile: Profile = VALID_PROFILES.has(item.profile) ? item.profile : 'general';
    const cleanIntent: Intent = VALID_INTENTS.has(item.intent) ? item.intent : 'auto';
    const cleanDate =
      typeof item.date === 'string' && item.date.trim().length <= 30
        ? item.date.trim()
        : new Date().toLocaleDateString();

    validated.push({
      id: typeof item.id === 'number' && Number.isFinite(item.id) ? item.id : Date.now() + i,
      title: cleanTitle,
      raw: cleanRaw,
      exclusions: cleanExclusions,
      profile: cleanProfile,
      intent: cleanIntent,
      date: cleanDate,
    });
  }

  return validated.length > 0 ? validated : null;
}


import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Copy,
  Check,
  Trash2,
  Bookmark,
  Download,
  Upload,
  FileText,
  Wand2,
  AlertCircle,
  Terminal,
} from 'lucide-react';

// =========================================================================
// STORAGE KEYS & VALIDATORS
// =========================================================================
const STORAGE_KEY = 'promptclaro_saved_v1';
const LANG_KEY = 'promptclaro_lang';

const VALID_PROFILES = new Set(['general', 'estudiantil', 'profesional']);
const VALID_INTENTS = new Set(['resumir', 'explicar', 'redactar', 'analizar', 'ideas']);

type Lang = 'es' | 'en' | 'pt' | 'fr' | 'ca';
type Profile = 'general' | 'estudiantil' | 'profesional';
type Intent = 'resumir' | 'explicar' | 'redactar' | 'analizar' | 'ideas';

interface SavedPrompt {
  id: number;
  title: string;
  raw: string;
  profile: Profile;
  intent: Intent;
  date: string;
}

// =========================================================================
// I18N DICTIONARY (ES / EN / PT / FR / CA)
// =========================================================================
const I18N: Record<Lang, any> = {
  es: {
    demoKicker: 'Generador local · 100% en tu navegador',
    demoTitle: 'Crea tu prompt claro',
    demoDesc: 'Escribe tu petición en bruto o carga un ejemplo para ver el resultado al instante en la terminal.',
    profileLabel: 'Perfil',
    profGeneral: 'General',
    profStudent: 'Estudiantil',
    profPro: 'Profesional',
    panel1Title: 'Tu petición',
    clearBtn: 'Limpiar',
    inputAria: 'Escribe lo que quieres pedirle a la IA',
    placeholder: 'Ej: Hola, ¿me podrías ayudar por favor a resumir estos apuntes de [tema] para mi examen de mañana? Gracias...',
    autoUpdate: 'Actualización automática',
    varsTitle: 'Variables detectadas',
    intentLabel: '¿Qué necesitas?',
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
    tabPrompt: 'Terminal',
    tabChanges: 'Mejoras',
    tabSaved: 'Guardados',
    savedHint: 'Guardado local en este navegador',
    exportBtn: 'Exportar JSON',
    importBtn: 'Importar JSON',
    mReduction: 'Relleno quitado',
    mFinal: 'Tamaño final',
    mStatus: 'Estado',
    metricNote: '* Estimación aproximada (1 token ≈ 0,75 palabras).',
    exTitle: 'Ejemplos rápidos',
    exDesc: 'Pulsa cualquiera para probarlo ahora mismo.',
    exTabPro: 'Profesional',
    exTabStu: 'Estudiantil',
    wordSing: 'palabra',
    wordPlur: 'palabras',
    estTokens: 'tokens est.',
    emptyOutput: '// Escribe una petición a la izquierda o pulsa un ejemplo abajo para generar tu prompt aquí.',
    emptyChanges: 'Escribe algo o carga un ejemplo para ver qué palabras de relleno se eliminaron y qué reglas se añadieron.',
    emptySaved: 'Aún no tienes prompts guardados. Pulsa "Guardar" para crear tu biblioteca.',
    statusWaiting: 'Esperando',
    statusBrief: 'Muy breve',
    statusClean: 'Muy limpio',
    statusReady: 'Listo',
    toastLoaded: 'Ejemplo cargado',
    toastCopied: '¡Prompt copiado!',
    toastWriteFirst: 'Escribe una petición primero',
    toastCopyFail: 'No se pudo copiar',
    toastSaved: 'Guardado en local',
    toastDownloaded: 'Descargado como .md',
    toastDeleted: 'Eliminado',
    toastExported: 'Exportado en JSON',
    toastEmptyExport: 'No hay prompts para exportar',
    toastInvalidJson: 'JSON no válido',
    toastCleared: 'Campo limpiado',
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
    ch1Desc: 'Separar Rol, Objetivo, Contexto, Reglas y Formato evita respuestas ambiguas.',
    ch2Title: '2. Relleno eliminado',
    ch2Desc: 'Las IAs no necesitan cortesías para rendir mejor.',
    ch2CleanTitle: '2. Texto ya directo',
    ch2CleanDesc: 'No encontramos saludos ni muletillas innecesarias.',
    ch3Title: '3. Reglas activadas',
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
          title: 'Correo a cliente',
          tag: 'Redacción',
          intent: 'redactar',
          text: 'Hola buenas tardes, ¿me podrías ayudar por favor a escribir un correo para [cliente] porque se va a retrasar la entrega [días] por un problema con el proveedor? Gracias de antemano.',
        },
        {
          title: 'Acta de reunión',
          tag: 'Resumen',
          intent: 'resumir',
          text: 'Hola, por favor resume estas notas de reunión en puntos clave, acuerdos y responsables antes del viernes: [notas].',
        },
        {
          title: 'Comparar presupuestos',
          tag: 'Análisis',
          intent: 'analizar',
          text: '¿Podrías ayudarme a comparar dos presupuestos web? Uno barato en 2 meses, otro más caro con soporte en 3 semanas. Gracias.',
        },
        {
          title: 'Captar clientes',
          tag: 'Ideas',
          intent: 'ideas',
          text: 'Buenos días, necesito ideas para conseguir clientes para mi negocio de [sector] sin gastar mucho en publicidad.',
        },
      ],
      estudiantil: [
        {
          title: 'Resumen de apuntes',
          tag: 'Resumen',
          intent: 'resumir',
          text: 'Hola! Porfa resúmeme estos apuntes para mi examen de mañana porque solo quiero lo importante: [apuntes].',
        },
        {
          title: 'Tema difícil',
          tag: 'Explicación',
          intent: 'explicar',
          text: 'Buenas, disculpa la molestia, no entiendo qué es [tema]. ¿Me lo explicas fácil como desde cero?',
        },
        {
          title: 'Test de examen',
          tag: 'Práctica',
          intent: 'ideas',
          text: 'Hola, quiero practicar para un examen de [asignatura]. Hazme 5 preguntas tipo test con respuestas explicadas. Gracias.',
        },
        {
          title: 'Revisar redacción',
          tag: 'Análisis',
          intent: 'analizar',
          text: '¿Me ayudas a revisar si este párrafo se entiende bien o es repetitivo sin cambiar mi idea?: [texto].',
        },
      ],
    },
  },
  en: {
    demoKicker: 'Local engine · 100% in your browser',
    demoTitle: 'Build your clear prompt',
    demoDesc: 'Type your raw request or load an example to see the result instantly inside the terminal.',
    profileLabel: 'Profile',
    profGeneral: 'General',
    profStudent: 'Student',
    profPro: 'Professional',
    panel1Title: 'Your request',
    clearBtn: 'Clear',
    inputAria: 'Write what you want to ask the AI',
    placeholder: 'Ex: Hi, could you please help me summarize these notes about [topic] for my exam tomorrow? Thanks...',
    autoUpdate: 'Auto-updating',
    varsTitle: 'Detected variables',
    intentLabel: 'What do you need?',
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
    tabPrompt: 'Terminal',
    tabChanges: 'Changes',
    tabSaved: 'Saved',
    savedHint: 'Stored locally in this browser',
    exportBtn: 'Export JSON',
    importBtn: 'Import JSON',
    mReduction: 'Fluff removed',
    mFinal: 'Final size',
    mStatus: 'Status',
    metricNote: '* Approximate estimate (1 token ≈ 0.75 words).',
    exTitle: 'Quick examples',
    exDesc: 'Click any card to test it right now.',
    exTabPro: 'Professional',
    exTabStu: 'Student',
    wordSing: 'word',
    wordPlur: 'words',
    estTokens: 'est. tokens',
    emptyOutput: '// Type a request on the left or click an example below to generate your prompt here.',
    emptyChanges: 'Type something or pick an example to see removed filler and enabled rules.',
    emptySaved: 'No saved prompts yet. Click "Save" to build your library.',
    statusWaiting: 'Waiting',
    statusBrief: 'Very brief',
    statusClean: 'Very clean',
    statusReady: 'Ready',
    toastLoaded: 'Example loaded',
    toastCopied: 'Prompt copied!',
    toastWriteFirst: 'Type a request first',
    toastCopyFail: 'Copy failed',
    toastSaved: 'Saved locally',
    toastDownloaded: 'Downloaded as .md',
    toastDeleted: 'Deleted',
    toastExported: 'Exported as JSON',
    toastEmptyExport: 'No prompts to export',
    toastInvalidJson: 'Invalid JSON file',
    toastCleared: 'Cleared',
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
    ch1Desc: 'Separating Role, Goal, Context, Rules, and Format avoids vague answers.',
    ch2Title: '2. Filler removed',
    ch2Desc: 'AIs do not need politeness to perform better.',
    ch2CleanTitle: '2. Already concise',
    ch2CleanDesc: 'No unnecessary greetings or filler found.',
    ch3Title: '3. Active rules',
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
      /^\s*(hi|hello|hey|good morning|good afternoon|good evening|greetings)[,!.\s]*/gi,
      /\b(please|if you don't mind|if possible|thanks in advance|thank you so much|thank you|thanks|many thanks)\b[,!.\s]*/gi,
      /\b(could you please help me|can you please help me|could you help me|can you help me|would you mind helping me|i would like you to|i need you to please)\b/gi,
      /\b(sorry to bother you|excuse me for bothering)\b[,!.\s]*/gi,
      /\b(well|basically|actually|to be honest|i mean|sort of|kind of|just wanted to know if)\b\s*/gi,
    ],
    examples: {
      profesional: [
        {
          title: 'Client email',
          tag: 'Draft',
          intent: 'redactar',
          text: 'Hi, could you please help me write an email to [client] because delivery is delayed by [days] due to a supplier issue? Thanks in advance.',
        },
        {
          title: 'Meeting summary',
          tag: 'Summary',
          intent: 'resumir',
          text: 'Hello, please summarize these meeting notes into key points, decisions, and owners before Friday: [notes].',
        },
        {
          title: 'Compare quotes',
          tag: 'Analysis',
          intent: 'analizar',
          text: 'Could you help me compare two website quotes? One cheap in 2 months, one pricier with support in 3 weeks. Thanks.',
        },
        {
          title: 'Get clients',
          tag: 'Ideas',
          intent: 'ideas',
          text: 'Good morning, I need ideas to get clients for my [industry] business with low ad budget.',
        },
      ],
      estudiantil: [
        {
          title: 'Class notes',
          tag: 'Summary',
          intent: 'resumir',
          text: 'Hi! Please summarize these notes for my exam tomorrow: [notes].',
        },
        {
          title: 'Hard topic',
          tag: 'Explain',
          intent: 'explicar',
          text: 'Hey, sorry to bother you, I do not understand [topic]. Explain it simply from scratch?',
        },
        {
          title: 'Practice quiz',
          tag: 'Practice',
          intent: 'ideas',
          text: 'Hi, make 5 multiple-choice questions with explained answers for my [subject] exam. Thank you.',
        },
        {
          title: 'Review paragraph',
          tag: 'Analysis',
          intent: 'analizar',
          text: 'Can you review if this paragraph is clear or repetitive without changing my idea?: [text].',
        },
      ],
    },
  },
  pt: {
    demoKicker: 'Motor local · 100% no seu navegador',
    demoTitle: 'Crie seu prompt claro',
    demoDesc: 'Escreva seu pedido ou carregue um exemplo para ver o resultado no terminal.',
    profileLabel: 'Perfil',
    profGeneral: 'Geral',
    profStudent: 'Estudante',
    profPro: 'Profissional',
    panel1Title: 'Seu pedido',
    clearBtn: 'Limpar',
    inputAria: 'Escreva o que deseja pedir à IA',
    placeholder: 'Ex: Olá, poderia me ajudar por favor a resumir estas notas sobre [tema]? Obrigado...',
    autoUpdate: 'Atualização automática',
    varsTitle: 'Variáveis detectadas',
    intentLabel: 'O que você precisa?',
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
    tabPrompt: 'Terminal',
    tabChanges: 'Melhorias',
    tabSaved: 'Salvos',
    savedHint: 'Salvo apenas neste navegador',
    exportBtn: 'Exportar JSON',
    importBtn: 'Importar JSON',
    mReduction: 'Excesso removido',
    mFinal: 'Tamanho final',
    mStatus: 'Status',
    metricNote: '* Estimativa aproximada (1 token ≈ 0,75 palavras).',
    exTitle: 'Exemplos rápidos',
    exDesc: 'Clique para testar agora.',
    exTabPro: 'Profissional',
    exTabStu: 'Estudante',
    wordSing: 'palavra',
    wordPlur: 'palavras',
    estTokens: 'tokens est.',
    emptyOutput: '// Escreva um pedido à esquerda ou clique em um exemplo abaixo.',
    emptyChanges: 'Escreva algo para ver o excesso removido e as regras ativadas.',
    emptySaved: 'Nenhum prompt salvo ainda.',
    statusWaiting: 'Aguardando',
    statusBrief: 'Muito breve',
    statusClean: 'Muito limpo',
    statusReady: 'Pronto',
    toastLoaded: 'Exemplo carregado',
    toastCopied: 'Prompt copiado!',
    toastWriteFirst: 'Escreva um pedido primeiro',
    toastCopyFail: 'Falha ao copiar',
    toastSaved: 'Salvo localmente',
    toastDownloaded: 'Baixado como .md',
    toastDeleted: 'Apagado',
    toastExported: 'Exportado em JSON',
    toastEmptyExport: 'Nada para exportar',
    toastInvalidJson: 'JSON inválido',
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
    ch1Desc: 'Separar Papel, Objetivo, Contexto, Regras e Formato evita respostas vagas.',
    ch2Title: '2. Excesso removido',
    ch2Desc: 'IAs não precisam de saudações para render melhor.',
    ch2CleanTitle: '2. Texto já direto',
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
      /^\s*(olá|oi|bom dia|boa tarde|boa noite)[,!.\s]*/gi,
      /\b(por favor|obrigado|obrigada|muito obrigado|desde já agradeço)\b[,!.\s]*/gi,
      /\b(poderia me ajudar a|pode me ajudar a|eu gostaria que)\b/gi,
    ],
    examples: {
      profesional: [
        { title: 'E-mail a cliente', tag: 'Redação', intent: 'redactar', text: 'Olá, poderia me ajudar a escrever um e-mail para [cliente] sobre atraso de [dias]? Obrigado.' },
        { title: 'Ata de reunião', tag: 'Resumo', intent: 'resumir', text: 'Por favor resuma estas notas em pontos-chave e responsáveis: [notas].' },
        { title: 'Comparar propostas', tag: 'Análise', intent: 'analizar', text: 'Compare dois orçamentos de site: um barato em 2 meses e outro com suporte em 3 semanas.' },
        { title: 'Captar clientes', tag: 'Ideias', intent: 'ideas', text: 'Preciso de ideias para conseguir clientes em [setor] com pouco orçamento.' },
      ],
      estudiantil: [
        { title: 'Resumo de notas', tag: 'Resumo', intent: 'resumir', text: 'Oi! Resuma estas notas para minha prova de amanhã: [notas].' },
        { title: 'Tema difícil', tag: 'Explicar', intent: 'explicar', text: 'Explique [tema] de forma simples desde o zero.' },
        { title: 'Simulado', tag: 'Prática', intent: 'ideas', text: 'Crie 5 perguntas de múltipla escolha sobre [matéria] com gabarito explicado.' },
        { title: 'Revisar texto', tag: 'Análise', intent: 'analizar', text: 'Revise se este parágrafo está claro sem mudar minha ideia: [texto].' },
      ],
    },
  },
  fr: {
    demoKicker: 'Moteur local · 100% dans votre navigateur',
    demoTitle: 'Créez votre prompt clair',
    demoDesc: 'Saisissez votre demande ou chargez un exemple pour voir le résultat dans le terminal.',
    profileLabel: 'Profil',
    profGeneral: 'Général',
    profStudent: 'Étudiant',
    profPro: 'Professionnel',
    panel1Title: 'Votre demande',
    clearBtn: 'Effacer',
    inputAria: 'Écrivez ce que vous voulez demander à l’IA',
    placeholder: 'Ex: Bonjour, pourriez-vous m’aider à résumer ces notes sur [sujet] ? Merci...',
    autoUpdate: 'Mise à jour auto',
    varsTitle: 'Variables détectées',
    intentLabel: 'Que voulez-vous ?',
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
    tabPrompt: 'Terminal',
    tabChanges: 'Améliorations',
    tabSaved: 'Enregistrés',
    savedHint: 'Stocké localement dans ce navigateur',
    exportBtn: 'Exporter JSON',
    importBtn: 'Importer JSON',
    mReduction: 'Superflu retiré',
    mFinal: 'Taille finale',
    mStatus: 'Statut',
    metricNote: '* Estimation approximative (1 token ≈ 0,75 mot).',
    exTitle: 'Exemples rapides',
    exDesc: 'Cliquez pour tester maintenant.',
    exTabPro: 'Professionnel',
    exTabStu: 'Étudiant',
    wordSing: 'mot',
    wordPlur: 'mots',
    estTokens: 'tokens est.',
    emptyOutput: '// Écrivez une demande à gauche ou cliquez sur un exemple ci-dessous.',
    emptyChanges: 'Écrivez un texte pour voir les mots retirés et les règles activées.',
    emptySaved: 'Aucun prompt enregistré.',
    statusWaiting: 'En attente',
    statusBrief: 'Très bref',
    statusClean: 'Très clair',
    statusReady: 'Prêt',
    toastLoaded: 'Exemple chargé',
    toastCopied: 'Prompt copié !',
    toastWriteFirst: 'Écrivez une demande d’abord',
    toastCopyFail: 'Échec de copie',
    toastSaved: 'Enregistré localement',
    toastDownloaded: 'Téléchargé en .md',
    toastDeleted: 'Supprimé',
    toastExported: 'Exporté en JSON',
    toastEmptyExport: 'Rien à exporter',
    toastInvalidJson: 'JSON invalide',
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
    ch1Desc: 'Séparer Rôle, Objectif, Contexte, Règles et Format évite le flou.',
    ch2Title: '2. Superflu retiré',
    ch2Desc: 'L’IA n’a pas besoin de politesses.',
    ch2CleanTitle: '2. Texte déjà direct',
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
      /^\s*(bonjour|bonsoir|salut|coucou)[,!.\s]*/gi,
      /\b(s'il vous plaît|s'il te plaît|merci d'avance|merci beaucoup|merci)\b[,!.\s]*/gi,
      /\b(pourriez-vous m'aider à|peux-tu m'aider à|j'aimerais que)\b/gi,
    ],
    examples: {
      profesional: [
        { title: 'E-mail client', tag: 'Rédaction', intent: 'redactar', text: 'Bonjour, aidez-moi à écrire un e-mail à [client] pour un retard de [jours]. Merci.' },
        { title: 'Compte-rendu', tag: 'Résumé', intent: 'resumir', text: 'Résumez ces notes de réunion en points clés et responsables : [notes].' },
        { title: 'Comparer devis', tag: 'Analyse', intent: 'analizar', text: 'Comparez deux devis web : un abordable en 2 mois, un autre avec support en 3 semaines.' },
        { title: 'Trouver clients', tag: 'Idées', intent: 'ideas', text: 'Idées pour trouver des clients en [secteur] avec un petit budget.' },
      ],
      estudiantil: [
        { title: 'Résumé de cours', tag: 'Résumé', intent: 'resumir', text: 'Salut ! Résume ces notes pour mon examen de demain : [notes].' },
        { title: 'Sujet complexe', tag: 'Expliquer', intent: 'explicar', text: 'Explique [sujet] simplement depuis le début.' },
        { title: 'Quiz examen', tag: 'Pratique', intent: 'ideas', text: 'Crée 5 QCM avec corrections expliquées sur [matière].' },
        { title: 'Corriger texte', tag: 'Analyse', intent: 'analizar', text: 'Vérifie si ce paragraphe est clair sans changer mon idée : [texte].' },
      ],
    },
  },
  ca: {
    demoKicker: 'Motor local · 100% al teu navegador',
    demoTitle: 'Crea el teu prompt clar',
    demoDesc: 'Escriu la teva petició o carrega un exemple per veure el resultat al terminal.',
    profileLabel: 'Perfil',
    profGeneral: 'General',
    profStudent: 'Estudiant',
    profPro: 'Professional',
    panel1Title: 'La teva petició',
    clearBtn: 'Netejar',
    inputAria: 'Escriu el que vols demanar a la IA',
    placeholder: 'Ex: Hola, em podries ajudar si us plau a resumir aquests apunts de [tema]? Gràcies...',
    autoUpdate: 'Actualització automàtica',
    varsTitle: 'Variables detectades',
    intentLabel: 'Què necessites?',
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
    tabPrompt: 'Terminal',
    tabChanges: 'Millores',
    tabSaved: 'Desats',
    savedHint: 'Desat només en aquest navegador',
    exportBtn: 'Exportar JSON',
    importBtn: 'Importar JSON',
    mReduction: 'Farciment tret',
    mFinal: 'Mida final',
    mStatus: 'Estat',
    metricNote: '* Estimació aproximada (1 token ≈ 0,75 paraules).',
    exTitle: 'Exemples ràpids',
    exDesc: 'Prem per provar-ho ara mateix.',
    exTabPro: 'Professional',
    exTabStu: 'Estudiant',
    wordSing: 'paraula',
    wordPlur: 'paraules',
    estTokens: 'tokens est.',
    emptyOutput: '// Escriu una petició a l’esquerra o prem un exemple a sota.',
    emptyChanges: 'Escriu alguna cosa per veure què s’ha netejat i quines regles s’han activat.',
    emptySaved: 'Encara no tens prompts desats.',
    statusWaiting: 'Esperant',
    statusBrief: 'Molt breu',
    statusClean: 'Molt net',
    statusReady: 'Llest',
    toastLoaded: 'Exemple carregat',
    toastCopied: 'Prompt copiat!',
    toastWriteFirst: 'Escriu una petició primer',
    toastCopyFail: 'No s’ha pogut copiar',
    toastSaved: 'Desat en local',
    toastDownloaded: 'Descarregat com .md',
    toastDeleted: 'Esborrat',
    toastExported: 'Exportat en JSON',
    toastEmptyExport: 'Res per exportar',
    toastInvalidJson: 'JSON no vàlid',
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
    ch1Desc: 'Separar Rol, Objectiu, Context, Regles i Format evita ambigüitats.',
    ch2Title: '2. Farciment eliminat',
    ch2Desc: 'Les IAs no necessiten salutacions.',
    ch2CleanTitle: '2. Text ja directe',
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
      /^\s*(hola|bon dia|bona tarda|bona nit)[,!.\s]*/gi,
      /\b(si us plau|gràcies|moltes gràcies|gràcies per avançat)\b[,!.\s]*/gi,
      /\b(em podries ajudar a|em pots ajudar a|m'agradaria que)\b/gi,
    ],
    examples: {
      profesional: [
        { title: 'Correu a client', tag: 'Redacció', intent: 'redactar', text: 'Hola, escriu un correu a [client] per un retard de [dies]. Gràcies.' },
        { title: 'Acta de reunió', tag: 'Resum', intent: 'resumir', text: 'Resumeix aquestes notes en punts clau i responsables: [notes].' },
        { title: 'Comparar pressupostos', tag: 'Anàlisi', intent: 'analizar', text: 'Compara dos pressupostos web: un barat en 2 mesos i un amb suport en 3 setmanes.' },
        { title: 'Captar clients', tag: 'Idees', intent: 'ideas', text: 'Idees per aconseguir clients en [sector] amb poc pressupost.' },
      ],
      estudiantil: [
        { title: 'Resum d’apunts', tag: 'Resum', intent: 'resumir', text: 'Hola! Resumeix aquests apunts per a l’examen de demà: [apunts].' },
        { title: 'Tema difícil', tag: 'Explicar', intent: 'explicar', text: 'Explica [tema] senzill des de zero.' },
        { title: 'Test d’examen', tag: 'Pràctica', intent: 'ideas', text: 'Fes 5 preguntes tipus test amb respostes explicades sobre [assignatura].' },
        { title: 'Revisar text', tag: 'Anàlisi', intent: 'analizar', text: 'Revisa si aquest paràgraf s’entén bé sense canviar la idea: [text].' },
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
// MAIN GENERATOR COMPONENT
// =========================================================================
export default function PromptClaroApp() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = safeStorage.get(LANG_KEY) as Lang | null;
    if (saved && saved in I18N) return saved;
    return 'es';
  });

  const [profile, setProfile] = useState<Profile>('general');
  const [intent, setIntent] = useState<Intent>('resumir');
  const [inputText, setInputText] = useState('');
  const [vars, setVars] = useState<Record<string, string>>({});
  const [opts, setOpts] = useState({
    noHallucinate: true,
    direct: true,
    steps: false,
    tableList: true,
  });

  const [activeTab, setActiveTab] = useState<'prompt' | 'changes' | 'saved'>('prompt');
  const [exampleTab, setExampleTab] = useState<'profesional' | 'estudiantil'>('profesional');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>(() => {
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

  const t = useCallback(
    (key: string): string => I18N[lang]?.[key] ?? I18N.es[key] ?? key,
    [lang]
  );

  // Sincroniza si el selector de idioma de FlashcodeLanding actualiza <html lang>
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const docLang = document.documentElement.lang?.slice(0, 2) as Lang;
      if (docLang && docLang in I18N && docLang !== lang) {
        setLang(docLang);
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    return () => observer.disconnect();
  }, [lang]);

  useEffect(() => {
    safeStorage.set(STORAGE_KEY, JSON.stringify(savedPrompts));
  }, [savedPrompts]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2400);
  }, []);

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

    for (const regex of I18N[lang].fillerPhrases as RegExp[]) {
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
      `${t('blockRole')}:\n${I18N[lang].roles[profile]}`,
      `${t('blockGoal')}:\n${I18N[lang].intents[intent]}`,
      `${t('blockContext')}:\n${cleaned || inputText.trim()}`,
      `${t('blockRules')}:\n${rules.join('\n')}`,
      `${t('blockFormat')}:\n${formatText}`,
    ].join('\n\n');

    const finalWords = countWords(finalPrompt);
    const finalTokens = estimateTokens(finalPrompt);
    const status =
      cleanedWords < 6 ? t('statusBrief') : reductionPct >= 15 ? t('statusClean') : t('statusReady');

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
    const newItem: SavedPrompt = {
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

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) return showToast(t('toastInvalidJson'));
        const validItems: SavedPrompt[] = parsed
          .filter((item: any) => item && typeof item.raw === 'string' && item.raw.trim())
          .map((item: any, idx: number) => ({
            id: typeof item.id === 'number' ? item.id : Date.now() + idx,
            title:
              typeof item.title === 'string' && item.title.trim()
                ? item.title.trim().slice(0, 60)
                : item.raw.trim().slice(0, 44),
            raw: item.raw.trim(),
            profile: VALID_PROFILES.has(item.profile) ? item.profile : 'general',
            intent: VALID_INTENTS.has(item.intent) ? item.intent : 'resumir',
            date: typeof item.date === 'string' ? item.date : new Date().toLocaleDateString(),
          }));
        if (!validItems.length) return showToast(t('toastInvalidJson'));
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

  const handleLoadExample = (ex: { intent: Intent; text: string }) => {
    setProfile(exampleTab);
    setIntent(ex.intent);
    setInputText(ex.text);
    setVars({});
    setActiveTab('prompt');
    showToast(t('toastLoaded'));
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleClear = () => {
    setInputText('');
    setVars({});
    showToast(t('toastCleared'));
    inputRef.current?.focus();
  };

  const profiles: Array<{ key: Profile; label: string }> = [
    { key: 'general', label: t('profGeneral') },
    { key: 'estudiantil', label: t('profStudent') },
    { key: 'profesional', label: t('profPro') },
  ];

  const intents: Array<{ key: Intent; label: string }> = [
    { key: 'resumir', label: t('intSummarize') },
    { key: 'explicar', label: t('intExplain') },
    { key: 'redactar', label: t('intDraft') },
    { key: 'analizar', label: t('intAnalyze') },
    { key: 'ideas', label: t('intIdeas') },
  ];

  return (
    <div id="demo" className="w-full text-[#E6E6F0]">
      {/* Encabezado ligero del generador */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#A855F7]/30 pb-5 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#00D9A0]">
            {t('demoKicker')}
          </span>
          <h2 className="mt-1 font-pixel text-lg text-[#E6E6F0] sm:text-xl">{t('demoTitle')}</h2>
          <p className="mt-1 text-sm text-[#B8C0D0]">{t('demoDesc')}</p>
        </div>

        <div className="shrink-0">
          <span className="mb-1.5 block text-xs uppercase tracking-wide text-[#B8C0D0]">
            {t('profileLabel')}
          </span>
          <div
            className="inline-flex border border-[#A855F7]/40 bg-[#121628] p-1"
            role="group"
            aria-label={t('profileLabel')}
          >
            {profiles.map((p) => (
              <button
                key={p.key}
                type="button"
                aria-pressed={profile === p.key}
                onClick={() => setProfile(p.key)}
                className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                  profile === p.key
                    ? 'bg-[#A855F7] text-white'
                    : 'text-[#B8C0D0] hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dos paneles: Entrada + Terminal */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        {/* Panel 1: Entrada */}
        <div className="space-y-5 border border-[#A855F7]/40 bg-[#121628] p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[#A855F7]/20 pb-3">
            <h3 className="flex items-center gap-2 font-pixel text-xs text-[#00A6FF]">
              <span>[1]</span> {t('panel1Title')}
            </h3>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 border border-transparent px-2 py-1 text-xs text-[#B8C0D0] transition-colors hover:border-[#FF8B18]/60 hover:text-[#FF8B18]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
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
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t('placeholder')}
              className="w-full resize-y border border-[#A855F7]/40 bg-[#0B0B1A] p-3.5 font-mono text-sm leading-relaxed text-[#E6E6F0] placeholder-[#6B7280] focus:border-[#00D9A0] focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#B8C0D0]">
              <span>
                {result.rawWords} {result.rawWords === 1 ? t('wordSing') : t('wordPlur')} · ~
                {result.rawTokens} {t('estTokens')}
              </span>
              <span className="inline-flex items-center gap-1 text-[#00D9A0]">
                <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t('autoUpdate')}
              </span>
            </div>
          </div>

          {detectedVars.length > 0 && (
            <div className="space-y-3 border border-[#00A6FF]/40 bg-[#0B0B1A] p-3.5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00A6FF]">
                {t('varsTitle')}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {detectedVars.map((name) => (
                  <div key={name}>
                    <label
                      htmlFor={`var-${name}`}
                      className="mb-1 block font-mono text-xs text-[#00D9A0]"
                    >
                      [{name}]
                    </label>
                    <input
                      id={`var-${name}`}
                      type="text"
                      value={vars[name] || ''}
                      onChange={(e) =>
                        setVars((prev) => ({ ...prev, [name]: e.target.value }))
                      }
                      placeholder={`${name}...`}
                      className="w-full border border-[#A855F7]/40 bg-[#121628] px-2.5 py-1.5 font-mono text-xs text-[#E6E6F0] focus:border-[#00D9A0] focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-[#B8C0D0]">
              {t('intentLabel')}
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t('intentLabel')}>
              {intents.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={intent === item.key}
                  onClick={() => setIntent(item.key)}
                  className={`border px-3 py-1.5 text-xs font-bold transition-colors ${
                    intent === item.key
                      ? 'border-[#00A6FF] bg-[#00A6FF] text-[#0B0B1A]'
                      : 'border-[#A855F7]/40 bg-[#0B0B1A] text-[#B8C0D0] hover:border-[#00A6FF] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#A855F7]/20 pt-4">
            <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[#B8C0D0]">
              {t('optsLabel')}
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[
                { key: 'noHallucinate' as const, title: t('opt1Title'), desc: t('opt1Desc') },
                { key: 'direct' as const, title: t('opt2Title'), desc: t('opt2Desc') },
                { key: 'steps' as const, title: t('opt3Title'), desc: t('opt3Desc') },
                { key: 'tableList' as const, title: t('opt4Title'), desc: t('opt4Desc') },
              ].map((opt) => (
                <label
                  key={opt.key}
                  className={`flex cursor-pointer items-start gap-2.5 border p-2.5 transition-colors ${
                    opts[opt.key]
                      ? 'border-[#00D9A0] bg-[#00D9A0]/10'
                      : 'border-[#A855F7]/30 bg-[#0B0B1A] hover:border-[#A855F7]/70'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={opts[opt.key]}
                    onChange={(e) =>
                      setOpts((prev) => ({ ...prev, [opt.key]: e.target.checked }))
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#00D9A0]"
                  />
                  <span>
                    <strong className="block text-xs text-[#E6E6F0]">{opt.title}</strong>
                    <span className="mt-0.5 block text-[11px] leading-snug text-[#B8C0D0]">
                      {opt.desc}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 2: Salida en Terminal limpia */}
        <div className="space-y-4 border border-[#A855F7]/40 bg-[#121628] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A855F7]/20 pb-3">
            <h3 className="flex items-center gap-2 font-pixel text-xs text-[#00D9A0]">
              <Terminal className="h-4 w-4" aria-hidden="true" />
              {t('panel2Title')}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1 border border-[#A855F7]/40 bg-[#0B0B1A] px-2.5 py-1.5 text-xs text-[#E6E6F0] transition-colors hover:border-[#00A6FF]"
              >
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                {t('saveBtn')}
              </button>
              <button
                type="button"
                onClick={handleDownloadMd}
                className="inline-flex items-center gap-1 border border-[#A855F7]/40 bg-[#0B0B1A] px-2.5 py-1.5 text-xs text-[#E6E6F0] transition-colors hover:border-[#00A6FF]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {t('downloadBtn')}
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  copied
                    ? 'border-[#00D9A0] bg-[#00D9A0] text-[#0B0B1A]'
                    : 'border-[#A855F7] bg-[#A855F7] text-white hover:bg-[#9333EA]'
                }`}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? t('copiedBtn') : t('copyBtn')}
              </button>
            </div>
          </div>

          {/* Pestañas */}
          <div className="flex flex-wrap gap-4 border-b border-[#A855F7]/30" role="tablist">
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
                className={`inline-flex items-center gap-1.5 border-b-2 pb-2 text-xs font-bold uppercase tracking-wide transition-colors ${
                  activeTab === tab.key
                    ? 'border-[#00D9A0] text-[#00D9A0]'
                    : 'border-transparent text-[#B8C0D0] hover:text-white'
                }`}
              >
                {tab.label}
                {tab.badge !== null && (
                  <span className="border border-[#A855F7]/40 bg-[#0B0B1A] px-1.5 py-0.5 font-mono text-[10px] text-[#E6E6F0]">
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {activeTab === 'prompt' && (
            <div role="tabpanel" className="space-y-4">
              {/* Terminal limpia */}
              <div className="border border-[#00D9A0]/50 bg-[#0B0B1A]">
                <div className="flex items-center justify-between border-b border-[#00D9A0]/30 bg-[#121628] px-3 py-1.5 font-mono text-xs text-[#00D9A0]">
                  <span>promptclaro@output:~$</span>
                  <span className="text-[#B8C0D0]">{profile} · {intent}</span>
                </div>
                <pre
                  aria-live="polite"
                  className="max-h-[340px] min-h-[240px] overflow-y-auto whitespace-pre-wrap break-words p-4 font-mono text-sm leading-relaxed text-[#E6E6F0]"
                >
                  {result.finalPrompt || t('emptyOutput')}
                </pre>
              </div>

              {/* Métricas ligeras */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="border border-[#00D9A0]/40 bg-[#0B0B1A] p-3">
                  <p className="font-mono text-[10px] uppercase text-[#B8C0D0]">{t('mReduction')}</p>
                  <p className="mt-1 font-pixel text-sm text-[#00D9A0]">{result.reductionPct}%</p>
                </div>
                <div className="border border-[#00A6FF]/40 bg-[#0B0B1A] p-3">
                  <p className="font-mono text-[10px] uppercase text-[#B8C0D0]">{t('mFinal')}</p>
                  <p className="mt-1 font-mono text-xs font-bold text-[#00A6FF]">
                    ~{result.finalTokens} tok
                  </p>
                </div>
                <div className="border border-[#FF8B18]/40 bg-[#0B0B1A] p-3">
                  <p className="font-mono text-[10px] uppercase text-[#B8C0D0]">{t('mStatus')}</p>
                  <p className="mt-1 font-mono text-xs font-bold text-[#FF8B18]">{result.status}</p>
                </div>
              </div>
              <p className="font-mono text-[11px] text-[#B8C0D0]">{t('metricNote')}</p>
            </div>
          )}

          {activeTab === 'changes' && (
            <div role="tabpanel" className="max-h-[360px] min-h-[240px] space-y-3 overflow-y-auto">
              {!inputText.trim() ? (
                <div className="py-12 text-center font-mono text-sm text-[#B8C0D0]">
                  <AlertCircle className="mx-auto mb-2 h-7 w-7 opacity-50" aria-hidden="true" />
                  {t('emptyChanges')}
                </div>
              ) : (
                <>
                  <div className="border border-[#00A6FF]/40 bg-[#0B0B1A] p-3.5 text-xs">
                    <p className="mb-1 font-bold text-[#00A6FF]">{t('ch1Title')}</p>
                    <p className="text-[#B8C0D0]">{t('ch1Desc')}</p>
                  </div>

                  {result.removedItems.length > 0 ? (
                    <div className="border border-[#FF8B18]/40 bg-[#0B0B1A] p-3.5 text-xs">
                      <p className="mb-2 font-bold text-[#FF8B18]">
                        {t('ch2Title')} ({result.removedItems.length})
                      </p>
                      <div className="mb-2 flex flex-wrap gap-1.5">
                        {result.removedItems.map((item, idx) => (
                          <span
                            key={idx}
                            className="border border-[#FF8B18]/50 bg-[#FF8B18]/10 px-2 py-0.5 font-mono text-[#FF8B18] line-through"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <p className="text-[#B8C0D0]">{t('ch2Desc')}</p>
                    </div>
                  ) : (
                    <div className="border border-[#A855F7]/30 bg-[#0B0B1A] p-3.5 text-xs">
                      <p className="mb-1 font-bold text-[#E6E6F0]">{t('ch2CleanTitle')}</p>
                      <p className="text-[#B8C0D0]">{t('ch2CleanDesc')}</p>
                    </div>
                  )}

                  {result.addedImprovements.length > 0 && (
                    <div className="border border-[#00D9A0]/40 bg-[#0B0B1A] p-3.5 text-xs">
                      <p className="mb-2 font-bold text-[#00D9A0]">{t('ch3Title')}</p>
                      <ul className="list-disc space-y-1 pl-4 text-[#E6E6F0]">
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
            <div role="tabpanel" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#B8C0D0]">{t('savedHint')}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1 border border-[#A855F7]/40 bg-[#0B0B1A] px-2.5 py-1 text-xs text-[#E6E6F0] hover:border-[#00A6FF]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('exportBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 border border-[#A855F7]/40 bg-[#0B0B1A] px-2.5 py-1 text-xs text-[#E6E6F0] hover:border-[#00A6FF]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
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

              <div className="max-h-[300px] min-h-[200px] space-y-2 overflow-y-auto">
                {!savedPrompts.length ? (
                  <div className="py-12 text-center font-mono text-sm text-[#B8C0D0]">
                    <FileText className="mx-auto mb-2 h-7 w-7 opacity-50" aria-hidden="true" />
                    {t('emptySaved')}
                  </div>
                ) : (
                  savedPrompts.map((item, idx) => (
                    <div
                      key={item.id || idx}
                      className="flex flex-col gap-1.5 border border-[#A855F7]/30 bg-[#0B0B1A] p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold text-[#E6E6F0]">{item.title}</span>
                        <span className="shrink-0 font-mono text-[10px] text-[#00A6FF]">
                          {item.profile} · {item.intent}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-[#B8C0D0]">{item.date}</span>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setProfile(item.profile);
                            setIntent(item.intent);
                            setInputText(item.raw);
                            setActiveTab('prompt');
                            showToast(t('toastLoaded'));
                          }}
                          className="border border-[#00D9A0]/50 px-2.5 py-1 text-xs text-[#00D9A0] hover:bg-[#00D9A0] hover:text-[#0B0B1A]"
                        >
                          {t('loadBtn')}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSavedPrompts((prev) => prev.filter((_, i) => i !== idx));
                            showToast(t('toastDeleted'));
                          }}
                          className="border border-[#FF8B18]/50 px-2.5 py-1 text-xs text-[#FF8B18] hover:bg-[#FF8B18] hover:text-[#0B0B1A]"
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

      {/* Ejemplos interactivos */}
      <div id="ejemplos" className="mt-8 border border-[#A855F7]/30 bg-[#121628] p-5">
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-pixel text-xs text-[#A855F7]">{t('exTitle')}</h3>
            <p className="mt-1 text-xs text-[#B8C0D0]">{t('exDesc')}</p>
          </div>
          <div className="inline-flex self-start border border-[#A855F7]/40 bg-[#0B0B1A] p-1">
            <button
              type="button"
              onClick={() => setExampleTab('profesional')}
              className={`px-3 py-1 text-xs font-bold transition-colors ${
                exampleTab === 'profesional'
                  ? 'bg-[#A855F7] text-white'
                  : 'text-[#B8C0D0] hover:text-white'
              }`}
            >
              {t('exTabPro')}
            </button>
            <button
              type="button"
              onClick={() => setExampleTab('estudiantil')}
              className={`px-3 py-1 text-xs font-bold transition-colors ${
                exampleTab === 'estudiantil'
                  ? 'bg-[#00A6FF] text-[#0B0B1A]'
                  : 'text-[#B8C0D0] hover:text-white'
              }`}
            >
              {t('exTabStu')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {I18N[lang].examples[exampleTab].map(
            (ex: { title: string; tag: string; intent: Intent; text: string }, idx: number) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleLoadExample(ex)}
                className="flex flex-col gap-2 border border-[#A855F7]/30 bg-[#0B0B1A] p-3.5 text-left transition-colors hover:border-[#00D9A0]"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#E6E6F0]">{ex.title}</span>
                  <span className="shrink-0 font-mono text-[10px] uppercase text-[#00D9A0]">
                    {ex.tag}
                  </span>
                </div>
                <p className="line-clamp-3 font-mono text-xs leading-relaxed text-[#B8C0D0]">
                  {ex.text}
                </p>
              </button>
            )
          )}
        </div>
      </div>

      {/* Toast de confirmación */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 border border-[#00D9A0] bg-[#121628] px-4 py-2.5 font-mono text-xs font-bold text-[#00D9A0]"
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

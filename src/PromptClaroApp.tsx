import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import clsx from 'clsx';
import {
  Lang,
  Profile,
  Intent,
  SavedPrompt,
  STORAGE_KEY,
  LANG_KEY,
  VALID_PROFILES,
  VALID_INTENTS,
  I18N,
  countWords,
  estimateTokens,
  escapeRegex,
  triggerDownload,
  safeStorage,
  inferIntentFromText,
  extractImplicitConstraints,
  formatCustomExclusions,
  splitInstructionAndReference,
  calculatePromptQuality,
} from './utils/promptData';
import {
  PixelTerminal,
  PixelCopy,
  PixelCheck,
  PixelTrash,
  PixelBookmark,
  PixelDownload,
  PixelUpload,
  PixelWand,
  PixelBan,
  PixelGlobe,
  PixelAlert,
  PixelFile,
  PixelArrowUp,
} from './components/PixelIcons';

const LANGUAGES: Array<{ code: Lang; label: string }> = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'pt', label: 'PT' },
  { code: 'fr', label: 'FR' },
  { code: 'ca', label: 'CA' },
];

export default function PromptClaroApp() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = safeStorage.get(LANG_KEY) as Lang | null;
    return saved && saved in I18N ? saved : 'es';
  });

  const [profile, setProfile] = useState<Profile>('general');
  const [intent, setIntent] = useState<Intent>('auto');
  const [inputText, setInputText] = useState('');
  const [exclusions, setExclusions] = useState('');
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
    (key: string): any => I18N[lang]?.[key] ?? I18N.es[key] ?? key,
    [lang]
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    safeStorage.set(LANG_KEY, lang);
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
        resolvedIntent: 'redactar' as Exclude<Intent, 'auto'>,
        removedItems: [] as string[],
        addedImprovements: [] as string[],
        status: t('statusWaiting'),
        quality: { score: 0, label: '-', tips: [] as string[] },
        badgeCount: 0,
      };
    }

    let cleaned = inputText.trim();
    const removedSet = new Set<string>();

    let changed = true;
    while (changed) {
      const prev = cleaned;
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
        .replace(/^[,.;:¿¡\s]+/, '')
        .replace(/[¿?]+$/, '')
        .trim();
      changed = prev !== cleaned;
    }

    for (const [name, val] of Object.entries(vars)) {
      if (val && val.trim()) {
        const varRegex = new RegExp('\\[' + escapeRegex(name) + '\\]', 'g');
        cleaned = cleaned.replace(varRegex, val.trim());
      }
    }

    const {
      cleanedText: withoutConstraints,
      extraRules,
      extraImprovements,
    } = extractImplicitConstraints(cleaned, lang);

    cleaned = withoutConstraints;
    if (cleaned) cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);

    const resolvedIntent: Exclude<Intent, 'auto'> =
      intent === 'auto' ? inferIntentFromText(cleaned || inputText) : intent;

    const removedItems = Array.from(removedSet);
    const cleanedWords = countWords(cleaned);
    const reductionPct =
      rawWords > 0 ? Math.max(0, Math.round(((rawWords - cleanedWords) / rawWords) * 100)) : 0;

    const { rules: customExclusionRules, improvements: customExclusionImprovements } =
      formatCustomExclusions(exclusions, lang);

    const rules: string[] = [...customExclusionRules, ...extraRules];
    const addedImprovements: string[] = [...customExclusionImprovements, ...extraImprovements];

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
      if (resolvedIntent === 'analizar') {
        formatText = t('fmtTable');
        addedImprovements.push(t('impTable'));
      } else {
        formatText = t('fmtList');
        addedImprovements.push(t('impList'));
      }
    }

    const { instruction, reference } = splitInstructionAndReference(cleaned || inputText.trim());
    const unresolvedVarsCount = detectedVars.filter((v) => !vars[v] || !vars[v].trim()).length;

    const quality = calculatePromptQuality({
      instruction,
      reference,
      unresolvedVarsCount,
      rulesCount: rules.length,
      exclusions,
      lang,
    });

    if (reference) {
      addedImprovements.push(
        lang === 'en'
          ? 'Reference material separated from main instruction.'
          : 'Material de referencia separado de la orden principal.'
      );
    }

    const promptSections = [
      t('blockRole') + ':\n' + I18N[lang].roles[profile],
      t('blockGoal') + ':\n' + I18N[lang].intents[resolvedIntent] + ' (' + instruction + ')',
    ];

    if (reference) {
      const refHeader = lang === 'en' ? 'REFERENCE MATERIAL' : 'MATERIAL DE REFERENCIA';
      promptSections.push(refHeader + ':\n"""\n' + reference + '\n"""');
    }

    promptSections.push(t('blockRules') + ':\n' + rules.join('\n'));
    promptSections.push(t('blockFormat') + ':\n' + formatText);

    const finalPrompt = promptSections.join('\n\n');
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
      resolvedIntent,
      removedItems,
      addedImprovements,
      status,
      quality,
      badgeCount: removedItems.length + addedImprovements.length + 1,
    };
  }, [inputText, exclusions, vars, detectedVars, opts, profile, intent, lang, t]);

  const handleCopy = useCallback(() => {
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
  }, [inputText, result.finalPrompt, showToast, t]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleCopy();
    }
  };

  const handleSave = () => {
    const raw = inputText.trim();
    if (!raw) return showToast(t('toastWriteFirst'));
    const newItem: SavedPrompt = {
      id: Date.now(),
      title: raw.slice(0, 44) + (raw.length > 44 ? '...' : ''),
      raw,
      exclusions: exclusions.trim(),
      profile,
      intent,
      date: new Date().toLocaleDateString(),
    };
    setSavedPrompts((prev) => [newItem, ...prev].slice(0, 50));
    showToast(t('toastSaved'));
  };

  const handleDownloadMd = () => {
    if (!inputText.trim()) return showToast(t('toastWriteFirst'));
    triggerDownload(result.finalPrompt, 'promptclaro-' + Date.now() + '.md', 'text/markdown;charset=utf-8');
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
            exclusions: typeof item.exclusions === 'string' ? item.exclusions.trim() : '',
            profile: VALID_PROFILES.has(item.profile) ? item.profile : 'general',
            intent: VALID_INTENTS.has(item.intent) ? item.intent : 'auto',
            date: typeof item.date === 'string' ? item.date : new Date().toLocaleDateString(),
          }));
        if (!validItems.length) return showToast(t('toastInvalidJson'));
        setSavedPrompts((prev) => [...validItems, ...prev].slice(0, 100));
        showToast('+' + validItems.length + ' prompts');
      } catch {
        showToast(t('toastInvalidJson'));
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleLoadExample = (ex: { intent: Intent; text: string; exclusions?: string }) => {
    setProfile(exampleTab);
    setIntent(ex.intent);
    setInputText(ex.text);
    setExclusions(ex.exclusions || '');
    setVars({});
    setActiveTab('prompt');
    showToast(t('toastLoaded'));
    const target = document.getElementById('generador');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus({ preventScroll: true });
    }
  };

  const handleClear = () => {
    setInputText('');
    setExclusions('');
    setVars({});
    showToast(t('toastCleared'));
    inputRef.current?.focus();
  };

  const toggleExclusionChip = (chip: string) => {
    setExclusions((prev) => {
      const term = chip.toLowerCase();
      const parts = prev.split(/,\s*/).filter(Boolean);
      if (parts.some((p) => p.toLowerCase() === term)) {
        return parts.filter((p) => p.toLowerCase() !== term).join(', ');
      }
      return [...parts, term].join(', ');
    });
  };

  const profiles: Array<{ key: Profile; label: string }> = [
    { key: 'general', label: t('profGeneral') },
    { key: 'estudiantil', label: t('profStudent') },
    { key: 'profesional', label: t('profPro') },
  ];

  const intents: Array<{ key: Intent; label: string }> = [
    { key: 'auto', label: t('intAuto') },
    { key: 'resumir', label: t('intSummarize') },
    { key: 'explicar', label: t('intExplain') },
    { key: 'redactar', label: t('intDraft') },
    { key: 'analizar', label: t('intAnalyze') },
    { key: 'ideas', label: t('intIdeas') },
  ];

  const optionItems = [
    { key: 'noHallucinate' as const, title: t('opt1Title'), desc: t('opt1Desc') },
    { key: 'direct' as const, title: t('opt2Title'), desc: t('opt2Desc') },
    { key: 'steps' as const, title: t('opt3Title'), desc: t('opt3Desc') },
    { key: 'tableList' as const, title: t('opt4Title'), desc: t('opt4Desc') },
  ];

  const tabsList = [
    { key: 'prompt' as const, label: t('tabPrompt'), badge: null },
    { key: 'changes' as const, label: t('tabChanges'), badge: result.badgeCount },
    { key: 'saved' as const, label: t('tabSaved'), badge: savedPrompts.length },
  ];

  return (
    <div id="top" className="mx-auto max-w-6xl px-4 py-6 text-[#F8FAFC] sm:px-6">
      {/* Navegación principal unificada */}
      <nav
        aria-label="Navegación principal"
        className="pixel-card mb-8 flex flex-wrap items-center justify-between gap-4 px-4 py-3"
      >
        <div className="flex items-center gap-3">
          <span className="inline-block h-3 w-3 bg-[#00D9A0]" aria-hidden="true" />
          <a href="#top" className="font-pixel text-sm text-[#F8FAFC] hover:text-[#00D9A0]">
            PromptClaro
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-4 font-mono text-xs font-semibold text-[#CBD5E1]">
            <a href="#generador" className="hover:text-[#00D9A0]">
              {t('panel1Title')}
            </a>
            <a href="#ejemplos" className="hover:text-[#00A6FF]">
              {t('exTitle')}
            </a>
          </div>

          <div
            className="inline-flex items-center gap-1 border-2 border-[#A855F7]/50 bg-[#0B0B1A] p-1"
            role="group"
            aria-label="Seleccionar idioma"
          >
            <PixelGlobe className="ml-1.5 h-3.5 w-3.5 text-[#00D9A0]" />
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                aria-pressed={lang === item.code}
                onClick={() => setLang(item.code)}
                className={clsx(
                  'px-2 py-0.5 font-mono text-xs font-bold transition-colors',
                  lang === item.code
                    ? 'bg-[#A855F7] text-white'
                    : 'text-[#CBD5E1] hover:text-white'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Cabecera */}
      <header
        id="generador"
        className="mb-6 flex flex-col justify-between gap-4 border-b-2 border-[#A855F7]/30 pb-5 md:flex-row md:items-end"
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00D9A0]">
            {t('demoKicker')}
          </span>
          <h1 className="mt-2 font-pixel text-lg text-[#F8FAFC] sm:text-xl">{t('demoTitle')}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">{t('demoDesc')}</p>
        </div>

        <div className="shrink-0">
          <span className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]">
            {t('profileLabel')}
          </span>
          <div
            className="inline-flex border-2 border-[#A855F7]/50 bg-[#121628] p-1"
            role="group"
            aria-label={t('profileLabel')}
          >
            {profiles.map((p) => (
              <button
                key={p.key}
                type="button"
                aria-pressed={profile === p.key}
                onClick={() => setProfile(p.key)}
                className={clsx(
                  'px-3 py-1.5 text-xs font-bold transition-colors',
                  profile === p.key
                    ? 'bg-[#A855F7] text-white'
                    : 'text-[#CBD5E1] hover:text-white'
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Área de trabajo principal */}
      <main className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        {/* Panel 1: Entrada */}
        <section aria-labelledby="heading-input" className="pixel-card space-y-5 p-5">
          <div className="flex items-center justify-between gap-2 border-b-2 border-[#A855F7]/25 pb-3">
            <h2 id="heading-input" className="flex items-center gap-2 font-pixel text-xs text-[#00A6FF]">
              <span>[1]</span> {t('panel1Title')}
            </h2>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 border border-transparent px-2.5 py-1 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#FF8B18] hover:text-[#FF8B18]"
            >
              <PixelTrash className="h-3.5 w-3.5" />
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
              rows={5}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('placeholder')}
              className="pixel-box w-full resize-y p-3.5 font-mono text-sm leading-relaxed text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#00D9A0] focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#CBD5E1]">
              <span>
                {result.rawWords} {result.rawWords === 1 ? t('wordSing') : t('wordPlur')} · ~
                {result.rawTokens} {t('estTokens')}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#00D9A0]">
                <PixelWand className="h-3.5 w-3.5" />
                {t('autoUpdate')}
              </span>
            </div>
          </div>

          {/* Variables detectadas */}
          {detectedVars.length > 0 && (
            <div className="space-y-3 border-2 border-[#00A6FF]/50 bg-[#0B0B1A] p-3.5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#00A6FF]">
                {t('varsTitle')}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {detectedVars.map((name) => (
                  <div key={name}>
                    <label
                      htmlFor={'var-' + name}
                      className="mb-1 block font-mono text-xs font-bold text-[#00D9A0]"
                    >
                      [{name}]
                    </label>
                    <input
                      id={'var-' + name}
                      type="text"
                      value={vars[name] || ''}
                      onChange={(e) =>
                        setVars((prev) => ({ ...prev, [name]: e.target.value }))
                      }
                      placeholder={name + '...'}
                      className="w-full border-2 border-[#A855F7]/40 bg-[#121628] px-2.5 py-1.5 font-mono text-xs text-[#F8FAFC] focus:border-[#00D9A0] focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Campo de exclusiones personalizadas */}
          <div className="space-y-2 border-2 border-[#FF8B18]/40 bg-[#0B0B1A] p-3.5">
            <label
              htmlFor="prompt-exclusions"
              className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FF8B18]"
            >
              <PixelBan className="h-3.5 w-3.5" />
              {t('exclusionsLabel')}
            </label>
            <input
              id="prompt-exclusions"
              type="text"
              value={exclusions}
              onChange={(e) => setExclusions(e.target.value)}
              placeholder={t('exclusionsPlaceholder')}
              className="w-full border-2 border-[#A855F7]/40 bg-[#121628] px-3 py-1.5 font-mono text-xs text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#FF8B18] focus:outline-none"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(t('exclusionChips') as string[]).map((chip) => {
                const isActive = exclusions
                  .toLowerCase()
                  .split(/,\s*/)
                  .includes(chip.toLowerCase());
                return (
                  <button
                    key={chip}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => toggleExclusionChip(chip)}
                    className={clsx(
                      'border px-2.5 py-1 font-mono text-xs transition-colors',
                      isActive
                        ? 'border-[#FF8B18] bg-[#FF8B18] font-bold text-[#0B0B1A]'
                        : 'border-[#FF8B18]/40 bg-[#121628] text-[#CBD5E1] hover:border-[#FF8B18] hover:text-white'
                    )}
                  >
                    {isActive ? '✓ ' : '+ '}
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selector de intención */}
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#CBD5E1]">
              {t('intentLabel')}
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t('intentLabel')}>
              {intents.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={intent === item.key}
                  onClick={() => setIntent(item.key)}
                  className={clsx(
                    'border-2 px-3 py-1.5 text-xs font-bold transition-colors',
                    intent === item.key
                      ? 'border-[#00A6FF] bg-[#00A6FF] text-[#0B0B1A]'
                      : 'border-[#A855F7]/40 bg-[#0B0B1A] text-[#CBD5E1] hover:border-[#00A6FF] hover:text-white'
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Reglas de precisión */}
          <div className="border-t-2 border-[#A855F7]/25 pt-4">
            <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#CBD5E1]">
              {t('optsLabel')}
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {optionItems.map((opt) => (
                <label
                  key={opt.key}
                  className={clsx(
                    'flex cursor-pointer items-start gap-2.5 border-2 p-2.5 transition-colors',
                    opts[opt.key]
                      ? 'border-[#00D9A0] bg-[#00D9A0]/10'
                      : 'border-[#A855F7]/30 bg-[#0B0B1A] hover:border-[#A855F7]/70'
                  )}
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
                    <strong className="block text-xs font-bold text-[#F8FAFC]">{opt.title}</strong>
                    <span className="mt-0.5 block text-xs leading-snug text-[#CBD5E1]">
                      {opt.desc}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Panel 2: Salida en Terminal */}
        <section aria-labelledby="heading-output" className="pixel-card space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#A855F7]/25 pb-3">
            <h2 id="heading-output" className="flex items-center gap-2 font-pixel text-xs text-[#00D9A0]">
              <PixelTerminal className="h-4 w-4" />
              {t('panel2Title')}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1 border-2 border-[#A855F7]/50 bg-[#0B0B1A] px-2.5 py-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#00A6FF]"
              >
                <PixelBookmark className="h-3.5 w-3.5" />
                {t('saveBtn')}
              </button>
              <button
                type="button"
                onClick={handleDownloadMd}
                className="inline-flex items-center gap-1 border-2 border-[#A855F7]/50 bg-[#0B0B1A] px-2.5 py-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#00A6FF]"
              >
                <PixelDownload className="h-3.5 w-3.5" />
                {t('downloadBtn')}
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className={clsx(
                  'pixel-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold',
                  copied
                    ? 'border-[#00D9A0] bg-[#00D9A0] text-[#0B0B1A]'
                    : 'border-[#A855F7] bg-[#A855F7] text-white hover:bg-[#9333EA]'
                )}
              >
                {copied ? <PixelCheck className="h-3.5 w-3.5" /> : <PixelCopy className="h-3.5 w-3.5" />}
                {copied ? t('copiedBtn') : t('copyBtn')}
              </button>
            </div>
          </div>

          {/* Pestañas accesibles */}
          <div className="flex flex-wrap gap-4 border-b-2 border-[#A855F7]/30" role="tablist">
            {tabsList.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                id={'tab-' + tab.key}
                aria-controls={'panel-' + tab.key}
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={clsx(
                  'inline-flex items-center gap-1.5 border-b-2 pb-2 text-xs font-bold uppercase tracking-wide transition-colors',
                  activeTab === tab.key
                    ? 'border-[#00D9A0] text-[#00D9A0]'
                    : 'border-transparent text-[#CBD5E1] hover:text-white'
                )}
              >
                {tab.label}
                {tab.badge !== null && (
                  <span className="border border-[#A855F7]/50 bg-[#0B0B1A] px-1.5 py-0.5 font-mono text-[11px] text-[#F8FAFC]">
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {activeTab === 'prompt' && (
            <div id="panel-prompt" role="tabpanel" aria-labelledby="tab-prompt" className="space-y-4">
              <div className="border-2 border-[#00D9A0]/60 bg-[#0B0B1A]">
                <div className="flex items-center justify-between border-b-2 border-[#00D9A0]/30 bg-[#121628] px-3 py-1.5 font-mono text-xs text-[#00D9A0]">
                  <span>promptclaro@output:~$</span>
                  <span className="text-[#CBD5E1]">
                    {profile} · {intent === 'auto' ? 'auto (' + result.resolvedIntent + ')' : intent}
                  </span>
                </div>
                <pre
                  aria-live="polite"
                  className="max-h-[360px] min-h-[250px] overflow-y-auto whitespace-pre-wrap break-words p-4 font-mono text-sm leading-relaxed text-[#F8FAFC]"
                >
                  {result.finalPrompt || t('emptyOutput')}
                </pre>
              </div>

              {/* Métricas alineadas */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="border-2 border-[#00D9A0]/50 bg-[#0B0B1A] p-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#CBD5E1]">
                    {t('mReduction')}
                  </p>
                  <p className="mt-1.5 font-pixel text-sm text-[#00D9A0]">{result.reductionPct}%</p>
                </div>
                <div className="border-2 border-[#00A6FF]/50 bg-[#0B0B1A] p-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#CBD5E1]">
                    {t('mFinal')}
                  </p>
                  <p className="mt-1.5 font-mono text-sm font-bold text-[#00A6FF]">
                    ~{result.finalTokens} tok
                  </p>
                </div>
                <div className="border-2 border-[#FF8B18]/50 bg-[#0B0B1A] p-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#CBD5E1]">
                    {t('mStatus')}
                  </p>
                  <p className="mt-1.5 font-mono text-sm font-bold text-[#FF8B18]">{result.status}</p>
                </div>
              </div>

              {/* Medidor de Calidad (0-100) */}
              <div className="border-2 border-[#A855F7]/40 bg-[#0B0B1A] p-3">
                <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-[#CBD5E1]">
                    {lang === 'en' ? 'Prompt Quality Score' : 'Calidad del Prompt'}
                  </span>
                  <span
                    className={clsx(
                      'font-bold',
                      result.quality.score >= 85
                        ? 'text-[#00D9A0]'
                        : result.quality.score >= 60
                          ? 'text-[#00A6FF]'
                          : 'text-[#FF8B18]'
                    )}
                  >
                    {result.quality.score}/100 · {result.quality.label}
                  </span>
                </div>
                <div
                  className="h-2.5 w-full overflow-hidden bg-[#121628]"
                  role="progressbar"
                  aria-label="Calidad del prompt"
                  aria-valuenow={result.quality.score}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={clsx(
                      'h-full transition-all duration-300',
                      result.quality.score >= 85
                        ? 'bg-[#00D9A0]'
                        : result.quality.score >= 60
                          ? 'bg-[#00A6FF]'
                          : 'bg-[#FF8B18]'
                    )}
                    style={{ width: result.quality.score + '%' }}
                  />
                </div>
                {result.quality.tips.length > 0 && inputText.trim() && (
                  <p className="mt-2 font-mono text-xs text-[#CBD5E1]">
                    💡 {result.quality.tips[0]}
                  </p>
                )}
              </div>

              <p className="font-mono text-xs text-[#CBD5E1]">{t('metricNote')}</p>
            </div>
          )}

          {activeTab === 'changes' && (
            <div
              id="panel-changes"
              role="tabpanel"
              aria-labelledby="tab-changes"
              className="max-h-[420px] min-h-[260px] space-y-3 overflow-y-auto"
            >
              {!inputText.trim() ? (
                <div className="py-12 text-center font-mono text-sm text-[#CBD5E1]">
                  <PixelAlert className="mx-auto mb-2 h-7 w-7 opacity-60" />
                  {t('emptyChanges')}
                </div>
              ) : (
                <>
                  <div className="border-2 border-[#00A6FF]/50 bg-[#0B0B1A] p-3.5 text-sm">
                    <p className="mb-1 font-bold text-[#00A6FF]">{t('ch1Title')}</p>
                    <p className="text-[#CBD5E1]">{t('ch1Desc')}</p>
                  </div>

                  {result.removedItems.length > 0 ? (
                    <div className="border-2 border-[#FF8B18]/50 bg-[#0B0B1A] p-3.5 text-sm">
                      <p className="mb-2 font-bold text-[#FF8B18]">
                        {t('ch2Title')} ({result.removedItems.length})
                      </p>
                      <div className="mb-2 flex flex-wrap gap-1.5">
                        {result.removedItems.map((item, idx) => (
                          <span
                            key={idx}
                            className="border border-[#FF8B18]/60 bg-[#FF8B18]/15 px-2 py-0.5 font-mono text-xs text-[#FF8B18] line-through"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <p className="text-[#CBD5E1]">{t('ch2Desc')}</p>
                    </div>
                  ) : (
                    <div className="border-2 border-[#A855F7]/40 bg-[#0B0B1A] p-3.5 text-sm">
                      <p className="mb-1 font-bold text-[#F8FAFC]">{t('ch2CleanTitle')}</p>
                      <p className="text-[#CBD5E1]">{t('ch2CleanDesc')}</p>
                    </div>
                  )}

                  {result.addedImprovements.length > 0 && (
                    <div className="border-2 border-[#00D9A0]/50 bg-[#0B0B1A] p-3.5 text-sm">
                      <p className="mb-2 font-bold text-[#00D9A0]">{t('ch3Title')}</p>
                      <ul className="list-disc space-y-1 pl-4 text-[#F8FAFC]">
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
            <div id="panel-saved" role="tabpanel" aria-labelledby="tab-saved" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#CBD5E1]">{t('savedHint')}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1 border-2 border-[#A855F7]/40 bg-[#0B0B1A] px-2.5 py-1 text-xs font-semibold text-[#F8FAFC] hover:border-[#00A6FF]"
                  >
                    <PixelDownload className="h-3.5 w-3.5" />
                    {t('exportBtn')}
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 border-2 border-[#A855F7]/40 bg-[#0B0B1A] px-2.5 py-1 text-xs font-semibold text-[#F8FAFC] hover:border-[#00A6FF]"
                  >
                    <PixelUpload className="h-3.5 w-3.5" />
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

              <div className="max-h-[340px] min-h-[220px] space-y-2 overflow-y-auto">
                {!savedPrompts.length ? (
                  <div className="py-12 text-center font-mono text-sm text-[#CBD5E1]">
                    <PixelFile className="mx-auto mb-2 h-7 w-7 opacity-60" />
                    {t('emptySaved')}
                  </div>
                ) : (
                  savedPrompts.map((item, idx) => (
                    <div
                      key={item.id || idx}
                      className="flex flex-col gap-1.5 border-2 border-[#A855F7]/35 bg-[#0B0B1A] p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-bold text-[#F8FAFC]">{item.title}</span>
                        <span className="shrink-0 font-mono text-xs text-[#00A6FF]">
                          {item.profile} · {item.intent}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#CBD5E1]">{item.date}</span>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setProfile(item.profile);
                            setIntent(item.intent);
                            setInputText(item.raw);
                            setExclusions(item.exclusions || '');
                            setActiveTab('prompt');
                            showToast(t('toastLoaded'));
                          }}
                          className="border border-[#00D9A0] px-2.5 py-1 text-xs font-bold text-[#00D9A0] hover:bg-[#00D9A0] hover:text-[#0B0B1A]"
                        >
                          {t('loadBtn')}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSavedPrompts((prev) => prev.filter((_, i) => i !== idx));
                            showToast(t('toastDeleted'));
                          }}
                          className="border border-[#FF8B18] px-2.5 py-1 text-xs font-bold text-[#FF8B18] hover:bg-[#FF8B18] hover:text-[#0B0B1A]"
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
        </section>
      </main>

      {/* Ejemplos interactivos */}
      <section id="ejemplos" aria-labelledby="heading-examples" className="pixel-card mt-8 p-5">
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 id="heading-examples" className="font-pixel text-xs text-[#A855F7]">
              {t('exTitle')}
            </h2>
            <p className="mt-1.5 text-sm text-[#CBD5E1]">{t('exDesc')}</p>
          </div>
          <div className="inline-flex self-start border-2 border-[#A855F7]/50 bg-[#0B0B1A] p-1">
            <button
              type="button"
              aria-pressed={exampleTab === 'profesional'}
              onClick={() => setExampleTab('profesional')}
              className={clsx(
                'px-3 py-1 text-xs font-bold transition-colors',
                exampleTab === 'profesional'
                  ? 'bg-[#A855F7] text-white'
                  : 'text-[#CBD5E1] hover:text-white'
              )}
            >
              {t('exTabPro')}
            </button>
            <button
              type="button"
              aria-pressed={exampleTab === 'estudiantil'}
              onClick={() => setExampleTab('estudiantil')}
              className={clsx(
                'px-3 py-1 text-xs font-bold transition-colors',
                exampleTab === 'estudiantil'
                  ? 'bg-[#00A6FF] text-[#0B0B1A]'
                  : 'text-[#CBD5E1] hover:text-white'
              )}
            >
              {t('exTabStu')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {I18N[lang].examples[exampleTab].map(
            (
              ex: { title: string; tag: string; intent: Intent; text: string; exclusions?: string },
              idx: number
            ) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleLoadExample(ex)}
                className="flex flex-col gap-2 border-2 border-[#A855F7]/35 bg-[#0B0B1A] p-3.5 text-left transition-colors hover:border-[#00D9A0]"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#F8FAFC]">{ex.title}</span>
                  <span className="shrink-0 font-mono text-[11px] font-bold uppercase text-[#00D9A0]">
                    {ex.tag}
                  </span>
                </div>
                <p className="line-clamp-3 font-mono text-xs leading-relaxed text-[#CBD5E1]">
                  {ex.text}
                </p>
              </button>
            )
          )}
        </div>
      </section>

      {/* Pie de página accesible */}
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#A855F7]/25 pt-5 font-mono text-xs text-[#CBD5E1]">
        <span>PromptClaro · Open Source (MIT) · 100% Local</span>
        <a
          href="#top"
          className="inline-flex items-center gap-1 border border-[#A855F7]/50 bg-[#121628] px-3 py-1.5 text-[#F8FAFC] hover:border-[#00D9A0] hover:text-[#00D9A0]"
        >
          <PixelArrowUp className="h-3.5 w-3.5" />
          Subir
        </a>
      </footer>

      {/* Toast accesible */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="pixel-card fixed bottom-5 right-5 z-50 flex items-center gap-2 border-[#00D9A0] px-4 py-2.5 font-mono text-xs font-bold text-[#00D9A0]"
        >
          <PixelCheck className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}


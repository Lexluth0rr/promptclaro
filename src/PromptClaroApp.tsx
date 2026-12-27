import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
const clsx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ");
import {
  Lang,
  Profile,
  Intent,
  SavedPrompt,
  STORAGE_KEY,
  LANG_KEY,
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
  parseAndValidateSavedPrompts,
} from './utils/promptData';
import {
  PixelCheck,
  PixelGlobe,
  PixelAlert,
  PixelArrowUp,
} from './components/PixelIcons';
import { InputWorkspace } from './components/InputWorkspace';
import { OutputWorkspace } from './components/OutputWorkspace';

const LANGUAGES: Array<{ code: Lang; label: string }> = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'pt', label: 'PT' },
  { code: 'fr', label: 'FR' },
  { code: 'ca', label: 'CA' },
];

const MAX_IMPORT_BYTES = 1024 * 1024;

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
  const [savedSearch, setSavedSearch] = useState('');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);

  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>(() => {
    const raw = safeStorage.get(STORAGE_KEY, '[]');
    if (!raw) return [];
    try {
      return parseAndValidateSavedPrompts(raw) || [];
    } catch {
      return [];
    }
  });

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const terminalRef = useRef<HTMLPreElement | null>(null);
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

  const showToast = useCallback((msg: string, isError = false) => {
    setToast({ msg, isError });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const detectedVars = useMemo(() => {
    const matches = inputText.match(/\[([^\[\]]+)\]/g) || [];
    return [...new Set(matches.map((m) => m.slice(1, -1).trim()).filter(Boolean))];
  }, [inputText]);

  const filteredSavedPrompts = useMemo(() => {
    const q = savedSearch.trim().toLowerCase();
    if (!q) return savedPrompts;
    return savedPrompts.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.raw.toLowerCase().includes(q) ||
        item.profile.toLowerCase().includes(q)
    );
  }, [savedPrompts, savedSearch]);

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
        .replace(/[ \t]+/g, ' ')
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

  const selectTerminalFallback = () => {
    if (!terminalRef.current) return;
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(terminalRef.current);
    selection?.removeAllRanges();
    selection?.addRange(range);
  };

  const handleCopy = useCallback(async () => {
    if (!inputText.trim()) return showToast(t('toastWriteFirst'), true);

    const onOk = () => {
      setCopied(true);
      showToast(t('toastCopied'));
      setTimeout(() => setCopied(false), 1800);
    };

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(result.finalPrompt);
        onOk();
        return;
      }
    } catch {
      // fallback
    }

    try {
      const ta = document.createElement('textarea');
      ta.value = result.finalPrompt;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) {
        onOk();
        return;
      }
    } catch {
      // fallback
    }

    selectTerminalFallback();
    showToast(t('toastCopyBlocked'), true);
  }, [inputText, result.finalPrompt, showToast, t]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleCopy();
    }
  };

  const handleSave = () => {
    const raw = inputText.trim();
    if (!raw) return showToast(t('toastWriteFirst'), true);

    const existingIdx = savedPrompts.findIndex((item) => item.raw === raw);
    const updatedItem: SavedPrompt = {
      id: existingIdx >= 0 ? savedPrompts[existingIdx].id : Date.now(),
      title: raw.slice(0, 48) + (raw.length > 48 ? '...' : ''),
      raw,
      exclusions: exclusions.trim(),
      profile,
      intent,
      date: new Date().toLocaleDateString(),
    };

    if (existingIdx >= 0) {
      setSavedPrompts((prev) => {
        const copy = [...prev];
        copy.splice(existingIdx, 1);
        return [updatedItem, ...copy];
      });
      showToast(t('toastAlreadySaved'));
    } else {
      setSavedPrompts((prev) => [updatedItem, ...prev].slice(0, 60));
      showToast(t('toastSaved'));
    }
  };

  const handleDownloadMd = () => {
    if (!inputText.trim()) return showToast(t('toastWriteFirst'), true);
    triggerDownload(result.finalPrompt, 'promptclaro-' + Date.now() + '.md', 'text/markdown;charset=utf-8');
    showToast(t('toastDownloaded'));
  };

  const handleExportJson = () => {
    if (!savedPrompts.length) return showToast(t('toastEmptyExport'), true);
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

    if (file.size > MAX_IMPORT_BYTES) {
      showToast(t('toastFileTooLarge'), true);
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const validItems = parseAndValidateSavedPrompts(String(reader.result));
        if (!validItems) {
          showToast(t('toastInvalidJson'), true);
          return;
        }
        setSavedPrompts((prev) => {
          const existingRaw = new Set(prev.map((p) => p.raw));
          const uniqueNew = validItems.filter((item) => !existingRaw.has(item.raw));
          return [...uniqueNew, ...prev].slice(0, 100);
        });
        showToast('+' + validItems.length + ' prompts');
      } catch {
        showToast(t('toastInvalidJson'), true);
      } finally {
        e.target.value = '';
      }
    };
    reader.onerror = () => {
      showToast(t('toastInvalidJson'), true);
      e.target.value = '';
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

  return (
    <div id="top" className="mx-auto max-w-6xl px-4 py-6 text-[#F8FAFC] sm:px-6">
      <nav
        aria-label="Navegación principal"
        className="pixel-surface mb-8 flex flex-wrap items-center justify-between gap-4 px-5 py-3.5"
      >
        <div className="flex items-center gap-3">
          <span className="inline-block h-3.5 w-3.5 bg-[#00D9A0]" aria-hidden="true" />
          <a href="#top" className="font-pixel text-sm text-[#F8FAFC] hover:text-[#00D9A0]">
            PromptClaro
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-4 font-mono text-sm font-semibold text-[#E2E8F0]">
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
            <PixelGlobe className="ml-1.5 h-4 w-4 text-[#00D9A0]" />
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                aria-pressed={lang === item.code}
                onClick={() => setLang(item.code)}
                className={clsx(
                  'px-2.5 py-1 font-mono text-xs font-bold transition-colors',
                  lang === item.code
                    ? 'bg-[#A855F7] text-white'
                    : 'text-[#E2E8F0] hover:text-white'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <header
        id="generador"
        className="mb-6 flex flex-col justify-between gap-4 border-b-2 border-[#A855F7]/30 pb-5 md:flex-row md:items-end"
      >
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#00D9A0]">
            {t('demoKicker')}
          </span>
          <h1 className="mt-2 font-pixel text-lg text-[#F8FAFC] sm:text-xl">{t('demoTitle')}</h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#E2E8F0]">{t('demoDesc')}</p>
        </div>

        <div className="shrink-0">
          <span className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wide text-[#E2E8F0]">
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
                  'px-3.5 py-2 text-sm font-bold transition-colors',
                  profile === p.key
                    ? 'bg-[#A855F7] text-white'
                    : 'text-[#E2E8F0] hover:text-white'
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <InputWorkspace
          t={t}
          inputRef={inputRef}
          inputText={inputText}
          setInputText={setInputText}
          onKeyDown={handleKeyDown}
          onClear={handleClear}
          rawWords={result.rawWords}
          rawTokens={result.rawTokens}
          detectedVars={detectedVars}
          vars={vars}
          setVars={setVars}
          exclusions={exclusions}
          setExclusions={setExclusions}
          toggleExclusionChip={toggleExclusionChip}
          intent={intent}
          setIntent={setIntent}
          opts={opts}
          setOpts={setOpts}
        />

        <OutputWorkspace
          t={t}
          lang={lang}
          profile={profile}
          intent={intent}
          inputText={inputText}
          copied={copied}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          terminalRef={terminalRef}
          fileInputRef={fileInputRef}
          onSave={handleSave}
          onDownloadMd={handleDownloadMd}
          onCopy={handleCopy}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          savedPrompts={savedPrompts}
          filteredSavedPrompts={filteredSavedPrompts}
          savedSearch={savedSearch}
          setSavedSearch={setSavedSearch}
          onClearAllSaved={() => {
            setSavedPrompts([]);
            setSavedSearch('');
            showToast(t('toastClearedAll'));
          }}
          onLoadSaved={(item) => {
            setProfile(item.profile);
            setIntent(item.intent);
            setInputText(item.raw);
            setExclusions(item.exclusions || '');
            setActiveTab('prompt');
            showToast(t('toastLoaded'));
          }}
          onDeleteSaved={(id) => {
            setSavedPrompts((prev) => prev.filter((p) => p.id !== id));
            showToast(t('toastDeleted'));
          }}
          result={result}
        />
      </main>

      <section id="ejemplos" aria-labelledby="heading-examples" className="pixel-surface mt-8 p-5 sm:p-6">
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 id="heading-examples" className="font-pixel text-xs text-[#A855F7]">
              {t('exTitle')}
            </h2>
            <p className="mt-1.5 text-sm text-[#E2E8F0]">{t('exDesc')}</p>
          </div>
          <div className="inline-flex self-start border-2 border-[#A855F7]/50 bg-[#0B0B1A] p-1">
            <button
              type="button"
              aria-pressed={exampleTab === 'profesional'}
              onClick={() => setExampleTab('profesional')}
              className={clsx(
                'px-3.5 py-1.5 text-xs font-bold transition-colors',
                exampleTab === 'profesional'
                  ? 'bg-[#A855F7] text-white'
                  : 'text-[#E2E8F0] hover:text-white'
              )}
            >
              {t('exTabPro')}
            </button>
            <button
              type="button"
              aria-pressed={exampleTab === 'estudiantil'}
              onClick={() => setExampleTab('estudiantil')}
              className={clsx(
                'px-3.5 py-1.5 text-xs font-bold transition-colors',
                exampleTab === 'estudiantil'
                  ? 'bg-[#00A6FF] text-[#0B0B1A]'
                  : 'text-[#E2E8F0] hover:text-white'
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
                className="flex flex-col gap-2 border-2 border-[#A855F7]/35 bg-[#0B0B1A] p-4 text-left transition-colors hover:border-[#00D9A0]"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#F8FAFC]">{ex.title}</span>
                  <span className="shrink-0 font-mono text-xs font-bold uppercase text-[#00D9A0]">
                    {ex.tag}
                  </span>
                </div>
                <p className="line-clamp-3 font-mono text-xs leading-relaxed text-[#E2E8F0]">
                  {ex.text}
                </p>
              </button>
            )
          )}
        </div>
      </section>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#A855F7]/25 pt-5 font-mono text-xs text-[#E2E8F0]">
        <span>PromptClaro · Open Source (MIT) · 100% Local</span>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 border-2 border-[#A855F7]/50 bg-[#121628] px-3.5 py-2 font-bold text-[#F8FAFC] hover:border-[#00D9A0] hover:text-[#00D9A0]"
        >
          <PixelArrowUp className="h-3.5 w-3.5" />
          Subir
        </a>
      </footer>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={clsx(
            'pixel-surface fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 font-mono text-xs font-bold',
            toast.isError
              ? 'border-[#FF8B18] text-[#FF8B18]'
              : 'border-[#00D9A0] text-[#00D9A0]'
          )}
        >
          {toast.isError ? (
            <PixelAlert className="h-4 w-4 shrink-0" />
          ) : (
            <PixelCheck className="h-4 w-4 shrink-0" />
          )}
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  );
}


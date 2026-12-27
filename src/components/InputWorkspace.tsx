import React from 'react';
const clsx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ");
import { Intent } from '../utils/promptData';
import { PixelTrash, PixelWand, PixelBan } from './PixelIcons';

interface InputWorkspaceProps {
  t: (key: string) => any;
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
  inputText: string;
  setInputText: (val: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  onClear: () => void;
  rawWords: number;
  rawTokens: number;
  detectedVars: string[];
  vars: Record<string, string>;
  setVars: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  exclusions: string;
  setExclusions: (val: string) => void;
  toggleExclusionChip: (chip: string) => void;
  intent: Intent;
  setIntent: (val: Intent) => void;
  opts: {
    noHallucinate: boolean;
    direct: boolean;
    steps: boolean;
    tableList: boolean;
  };
  setOpts: React.Dispatch<
    React.SetStateAction<{
      noHallucinate: boolean;
      direct: boolean;
      steps: boolean;
      tableList: boolean;
    }>
  >;
}

export function InputWorkspace({
  t,
  inputRef,
  inputText,
  setInputText,
  onKeyDown,
  onClear,
  rawWords,
  rawTokens,
  detectedVars,
  vars,
  setVars,
  exclusions,
  setExclusions,
  toggleExclusionChip,
  intent,
  setIntent,
  opts,
  setOpts,
}: InputWorkspaceProps) {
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

  return (
    <section aria-labelledby="heading-input" className="pixel-surface space-y-5 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 border-b-2 border-[#A855F7]/25 pb-3">
        <h2 id="heading-input" className="flex items-center gap-2 font-pixel text-xs text-[#00A6FF]">
          <span>[1]</span> {t('panel1Title')}
        </h2>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1.5 border border-transparent px-2.5 py-1.5 font-mono text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-[#FF8B18] hover:text-[#FF8B18]"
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
          onKeyDown={onKeyDown}
          placeholder={t('placeholder')}
          className="pixel-inset w-full resize-y p-4 font-mono text-sm leading-relaxed text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#00D9A0] focus:outline-none"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#E2E8F0]">
          <span title={t('tokenTooltip')}>
            {rawWords} {rawWords === 1 ? t('wordSing') : t('wordPlur')} · ~{rawTokens}{' '}
            {t('estTokens')}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#00D9A0]">
            <PixelWand className="h-3.5 w-3.5" />
            {t('autoUpdate')}
          </span>
        </div>
      </div>

      {detectedVars.length > 0 && (
        <div className="space-y-3 border-2 border-[#00A6FF]/50 bg-[#0B0B1A] p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#00A6FF]">
            {t('varsTitle')}
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {detectedVars.map((name) => (
              <div key={name}>
                <label
                  htmlFor={'var-' + name}
                  className="mb-1.5 block font-mono text-xs font-bold text-[#00D9A0]"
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
                  className="w-full border-2 border-[#A855F7]/40 bg-[#121628] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#00D9A0] focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2.5 border-2 border-[#FF8B18]/40 bg-[#0B0B1A] p-4">
        <label
          htmlFor="prompt-exclusions"
          className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FF8B18]"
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
          className="w-full border-2 border-[#A855F7]/40 bg-[#121628] px-3 py-2 font-mono text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#FF8B18] focus:outline-none"
        />
        <div className="flex flex-wrap gap-2 pt-1">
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
                  'border px-3 py-1.5 font-mono text-xs transition-colors',
                  isActive
                    ? 'border-[#FF8B18] bg-[#FF8B18] font-bold text-[#0B0B1A]'
                    : 'border-[#FF8B18]/40 bg-[#121628] text-[#E2E8F0] hover:border-[#FF8B18] hover:text-white'
                )}
              >
                {isActive ? '✓ ' : '+ '}
                {chip}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#E2E8F0]">
          {t('intentLabel')}
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label={t('intentLabel')}>
          {intents.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={intent === item.key}
              onClick={() => setIntent(item.key)}
              className="pixel-chip"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t-2 border-[#A855F7]/25 pt-4">
        <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#E2E8F0]">
          {t('optsLabel')}
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {optionItems.map((opt) => (
            <label
              key={opt.key}
              className={clsx(
                'flex cursor-pointer items-start gap-3 border-2 p-3 transition-colors',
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
                <strong className="block text-sm font-bold text-[#F8FAFC]">{opt.title}</strong>
                <span className="mt-0.5 block text-xs leading-snug text-[#CBD5E1]">
                  {opt.desc}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}


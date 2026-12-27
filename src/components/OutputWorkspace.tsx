import React from 'react';
const clsx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ");
import { Lang, Profile, Intent, SavedPrompt, QualityReport } from '../utils/promptData';
import {
  PixelTerminal,
  PixelCopy,
  PixelCheck,
  PixelBookmark,
  PixelDownload,
  PixelUpload,
  PixelAlert,
  PixelFile,
} from './PixelIcons';

interface OutputWorkspaceProps {
  t: (key: string) => any;
  lang: Lang;
  profile: Profile;
  intent: Intent;
  inputText: string;
  copied: boolean;
  activeTab: 'prompt' | 'changes' | 'saved';
  setActiveTab: (tab: 'prompt' | 'changes' | 'saved') => void;
  terminalRef: React.RefObject<HTMLPreElement | null>;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onSave: () => void;
  onDownloadMd: () => void;
  onCopy: () => void;
  onExportJson: () => void;
  onImportJson: (e: React.ChangeEvent<HTMLInputElement>) => void;
  savedPrompts: SavedPrompt[];
  filteredSavedPrompts: SavedPrompt[];
  savedSearch: string;
  setSavedSearch: (val: string) => void;
  onClearAllSaved: () => void;
  onLoadSaved: (item: SavedPrompt) => void;
  onDeleteSaved: (id: number) => void;
  result: {
    finalPrompt: string;
    finalTokens: number;
    reductionPct: number;
    resolvedIntent: Exclude<Intent, 'auto'>;
    removedItems: string[];
    addedImprovements: string[];
    status: string;
    quality: QualityReport;
    badgeCount: number;
  };
}

export function OutputWorkspace({
  t,
  lang,
  profile,
  intent,
  inputText,
  copied,
  activeTab,
  setActiveTab,
  terminalRef,
  fileInputRef,
  onSave,
  onDownloadMd,
  onCopy,
  onExportJson,
  onImportJson,
  savedPrompts,
  filteredSavedPrompts,
  savedSearch,
  setSavedSearch,
  onClearAllSaved,
  onLoadSaved,
  onDeleteSaved,
  result,
}: OutputWorkspaceProps) {
  const tabsList = [
    { key: 'prompt' as const, label: t('tabPrompt'), badge: null },
    { key: 'changes' as const, label: t('tabChanges'), badge: result.badgeCount },
    { key: 'saved' as const, label: t('tabSaved'), badge: savedPrompts.length },
  ];

  const scoreColorClass =
    result.quality.score >= 85
      ? 'text-[#00D9A0]'
      : result.quality.score >= 60
        ? 'text-[#00A6FF]'
        : 'text-[#FF8B18]';

  const scoreBgClass =
    result.quality.score >= 85
      ? 'bg-[#00D9A0]'
      : result.quality.score >= 60
        ? 'bg-[#00A6FF]'
        : 'bg-[#FF8B18]';

  return (
    <section aria-labelledby="heading-output" className="pixel-surface space-y-4 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#A855F7]/25 pb-3">
        <h2 id="heading-output" className="flex items-center gap-2 font-pixel text-xs text-[#00D9A0]">
          <PixelTerminal className="h-4 w-4" />
          {t('panel2Title')}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSave}
            className="inline-flex items-center gap-1.5 border-2 border-[#A855F7]/50 bg-[#0B0B1A] px-3 py-1.5 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#00A6FF]"
          >
            <PixelBookmark className="h-3.5 w-3.5" />
            {t('saveBtn')}
          </button>
          <button
            type="button"
            onClick={onDownloadMd}
            className="inline-flex items-center gap-1.5 border-2 border-[#A855F7]/50 bg-[#0B0B1A] px-3 py-1.5 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#00A6FF]"
          >
            <PixelDownload className="h-3.5 w-3.5" />
            {t('downloadBtn')}
          </button>
          <button
            type="button"
            onClick={onCopy}
            className={clsx(
              'pixel-btn px-4 py-1.5 text-xs',
              copied
                ? 'border-[#00D9A0] bg-[#00D9A0] text-[#0B0B1A]'
                : 'border-[#A855F7] bg-[#A855F7] text-white hover:bg-[#9333EA]'
            )}
          >
            {copied ? <PixelCheck className="h-4 w-4" /> : <PixelCopy className="h-4 w-4" />}
            {copied ? t('copiedBtn') : t('copyBtn')}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-5 border-b-2 border-[#A855F7]/30" role="tablist">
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
              'inline-flex items-center gap-2 border-b-2 pb-2.5 text-sm font-bold uppercase tracking-wide transition-colors',
              activeTab === tab.key
                ? 'border-[#00D9A0] text-[#00D9A0]'
                : 'border-transparent text-[#E2E8F0] hover:text-white'
            )}
          >
            {tab.label}
            {tab.badge !== null && (
              <span className="border border-[#A855F7]/50 bg-[#0B0B1A] px-2 py-0.5 font-mono text-xs text-[#F8FAFC]">
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {activeTab === 'prompt' && (
        <div id="panel-prompt" role="tabpanel" aria-labelledby="tab-prompt" className="space-y-4">
          <div className="border-2 border-[#00D9A0]/60 bg-[#0B0B1A]">
            <div className="flex items-center justify-between border-b-2 border-[#00D9A0]/30 bg-[#121628] px-3.5 py-2 font-mono text-xs text-[#00D9A0]">
              <span>promptclaro@output:~$</span>
              <span className="text-[#E2E8F0]">
                {profile} · {intent === 'auto' ? 'auto (' + result.resolvedIntent + ')' : intent}
              </span>
            </div>
            <pre
              ref={terminalRef}
              aria-live="polite"
              className="max-h-[380px] min-h-[250px] overflow-y-auto whitespace-pre-wrap break-words p-4 font-mono text-sm leading-relaxed text-[#F8FAFC]"
            >
              {result.finalPrompt || t('emptyOutput')}
            </pre>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="border-2 border-[#00D9A0]/50 bg-[#0B0B1A] p-3">
              <p className="font-mono text-xs font-bold uppercase text-[#E2E8F0]">
                {t('mReduction')}
              </p>
              <p className="mt-1.5 font-pixel text-sm text-[#00D9A0]">{result.reductionPct}%</p>
            </div>
            <div
              className="border-2 border-[#00A6FF]/50 bg-[#0B0B1A] p-3"
              title={t('tokenTooltip')}
            >
              <p className="font-mono text-xs font-bold uppercase text-[#E2E8F0]">{t('mFinal')}</p>
              <p className="mt-1.5 font-mono text-sm font-bold text-[#00A6FF]">
                ~{result.finalTokens}
              </p>
            </div>
            <div className="border-2 border-[#FF8B18]/50 bg-[#0B0B1A] p-3">
              <p className="font-mono text-xs font-bold uppercase text-[#E2E8F0]">
                {t('mStatus')}
              </p>
              <p className="mt-1.5 font-mono text-sm font-bold text-[#FF8B18]">{result.status}</p>
            </div>
          </div>

          <div className="border-2 border-[#A855F7]/40 bg-[#0B0B1A] p-3.5">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="font-bold text-[#E2E8F0]">
                {lang === 'en' ? 'Prompt Quality Score' : 'Calidad del Prompt'}
              </span>
              <span className={clsx('font-bold', scoreColorClass)}>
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
                className={clsx('h-full transition-all duration-300', scoreBgClass)}
                style={{ width: result.quality.score + '%' }}
              />
            </div>
            {result.quality.tips.length > 0 && inputText.trim() && (
              <p className="mt-2 font-mono text-xs text-[#E2E8F0]">
                💡 {result.quality.tips[0]}
              </p>
            )}
          </div>

          <p className="font-mono text-xs leading-relaxed text-[#CBD5E1]">{t('metricNote')}</p>
        </div>
      )}

      {activeTab === 'changes' && (
        <div
          id="panel-changes"
          role="tabpanel"
          aria-labelledby="tab-changes"
          className="max-h-[440px] min-h-[260px] space-y-3 overflow-y-auto"
        >
          {!inputText.trim() ? (
            <div className="py-12 text-center font-mono text-sm text-[#E2E8F0]">
              <PixelAlert className="mx-auto mb-2.5 h-7 w-7 opacity-70" />
              {t('emptyChanges')}
            </div>
          ) : (
            <>
              <div className="border-2 border-[#00A6FF]/50 bg-[#0B0B1A] p-4 text-sm">
                <p className="mb-1 font-bold text-[#00A6FF]">{t('ch1Title')}</p>
                <p className="text-[#E2E8F0]">{t('ch1Desc')}</p>
              </div>

              {result.removedItems.length > 0 ? (
                <div className="border-2 border-[#FF8B18]/50 bg-[#0B0B1A] p-4 text-sm">
                  <p className="mb-2 font-bold text-[#FF8B18]">
                    {t('ch2Title')} ({result.removedItems.length})
                  </p>
                  <div className="mb-2 flex flex-wrap gap-2">
                    {result.removedItems.map((item, idx) => (
                      <span
                        key={idx}
                        className="border border-[#FF8B18]/60 bg-[#FF8B18]/15 px-2.5 py-0.5 font-mono text-xs text-[#FF8B18] line-through"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="text-[#E2E8F0]">{t('ch2Desc')}</p>
                </div>
              ) : (
                <div className="border-2 border-[#A855F7]/40 bg-[#0B0B1A] p-4 text-sm">
                  <p className="mb-1 font-bold text-[#F8FAFC]">{t('ch2CleanTitle')}</p>
                  <p className="text-[#E2E8F0]">{t('ch2CleanDesc')}</p>
                </div>
              )}

              {result.addedImprovements.length > 0 && (
                <div className="border-2 border-[#00D9A0]/50 bg-[#0B0B1A] p-4 text-sm">
                  <p className="mb-2 font-bold text-[#00D9A0]">{t('ch3Title')}</p>
                  <ul className="list-disc space-y-1 pl-5 text-[#F8FAFC]">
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
            <span className="font-mono text-xs text-[#E2E8F0]">{t('savedHint')}</span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onExportJson}
                className="inline-flex items-center gap-1.5 border-2 border-[#A855F7]/40 bg-[#0B0B1A] px-3 py-1.5 text-xs font-bold text-[#F8FAFC] hover:border-[#00A6FF]"
              >
                <PixelDownload className="h-3.5 w-3.5" />
                {t('exportBtn')}
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 border-2 border-[#A855F7]/40 bg-[#0B0B1A] px-3 py-1.5 text-xs font-bold text-[#F8FAFC] hover:border-[#00A6FF]"
              >
                <PixelUpload className="h-3.5 w-3.5" />
                {t('importBtn')}
              </button>
              {savedPrompts.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAllSaved}
                  className="inline-flex items-center gap-1 border-2 border-[#FF8B18]/50 bg-[#0B0B1A] px-2.5 py-1.5 text-xs font-bold text-[#FF8B18] hover:bg-[#FF8B18] hover:text-[#0B0B1A]"
                >
                  {t('clearAllSavedBtn')}
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={onImportJson}
                className="hidden"
              />
            </div>
          </div>

          {savedPrompts.length > 0 && (
            <div>
              <label htmlFor="saved-search" className="sr-only">
                {t('searchSavedPlaceholder')}
              </label>
              <input
                id="saved-search"
                type="search"
                value={savedSearch}
                onChange={(e) => setSavedSearch(e.target.value)}
                placeholder={t('searchSavedPlaceholder')}
                className="pixel-inset w-full px-3 py-2 font-mono text-xs text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#00A6FF] focus:outline-none"
              />
            </div>
          )}

          <div className="max-h-[340px] min-h-[220px] space-y-2.5 overflow-y-auto">
            {!savedPrompts.length ? (
              <div className="py-12 text-center font-mono text-sm text-[#E2E8F0]">
                <PixelFile className="mx-auto mb-2.5 h-7 w-7 opacity-70" />
                {t('emptySaved')}
              </div>
            ) : !filteredSavedPrompts.length ? (
              <div className="py-12 text-center font-mono text-sm text-[#E2E8F0]">
                {t('noSearchResults')}
              </div>
            ) : (
              filteredSavedPrompts.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-1.5 border-2 border-[#A855F7]/35 bg-[#0B0B1A] p-3.5"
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
                      onClick={() => onLoadSaved(item)}
                      className="border-2 border-[#00D9A0] px-3 py-1.5 text-xs font-bold text-[#00D9A0] hover:bg-[#00D9A0] hover:text-[#0B0B1A]"
                    >
                      {t('loadBtn')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteSaved(item.id)}
                      className="border-2 border-[#FF8B18] px-3 py-1.5 text-xs font-bold text-[#FF8B18] hover:bg-[#FF8B18] hover:text-[#0B0B1A]"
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
  );
}


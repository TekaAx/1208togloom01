import React, { useMemo, useRef, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Download,
  HardDrive,
  Loader2,
  Pause,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { HeroVoiceAndUltimateRecord } from '../data/voiceAndUltimate180Database';
import {
  SavedVoiceManifestResponse,
  VoiceActingMode,
  VoiceLineCategory,
  deriveHeroVocalPersona,
  generateAndSaveHeroVoiceClip,
} from '../utils/heroVoiceAudioEngine';
import { SupportedLanguage, localizeHeroName272 } from '../i18n/heroLocalization272';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroVoiceBatchVaultPanelProps {
  allRecords: HeroVoiceAndUltimateRecord[];
  selectedRecord: HeroVoiceAndUltimateRecord;
  savedManifest: SavedVoiceManifestResponse | null;
  voiceActingMode: VoiceActingMode;
  onSelectHero: (rec: HeroVoiceAndUltimateRecord) => void;
  onRefreshManifest: () => Promise<void>;
  onClipSaved: (entry: {
    cardId: string;
    lineType: VoiceLineCategory;
    lang: SupportedLanguage;
    actingMode: VoiceActingMode;
    audioUrl: string;
    bytes: number;
  }) => void;
}

const ALL_LANGS: SupportedLanguage[] = ['MN', 'EN', 'JA', 'RU'];
const ALL_LINES: VoiceLineCategory[] = ['SUMMON', 'ULTIMATE', 'VICTORY'];
const BATCH_SIZE = 20;

export const HeroVoiceBatchVaultPanel: React.FC<HeroVoiceBatchVaultPanelProps> = ({
  allRecords,
  selectedRecord,
  savedManifest,
  voiceActingMode,
  onSelectHero,
  onRefreshManifest,
  onClipSaved,
}) => {
  const { lang, t } = useLanguage();
  const [selectedBatchIdx, setSelectedBatchIdx] = useState<number>(0);
  const [targetLangs, setTargetLangs] = useState<SupportedLanguage[]>(['MN', 'EN', 'JA', 'RU']);
  const [isRunningBatch, setIsRunningBatch] = useState<boolean>(false);
  const [batchProgress, setBatchProgress] = useState<{
    done: number;
    total: number;
    newlyGenerated: number;
    skippedExisting: number;
    failed: number;
    currentLabel: string;
    errorMessage: string | null;
  }>({
    done: 0,
    total: 0,
    newlyGenerated: 0,
    skippedExisting: 0,
    failed: 0,
    currentLabel: '',
    errorMessage: null,
  });

  const cancelRequestedRef = useRef<boolean>(false);

  const batches = useMemo(() => {
    const list: Array<{
      idx: number;
      startCard: string;
      endCard: string;
      records: HeroVoiceAndUltimateRecord[];
    }> = [];
    for (let i = 0; i < allRecords.length; i += BATCH_SIZE) {
      const slice = allRecords.slice(i, i + BATCH_SIZE);
      if (slice.length > 0) {
        list.push({
          idx: list.length,
          startCard: slice[0].cardId,
          endCard: slice[slice.length - 1].cardId,
          records: slice,
        });
      }
    }
    return list;
  }, [allRecords]);

  const currentBatch = batches[selectedBatchIdx] || batches[0];

  const isClipSaved = (
    cardId: string,
    lineType: VoiceLineCategory,
    targetLang: SupportedLanguage
  ): boolean => {
    if (!savedManifest) return false;
    const key = `${cardId}_${lineType}_${targetLang}_${voiceActingMode}`;
    return Boolean(savedManifest.entries[key]);
  };

  const countHeroSavedForLang = (cardId: string, targetLang: SupportedLanguage): number => {
    let c = 0;
    for (const line of ALL_LINES) {
      if (isClipSaved(cardId, line, targetLang)) c += 1;
    }
    return c;
  };

  const getBatchSavedStats = (records: HeroVoiceAndUltimateRecord[]) => {
    const totalNeeded = records.length * ALL_LINES.length * targetLangs.length;
    let saved = 0;
    for (const r of records) {
      for (const l of targetLangs) {
        saved += countHeroSavedForLang(r.cardId, l);
      }
    }
    return { saved, totalNeeded };
  };

  const toggleTargetLang = (code: SupportedLanguage) => {
    setTargetLangs((prev) => {
      if (prev.includes(code)) {
        return prev.length > 1 ? prev.filter((x) => x !== code) : prev;
      }
      return [...prev, code];
    });
  };

  const runBatchSynthesis = async (recordsToProcess: HeroVoiceAndUltimateRecord[]) => {
    if (isRunningBatch || recordsToProcess.length === 0 || targetLangs.length === 0) return;
    cancelRequestedRef.current = false;
    setIsRunningBatch(true);

    const queue: Array<{
      record: HeroVoiceAndUltimateRecord;
      langCode: SupportedLanguage;
      lineType: VoiceLineCategory;
    }> = [];

    for (const r of recordsToProcess) {
      for (const l of targetLangs) {
        for (const lineType of ALL_LINES) {
          queue.push({ record: r, langCode: l, lineType });
        }
      }
    }

    const total = queue.length;
    let done = 0;
    let newlyGenerated = 0;
    let skippedExisting = 0;
    let failed = 0;
    let fatalError: string | null = null;

    setBatchProgress({
      done: 0,
      total,
      newlyGenerated: 0,
      skippedExisting: 0,
      failed: 0,
      currentLabel: '',
      errorMessage: null,
    });

    const CONCURRENCY = 2;
    let cursor = 0;

    const worker = async () => {
      while (cursor < queue.length && !cancelRequestedRef.current && !fatalError) {
        const idx = cursor;
        cursor += 1;
        const job = queue[idx];
        const persona = deriveHeroVocalPersona(job.record);
        const heroName = localizeHeroName272(
          job.record.cardId,
          job.record.nameMn,
          job.record.nameEn,
          lang
        );

        // Skip if already present in server manifest
        if (isClipSaved(job.record.cardId, job.lineType, job.langCode)) {
          skippedExisting += 1;
          done += 1;
          setBatchProgress({
            done,
            total,
            newlyGenerated,
            skippedExisting,
            failed,
            currentLabel: `${job.record.cardId} ${heroName} (${job.langCode} · ${job.lineType})`,
            errorMessage: null,
          });
          continue;
        }

        try {
          const res = await generateAndSaveHeroVoiceClip({
            record: job.record,
            lineType: job.lineType,
            lang: job.langCode,
            actingMode: voiceActingMode,
          });
          if (res.cached) {
            skippedExisting += 1;
          } else {
            newlyGenerated += 1;
          }
          onClipSaved({
            cardId: job.record.cardId,
            lineType: job.lineType,
            lang: job.langCode,
            actingMode: voiceActingMode,
            audioUrl: res.audioUrl,
            bytes: res.bytes,
          });
        } catch (err: unknown) {
          failed += 1;
          const msg = err instanceof Error ? err.message : String(err);
          if (
            msg.includes('GEMINI_API_KEY') ||
            msg.includes('403') ||
            msg.includes('400')
          ) {
            fatalError = msg;
          } else if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
            fatalError = t(
              'API хязгаарт (429 Free Tier Quota) хүрлээ. Дараагийн багцыг хэсэг хүлээгээд үргэлжлүүлэх эсвэл Settings > Secrets хэсэгт төлбөртэй API түлхүүр холбоно уу.',
              'Reached Gemini API Free Tier quota (429). Wait to resume this batch or attach a billing-enabled key in Settings > Secrets.',
              'Gemini APIの無料枠上限（429）に達しました。少し待って再開するか、Settings > Secretsで有料APIキーを設定してください。',
              'Достигнут лимит бесплатного тарифа Gemini API (429). Продолжите позже или подключите платный ключ в Settings > Secrets.'
            );
          }
        }

        done += 1;
        setBatchProgress({
          done,
          total,
          newlyGenerated,
          skippedExisting,
          failed,
          currentLabel: `${job.record.cardId} ${heroName} (${job.langCode} · ${job.lineType} · ${persona.geminiVoiceName})`,
          errorMessage: fatalError,
        });
      }
    };

    await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
    await onRefreshManifest();
    setIsRunningBatch(false);
  };

  const handleStopBatch = () => {
    cancelRequestedRef.current = true;
  };

  const handleExportSavedManifest = () => {
    if (!savedManifest) return;
    const blob = new Blob([JSON.stringify(savedManifest, null, 2)], {
      type: 'application/json;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'HC_272_Heroes_4Lang_Saved_Voice_Manifest.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalPossibleClips = allRecords.length * 3 * 4;
  const totalSavedClips = savedManifest?.totalSavedClips || 0;
  const totalMb = ((savedManifest?.totalBytes || 0) / (1024 * 1024)).toFixed(2);
  const currentBatchStats = currentBatch
    ? getBatchSavedStats(currentBatch.records)
    : { saved: 0, totalNeeded: 0 };

  return (
    <div className="bg-[#0d111a] border border-[#f59e0b]/40 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1e2638] pb-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Archive className="w-5 h-5 text-[#fbbf24]" />
            <h3 className="text-sm sm:text-base font-extrabold text-[#f8fafc]">
              {t(
                '272 Дүрийн 4 Хэлний Сэтгэл Хөдлөлтэй Дуу Хоолойн Архив & Багц Хадгалагч (14 Багц)',
                '272-Hero 4-Language Expressive Voice Vault & Batch Saver (14 Batches)',
                '全272英雄・4言語 感情表現ボイス保存アーカイブ＆分割バッチ生成（全14バッチ）',
                'Архив Озвучки 272 Героев на 4 Языках и Пакетное Сохранение (14 Пакетов)'
              )}
            </h3>
          </div>
          <p className="text-xs text-[#94a3b8]">
            {t(
              'Нийт 272 дүр × 3 үг × 4 хэл = 3,264 WAV файлыг 20 дүрээр 14 багц болгон хувааж сервер дээр бүрмөсөн хадгална. Хадгалагдсан дүрүүд ногоон тэмдэгтэй болж шууд 0мс-д тоглогдоно.',
              'Splits all 272 heroes × 3 lines × 4 languages (3,264 WAV clips) into 14 batches of 20 heroes and saves them permanently on disk for instant playback.',
              '全272英雄×3台詞×4言語（計3,264 WAVファイル）を20体ずつ14バッチに分割してサーバーへ永続保存します。保存済みボイスは即座に再生できます。',
              'Разделяет 272 героя × 3 реплики × 4 языка (3 264 WAV-файла) на 14 пакетов по 20 героев и навсегда сохраняет их на диск для мгновенного воспроизведения.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="px-3 py-1.5 rounded-lg bg-[#141926] border border-[#26304a] text-xs font-mono flex items-center gap-2">
            <HardDrive className="w-3.5 h-3.5 text-[#34d399]" />
            <span className="text-[#94a3b8]">{t('Хадгалагдсан:', 'Saved:', '保存済：', 'Сохранено:')}</span>
            <strong className="text-[#34d399]">
              {totalSavedClips} / {totalPossibleClips}
            </strong>
            <span className="text-[#64748b]">({totalMb} MB)</span>
          </div>

          <button
            type="button"
            onClick={handleExportSavedManifest}
            disabled={!savedManifest || totalSavedClips === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1e2638] hover:bg-[#2c3752] disabled:opacity-40 text-xs font-bold text-[#f8fafc] border border-[#334155] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>{t('WAV Manifest JSON', 'Export WAV Manifest', 'WAV一覧JSON出力', 'Экспорт Manifest JSON')}</span>
          </button>
        </div>
      </div>

      {/* Per-Language Saved Breakdown + Language Target Checkboxes */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111622] px-3.5 py-2.5 rounded-xl border border-[#232c42]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-[#cbd5e1] uppercase tracking-wider">
            {t('Хадгалах Хэлнүүд:', 'Target Languages:', '保存対象言語：', 'Целевые языки:')}
          </span>
          {ALL_LANGS.map((code) => {
            const active = targetLangs.includes(code);
            const savedCount = savedManifest?.byLang?.[code] || 0;
            const totalForLang = allRecords.length * 3;
            return (
              <button
                key={code}
                type="button"
                onClick={() => toggleTargetLang(code)}
                disabled={isRunningBatch}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-mono font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#f59e0b]/20 border-[#f59e0b] text-[#fbbf24]'
                    : 'bg-[#0b0e14] border-[#26304a] text-[#64748b]'
                }`}
              >
                <span>{active ? '☑' : '☐'}</span>
                <span>{code}</span>
                <span className="text-[10px] text-[#34d399]">
                  ({savedCount}/{totalForLang})
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Batch Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isRunningBatch}
            onClick={() => runBatchSynthesis([selectedRecord])}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#38bdf8]/20 hover:bg-[#38bdf8]/35 disabled:opacity-50 border border-[#38bdf8]/50 text-xs font-bold text-[#7dd3fc] cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {t(
                `${selectedRecord.cardId} (${selectedRecord.nameMn.split(' ')[0]}) 4 хэлээр хадгалах`,
                `Save ${selectedRecord.cardId} in Selected Languages`,
                `${selectedRecord.cardId} を選択言語で保存`,
                `Сохранить ${selectedRecord.cardId} на выбранных языках`
              )}
            </span>
          </button>

          {!isRunningBatch ? (
            <>
              <button
                type="button"
                onClick={() => currentBatch && runBatchSynthesis(currentBatch.records)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#f59e0b] hover:bg-[#d97706] text-xs font-extrabold text-[#090d16] cursor-pointer shadow"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>
                  {t(
                    `Багц ${selectedBatchIdx + 1} Хадгалах (${currentBatchStats.saved}/${currentBatchStats.totalNeeded})`,
                    `Save Batch ${selectedBatchIdx + 1} (${currentBatchStats.saved}/${currentBatchStats.totalNeeded})`,
                    `第${selectedBatchIdx + 1}バッチ保存 (${currentBatchStats.saved}/${currentBatchStats.totalNeeded})`,
                    `Сохранить Пакет ${selectedBatchIdx + 1} (${currentBatchStats.saved}/${currentBatchStats.totalNeeded})`
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => runBatchSynthesis(allRecords)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#10b981]/20 hover:bg-[#10b981]/35 border border-[#10b981]/50 text-xs font-bold text-[#34d399] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>
                  {t(
                    'Бүх 14 Багцыг Дараалан Хадгалах',
                    'Batch-Save All 272 Heroes',
                    '全14バッチ連続保存（272体）',
                    'Сохранить все 14 пакетов подряд'
                  )}
                </span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleStopBatch}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#ef4444] hover:bg-[#dc2626] text-xs font-extrabold text-white cursor-pointer"
            >
              <Pause className="w-3.5 h-3.5" />
              <span>{t('Түр Зогсоох', 'Pause Batch', '一時停止', 'Пауза')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Progress Bar when running or recently completed */}
      {(isRunningBatch || batchProgress.total > 0) && (
        <div className="bg-[#0b0e14] border border-[#26304a] rounded-xl p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-2 text-[#fbbf24]">
              {isRunningBatch ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#34d399]" />
              )}
              <span>
                {isRunningBatch
                  ? batchProgress.currentLabel || t('Бэлдэж байна...', 'Preparing...', '準備中...', 'Подготовка...')
                  : t('Багц боловсруулалт дууслаа!', 'Batch processing finished!', 'バッチ処理完了！', 'Пакетная обработка завершена!')}
              </span>
            </div>
            <div className="text-[#94a3b8]">
              <strong className="text-[#f8fafc]">{batchProgress.done}</strong> / {batchProgress.total}{' '}
              ({t('Шинээр:', 'New:', '新規：', 'Новых:')} <span className="text-[#34d399]">{batchProgress.newlyGenerated}</span> ·{' '}
              {t('Алгассан:', 'Cached:', '既存：', 'Кэш:')} <span className="text-[#38bdf8]">{batchProgress.skippedExisting}</span>
              {batchProgress.failed > 0 && (
                <>
                  {' '}
                  · {t('Алдаа:', 'Failed:', '失敗：', 'Ошибки:')} <span className="text-[#ef4444]">{batchProgress.failed}</span>
                </>
              )}
              )
            </div>
          </div>

          <div className="w-full h-2 rounded-full bg-[#141926] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#f59e0b] to-[#10b981] transition-all duration-300"
              style={{
                width: `${
                  batchProgress.total > 0
                    ? Math.round((batchProgress.done / batchProgress.total) * 100)
                    : 0
                }%`,
              }}
            />
          </div>

          {batchProgress.errorMessage && (
            <div className="text-[11px] font-mono text-[#fca5a5]">
              ⚠️ {batchProgress.errorMessage}
            </div>
          )}
        </div>
      )}

      {/* 14 Batch Selector Tabs (20 heroes each) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-1.5">
        {batches.map((b) => {
          const stats = getBatchSavedStats(b.records);
          const isComplete = stats.totalNeeded > 0 && stats.saved >= stats.totalNeeded;
          const isActive = b.idx === selectedBatchIdx;
          return (
            <button
              key={b.idx}
              type="button"
              onClick={() => setSelectedBatchIdx(b.idx)}
              className={`px-2 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#f59e0b]/20 border-[#f59e0b] ring-1 ring-[#f59e0b]/50'
                  : isComplete
                  ? 'bg-[#10b981]/10 border-[#10b981]/40'
                  : 'bg-[#111622] border-[#232c42] hover:border-[#475569]'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className={isActive ? 'text-[#fbbf24] font-bold' : 'text-[#94a3b8]'}>
                  {t(`Багц ${b.idx + 1}`, `Batch ${b.idx + 1}`, `第${b.idx + 1}組`, `Пак ${b.idx + 1}`)}
                </span>
                <span className={isComplete ? 'text-[#34d399] font-bold' : 'text-[#64748b]'}>
                  {stats.saved}/{stats.totalNeeded}
                </span>
              </div>
              <div className="text-[11px] font-mono font-bold text-[#f8fafc] truncate">
                {b.startCard}–{b.endCard}
              </div>
            </button>
          );
        })}
      </div>

      {/* Current Batch 20-Hero Status Matrix */}
      {currentBatch && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2">
          {currentBatch.records.map((rec) => {
            const heroName = localizeHeroName272(rec.cardId, rec.nameMn, rec.nameEn, lang);
            const persona = deriveHeroVocalPersona(rec);
            const isSel = selectedRecord.cardId === rec.cardId;
            return (
              <button
                key={rec.cardId}
                type="button"
                onClick={() => onSelectHero(rec)}
                className={`p-2 rounded-xl border text-left transition-all cursor-pointer space-y-1.5 ${
                  isSel
                    ? 'bg-[#f59e0b]/15 border-[#f59e0b]'
                    : 'bg-[#111622] border-[#232c42] hover:border-[#38bdf8]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                  <span className="font-bold text-[#fbbf24]">{rec.cardId}</span>
                  <span className="text-[#94a3b8]">{persona.geminiVoiceName}</span>
                </div>
                <div className="text-xs font-bold text-[#f8fafc] truncate">{heroName}</div>
                <div className="grid grid-cols-4 gap-1">
                  {ALL_LANGS.map((l) => {
                    const cnt = countHeroSavedForLang(rec.cardId, l);
                    const full = cnt === 3;
                    const partial = cnt > 0 && cnt < 3;
                    return (
                      <span
                        key={l}
                        className={`text-center py-0.5 rounded text-[9px] font-mono font-bold border ${
                          full
                            ? 'bg-[#10b981]/20 border-[#10b981]/60 text-[#34d399]'
                            : partial
                            ? 'bg-[#f59e0b]/15 border-[#f59e0b]/50 text-[#fbbf24]'
                            : 'bg-[#0b0e14] border-[#1e2638] text-[#475569]'
                        }`}
                      >
                        {l}
                        {full ? '✓' : partial ? `${cnt}` : ''}
                      </span>
                    );
                  })}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

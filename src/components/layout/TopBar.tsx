import React from 'react';
import { BookOpen, Brain, GraduationCap, AlertCircle, Type } from 'lucide-react';
import { useStudy } from '../../context/StudyContext';

interface TopBarProps {
  onGoHome: () => void;
  onGoWrongBank: () => void;
  onGoSrs: () => void;
  wrongCount: number;
  srsDueCount: number;
  activeView: 'dashboard' | 'book' | 'unit' | 'wrong-bank' | 'srs';
}

export const TopBar: React.FC<TopBarProps> = ({
  onGoHome,
  onGoWrongBank,
  onGoSrs,
  wrongCount,
  srsDueCount,
  activeView,
}) => {
  const { settings, toggleFurigana, toggleFontSize } = useStudy();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={onGoHome}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm transition-transform group-hover:scale-105">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-bold tracking-tight text-slate-900">
                JLPT N2 Studio
              </span>
              <span className="hidden rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 sm:inline-block">
                5 Bộ Sách
              </span>
            </div>
            <p className="hidden text-xs text-slate-500 sm:block">
              Goi · Bunpou · Dokkai · Kanji · Choukai
            </p>
          </div>
        </button>

        {/* Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Prominent Furigana Toggle */}
          <button
            type="button"
            onClick={toggleFurigana}
            title="Bật/tắt phiên âm Hiragana trên đầu chữ Hán"
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
              settings.showFurigana
                ? 'border-indigo-200 bg-indigo-50 text-indigo-700 shadow-xs'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span className="font-jp leading-none">
              {settings.showFurigana ? (
                <ruby>
                  漢<rt className="!text-[9px]">かん</rt>
                </ruby>
              ) : (
                '漢'
              )}
            </span>
            <span className="hidden sm:inline">Furigana:</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                settings.showFurigana
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-300 text-slate-700'
              }`}
            >
              {settings.showFurigana ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Font size toggle */}
          <button
            type="button"
            onClick={toggleFontSize}
            title="Đổi cỡ chữ tiếng Nhật"
            className={`flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              settings.fontSize === 'large'
                ? 'border-slate-800 bg-slate-800 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Type className="h-3.5 w-3.5" />
            <span>{settings.fontSize === 'large' ? 'Lớn' : 'Vừa'}</span>
          </button>

          {/* SRS Smart Review */}
          <button
            type="button"
            onClick={onGoSrs}
            title="Ôn tập thông minh SRS (1 → 3 → 7 ngày)"
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              activeView === 'srs'
                ? 'border-indigo-400 bg-indigo-50 text-indigo-700'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/50'
            }`}
          >
            <Brain className="h-4 w-4 text-indigo-600" />
            <span className="hidden md:inline">Ôn SRS</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-xs font-bold ${
                srsDueCount > 0
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {srsDueCount}
            </span>
          </button>

          {/* Wrong-Answer Bank */}
          <button
            type="button"
            onClick={onGoWrongBank}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              activeView === 'wrong-bank'
                ? 'border-rose-300 bg-rose-50 text-rose-700'
                : 'border-slate-200 bg-white text-slate-700 hover:border-rose-200 hover:bg-rose-50/50'
            }`}
          >
            <AlertCircle className="h-4 w-4 text-rose-500" />
            <span className="hidden md:inline">Câu sai</span>
            <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-xs font-bold text-rose-700">
              {wrongCount}
            </span>
          </button>

          {/* Home shortcut when deep in a unit */}
          {activeView !== 'dashboard' && (
            <button
              type="button"
              onClick={onGoHome}
              className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:flex"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Tủ sách</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

import React, { useMemo } from 'react';
import { useStudy } from '../../context/StudyContext';
import { parseFuriganaMarkup, type FuriganaToken } from '../../utils/furigana';

interface FuriganaTextProps {
  text: string;
  className?: string;
  /** Optional override for local toggle; defaults to global StudyContext setting */
  forceFurigana?: boolean;
}

function renderTokens(
  tokens: FuriganaToken[],
  showFurigana: boolean,
  keyPrefix: string
): React.ReactNode {
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (token.type) {
      case 'text':
        return <React.Fragment key={key}>{token.value}</React.Fragment>;
      case 'ruby':
        if (!showFurigana) {
          return <React.Fragment key={key}>{token.base}</React.Fragment>;
        }
        return (
          <ruby key={key}>
            {token.base}
            <rp>(</rp>
            <rt>{token.reading}</rt>
            <rp>)</rp>
          </ruby>
        );
      case 'blank':
        return (
          <span
            key={key}
            className="mx-1 inline-flex min-w-[3.2rem] items-center justify-center rounded-md border border-dashed border-indigo-400 bg-indigo-50/70 px-2 py-0.5 text-sm font-semibold text-indigo-600 align-baseline"
          >
            (　　)
          </span>
        );
      case 'underline':
        return (
          <span
            key={key}
            className="underline decoration-indigo-500 decoration-2 underline-offset-4 font-medium"
          >
            {renderTokens(token.children, showFurigana, `${key}-u`)}
          </span>
        );
    }
  });
}

export const FuriganaText: React.FC<FuriganaTextProps> = ({
  text,
  className = '',
  forceFurigana,
}) => {
  const { settings } = useStudy();
  const showFurigana = forceFurigana ?? settings.showFurigana;
  const tokens = useMemo(() => parseFuriganaMarkup(text), [text]);

  return <span className={`font-jp ${className}`}>{renderTokens(tokens, showFurigana, 't')}</span>;
};

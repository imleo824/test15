import React from "react";

const summaryNumberClass =
  "report-number text-slate-950 font-bold tabular-nums";
const summaryCoreClass =
  "report-core-underline font-semibold text-[#1e40af]";

const numericPattern =
  String.raw`[<>≤≥~～]?\s*[+\-]?\d+(?:[.,:：]\d+)*(?:\+)?(?:\s*(?:%|人/小时|单/月|/月|w/月|W/月|人|场|项|倍|E|W|w|万|亿|万元|亿元|元|h|ms|min|k|个|单|条|站|分|分钟|秒|天|月|年))?(?:\s*[-~～]\s*\d+(?:[.,:：]\d+)*(?:\+)?(?:\s*(?:%|人/小时|单/月|/月|w/月|W/月|人|场|项|倍|E|W|w|万|亿|万元|亿元|元|h|ms|min|k|个|单|条|站|分|分钟|秒|天|月|年))?)?`;

const numericOnlyPattern = new RegExp(`^\\s*${numericPattern}\\s*$`);
const highlightPattern = new RegExp(`(\\[\\[(.*?)\\]\\])|(\\*\\*([^*\\n]+?)\\*\\*)|(${numericPattern})`, "g");
const versionLikeNumberPattern = /^\d+(?:\.\d+)+(?:-\d+(?:\.\d+)*)?$/;
const dateLikeNumberPattern = /^\d{1,2}月(?:\d{1,2}日)?$|^\d{4}年$/;
const classificationPhrasePattern =
  /明细|站点|分类|类型|核心分布|体育类|代理类|红利类|游戏分类|站点分布|世界杯期间|赛事期间/;
const stationPhrasePattern = /^\d+(?:\+\d+)?站/;
const vipPhrasePattern = /^V\d+(?:及V\d+)?/;
const monthPhrasePattern = /^\d{1,2}月/;
const quantifiedOutcomePhrasePattern =
  /^(?:(?:几十|几百|几千|数十|数百|数千|近|约|大约|超过|不低于|高于|低于)?\s*[+\-]?\d+(?:[.,:：]\d+)*(?:\+)?(?:%|人\/小时|单\/月|\/月|w\/月|W\/月|人|场|项|倍|E|W|w|万|亿|万元|亿元|元|h|ms|min|k|个|单|条|站|分|分钟|秒|天|月|年)|(?:几|几十|几百|几千|数十|数百|数千)(?:倍|分钟|秒|小时|天|月|年))$/;

const getCorePhraseClass = (phrase: string) => {
  const normalizedPhrase = phrase.replace(/\s+/g, "");
  const isClassificationPhrase =
    classificationPhrasePattern.test(normalizedPhrase) ||
    stationPhrasePattern.test(normalizedPhrase) ||
    vipPhrasePattern.test(normalizedPhrase) ||
    monthPhrasePattern.test(normalizedPhrase);

  if (isClassificationPhrase) return summaryCoreClass;
  if (quantifiedOutcomePhrasePattern.test(normalizedPhrase)) return summaryNumberClass;
  return summaryCoreClass;
};

const shouldHighlightBareNumber = (value: string, context: string) => {
  const text = context.replace(/\s+/g, "");
  const normalizedValue = value.replace(/\s+/g, "").replace(/[<>≤≥~～]/g, "");

  if (versionLikeNumberPattern.test(normalizedValue)) return false;
  if (dateLikeNumberPattern.test(normalizedValue)) return false;
  if (text.includes(`第${normalizedValue}季度`)) return false;
  if (text.includes(`${normalizedValue}季度`)) return false;

  return true;
};

// 辅助函数：统一高亮核心内容与数字样式（纯静态，不带任何动效，投屏无浮夸色彩）
export const highlightNumbers = (text: string | any) => {
  if (typeof text !== "string" || !text) return text;
  const result: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;
  highlightPattern.lastIndex = 0;

  while ((match = highlightPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result.push(text.substring(lastIndex, match.index));
    }

    if (match[1]) {
      const phrase = match[2];
      const isNumber = numericOnlyPattern.test(phrase);
      const isDatePhrase = /^\d{4}年(?:\d{1,2}月)?(?:\d{1,2}日)?$|^\d{1,2}月(?:\d{1,2}日)?$/.test(
        phrase.replace(/\s+/g, ""),
      );

      if (isNumber && !isDatePhrase) {
        result.push(
          <span key={match.index} className={summaryNumberClass}>
            {phrase}
          </span>,
        );
      } else {
        result.push(
          <span key={match.index} className={getCorePhraseClass(phrase)}>
            {phrase}
          </span>,
        );
      }
    } else if (match[3]) {
      result.push(
        <strong key={match.index} className="font-bold text-slate-950">
          {match[4]}
        </strong>,
      );
    } else if (match[5]) {
      const phrase = match[5];
      const context = text.slice(
        Math.max(0, match.index - 18),
        Math.min(text.length, highlightPattern.lastIndex + 18),
      );
      if (!shouldHighlightBareNumber(phrase, context)) {
        result.push(phrase);
        lastIndex = highlightPattern.lastIndex;
        continue;
      }

      result.push(
        <span key={match.index} className={summaryNumberClass}>
          {phrase}
        </span>,
      );
    }

    lastIndex = highlightPattern.lastIndex;
  }

  if (lastIndex < text.length) {
    result.push(text.substring(lastIndex));
  }

  return result;
};

export const SummaryBox = ({
  children,
  lead,
  className = "",
  variant = "module",
}: {
  children?: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
  variant?: "chapter" | "module";
}) => {
  return (
    <div className={`report-note report-note--${variant} my-0 relative ${className}`}>
      <div className="report-note-content report-summary-copy w-full space-y-2">
        {lead && (
          <div className="text-base sm:text-[17.5px] font-medium text-slate-950 leading-relaxed">
            {typeof lead === "string" ? highlightNumbers(lead) : lead}
          </div>
        )}
        {children && (
          <div>
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

import React from "react";

const summaryNumberClass =
  "report-number tabular-nums";
const summaryExplicitNumberClass =
  "font-bold text-[#111110] tabular-nums whitespace-nowrap";
const summaryCoreClass =
  "report-core-underline font-bold text-[#111110]";

const numericPattern =
  String.raw`[<>≤≥~～]?\s*[+\-]?\d+(?:[.,:：]\d+)*(?:\+)?(?:\s*(?:%|人/小时|万/月|万单|单/月|/月|w/月|W/月|人|场|项|倍|E|W|w|万|亿|万元|亿元|元|h|ms|min|k|个|单|条|站|分|分钟|秒|天|月|年))?(?:\s*[-–~～]\s*\d+(?:[.,:：]\d+)*(?:\+)?(?:\s*(?:%|人/小时|万/月|万单|单/月|/月|w/月|W/月|人|场|项|倍|E|W|w|万|亿|万元|亿元|元|h|ms|min|k|个|单|条|站|分|分钟|秒|天|月|年))?)?`;

const numericOnlyPattern = new RegExp(`^\\s*${numericPattern}\\s*$`);
const highlightPattern = new RegExp(`(【待补充[^】]*】)|(\\[\\[(.*?)\\]\\])|(\\*\\*([^*\\n]+?)\\*\\*)|(${numericPattern})`, "g");
const versionLikeNumberPattern = /^\d+(?:\.\d+)+(?:-\d+(?:\.\d+)*)?$/;
const dateLikeNumberPattern = /^\d{1,2}[-–~～]\d{1,2}月$|^\d{1,2}月(?:\d{1,2}日)?$|^\d{4}年$/;
const classificationPhrasePattern =
  /明细|站点|分类|类型|核心分布|体育类|代理类|红利类|游戏分类|站点分布|世界杯期间|赛事期间/;
const stationPhrasePattern = /^\d+(?:\+\d+)?站/;
const vipPhrasePattern = /^V\d+(?:及V\d+)?/;
const monthPhrasePattern = /^\d{1,2}月/;
const quantifiedOutcomePhrasePattern =
  /^(?:(?:几十|几百|几千|数十|数百|数千|近|约|大约|超过|不低于|高于|低于)?\s*[+\-]?\d+(?:[.,:：]\d+)*(?:\+)?(?:%|人\/小时|万\/月|万单|单\/月|\/月|w\/月|W\/月|人|场|项|倍|E|W|w|万|亿|万元|亿元|元|h|ms|min|k|个|单|条|站|分|分钟|秒|天|月|年)|(?:几|几十|几百|几千|数十|数百|数千)(?:倍|分钟|秒|小时|天|月|年))$/;

const getCorePhraseClass = (phrase: string) => {
  const normalizedPhrase = phrase.replace(/\s+/g, "");
  const isClassificationPhrase =
    classificationPhrasePattern.test(normalizedPhrase) ||
    stationPhrasePattern.test(normalizedPhrase) ||
    vipPhrasePattern.test(normalizedPhrase) ||
    monthPhrasePattern.test(normalizedPhrase);

  if (isClassificationPhrase) return summaryCoreClass;
  if (quantifiedOutcomePhrasePattern.test(normalizedPhrase)) return summaryExplicitNumberClass;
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
      result.push(
        <span key={match.index} className="report-tbd">
          {match[1]}
        </span>,
      );
    } else if (match[2]) {
      const phrase = match[3];
      const isNumber = numericOnlyPattern.test(phrase);
      const isDatePhrase = /^\d{4}年(?:\d{1,2}月)?(?:\d{1,2}日)?$|^\d{1,2}月(?:\d{1,2}日)?$/.test(
        phrase.replace(/\s+/g, ""),
      );

      if (isNumber && !isDatePhrase) {
        result.push(
          <span key={match.index} className={summaryExplicitNumberClass}>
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
    } else if (match[4]) {
      result.push(
        <strong key={match.index} className="font-bold text-[#141413]">
          {match[5]}
        </strong>,
      );
    } else if (match[6]) {
      const phrase = match[6];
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

export const REPORT_CHAPTER_NODES = [
  { label: "0.0 年度总结", href: "#section-0.0" },
  { label: "1.0 组织升级", href: "#section-1.0" },
  { label: "2.0 会员云盾", href: "#section-2.0" },
  { label: "3.0 代理云盾", href: "#section-3.0" },
  { label: "4.0 信息安全", href: "#section-4.0" },
  { label: "5.0 后续计划", href: "#section-5.0" },
];

export const ANNUAL_SUMMARY_NODES = [
  { label: "0.1 理念变化", href: "#section-0.1" },
  { label: "0.2 核心指标", href: "#section-0.2" },
];

export const CLOUD_SHIELD_NODES = [
  { label: "2.1 审核流程", href: "#section-2.1" },
  { label: "2.2 系统审核", href: "#section-2.2" },
  { label: "2.3 系统派单", href: "#section-2.3" },
  { label: "2.4 人工初审", href: "#section-2.4" },
  { label: "2.5 人工复审", href: "#section-2.5" },
  { label: "2.6 重点专项", href: "#section-2.6" },
];

export const AUDIT_OVERVIEW_NODES = [
  { label: "01 总额与耗时", href: "#section-audit-amount-effort" },
  { label: "02 站点与类型", href: "#section-audit-interception-type" },
  { label: "03 体育拦截", href: "#section-audit-sports-interception" },
  { label: "04 代理拦截", href: "#section-audit-agent-interception" },
  { label: "05 工作室", href: "#section-audit-studio-interception" },
  { label: "06 高等会员", href: "#section-audit-high-vip-detail" },
];

export const SPECIAL_PROJECT_NODES = [
  { label: "2.6.1 体育专项", href: "#section-2.6.1" },
  { label: "2.6.2 团伙专项", href: "#section-2.6.2" },
  { label: "2.6.3 云盾报告", href: "#section-2.6.3" },
];

export const AGENT_CLOUD_SHIELD_NODES = [
  { label: "3.1 审核流程", href: "#section-3.1" },
  { label: "3.2 系统派单", href: "#section-3.2" },
  { label: "3.3 系统审核", href: "#section-3.3" },
  { label: "3.4 人工审核", href: "#section-3.4" },
  { label: "3.5 佣金复审", href: "#section-3.5" },
  { label: "3.6 重点专项", href: "#section-3.6" },
];

export const SAFETY_COMPLIANCE_NODES = [
  { label: "4.1 L0 源头控制", href: "#section-4.1" },
  { label: "4.2 L1 信息管理", href: "#section-4.2" },
  { label: "4.3 L2 流转管控", href: "#section-4.3" },
  { label: "4.4 L3 独立监督", href: "#section-4.4" },
];

export const L2_GOVERNANCE_NODES = [
  { label: "L2.1 群聊清理", href: "#section-l2.1" },
  { label: "L2.2 工单改造", href: "#section-l2.2" },
];

export const L3_CONTROL_NODES = [
  { label: "L3.1 敏感信息", href: "#section-l3.1" },
  { label: "L3.2 稽查违规", href: "#section-l3.2" },
];

export const FUTURE_PLAN_NODES = [
  { label: "5.1 近期目标", href: "#section-5.1" },
  { label: "5.2 长期目标", href: "#section-5.2" },
  { label: "5.3 持续更新", href: "#section-5.3" },
];

export const SummaryBox = ({
  children,
  lead,
  className = "",
}: {
  children?: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`report-note w-full my-0 py-0.5 ${className}`}
    >
      <div className="report-note-content report-summary-copy w-full space-y-2">
        {lead && (
          <p className="text-[15.5px] sm:text-[16px] font-normal text-[#262523] leading-[1.72]">
            {typeof lead === "string" ? highlightNumbers(lead) : lead}
          </p>
        )}
        {children && <div>{children}</div>}
      </div>
    </div>
  );
};

import React from "react";
import { FA } from "../types";
import {
  HEADCOUNT,
  SYSTEM_RELEASE,
  QUALITY_METRICS,
  SECURITY_METRICS,
} from "./sections/WorldCupGuaranteeReview/reportMetrics";

interface TocSubItem {
  code: string;
  title: string;
  href: string;
  children?: TocSubItem[];
}

interface TocChapter {
  code: string;
  title: string;
  href: string;
  items: TocSubItem[];
}

const LEFT_CHAPTERS: TocChapter[] = [
  {
    code: "0.0",
    title: "年度总结",
    href: "#section-0.0",
    items: [
      { code: "0.1", title: "年初：推动四个理念变化", href: "#section-0.1" },
      { code: "0.2", title: "全年：核心指标完成情况", href: "#section-0.2" },
    ],
  },
  {
    code: "1.0",
    title: "组织升级",
    href: "#section-1.0",
    items: [
      {
        code: "1.1",
        title: "人员精简与场地分布",
        href: "#section-1.1",
      },
    ],
  },
  {
    code: "2.0",
    title: "会员云盾",
    href: "#section-2.0",
    items: [
      { code: "2.1", title: "审核流程", href: "#section-2.1" },
      { code: "2.2", title: "系统审核", href: "#section-2.2" },
      { code: "2.3", title: "系统派单", href: "#section-2.3" },
      { code: "2.4", title: "人工初审", href: "#section-2.4" },
      { code: "2.5", title: "人工复审", href: "#section-2.5" },
      {
        code: "2.6",
        title: "重点专项",
        href: "#section-2.6",
        children: [
          { code: "2.6.1", title: "体育专项：C+B 体育审核流程", href: "#section-2.6.1" },
          { code: "2.6.2", title: "团伙专项：显性与隐形两类识别", href: "#section-2.6.2" },
          { code: "2.6.3", title: "云盾报告：单页汇总账号风险信息", href: "#section-2.6.3" },
        ],
      },
    ],
  },
];

const RIGHT_CHAPTERS: TocChapter[] = [
  {
    code: "3.0",
    title: "代理云盾",
    href: "#section-3.0",
    items: [
      { code: "3.1", title: "审核流程", href: "#section-3.1" },
      { code: "3.2", title: "系统派单", href: "#section-3.2" },
      { code: "3.3", title: "系统审核", href: "#section-3.3" },
      { code: "3.4", title: "人工审核", href: "#section-3.4" },
      { code: "3.5", title: "佣金复审", href: "#section-3.5" },
      {
        code: "3.6",
        title: "重点专项",
        href: "#section-3.6",
        children: [
          { code: "3.6.1", title: "打负专项：研究「代理打负」识别模型", href: "#section-3.6.1" },
        ],
      },
    ],
  },
  {
    code: "4.0",
    title: "信息安全",
    href: "#section-4.0",
    items: [
      { code: "4.1", title: "L0 源头控制", href: "#section-4.1" },
      { code: "4.2", title: "L1 信息管理", href: "#section-4.2" },
      { code: "4.3", title: "L2 流转管控", href: "#section-4.3" },
      { code: "4.4", title: "L3 独立监督", href: "#section-4.4" },
    ],
  },
  {
    code: "5.0",
    title: "后续计划",
    href: "#section-5.0",
    items: [
      { code: "5.1", title: "近期目标（人效、时长与质量指标）", href: "#section-5.1" },
      { code: "5.2", title: "长期目标（三条主线迈向稳定期）", href: "#section-5.2" },
      { code: "5.3", title: "持续更新（风控攻防常态循环）", href: "#section-5.3" },
    ],
  },
];

const TocChapterBlock: React.FC<{ chapter: TocChapter }> = ({ chapter }) => (
  <div className="py-5 first:pt-0 last:pb-0">
    <a
      href={chapter.href}
      className="group flex items-baseline justify-between gap-3 pb-2.5 border-b border-[#141413] no-underline"
    >
      <span className="flex items-baseline gap-2.5 min-w-0">
        <span className="text-[16px] sm:text-[17px] font-bold text-[#1a365d] tabular-nums shrink-0">
          {chapter.code}
        </span>
        <span className="font-display text-[19px] sm:text-[21px] font-bold text-[#141413] group-hover:text-[#1a365d] tracking-[-0.01em] leading-snug">
          {chapter.title}
        </span>
      </span>
      <span className="text-[12.5px] font-medium text-[#66635e] group-hover:text-[#1a365d] tabular-nums shrink-0 print:hidden">
        进入本章 →
      </span>
    </a>

    <ul className="mt-3 space-y-2">
      {chapter.items.map((item) => (
        <li key={item.code}>
          <a
            href={item.href}
            className="group flex items-baseline justify-between gap-2 py-0.5 text-[14.5px] sm:text-[15px] text-[#262523] hover:text-[#1a365d] no-underline"
          >
            <span className="min-w-0 leading-[1.55] group-hover:underline underline-offset-4">
              {item.title}
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block flex-1 min-w-[20px] border-b border-dotted border-[#d6d3cc] -translate-y-[3px]"
            />
            <span className="text-[13px] font-semibold text-[#52504c] group-hover:text-[#1a365d] tabular-nums shrink-0">
              {item.code}
            </span>
          </a>

          {item.children && item.children.length > 0 && (
            <ul className="mt-1.5 pl-4 sm:pl-5 space-y-1.5 border-l border-[#ebe8e1]">
              {item.children.map((sub) => (
                <li key={sub.code}>
                  <a
                    href={sub.href}
                    className="group flex items-baseline justify-between gap-2 py-0.5 text-[13.5px] sm:text-[14px] text-[#52504c] hover:text-[#1a365d] no-underline"
                  >
                    <span className="min-w-0 leading-[1.5] group-hover:underline underline-offset-4">
                      {sub.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden sm:block flex-1 min-w-[16px] border-b border-dotted border-[#e2dfd7] -translate-y-[3px]"
                    />
                    <span className="text-[12.5px] font-medium text-[#66635e] group-hover:text-[#1a365d] tabular-nums shrink-0">
                      {sub.code}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  </div>
);

export const ReportCover: React.FC = () => {
  return (
    <div className="report-cover-page pt-4 sm:pt-7 lg:pb-6 lg:min-h-[calc(100svh-96px)] print:min-h-0 print:py-0 print:gap-5 flex flex-col gap-6 sm:gap-8">
      {/* 上部：经典出版物封面头（标题与时间同行） */}
      <div className="pb-4 sm:pb-5 border-b border-[#111110]">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-6 gap-y-2.5 pt-1 sm:pt-2">
          <div className="report-cover-title-block">
            <h1>{FA.reportTitle}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 text-[12.5px] sm:text-[13.5px] text-[#52504c] tabular-nums shrink-0">
            <span>
              统计周期 <strong className="font-semibold text-[#141413] ml-1">{FA.navTitle}</strong>
            </span>
            <span aria-hidden="true" className="text-[#8a857d]">|</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1">{FA.reportDate}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* 年度核心结果速览（单源引用 reportMetrics，5 秒把握全局） */}
      <div
        aria-label="年度核心结果速览"
        className="border-b border-[#d6d3cc] pb-5 grid grid-cols-2 lg:grid-cols-4 gap-y-4 lg:gap-y-0 lg:divide-x divide-[#ebe8e1] tabular-nums"
      >
        <div className="pr-4 lg:pr-6 space-y-1">
          <div className="text-[12.5px] font-medium text-[#52504c]">期末在职人数</div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-[26px] sm:text-[28px] font-bold text-[#141413] leading-none">
              {HEADCOUNT.q4} 人
            </span>
            <span className="text-[13px] font-semibold text-[#1a365d]">{HEADCOUNT.netPct}</span>
          </div>
          <div className="text-[12px] text-[#66635e]">较 Q1 {HEADCOUNT.netDelta} 人 · 全员场地全职</div>
        </div>
        <div className="pl-4 lg:px-6 space-y-1">
          <div className="text-[12.5px] font-medium text-[#52504c]">系统直出占比</div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-[26px] sm:text-[28px] font-bold text-[#1a365d] leading-none">
              {SYSTEM_RELEASE.currentPct}
            </span>
            <span className="text-[13px] font-semibold text-[#1a365d]">
              {SYSTEM_RELEASE.deltaFromBaselinePp}
            </span>
          </div>
          <div className="text-[12px] text-[#66635e]">较 1–8 月均值 {SYSTEM_RELEASE.baselineAvgPct}</div>
        </div>
        <div className="pr-4 lg:px-6 space-y-1">
          <div className="text-[12.5px] font-medium text-[#52504c]">Q4 差错比例</div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-[26px] sm:text-[28px] font-bold text-[#141413] leading-none">
              {QUALITY_METRICS.rateQ4.toFixed(3)}%
            </span>
            <span className="text-[13px] font-semibold text-[#1a365d]">
              {QUALITY_METRICS.ratePct}
            </span>
          </div>
          <div className="text-[12px] text-[#66635e]">较 Q1 {QUALITY_METRICS.rateDelta}pp</div>
        </div>
        <div className="pl-4 lg:pl-6 space-y-1">
          <div className="text-[12.5px] font-medium text-[#52504c]">稽查追责挽损</div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-[26px] sm:text-[28px] font-bold text-[#141413] leading-none">
              {SECURITY_METRICS.totalRecoveryU}
            </span>
          </div>
          <div className="text-[12px] text-[#66635e]">处分 {SECURITY_METRICS.totalPunishedPeople} 人 · 监测范围内未发现泄露</div>
        </div>
      </div>

      {/* 中部：传统报告目录结构（双栏典雅编排，支持直达各章节） */}
      <nav aria-label="报告目录" className="flex-1 flex flex-col justify-start tabular-nums">
        <div className="space-y-4 sm:space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-[24px] sm:text-[28px] font-bold text-[#141413] tracking-[-0.015em]">
              目录
            </h2>
            <span className="text-[13px] text-[#52504c] print:hidden">
              点击章节或小节标题可直达对应正文
            </span>
          </div>

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] py-6 sm:py-7 grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-[#ebe8e1]">
            <div className="lg:pr-10 divide-y divide-[#ebe8e1] pb-5 lg:pb-0">
              {LEFT_CHAPTERS.map((chapter) => (
                <TocChapterBlock key={chapter.code} chapter={chapter} />
              ))}
            </div>
            <div className="lg:pl-10 divide-y divide-[#ebe8e1] border-t lg:border-t-0 border-[#ebe8e1] pt-5 lg:pt-0">
              {RIGHT_CHAPTERS.map((chapter) => (
                <TocChapterBlock key={chapter.code} chapter={chapter} />
              ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

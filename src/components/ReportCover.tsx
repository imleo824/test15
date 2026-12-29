import React from "react";
import { FA } from "../types";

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

const TOC_CHAPTERS: TocChapter[] = [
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
    items: [],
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
          { code: "2.6.2", title: "批量专项：显性与隐形两类识别", href: "#section-2.6.2" },
          { code: "2.6.3", title: "云盾报告：单页汇总账号风险信息", href: "#section-2.6.3" },
        ],
      },
    ],
  },
  {
    code: "3.0",
    title: "代理云盾",
    href: "#section-3.0",
    items: [
      { code: "3.1", title: "审核流程", href: "#section-3.1" },
      { code: "3.2", title: "系统派单", href: "#section-3.2" },
      { code: "3.3", title: "系统审核", href: "#section-3.3" },
      { code: "3.4", title: "人工初审", href: "#section-3.4" },
      { code: "3.5", title: "人工复审", href: "#section-3.5" },
      {
        code: "3.6",
        title: "重点专项",
        href: "#section-3.6",
        children: [
          { code: "3.6.1", title: "打负专项：代理打负识别模型", href: "#section-3.6.1" },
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
    title: "27目标计划",
    href: "#section-5.0",
    items: [
      { code: "5.1", title: "近期目标", href: "#section-5.1" },
      { code: "5.2", title: "长期目标", href: "#section-5.2" },
      { code: "5.3", title: "持续更新", href: "#section-5.3" },
    ],
  },
  {
    code: "6.0",
    title: "未来方向讨论",
    href: "#section-6.0",
    items: [
      { code: "6.1", title: "客观环境：损益构成与客源、人效现实", href: "#section-6.1" },
      { code: "6.2", title: "方向选择：为何主抓节流与综合成本", href: "#section-6.2" },
      { code: "6.3", title: "症结剖析：可优化点与认知惯性原因", href: "#section-6.3" },
      { code: "6.4", title: "落地方向：以系统为核心，附风控实证", href: "#section-6.4" },
    ],
  },
];

const TocChapterBlock: React.FC<{ chapter: TocChapter }> = ({ chapter }) => (
  <div className="py-2.5 first:pt-0 last:pb-0">
    <a
      href={chapter.href}
      className="group flex items-baseline justify-between gap-3 pb-1.5 border-b border-[#141413] no-underline"
    >
      <span className="flex items-baseline gap-2 min-w-0">
        <span className="text-[14.5px] sm:text-[15.5px] font-bold text-[#1a365d] tabular-nums shrink-0">
          {chapter.code}
        </span>
        <span className="font-display text-[16px] sm:text-[18px] font-bold text-[#141413] group-hover:text-[#1a365d] tracking-[-0.01em] leading-snug">
          {chapter.title}
        </span>
      </span>
    </a>

    {chapter.items.length > 0 && (
      <ul className="mt-1.5 space-y-0.5">
      {chapter.items.map((item) => (
        <li key={item.code}>
          <a
            href={item.href}
            className="group flex items-baseline justify-between gap-2 py-0 text-[13.5px] sm:text-[14px] text-[#262523] hover:text-[#1a365d] no-underline"
          >
            <span className="min-w-0 leading-[1.38] group-hover:underline underline-offset-3">
              {item.title}
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block flex-1 min-w-[20px] border-b border-dotted border-[#d6d3cc] -translate-y-[3px]"
            />
            <span className="text-[12.5px] font-semibold text-[#52504c] group-hover:text-[#1a365d] tabular-nums shrink-0">
              {item.code}
            </span>
          </a>

          {item.children && item.children.length > 0 && (
            <ul className="mt-0.5 pl-3.5 sm:pl-4 space-y-0.5 border-l border-[#ebe8e1]">
              {item.children.map((sub) => (
                <li key={sub.code}>
                  <a
                    href={sub.href}
                    className="group flex items-baseline justify-between gap-2 py-0 text-[12.5px] sm:text-[13px] text-[#52504c] hover:text-[#1a365d] no-underline"
                  >
                    <span className="min-w-0 leading-[1.35] group-hover:underline underline-offset-3">
                      {sub.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden sm:block flex-1 min-w-[16px] border-b border-dotted border-[#d6d3cc] -translate-y-[3px]"
                    />
                    <span className="text-[12px] font-medium text-[#66635e] group-hover:text-[#1a365d] tabular-nums shrink-0">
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
    )}
  </div>
);

export const ReportCover: React.FC = () => {
  return (
    <div className="report-cover-page pt-3 sm:pt-5 lg:pb-4 print:min-h-0 print:py-0 print:gap-4 flex flex-col gap-4 sm:gap-5">
      {/* 上部：经典出版物封面头（标题与时间同行） */}
      <div className="pb-3 sm:pb-4 border-b border-[#111110]">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-6 gap-y-2 pt-0.5 sm:pt-1">
          <div className="report-cover-title-block">
            <h1>{FA.reportTitle}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 text-[12.5px] sm:text-[13.5px] text-[#52504c] tabular-nums shrink-0">
            <span>
              统计周期 <strong className="font-semibold text-[#141413] ml-1">{FA.navTitle}</strong>
            </span>
            <span aria-hidden="true" className="text-[#66635e]">|</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1">{FA.reportDate}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* 中部：传统报告目录结构（单列紧凑编排，支持直达各章节） */}
      <nav aria-label="报告目录" className="flex-1 flex flex-col justify-start gap-6 tabular-nums">
        <div className="space-y-2.5 sm:space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-[20px] sm:text-[24px] font-bold text-[#141413] tracking-[-0.015em]">
              目录
            </h2>
          </div>

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] py-3 sm:py-4 divide-y divide-[#ebe8e1]">
            {TOC_CHAPTERS.map((chapter) => (
              <TocChapterBlock key={chapter.code} chapter={chapter} />
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
};

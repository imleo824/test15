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

export const TOC_CHAPTERS: TocChapter[] = [
  {
    code: "0.0",
    title: "年度总结",
    href: "#section-0.0",
    items: [
      { code: "0.1", title: "年初理念变化", href: "#section-0.1" },
      { code: "0.2", title: "目标完成情况", href: "#section-0.2" },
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
          { code: "2.6.1", title: "体育专项", href: "#section-2.6.1" },
          { code: "2.6.2", title: "批量专项", href: "#section-2.6.2" },
          { code: "2.6.3", title: "云盾报告", href: "#section-2.6.3" },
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
          { code: "3.6.1", title: "打负专项", href: "#section-3.6.1" },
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
    title: "年度计划",
    href: "#section-5.0",
    items: [
      { code: "5.1", title: "近期目标", href: "#section-5.1" },
      { code: "5.2", title: "长期目标", href: "#section-5.2" },
    ],
  },
  {
    code: "6.0",
    title: "潜在风险",
    href: "#section-6.0",
    items: [
      { code: "6.1", title: "风险观察", href: "#section-6.1" },
      { code: "6.2", title: "应对思路", href: "#section-6.2" },
    ],
  },
];

const TocChapterBlock: React.FC<{ chapter: TocChapter }> = ({ chapter }) => (
  <div className="py-3 first:pt-0 last:pb-0">
    <a
      href={chapter.href}
      className="group flex items-baseline justify-between gap-3 pb-1.5 border-b border-[#141413] hover:border-[#1a365d] no-underline"
    >
      <span className="font-display text-[17px] sm:text-[18.5px] font-bold text-[#141413] group-hover:text-[#1a365d] tracking-[-0.012em] leading-snug">
        {chapter.title}
      </span>
      <span className="text-[14px] sm:text-[14.5px] font-bold text-[#1a365d] tabular-nums shrink-0">
        {chapter.code}
      </span>
    </a>

    {chapter.items.length > 0 && (
      <ul className="mt-1.5 space-y-0.5">
        {chapter.items.map((item) => (
          <li key={item.code}>
            <a
              href={item.href}
              className="group flex items-baseline justify-between gap-2 py-[3px] text-[13.5px] sm:text-[14px] text-[#262523] hover:text-[#1a365d] no-underline"
            >
              <span className="min-w-0 leading-[1.38] group-hover:underline underline-offset-4 decoration-[#1a365d]/50">
                {item.title}
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:block flex-1 min-w-[20px] border-b border-dotted border-[#d6d3cc] group-hover:border-[#1a365d]/45 -translate-y-[3px]"
              />
              <span className="text-[13px] font-semibold text-[#52504c] group-hover:text-[#1a365d] tabular-nums shrink-0">
                {item.code}
              </span>
            </a>

            {item.children && item.children.length > 0 && (
              <ul className="mt-0.5 pl-4 ml-0.5 space-y-0.5 border-l border-[#ebe8e1]">
                {item.children.map((sub) => (
                  <li key={sub.code}>
                    <a
                      href={sub.href}
                      className="group flex items-baseline justify-between gap-2 py-[2.5px] text-[13px] text-[#52504c] hover:text-[#1a365d] no-underline"
                    >
                      <span className="min-w-0 leading-[1.35] group-hover:underline underline-offset-4 decoration-[#1a365d]/50">
                        {sub.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="hidden sm:block flex-1 min-w-[16px] border-b border-dotted border-[#d6d3cc] group-hover:border-[#1a365d]/45 -translate-y-[3px]"
                      />
                      <span className="text-[13px] font-medium text-[#66635e] group-hover:text-[#1a365d] tabular-nums shrink-0">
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
    <div className="report-cover-page pt-4 sm:pt-8 lg:pt-10 pb-4 lg:pb-8 print:min-h-0 print:py-0 print:gap-6 flex flex-col gap-10 sm:gap-14 lg:gap-16">
      {/* 上部：大报档案刊头（充裕呼吸留白 + 衬线主标 + 克制副题） */}
      <header className="pt-8 sm:pt-12 lg:pt-14 pb-8 sm:pb-10 lg:pb-12 border-t border-t-[#141413] border-b border-b-[#141413]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-x-10 gap-y-6">
          <div className="report-cover-title-block space-y-4">
            <div className="text-[13px] font-medium tracking-[0.18em] text-[#66635e]">
              风控体系年度审阅档案
            </div>
            <h1>{FA.reportTitle}</h1>
            <p className="report-pull-quote text-[16px] sm:text-[18px] text-[#52504c] max-w-[38rem] pt-1">
              围绕云盾体系、信息安全与资产沉淀，完整复盘全年治理成效与下年规划。
            </p>
          </div>

          <dl className="flex flex-wrap items-end gap-x-10 gap-y-3 text-[13px] sm:text-[13.5px] text-[#52504c] tabular-nums shrink-0 lg:text-right">
            <div>
              <dt className="text-[13px] tracking-[0.06em] text-[#66635e] mb-1">统计周期</dt>
              <dd className="font-semibold text-[#141413]">{FA.navTitle}</dd>
            </div>
            <div>
              <dt className="text-[13px] tracking-[0.06em] text-[#66635e] mb-1">归档日期</dt>
              <dd className="font-semibold text-[#141413]">{FA.reportDate}</dd>
            </div>
          </dl>
        </div>
      </header>

      {/* 中部：单列出版物目录 */}
      <nav aria-label="报告目录" className="flex-1 flex flex-col justify-start gap-5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-[22px] sm:text-[26px] font-bold text-[#141413] tracking-[-0.015em]">
            目录
          </h2>
          <span className="text-[13px] tracking-[0.04em] text-[#66635e]">
            共七章 · 全年回顾与下年规划
          </span>
        </div>

        <div className="border-t border-t-[#141413] border-b border-b-[#141413] py-4 sm:py-5 divide-y divide-[#ebe8e1]">
          {TOC_CHAPTERS.map((chapter) => (
            <TocChapterBlock key={chapter.code} chapter={chapter} />
          ))}
        </div>
      </nav>
    </div>
  );
};

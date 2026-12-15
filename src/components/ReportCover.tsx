import React from "react";
import { FA } from "../types";

interface SectionItem {
  id: string;
  title: string;
  thesis: string;
}

export const ReportCover: React.FC = () => {
  const sections: SectionItem[] = [
    { id: "0.0", title: "年度总结", thesis: "确立「抓单笔质量、全平台内控、数据驱动规模化」三大理念，拆解四维核心目标" },
    { id: "1.0", title: "组织升级", thesis: "外包与远程清零至 0 人，按组竞争提效，编制由 524 人压降至 356 人（-32.1%）" },
    { id: "2.0", title: "数据概览", thesis: "Q3 拦截 2.98E（体育 46.6% / 代理 19.7%），人工月审单降至 201.92 万单" },
    { id: "3.0", title: "安全合规", thesis: "建 L0–L3 四道纵深防线，明文日均降至 0–4 条，L3 稽查追责 192 人 · 63,423 U" },
    { id: "4.0", title: "云盾审核", thesis: "三层框架全量上线，系统直出升至 65.0%，差错率降至 0.072%，月省约 250 万" },
    { id: "5.0", title: "专项升级", thesis: "重构体育先 C 后 B 流、推进安全 L0–L2 入单、搭建团伙三轨识别与打负模型" },
    { id: "6.0", title: "后续计划", thesis: "会员云盾向 75% 近期目标（极限 80%）推进支撑 288 人目标，代理云盾修稳后推行动态随机派单" },
  ];

  return (
    <div className="report-cover-page border-t-[2.5px] border-t-[#141413] pt-7 sm:pt-10 lg:pb-4 lg:min-h-[calc(100svh-104px)] flex flex-col justify-between gap-8">
      {/* 上部：主标题、核心结论与统计坐标 */}
      <div className="space-y-6 lg:space-y-7 pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="report-cover-title-block">
            <h1>{FA.reportTitle}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] sm:text-[13.5px] text-[#57534e] tabular-nums">
            <span>
              统计周期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.navTitle}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.reportDate}</strong>
            </span>
          </div>
        </div>

        <div className="border-t border-b border-[#e5e2da] py-5 grid grid-cols-1 lg:grid-cols-[96px_minmax(0,1fr)] gap-3 lg:gap-8 items-baseline">
          <span className="font-display font-bold text-[#1b3b82] text-[15px] tracking-[0.06em]">
            核心结论
          </span>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-[1.82] font-normal">
            告别“靠堆人头查单、按拦截额论英雄”的粗放模式：2026 年通过清退外包（编制 524 ➔ 356 人）、上线云盾审核体系与构建四道安全防线，在将低风险审单规模化交由系统直出（65.0%）的同时，实现单均提速 28.2%、差错率减半（0.072%）与零数据泄露，把风控能力真正沉淀为公司资产。
          </p>
        </div>
      </div>

      {/* 下部：全篇金字塔索引（以论点索引替代简单名词罗列） */}
      <div className="bg-[#f3f1ec] px-6 sm:px-10 py-7 sm:py-9 flex-1 flex flex-col justify-between gap-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#e5e2da] pb-3.5">
          <span className="font-display text-[17px] font-bold tracking-[0.06em] text-[#141413]">
            章节索引与核心结论
          </span>
          <span className="text-xs text-[#78716c] tabular-nums">
            0.0 — 6.0 · 金字塔逻辑导航
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-between divide-y divide-[#e5e2da]/75">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="group grid grid-cols-[46px_1fr] sm:grid-cols-[56px_132px_1fr] items-baseline gap-x-4 sm:gap-x-6 py-3 px-3 -mx-3 hover:bg-[#faf9f6] no-underline"
            >
              <span className="text-[14px] font-semibold text-[#78716c] group-hover:text-[#1b3b82] tabular-nums">
                {section.id}
              </span>
              <span className="font-display text-[17px] sm:text-[18px] font-bold text-[#141413] group-hover:text-[#1b3b82] tracking-[-0.01em] leading-snug">
                {section.title}
              </span>
              <span className="col-start-2 sm:col-start-auto text-[13.5px] sm:text-[14.5px] text-[#292524] leading-[1.6] mt-0.5 sm:mt-0">
                {section.thesis}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

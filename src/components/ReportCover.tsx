import React from "react";
import { FA } from "../types";

interface SectionItem {
  id: string;
  title: string;
  scope: string;
}

export const ReportCover: React.FC = () => {
  const sections: SectionItem[] = [
    { id: "0.0", title: "年度总结", scope: "年初思路、四项目标与全篇脉络" },
    { id: "1.0", title: "组织升级", scope: "清退外包与远程、压降编制（524 ➔ 356）" },
    { id: "2.0", title: "数据概览", scope: "拦截规模、时效及代理 / 体育 / 工作室 / 高 V 明细" },
    { id: "3.0", title: "安全合规", scope: "四道安全防线与 L3 日巡稽查" },
    { id: "4.0", title: "云盾审核", scope: "三层框架、审单占比迁移与实盘收益" },
    { id: "5.0", title: "专项升级", scope: "体育先 C 后 B、安全 L0–L2 与团伙三轨识别" },
    { id: "6.0", title: "后续计划", scope: "长期演进、会员云盾深化与代理云盾落地" },
  ];

  return (
    <div className="report-cover-page border-t-[2.5px] border-t-[#141413] pt-8 sm:pt-10">
      {/* 上部：主标题、合并摘要与时间坐标（纵向上下排列，无冗余文案） */}
      <div className="space-y-7 pb-10 sm:pb-12">
        <div className="report-cover-title-block">
          <h1>{FA.reportTitle}</h1>
        </div>

        <p className="text-[15px] sm:text-[15.5px] text-[#292524] leading-[1.88] max-w-[70ch]">
          <span className="font-display font-bold text-[#141413] tracking-[0.08em] mr-3">
            摘要
          </span>
          围绕存量精细化节流、云盾体系与四道安全防线治理，在编制由 524 人压降至 356 人、外包清零的同时，将审单与风控能力沉淀至系统规则，实现放行提速、差错率下行与利润率稳步提升。
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#57534e] tabular-nums pt-1">
          <span>
            统计周期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.navTitle}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            报告日期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.reportDate}</strong>
          </span>
        </div>
      </div>

      {/* 下部：通栏目录（上下排版，无框暖灰纸面） */}
      <div className="bg-[#f3f1ec] px-6 sm:px-10 py-8 sm:py-9 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="font-display text-[17px] font-bold tracking-[0.06em] text-[#141413]">
            目录
          </span>
          <span className="text-xs text-[#78716c] tabular-nums">
            0.0 — 6.0
          </span>
        </div>

        <div className="space-y-1">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="group grid grid-cols-[46px_1fr] sm:grid-cols-[56px_140px_1fr] items-baseline gap-x-4 sm:gap-x-6 py-2.5 px-3.5 -mx-3.5 hover:bg-[#faf9f6] no-underline"
            >
              <span className="text-[14px] font-semibold text-[#78716c] group-hover:text-[#1b3b82] tabular-nums">
                {section.id}
              </span>
              <span className="font-display text-[17px] sm:text-[18px] font-bold text-[#141413] group-hover:text-[#1b3b82] tracking-[-0.01em] leading-snug">
                {section.title}
              </span>
              <span className="col-start-2 sm:col-start-auto text-[13px] sm:text-[14px] text-[#57534e] leading-[1.6] mt-0.5 sm:mt-0">
                {section.scope}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

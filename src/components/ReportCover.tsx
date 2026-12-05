import React from "react";
import { FA } from "../types";

interface SectionItem {
  id: string;
  title: string;
  scope: string;
}

export const ReportCover: React.FC = () => {
  const sections: SectionItem[] = [
    { id: "0.0", title: "年度总结", scope: "破局思路与推进主线 · 核心目标完成情况 · 拆解落地方向" },
    { id: "1.0", title: "组织升级", scope: "组织优化 · 编制动态压降与职场分布" },
    { id: "2.0", title: "数据概览", scope: "拦截规模 · 处理时效 · 代理 / 体育 / 工作室 / 高V明细" },
    { id: "3.0", title: "安全合规", scope: "四层防御架构 · L3 敏感信息监控与违规稽查" },
    { id: "4.0", title: "云盾审核", scope: "审单模式演进 · 核心收益 · 云盾风控体系" },
    { id: "5.0", title: "专项", scope: "体育六环节 · 安全三层专项（L0–L2）· 团伙网状识别" },
    { id: "6.0", title: "后续计划", scope: "优化会员云盾 · 落地代理云盾" },
  ];

  return (
    <div className="report-cover-page">
      {/* 报告主标题与元数据 */}
      <div className="report-cover-title-block space-y-6">
        <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-slate-950 tracking-tight leading-tight">
          {FA.reportTitle}
        </h1>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 py-3.5 border-t border-b border-slate-200 text-base w-full">
          <div className="flex items-baseline gap-2">
            <span className="text-slate-600">数据周期</span>
            <strong className="font-semibold text-slate-950 tabular-nums">{FA.navTitle}</strong>
          </div>

          <span className="text-slate-300 hidden sm:inline" aria-hidden="true">·</span>

          <div className="flex items-baseline gap-2">
            <span className="text-slate-600">报告日期</span>
            <strong className="font-semibold text-slate-950 tabular-nums">{FA.reportDate}</strong>
          </div>
        </div>
      </div>

      {/* 报告目录 */}
      <div className="space-y-3">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-300">
          <span className="text-lg font-semibold text-slate-950">
            报告目录
          </span>
          <span className="text-sm sm:text-base text-slate-700 tabular-nums">
            0.0 — 6.0
          </span>
        </div>

        <div className="divide-y divide-slate-100 bg-white">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 px-2 py-3.5 bg-white no-underline hover:bg-slate-50/80"
            >
              <div className="flex items-baseline gap-3 shrink-0">
                <span className="text-lg sm:text-xl font-semibold tabular-nums flex items-baseline gap-2.5">
                  <span className="text-[#1e40af] font-bold w-9 inline-block">{section.id}</span>
                  <span className="text-slate-950">{section.title}</span>
                </span>
              </div>
              <span className="text-sm sm:text-[15px] text-slate-700 font-normal sm:text-right">
                {section.scope}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

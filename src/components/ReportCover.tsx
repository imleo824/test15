import React from "react";
import { FA } from "../types";

interface SectionItem {
  id: string;
  title: string;
  scope: string;
}

export const ReportCover: React.FC = () => {
  const sections: SectionItem[] = [
    { id: "0.0", title: "年度总结", scope: "年初工作思路 · 核心目标完成情况 · 分章落地做法" },
    { id: "1.0", title: "组织升级", scope: "组织优化 · 编制压降与职场分布" },
    { id: "2.0", title: "数据概览", scope: "拦截规模 · 处理时效 · 代理 / 体育 / 工作室 / 高V明细" },
    { id: "3.0", title: "安全合规", scope: "四层防御架构 · L3 敏感信息监控与违规稽查" },
    { id: "4.0", title: "云盾审核", scope: "审单模式变化 · 核心收益 · 云盾风控体系" },
    { id: "5.0", title: "专项升级", scope: "体育六环节 · 安全三层专项（L0–L2）· 团伙网状识别" },
    { id: "6.0", title: "后续计划", scope: "优化会员云盾 · 落地代理云盾" },
  ];

  return (
    <div className="report-cover-page">
      {/* 非对称 12 列杂志开篇：左侧 5 列刊头与元数据，右侧 7 列目录索引 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
        <div className="lg:col-span-5 report-cover-title-block flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="text-sm font-semibold tracking-wide text-[#1b3b82]">
              2026 年度风控管理回顾
            </div>
            <h1>{FA.reportTitle}</h1>
            <p className="text-base text-[#57534e] leading-relaxed max-w-[36ch]">
              以云盾自动审单、四道安全防线与组织提效为主线，复盘年度执行结果与后续演进方向。
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-6 pt-5 border-t border-[#cfcbc2] text-sm sm:text-base">
            <div>
              <dt className="text-[#57534e] text-sm">数据周期</dt>
              <dd className="font-semibold text-[#141413] tabular-nums mt-0.5">{FA.navTitle}</dd>
            </div>
            <div>
              <dt className="text-[#57534e] text-sm">报告日期</dt>
              <dd className="font-semibold text-[#141413] tabular-nums mt-0.5">{FA.reportDate}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-baseline justify-between pb-3 border-b-[1.5px] border-[#141413]">
            <span className="text-sm font-semibold tracking-wide text-[#141413]">
              目录索引
            </span>
            <span className="text-sm text-[#57534e] tabular-nums">
              0.0 — 6.0
            </span>
          </div>

          <div className="divide-y divide-[#edeae2]">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#section-${section.id}`}
                className="group grid grid-cols-[52px_110px_1fr] sm:grid-cols-[56px_130px_1fr] items-baseline gap-x-3 py-3.5 no-underline"
              >
                <span className="text-lg font-bold text-[#1b3b82] tabular-nums">
                  {section.id}
                </span>
                <span className="text-lg font-bold text-[#141413] group-hover:text-[#1b3b82]">
                  {section.title}
                </span>
                <span className="col-span-3 sm:col-span-1 text-sm sm:text-[15px] text-[#57534e] sm:text-right mt-1 sm:mt-0">
                  {section.scope}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

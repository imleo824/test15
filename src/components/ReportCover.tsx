import React from "react";
import { FA } from "../types";
import { highlightNumbers } from "./sections/WorldCupGuaranteeReview/utils";

interface SectionItem {
  id: string;
  title: string;
  thesis: string;
}

export const ReportCover: React.FC = () => {
  const sections: SectionItem[] = [
    {
      id: "0.0",
      title: "年度总结",
      thesis: "推动**考核质效**、**系统审核**与**全平台安全**三大转变，同步兑现人效、时效、质量与规则资产四维改善",
    },
    {
      id: "1.0",
      title: "组织升级",
      thesis: "清退外包与远程（[[217 人]]），全员场地全职并**按组竞质效考核**，以团队高密度联动应对大考",
    },
    {
      id: "2.0",
      title: "云盾审核",
      thesis: "**先治数据再跑规则**，云盾直出常规提款、人工精审高危单，联动体育与全网团伙防线控险",
    },
    {
      id: "3.0",
      title: "安全合规",
      thesis: "搭好 **L0–L3 四道防线**主干（L2/L3 常态运行、L0/L1 按计划收口），工单治理与双线日巡压降明文暴露与错派",
    },
    {
      id: "4.0",
      title: "后续计划",
      thesis: "防线步入**「业务高、套利降」收敛期**；稳慎提升系统直出（**65% ➔ 75%–80%**），清零 6 项短板与补齐 L0–L1 收口",
    },
  ];

  return (
    <div className="report-cover-page pt-5 sm:pt-8 lg:pb-4 lg:min-h-[calc(100svh-104px)] print:min-h-0 flex flex-col justify-between gap-8">
      {/* 上部：主标题 + 核心结论概览 */}
      <div className="space-y-5 pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="report-cover-title-block">
            <h1>{FA.reportTitle}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[14.5px] sm:text-[15px] text-[#57534e] tabular-nums">
            <span>
              统计周期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.navTitle}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.reportDate}</strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#ebe7df] divide-y sm:divide-y-0 sm:divide-x divide-[#ebe7df] tabular-nums">
          <div className="py-4 pr-4">
            <div className="text-[14px] font-medium text-[#57534e]">团队编制与全职化</div>
            <div className="flex items-baseline gap-2.5 mt-1.5">
              <strong className="text-[24px] sm:text-[28px] font-bold text-[#141413] leading-none">
                356 人
              </strong>
              <span className="text-[14px] font-bold text-[#1b3b82]">-32.1%</span>
            </div>
            <div className="text-[13.5px] text-[#57534e] mt-1.5">524 ➔ 356 人 · 100% 场地全职</div>
          </div>

          <div className="py-4 px-4">
            <div className="text-[14px] font-medium text-[#57534e]">云盾系统直出率</div>
            <div className="flex items-baseline gap-2.5 mt-1.5">
              <strong className="text-[24px] sm:text-[28px] font-bold text-[#1b3b82] leading-none">
                65.0%
              </strong>
              <span className="text-[14px] font-bold text-[#0f766e]">+14.6pp</span>
            </div>
            <div className="text-[13.5px] text-[#57534e] mt-1.5">均值 50.4% ➔ 12 月稳态 · 向 75%+ 演进</div>
          </div>

          <div className="py-4 px-4">
            <div className="text-[14px] font-medium text-[#57534e]">系统审单差错率</div>
            <div className="flex items-baseline gap-2.5 mt-1.5">
              <strong className="text-[24px] sm:text-[28px] font-bold text-[#141413] leading-none">
                0.072%
              </strong>
              <span className="text-[14px] font-bold text-[#1b3b82]">-48.9%</span>
            </div>
            <div className="text-[13.5px] text-[#57534e] mt-1.5">前期 0.141% · 准确率 99.928%</div>
          </div>

          <div className="py-4 pl-4">
            <div className="text-[14px] font-medium text-[#57534e]">全平台数据安全</div>
            <div className="flex items-baseline gap-2.5 mt-1.5">
              <strong className="text-[24px] sm:text-[28px] font-bold text-[#0f766e] leading-none">
                零泄露
              </strong>
              <span className="text-[14px] font-bold text-[#141413]">0–2 条/日</span>
            </div>
            <div className="text-[13.5px] text-[#57534e] mt-1.5">明文回显近清零 · L0–L3 搭好主干</div>
          </div>
        </div>
      </div>

      {/* 下部：章节索引 */}
      <div className="bg-[#f3f1ec] px-6 sm:px-9 py-6 flex-1 flex flex-col justify-between gap-3">
        <div className="pb-2">
          <span className="font-display text-[18.5px] font-bold tracking-[0.06em] text-[#141413]">
            章节索引
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-between divide-y divide-[#e8e4db]">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="group grid grid-cols-[48px_1fr] sm:grid-cols-[58px_148px_1fr] items-baseline gap-x-4 sm:gap-x-6 py-3.5 px-3 -mx-3 hover:bg-[#faf9f6] no-underline"
            >
              <span className="text-[14.5px] font-semibold text-[#635e59] group-hover:text-[#1b3b82] tabular-nums">
                {section.id}
              </span>
              <span className="font-display text-[18.5px] sm:text-[20px] font-bold text-[#141413] group-hover:text-[#1b3b82] tracking-[-0.01em] leading-snug">
                {section.title}
              </span>
              <span className="col-start-2 sm:col-start-auto text-[15px] sm:text-[16px] text-[#292524] leading-[1.68] mt-0.5 sm:mt-0">
                {highlightNumbers(section.thesis)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

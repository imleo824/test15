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
      thesis: "清退外包与远程（**217 人**），全员场地全职并**按组竞质效考核**，以高密度现场联动承接高危审核",
    },
    {
      id: "2.0",
      title: "云盾审核",
      thesis: "**先治数据再跑规则**，云盾自动直出常规提款、人工精审高危单，联动体育与全网团伙防线控险",
    },
    {
      id: "3.0",
      title: "安全合规",
      thesis: "构建 **L0–L3 四道防线**主干（L2/L3 常态运行、L0/L1 按计划收口），工单治理与双线日巡压降明文暴露与错派",
    },
    {
      id: "4.0",
      title: "后续计划",
      thesis: "防线步入**「业务高、套利降」收敛期**；稳慎提升系统直出（**65% ➔ 75%–80%**），闭环系统与合规各 6 项短板",
    },
  ];

  return (
    <div className="report-cover-page pt-5 sm:pt-8 lg:pb-4 lg:min-h-[calc(100svh-112px)] print:min-h-0 flex flex-col justify-between gap-8">
      {/* 上部：主标题 */}
      <div className="pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#423e3a]/[0.12]">
          <div className="report-cover-title-block">
            <h1>{FA.reportTitle}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] sm:text-[15.5px] text-[#423e3a] tabular-nums">
            <span>
              统计周期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.navTitle}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.reportDate}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* 下部：章节索引 */}
      <div className="bg-[#efece4] px-6 sm:px-10 py-7 flex-1 flex flex-col justify-between gap-3">
        <div className="pb-2">
          <span className="font-display text-[20px] font-bold tracking-[0.06em] text-[#141413]">
            章节索引
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-between divide-y divide-[#e5dfd4]">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="group grid grid-cols-[52px_1fr] sm:grid-cols-[62px_156px_1fr] items-baseline gap-x-4 sm:gap-x-7 py-4 px-3 -mx-3 hover:bg-[#faf9f6] no-underline"
            >
              <span className="text-[15px] font-semibold text-[#4f4a45] group-hover:text-[#1b3b82] tabular-nums">
                {section.id}
              </span>
              <span className="font-display text-[20px] sm:text-[21.5px] font-bold text-[#141413] group-hover:text-[#1b3b82] tracking-[-0.01em] leading-snug">
                {section.title}
              </span>
              <span className="col-start-2 sm:col-start-auto text-[16px] sm:text-[17px] text-[#292524] leading-[1.68] mt-0.5 sm:mt-0">
                {highlightNumbers(section.thesis)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

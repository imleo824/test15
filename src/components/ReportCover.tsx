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
      thesis: "确立三项管理理念，复盘全年质效与资产变化。",
    },
    {
      id: "1.0",
      title: "组织升级",
      thesis: "清退外包与远程人员，转为场地全职并按组考核质效。",
    },
    {
      id: "2.0",
      title: "会员云盾审核",
      thesis: "以系统规则承接常规审核，人工聚焦高危与疑难单。",
    },
    {
      id: "3.0",
      title: "代理云盾审核",
      thesis: "规范随机派单与线上留痕，持续推进自动审核对齐人工。",
    },
    {
      id: "4.0",
      title: "信息安全",
      thesis: "按四层架构管理权限、字段与流转，L0/L1 仍在推进补齐。",
    },
    {
      id: "5.0",
      title: "后续计划",
      thesis: "补齐既有架构短板，跟踪新型风险并向稳定期推进。",
    },
  ];

  return (
    <div className="report-cover-page pt-5 sm:pt-8 lg:pb-4 lg:min-h-[calc(100svh-112px)] print:min-h-0 flex flex-col justify-between gap-8">
      {/* 上部：主标题 */}
      <div className="pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#d9d2c5]">
          <div className="report-cover-title-block">
            <h1>{FA.reportTitle}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] sm:text-[15.5px] text-[#423e3a] tabular-nums">
            <span>
              统计周期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.navTitle}（1–12月，12月暂估）</strong>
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

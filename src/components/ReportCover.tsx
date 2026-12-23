import React from "react";
import { FA } from "../types";
import { highlightNumbers } from "./sections/WorldCupGuaranteeReview/utils";

interface SectionItem {
  id: string;
  role: string;
  title: string;
  thesis: string;
}

export const ReportCover: React.FC = () => {
  const sections: SectionItem[] = [
    {
      id: "0.0",
      role: "基准原则",
      title: "年度总结",
      thesis: "明确三项管理原则，汇总全年质效与资产变化。",
    },
    {
      id: "1.0",
      role: "组织支撑",
      title: "组织升级",
      thesis: "清退外包、远程与低效人员，转为场地全职并按组考核质效。",
    },
    {
      id: "2.0",
      role: "核心引擎",
      title: "会员云盾",
      thesis: "识别订单风险程度，低风险直接出，高风险给到人复核。",
    },
    {
      id: "3.0",
      role: "核心引擎",
      title: "代理云盾",
      thesis: "规范随机派单与线上留痕，持续提升系统审核准确率。",
    },
    {
      id: "4.0",
      role: "安全底线",
      title: "信息安全",
      thesis: "按四层架构管理权限、字段与流转，L0/L1 按计划补齐中。",
    },
    {
      id: "5.0",
      role: "演进目标",
      title: "后续计划",
      thesis: "补齐既有短板，跟踪新型风险，推进体系稳定运行。",
    },
  ];

  return (
    <div className="report-cover-page pt-5 sm:pt-8 lg:pb-4 lg:min-h-[calc(100svh-112px)] print:min-h-0 flex flex-col justify-between gap-7">
      {/* 上部：主标题 */}
      <div className="pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b-2 border-[#141413]">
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

      {/* 下部：目录 */}
      <div className="bg-[#efece4] border-t border-[#d9d2c5] px-6 sm:px-10 py-7 flex-1 flex flex-col justify-between gap-3">
        <div className="flex items-baseline justify-between gap-4 pb-2 border-b border-[#d9d2c5]">
          <span className="font-display text-[20px] font-bold tracking-[0.06em] text-[#141413]">
            目录
          </span>
          <span className="text-[13.5px] text-[#4f4a45] tracking-[0.04em] hidden sm:inline tabular-nums">
            原则基准 · 组织支撑 · 系统承接 · 安全防线 · 演进目标
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-between divide-y divide-[#e5dfd4]">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="group grid grid-cols-[52px_1fr] sm:grid-cols-[58px_86px_152px_1fr] items-baseline gap-x-4 sm:gap-x-6 py-5 sm:py-5.5 px-3 -mx-3 hover:bg-[#faf9f6] no-underline"
            >
              <span className="text-[15px] font-semibold text-[#4f4a45] group-hover:text-[#1b3b82] tabular-nums">
                {section.id}
              </span>
              <span className="hidden sm:inline text-[13.5px] font-medium text-[#6e675e] whitespace-nowrap">
                {section.role}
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

      {/* 全局汇报口径与阅读提示（收敛分散声明，方便投屏前统一预期） */}
      <div className="pt-3 border-t border-[#d9d2c5] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-[14px] text-[#423e3a] tabular-nums">
        <p className="report-no-underline leading-relaxed">
          <strong className="font-semibold text-[#141413] mr-2">汇报主线</strong>
          先纠偏考核与风控理念（0.1），再落到组织精简（1.0）、系统承接（2.0–3.0）与四层安全防线（4.0），最后明确后续补短板与防 AI 新手段排期（5.0）。
        </p>
        <span className="shrink-0 whitespace-nowrap text-[#4f4a45]">
          12 月数据为暂估口径 · 【待补充】项保留待定
        </span>
      </div>
    </div>
  );
};

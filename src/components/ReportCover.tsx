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
      role: "会员审核",
      title: "会员云盾",
      thesis: "识别订单风险程度，低风险直接出，高风险给到人复核。",
    },
    {
      id: "3.0",
      role: "代理审核",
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
    <div className="report-cover-page pt-2 sm:pt-7 lg:pb-4 lg:min-h-[calc(100svh-104px)] print:min-h-0 print:py-0 print:gap-6 flex flex-col justify-between gap-7 sm:gap-10">
      {/* 上部：经典出版物封面头（单一纯白纸面 + 1px 黑墨通栏线） */}
      <div className="space-y-3.5 sm:space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 pb-3 border-b border-[#111110] text-[12.5px] sm:text-[13.5px] text-[#52504c] tabular-nums">
          <span className="tracking-[0.12em] font-semibold text-[#141413]">
            年度风控治理报告
          </span>
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1">
            <span>
              统计周期 <strong className="font-semibold text-[#141413] ml-1">{FA.navTitle}（1–12月，12月暂估）</strong>
            </span>
            <span aria-hidden="true" className="text-[#8a857d]">|</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1">{FA.reportDate}</strong>
            </span>
          </div>
        </div>

        <div className="report-cover-title-block pt-2 sm:pt-4 pb-2 sm:pb-4">
          <h1>{FA.reportTitle}</h1>
        </div>
      </div>

      {/* 中部：无底色开放目录（靠排版比例、字距与 1px 水平细线构成书页感） */}
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex items-baseline justify-between gap-4 pb-2.5 sm:pb-3 border-b border-[#141413]">
          <span className="font-display text-[16.5px] sm:text-[17.5px] font-bold tracking-[0.08em] text-[#141413]">
            目录
          </span>
          <span className="text-[13px] text-[#52504c] tracking-[0.04em] hidden sm:inline tabular-nums">
            原则基准 · 组织支撑 · 系统承接 · 安全防线 · 演进目标
          </span>
        </div>

        <div className="divide-y divide-[#eeebe4] border-b border-[#141413]">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="group grid grid-cols-[42px_1fr] sm:grid-cols-[56px_92px_156px_1fr] items-baseline gap-x-3 sm:gap-x-6 py-3.5 sm:py-5 no-underline"
            >
              <span className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#52504c] group-hover:text-[#1a365d] tabular-nums">
                {section.id}
              </span>
              <span className="hidden sm:inline text-[13px] font-medium text-[#66635e] whitespace-nowrap">
                {section.role}
              </span>
              <span className="font-display text-[18px] sm:text-[21px] font-bold text-[#141413] group-hover:text-[#1a365d] tracking-[-0.01em] leading-snug">
                {section.title}
              </span>
              <span className="col-start-2 sm:col-start-auto text-[14.5px] sm:text-[16px] text-[#262523] leading-[1.64] mt-0.5 sm:mt-0">
                {highlightNumbers(section.thesis)}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* 底部：极简阅读提示页脚 */}
      <div className="pt-3.5 sm:pt-4 border-t border-[#d6d3cc] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-[12.5px] sm:text-[13.5px] text-[#52504c] tabular-nums">
        <p className="report-no-underline leading-relaxed">
          <strong className="font-semibold text-[#141413] mr-2">汇报主线</strong>
          先明确考核、人机与安全口径（0.1），再落到组织精简（1.0）、系统承接（2.0–3.0）与四层安全防线（4.0），最后明确后续补短板与新型风险观察方向（5.0）。
        </p>
        <span className="shrink-0 whitespace-nowrap text-[#52504c]">
          12 月数据为暂估口径 · 【待补充】项保留待定
        </span>
      </div>
    </div>
  );
};

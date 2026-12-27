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
      thesis: "明确[[三项管理原则]]，汇总全年[[质效与资产变化]]。",
    },
    {
      id: "1.0",
      role: "组织支撑",
      title: "组织升级",
      thesis: "[[清退外包]]、[[远程与低效人员]]，转为[[场地全职]]并[[按组考核质效]]。",
    },
    {
      id: "2.0",
      role: "会员审核",
      title: "会员云盾",
      thesis: "识别订单风险程度，[[低风险直出放行]]，[[高风险转人工复核]]。",
    },
    {
      id: "3.0",
      role: "代理审核",
      title: "代理云盾",
      thesis: "规范[[随机派单]]与[[线上留痕]]，持续提升[[系统审核准确率]]。",
    },
    {
      id: "4.0",
      role: "安全底线",
      title: "信息安全",
      thesis: "按 [[L0–L3 四层架构]]推进防护：[[L2/L3 日常运行]]，[[L0 试点上线、L1 跨系统整合中]]。",
    },
    {
      id: "5.0",
      role: "演进目标",
      title: "后续计划",
      thesis: "[[补齐既有短板]]，[[跟踪新型风险]]，推进体系[[稳定运行]]。",
    },
  ];

  return (
    <div className="report-cover-page pt-4 sm:pt-8 lg:pb-6 lg:min-h-[calc(100svh-104px)] print:min-h-0 print:py-0 print:gap-6 flex flex-col justify-between gap-7 sm:gap-10">
      {/* 上部：经典出版物封面头（标题与时间同行，主线摘要位于标题下方） */}
      <div className="space-y-4 sm:space-y-5 pb-5 sm:pb-6 border-b border-[#111110]">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-6 gap-y-2.5 pt-2 sm:pt-4">
          <div className="report-cover-title-block">
            <h1>{FA.reportTitle}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 text-[12.5px] sm:text-[13.5px] text-[#52504c] tabular-nums shrink-0">
            <span>
              统计周期 <strong className="font-semibold text-[#141413] ml-1">{FA.navTitle}</strong>
            </span>
            <span aria-hidden="true" className="text-[#8a857d]">|</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1">{FA.reportDate}</strong>
            </span>
          </div>
        </div>

        <p className="report-no-underline text-[14.5px] sm:text-[16px] text-[#52504c] leading-[1.72] w-full">
          <strong className="font-bold text-[#141413] mr-2">汇报主线</strong>
          先明确<strong className="font-bold text-[#141413]">风控理念</strong>（0.1）并汇总<strong className="font-bold text-[#141413]">全年质效</strong>（0.2），再展开<strong className="font-bold text-[#141413]">组织升级</strong>（1.0）、<strong className="font-bold text-[#141413]">云盾审核</strong>（2.0–3.0）与<strong className="font-bold text-[#141413]">安全防线</strong>（4.0），最后明确<strong className="font-bold text-[#141413]">后续主线与目标</strong>（5.0）。
        </p>
      </div>

      {/* 中部：无底色开放目录（靠排版比例、字距与 1px 水平细线构成书页感） */}
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex items-baseline justify-between gap-4 pb-2.5 sm:pb-3 border-b border-[#141413]">
          <span className="font-display text-[16px] sm:text-[18px] font-bold tracking-[0.06em] text-[#141413]">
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
              className="group grid grid-cols-[42px_1fr] md:grid-cols-[56px_92px_156px_1fr] items-baseline gap-x-3 md:gap-x-6 py-3.5 sm:py-5 no-underline"
            >
              <span className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#52504c] group-hover:text-[#1a365d] tabular-nums">
                {section.id}
              </span>
              <span className="hidden md:inline text-[13px] font-medium text-[#66635e] whitespace-nowrap">
                {section.role}
              </span>
              <span className="font-display text-[18px] sm:text-[20px] font-bold text-[#141413] group-hover:text-[#1a365d] tracking-[-0.01em] leading-snug">
                {section.title}
              </span>
              <span className="col-start-2 md:col-start-auto text-[14.5px] sm:text-[16px] text-[#262523] leading-[1.64] mt-0.5 md:mt-0">
                {highlightNumbers(section.thesis)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { FA } from "../types";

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
      thesis: "回顾年度核心理念转变、关键指标兑现情况与当前阶段定位",
    },
    {
      id: "1.0",
      title: "组织升级",
      thesis: "阐述团队结构精简、用工模式转型与职场竞赛机制",
    },
    {
      id: "2.0",
      title: "数据概览",
      thesis: "呈现风控业务大盘、风险来源分布与人机审单结构变化",
    },
    {
      id: "3.0",
      title: "安全合规",
      thesis: "介绍全平台分层安全防线建设与独立监督追责闭环",
    },
    {
      id: "4.0",
      title: "云盾审核",
      thesis: "拆解云盾三层底层架构、流程策略体系、既有成效与新目标",
    },
    {
      id: "5.0",
      title: "专项升级",
      thesis: "聚焦体育风控、信息安全与团伙对抗三大高危专项攻坚",
    },
    {
      id: "6.0",
      title: "后续计划",
      thesis: "明确下一阶段会员深化、代理落地与防线收口方向",
    },
  ];

  return (
    <div className="report-cover-page border-t-[2.5px] border-t-[#141413] pt-7 sm:pt-10 lg:pb-4 lg:min-h-[calc(100svh-104px)] flex flex-col justify-between gap-8">
      {/* 上部：主标题 + 总判断 */}
      <div className="space-y-6 pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="report-cover-title-block">
            <h1>{FA.reportTitle}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] sm:text-[13.5px] text-[#57534e] tabular-nums">
            <span>
              统计周期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.navTitle}（实盘截至 10 月）</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.reportDate}</strong>
            </span>
          </div>
        </div>

        <div className="border-t border-[#e5e2da] pt-5">
          <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-[1.8] font-normal">
            告别“堆人头、盯拦截”的经验风控，全面转向以数据筑基、云盾智能审核与全平台内控为核心的体系化治理。
          </p>
        </div>
      </div>

      {/* 下部：章节索引 */}
      <div className="bg-[#f3f1ec] px-6 sm:px-9 py-6 sm:py-7 flex-1 flex flex-col justify-between gap-4">
        <div className="border-b border-[#e5e2da] pb-3">
          <span className="font-display text-[17px] font-bold tracking-[0.06em] text-[#141413]">
            章节索引
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-between divide-y divide-[#e5e2da]/80">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="group grid grid-cols-[44px_1fr] sm:grid-cols-[52px_132px_1fr] items-baseline gap-x-4 sm:gap-x-6 py-2.5 px-3 -mx-3 hover:bg-[#faf9f6] no-underline"
            >
              <span className="text-[13.5px] font-semibold text-[#78716c] group-hover:text-[#1b3b82] tabular-nums">
                {section.id}
              </span>
              <span className="font-display text-[17px] sm:text-[18px] font-bold text-[#141413] group-hover:text-[#1b3b82] tracking-[-0.01em] leading-snug">
                {section.title}
              </span>
              <span className="col-start-2 sm:col-start-auto text-[13.5px] sm:text-[14.5px] text-[#292524] leading-[1.58] mt-0.5 sm:mt-0">
                {section.thesis}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

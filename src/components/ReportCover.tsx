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
      thesis: "推动考核质效改革、系统接管与全平台防线，人效/时效/差错指标已兑现",
    },
    {
      id: "1.0",
      title: "组织升级",
      thesis: "外包与远程清零（217 人），全员场地全职并按组赛马考核",
    },
    {
      id: "2.0",
      title: "数据概览",
      thesis: "风险集中在头部 3 站及体育/代理，系统分流后人工只接高危疑难单",
    },
    {
      id: "3.0",
      title: "安全合规",
      thesis: "建成 L0–L3 四层防线、工单治理与日巡追责，重点修复红利人工错派漏洞",
    },
    {
      id: "4.0",
      title: "云盾审核",
      thesis: "先治数据再跑规则，云盾直出常规提款，派单与复审协同控风险",
    },
    {
      id: "5.0",
      title: "专项升级",
      thesis: "落地体育盘口排查工具、团伙三轨识别及代理打负模型",
    },
    {
      id: "6.0",
      title: "后续计划",
      thesis: "推进会员云盾扩面、代理云盾优化及全面动态派单，保障年底收口",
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
              统计周期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.navTitle}（数据截至 10 月）</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.reportDate}</strong>
            </span>
          </div>
        </div>

        <div className="border-t border-[#e5e2da] pt-5">
          <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-[1.8] font-normal">
            风控体系由人工规模扩张与单一拦截额考核，转向数据治理、云盾自动审核与全平台权限管控并重，在压降人力成本的同时实现风险前置拦截。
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

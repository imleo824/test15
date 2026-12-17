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
      thesis: "转向数据治理、云盾直出与 L0–L3 防线，守住规则资产与安全底线并兑现人效、时效与质量",
    },
    {
      id: "1.0",
      title: "组织升级",
      thesis: "外包与远程清零（217 人），全员场地全职并取消唯拦截额，按组考核质量与全盘 SLA",
    },
    {
      id: "2.0",
      title: "数据概览",
      thesis: "风险集中在头部 3 站及体育/代理，系统分流 65% 后人工专审高危疑难单，拦截收敛系防线收紧",
    },
    {
      id: "3.0",
      title: "云盾审核",
      thesis: "先治数据再跑规则，云盾直出常规单，协同体育与团伙专项控风险（6 项短板转入 5.1）",
    },
    {
      id: "4.0",
      title: "安全合规",
      thesis: "推进 L0–L3 四道防线：L2/L3 常态运行止血，L0 授权、L1 收口与红利二次校验持续补齐",
    },
    {
      id: "5.0",
      title: "后续计划",
      thesis: "清零代理云盾初期 12 项整改并切随机派单，修准流水与规则短板，补齐 L0–L1 安全收口",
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
              统计周期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.navTitle}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.reportDate}</strong>
            </span>
          </div>
        </div>

        <div className="border-t border-[#e5e2da] pt-5">
          <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-[1.8] font-normal">
            风控从“依赖人力与粗放审单”转向“数据治理 + 云盾系统直出 + 全平台 L0–L3 防线”，以规则资产与安全合规为长期核心，在减人降本的同时稳住审核精度与全盘时效。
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

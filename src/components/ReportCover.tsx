import React from "react";
import { FA } from "../types";
import { StrategicPanoramaDiagram } from "./sections/WorldCupGuaranteeReview/StrategicPanoramaDiagram";

export const ReportCover: React.FC = () => {


  return (
    <div className="report-cover-page pt-4 sm:pt-7 lg:pb-6 lg:min-h-[calc(100svh-96px)] print:min-h-0 print:py-0 print:gap-5 flex flex-col gap-6 sm:gap-7">
      {/* 上部：经典出版物封面头（标题与时间同行） */}
      <div className="pb-4 sm:pb-5 border-b border-[#111110]">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-6 gap-y-2.5 pt-1 sm:pt-2">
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
      </div>

      {/* 中部：全篇总览图撑满封面主体高度，兼顾逻辑串联与章节直达导航 */}
      <div className="flex-1 flex flex-col">
        <StrategicPanoramaDiagram />
      </div>
    </div>
  );
};

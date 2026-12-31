import React from "react";
import { FA } from "../types";

export const ReportEndCover: React.FC = () => {
  return (
    <footer
      id="end-cover"
      className="report-end-page scroll-mt-18 border-t border-[#141413] pt-5 sm:pt-6 pb-6 sm:pb-8 lg:min-h-[calc(100svh-104px)] flex flex-col justify-between gap-12 sm:gap-16"
    >
      {/* 顶部栏：呼应封面页头比例 */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 text-[13px] sm:text-[13.5px] text-[#52504c] tabular-nums">
        <span className="font-sans text-[14.5px] sm:text-[15.5px] font-bold tracking-[0.01em] text-[#141413]">
          {FA.reportTitle}
        </span>
        <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1">
          <span>
            统计周期 <strong className="font-semibold text-[#141413] ml-1">{FA.navTitle}</strong>
          </span>
          <span aria-hidden="true" className="text-[#66635e]">|</span>
          <span>
            归档日期 <strong className="font-semibold text-[#141413] ml-1">{FA.reportDate}</strong>
          </span>
        </div>
      </div>

      {/* 中部主视觉：极简留白与封面同级大标题 */}
      <div className="flex-1 flex flex-col justify-center py-12 sm:py-16">
        <h2 className="report-end-title">感谢审阅</h2>
        <div aria-hidden="true" className="w-12 h-[1px] bg-[#1a365d] mt-6 sm:mt-8 mb-6 sm:mb-7" />
        <p className="text-[16px] sm:text-[18px] text-[#262523] leading-[1.72]">
          感谢各协同部门配合，以及<strong className="font-semibold text-[#141413]">技术团队</strong>的支持。
        </p>
      </div>

      {/* 底部归档说明 */}
      <div className="pt-4 border-t border-[#d6d3cc] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 text-[13px] text-[#66635e] tabular-nums">
        <span>数据统计截至 2026.12 · 除非另有说明，各项同比/环比均按同口径计算</span>
        <div className="flex items-center gap-3">
          <span>内部审阅 · 妥善留存</span>
          <a
            href="#cover"
            className="print:hidden font-medium text-[#52504c] hover:text-[#1a365d] hover:underline underline-offset-4 no-underline whitespace-nowrap"
          >
            返回目录 ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

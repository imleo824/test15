import React from "react";
import { highlightNumbers } from "./utils";
import {
  HEADCOUNT,
  PER_CAPITA_ORDERS,
  TIMING_METRICS,
  QUALITY_METRICS,
  ASSETS,
  SECURITY_METRICS,
  SYSTEM_RELEASE,
} from "./reportMetrics";

const StageArrow: React.FC<{ accent?: boolean }> = ({ accent = false }) => {
  const stroke = accent ? "#1a365d" : "#52504c";
  return (
    <>
      <div
        className="hidden lg:flex items-center justify-center self-center lg:row-span-5"
        aria-hidden="true"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <line x1="2" y1="11" x2="17" y2="11" stroke={stroke} strokeWidth="1.5" />
          <polyline points="12.5,6.5 18,11 12.5,15.5" stroke={stroke} strokeWidth="1.5" fill="none" />
        </svg>
      </div>
      <div className="flex lg:hidden items-center justify-center py-1" aria-hidden="true">
        <svg width="20" height="18" viewBox="0 0 20 18" fill="none">
          <line x1="10" y1="1" x2="10" y2="14" stroke={stroke} strokeWidth="1.4" />
          <polyline points="5.5,10 10,15 14.5,10" stroke={stroke} strokeWidth="1.4" fill="none" />
        </svg>
      </div>
    </>
  );
};

export const StrategicPanoramaDiagram: React.FC = () => {
  return (
    <div id="report-toc-panorama" className="flex-1 flex flex-col tabular-nums scroll-mt-18">
      <div className="flex-1 flex flex-col justify-between gap-5 sm:gap-6 border-t border-t-[#141413] border-b border-b-[#141413] pt-5 pb-6 sm:pt-6 sm:pb-7 bg-[#fcfcfb]">
        {/* 顶部标题 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-x-6 gap-y-2.5 pb-4 border-b border-[#d6d3cc]">
          <div className="space-y-1.5">
            <h4 className="text-[18px] sm:text-[21px] font-bold text-[#141413] leading-snug tracking-[-0.01em]">
              全年工作总览：先看观念转变与 26 年全年结果，再展四项重点工作与 27 年计划
            </h4>
            <p className="text-[14px] sm:text-[15px] text-[#262523] leading-[1.68]">
              {highlightNumbers(
                "围绕[[改考核]]、[[上系统]]、[[管安全]]三项主线，以[[更少人力]]、[[更低差错]]、[[更短耗时]]守住[[风控与安全底线]]。"
              )}
            </p>
          </div>
        </div>

        {/* 四栏全高主图：通过 subgrid 让 4 列内部的标题行与 4 个内容行在横向严格对齐 */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_22px_minmax(0,1fr)_22px_minmax(0,1fr)_22px_minmax(0,1fr)] lg:grid-rows-[max-content_repeat(4,minmax(max-content,1fr))] items-stretch gap-y-2 lg:gap-y-0 lg:gap-x-1 lg:min-h-[430px]">
          {/* 01 观念转变 */}
          <div className="border border-[#d6d3cc] border-t-2 border-t-[#141413] bg-[#fcfcfb] p-4 sm:p-5 xl:p-6 flex flex-col lg:grid lg:grid-rows-subgrid lg:row-span-5 h-full text-[13.5px] text-[#262523] leading-[1.58]">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ebe8e1] min-h-[24px]">
              <span className="text-[15px] font-bold text-[#141413] leading-none whitespace-nowrap">01 观念转变</span>
              <a
                href="#section-0.1"
                className="text-[12.5px] font-semibold text-[#52504c] hover:text-[#1a365d] hover:underline underline-offset-2 transition-colors leading-none whitespace-nowrap"
              >
                0.1 理念变化
              </a>
            </div>

            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5">
              <div className="flex items-center gap-2 h-[22px] shrink-0">
                <span className="flex items-baseline gap-2 leading-none">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0">01</span>
                  <span className="text-[14px] font-bold text-[#141413]">怎么考核</span>
                </span>
              </div>
              <div className="text-[13.5px] text-[#262523] leading-[1.58]">
                {highlightNumbers("只看拦截量 → 看[[每单质效]]")}
              </div>
            </div>
            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5">
              <div className="flex items-center gap-2 h-[22px] shrink-0">
                <span className="flex items-baseline gap-2 leading-none">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0">02</span>
                  <span className="text-[14px] font-bold text-[#141413]">怎么审核</span>
                </span>
              </div>
              <div className="text-[13.5px] text-[#262523] leading-[1.58]">
                {highlightNumbers("人工主导 → [[系统为主]]")}
              </div>
            </div>
            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5">
              <div className="flex items-center gap-2 h-[22px] shrink-0">
                <span className="flex items-baseline gap-2 leading-none">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0">03</span>
                  <span className="text-[14px] font-bold text-[#141413]">关注范围</span>
                </span>
              </div>
              <div className="text-[13.5px] text-[#262523] leading-[1.58]">
                {highlightNumbers("只盯审核 → [[兼顾平台安全]]")}
              </div>
            </div>
            <div className="pt-3 flex flex-col gap-1.5">
              <div className="flex items-center gap-2 h-[22px] shrink-0">
                <span className="flex items-baseline gap-2 leading-none">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0">04</span>
                  <span className="text-[14px] font-bold text-[#141413]">解决方式</span>
                </span>
              </div>
              <div className="text-[13.5px] text-[#262523] leading-[1.58]">
                {highlightNumbers("单点救火 → [[体系思维]]")}
              </div>
            </div>
          </div>

          <StageArrow />

          {/* 02 26 年全年结果 */}
          <div className="border border-[#1a365d]/35 border-t-2 border-t-[#1a365d] bg-[#fcfcfb] p-4 sm:p-5 xl:p-6 flex flex-col lg:grid lg:grid-rows-subgrid lg:row-span-5 h-full text-[13.5px] text-[#262523] leading-[1.58]">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ebe8e1] min-h-[24px]">
              <span className="text-[15px] font-bold text-[#1a365d] leading-none whitespace-nowrap">02 26 年全年结果</span>
              <a
                href="#section-0.2"
                className="text-[12.5px] font-semibold text-[#1a365d] hover:underline underline-offset-2 transition-colors leading-none whitespace-nowrap"
              >
                0.2 核心指标
              </a>
            </div>

            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 h-[22px] shrink-0">
                <span className="flex items-baseline gap-2 leading-none">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0">01</span>
                  <span className="text-[14px] font-bold text-[#141413]">人效 ↑</span>
                </span>
                <span className="text-[15.5px] font-bold text-[#1a365d] leading-none whitespace-nowrap">
                  {PER_CAPITA_ORDERS.pct}
                </span>
              </div>
              <div className="text-[13.5px] text-[#52504c] leading-[1.58]">
                {HEADCOUNT.q1} → {HEADCOUNT.q4} 人 · 人均 {PER_CAPITA_ORDERS.q1.toLocaleString()} →{" "}
                {PER_CAPITA_ORDERS.q4.toLocaleString()}
              </div>
            </div>

            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 h-[22px] shrink-0">
                <span className="flex items-baseline gap-2 leading-none">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0">02</span>
                  <span className="text-[14px] font-bold text-[#141413]">时长 ↓</span>
                </span>
                <span className="text-[15.5px] font-bold text-[#1a365d] leading-none whitespace-nowrap">
                  {TIMING_METRICS.overallPct}
                </span>
              </div>
              <div className="text-[13.5px] text-[#52504c] leading-[1.58]">
                {TIMING_METRICS.overallQ1.toFixed(2)} → {TIMING_METRICS.overallQ4.toFixed(2)} 分 · 系统直出{" "}
                {SYSTEM_RELEASE.currentPct}
              </div>
            </div>

            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 h-[22px] shrink-0">
                <span className="flex items-baseline gap-2 leading-none">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0">03</span>
                  <span className="text-[14px] font-bold text-[#141413]">质量 ↑</span>
                </span>
                <span className="text-[15.5px] font-bold text-[#1a365d] leading-none whitespace-nowrap">
                  {QUALITY_METRICS.ratePct}
                </span>
              </div>
              <div className="text-[13.5px] text-[#52504c] leading-[1.58]">
                差错 {QUALITY_METRICS.rateQ1.toFixed(3)}% → {QUALITY_METRICS.rateQ4.toFixed(3)}% · 系统{" "}
                {QUALITY_METRICS.sysRateQ4.toFixed(3)}%
              </div>
            </div>

            <div className="pt-3 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 h-[22px] shrink-0">
                <span className="flex items-baseline gap-2 leading-none">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0">04</span>
                  <span className="text-[14px] font-bold text-[#141413]">资产 ↑</span>
                </span>
                <span className="text-[15.5px] font-bold text-[#1a365d] leading-none whitespace-nowrap">
                  规则 +147.6%
                </span>
              </div>
              <div className="text-[13.5px] text-[#52504c] leading-[1.58]">
                规则 {ASSETS.rulesQ1} → {ASSETS.rulesQ4} · 参数 {ASSETS.paramsQ1} → {ASSETS.paramsQ4} 
              </div>
            </div>
          </div>

          <StageArrow />

          {/* 03 四项重点工作 */}
          <div className="border border-[#d6d3cc] border-t-2 border-t-[#141413] bg-[#fcfcfb] p-4 sm:p-5 xl:p-6 flex flex-col lg:grid lg:grid-rows-subgrid lg:row-span-5 h-full text-[13.5px] text-[#262523] leading-[1.58]">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ebe8e1] min-h-[24px]">
              <span className="text-[15px] font-bold text-[#141413] leading-none whitespace-nowrap">03 四项重点工作</span>
              <a
                href="#section-1.0"
                className="text-[12.5px] font-semibold text-[#52504c] hover:text-[#1a365d] hover:underline underline-offset-2 transition-colors leading-none whitespace-nowrap"
              >
                1.0–4.0
              </a>
            </div>

            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5">
              <div className="flex items-center h-[22px] shrink-0">
                <span className="font-bold text-[#141413] text-[14px] leading-none">1.0 组织升级</span>
              </div>
              <p>人员结构精简优化，全面转向场地全职专岗与按组质效考核</p>
            </div>
            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5">
              <div className="flex items-center h-[22px] shrink-0">
                <span className="font-bold text-[#141413] text-[14px] leading-none">2.0 会员云盾</span>
              </div>
              <p>从 0 到 1 构建会员云盾体系，落地系统风控识别与人机协同审单</p>
            </div>
            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5">
              <div className="flex items-center h-[22px] shrink-0">
                <span className="font-bold text-[#141413] text-[14px] leading-none">3.0 代理云盾</span>
              </div>
              <p>从 0 到 1 构建代理云盾体系，完善防串通派单与佣金风险管控闭环</p>
            </div>
            <div className="pt-3 flex flex-col gap-1.5">
              <div className="flex items-center h-[22px] shrink-0">
                <span className="font-bold text-[#141413] text-[14px] leading-none">4.0 信息安全</span>
              </div>
              <p>L0 按绑定查客户 · L1 敏感隔离 · L2 关群留痕 · L3 日常稽查</p>
            </div>
          </div>

          <StageArrow accent />

          {/* 04 27 年计划与目标（虚线目标框） */}
          <div className="border border-t-2 border-dashed border-[#1a365d] bg-[#fcfcfb] p-4 sm:p-5 xl:p-6 flex flex-col lg:grid lg:grid-rows-subgrid lg:row-span-5 h-full text-[13.5px] text-[#262523] leading-[1.58]">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#d6d3cc] min-h-[24px]">
              <span className="text-[15px] font-bold text-[#1a365d] leading-none whitespace-nowrap">04 27 年计划与目标</span>
              <a
                href="#section-5.0"
                className="text-[12.5px] font-semibold text-[#1a365d] hover:underline underline-offset-2 transition-colors leading-none whitespace-nowrap"
              >
                5.1–5.3
              </a>
            </div>

            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 h-[22px] shrink-0">
                <span className="text-[14px] font-bold text-[#1a365d] leading-none">近期目标</span>
                <span className="text-[12px] font-medium text-[#52504c] leading-none whitespace-nowrap">较 26 Q4</span>
              </div>
              <div className="space-y-1 text-[#141413]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#52504c]">在职人数</span>
                  <span className="font-bold whitespace-nowrap">
                    ≤ {HEADCOUNT.target27} 人{" "}
                    <span className="text-[12px] font-semibold text-[#1a365d] ml-1">
                      {HEADCOUNT.target27Pct}
                    </span>
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#52504c]">单均时长</span>
                  <span className="font-bold whitespace-nowrap">
                    ≤ {TIMING_METRICS.target27}{" "}
                    <span className="text-[12px] font-semibold text-[#1a365d] ml-1">-39.2%</span>
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#52504c]">差错比例</span>
                  <span className="font-bold whitespace-nowrap">
                    ≤ {QUALITY_METRICS.target27Rate}{" "}
                    <span className="text-[12px] font-semibold text-[#1a365d] ml-1">-49.6%</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5 text-[#262523]">
              <div className="flex items-center h-[22px] shrink-0">
                <span className="text-[14px] font-bold text-[#141413] leading-none">长期目标</span>
              </div>
              <p>
                迈向「<strong className="text-[#1a365d]">稳定期</strong>
                」，套利者不敢来、来即被发现，把资源更多给到优质客户
              </p>
            </div>

            <div className="py-3 border-b border-[#f0ede6] flex flex-col gap-1.5 text-[#262523]">
              <div className="flex items-center h-[22px] shrink-0">
                <span className="text-[14px] font-bold text-[#1a365d] leading-none">三条主线</span>
              </div>
              <p>
                会员直出 {SYSTEM_RELEASE.currentPct} → {SYSTEM_RELEASE.farTargetPct} · 代理系统主导 ·
                L0 全站扩面与按单开权
              </p>
            </div>

            <div className="pt-3 flex flex-col gap-1.5 text-[#262523]">
              <div className="flex items-center h-[22px] shrink-0">
                <span className="text-[14px] font-bold text-[#141413] leading-none">新型风险</span>
              </div>
              <p>保持体系高速更新，跟进 AI 算率、接管与破解三类新风险，切忌盲目乐观</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

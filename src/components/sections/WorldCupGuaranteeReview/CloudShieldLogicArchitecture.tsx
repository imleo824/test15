import React from "react";
import { highlightNumbers } from "./utils";
import { ASSETS } from "./reportMetrics";
import { ArchitectureBridge } from "./ArchitectureBridge";

const processNodes = [
  { step: "01", name: "预警上标" },
  { step: "02", name: "系统审核" },
  { step: "03", name: "人工初审" },
  { step: "04", name: "人工复审" },
  { step: "05", name: "违规预警" },
  { step: "06", name: "复盘校准" },
];

const strategyPillars = [
  {
    ref: "01",
    name: "上标策略",
    detail: "提款前对超额、野鸡、租卖等[[自动前置打标]]",
  },
  {
    ref: "02",
    name: "审核策略",
    detail: `[[7×17]] 规则表（${ASSETS.rulesQ4} 条），自动放行或转审`,
  },
  {
    ref: "03",
    name: "派单策略",
    detail: "按订单与人员 5 维条件[[动态匹配专员]]",
  },
  {
    ref: "04",
    name: "复审策略",
    detail: "拦截高危与异常初审单，[[放款前双审]]",
  },
  {
    ref: "05",
    name: "违规策略",
    detail: "出款后持续扫描，命中转[[稽查或风控处置]]",
  },
];

const governancePillars = [
  {
    index: "01",
    name: "数据结构化",
    detail: "将口头流程、特殊规则与零散备注[[转为标准格式]]入库",
  },
  {
    index: "02",
    name: "数据连续性",
    detail: "补齐线上断点与线下漏记，[[打通场馆与跨站数据]]",
  },
  {
    index: "03",
    name: "数据及时性",
    detail: "提款前实时打标并[[直连场馆接口]]，减少跨系统等待",
  },
  {
    index: "04",
    name: "数据准确性",
    detail: "修正算法偏差与人工错记，[[校对规则边界]]减少误判",
  },
];

const TierElevationMark: React.FC<{ active: "top" | "mid" | "bot" }> = ({ active }) => (
  <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" className="shrink-0">
    <rect x="0" y="0" width="20" height="2.5" fill={active === "top" ? "#1a365d" : "#d6d3cc"} />
    <rect x="0" y="5.5" width="20" height="2.5" fill={active === "mid" ? "#141413" : "#d6d3cc"} />
    <rect x="0" y="11" width="20" height="2.5" fill={active === "bot" ? "#52504c" : "#d6d3cc"} />
  </svg>
);

const FlowArrow: React.FC = () => (
  <div className="hidden lg:flex items-center justify-center w-3 xl:w-4 shrink-0 text-[#1a365d]" aria-hidden="true">
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
      <line x1="0" y1="5" x2="12" y2="5" stroke="currentColor" strokeWidth="1" />
      <path d="M9 1.5L13 5L9 8.5" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  </div>
);

export const CloudShieldLogicArchitecture: React.FC = () => {
  return (
    <div id="section-2.0-arch" className="report-module-stack scroll-mt-18">
      <div className="space-y-2.5">
        {/* 标题行：直接落于 #fcfcfb 档案纸面，位于 1px 顶线之外 */}
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-[17px] font-bold text-[#141413] tracking-tight">
            云盾审核三层架构
          </span>
          <span className="text-[13px] font-semibold text-[#1a365d]">
            底层数据支撑规则，上层流程按步流转
          </span>
        </div>

      {/* 出版级三层架构栈：Booktabs 横向细线分层，消除盒套盒嵌套边框与粗顶彩条 */}
      <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] divide-y divide-[#d6d3cc] tabular-nums">
        {/* ==================== 顶层：线上审核流程 ==================== */}
        <div className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch bg-[#f6f8fb]/55 px-3 sm:px-4">
          <div className="lg:pr-5 lg:border-r lg:border-[#d6dde8] flex flex-col justify-center items-center text-center gap-1.5">
            <div className="flex items-center justify-center gap-2">
              <TierElevationMark active="top" />
              <span className="text-[13px] font-semibold text-[#1a365d] whitespace-nowrap">
                顶层 · 线上步骤
              </span>
            </div>
            <div className="text-[22px] lg:text-[24px] font-bold text-[#1a365d] leading-tight tracking-tight whitespace-nowrap">
              审核流程
            </div>
            <div className="text-[13px] text-[#52504c] whitespace-nowrap">
              六步衔接 · 全程留痕
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] gap-2.5 lg:gap-1 items-stretch">
              {processNodes.map((node, idx) => (
                <React.Fragment key={node.step}>
                  <div className="bg-[#fcfcfb] border border-[#d6dde8] px-2.5 xl:px-3 py-3 flex flex-col justify-center items-start min-w-0">
                    <span className="text-[13px] font-semibold text-[#1a365d] leading-none">
                      {node.step}
                    </span>
                    <span className="text-[15px] font-bold text-[#141413] mt-1.5 leading-tight whitespace-nowrap">
                      {node.name}
                    </span>
                  </div>
                  {idx < processNodes.length - 1 && <FlowArrow />}
                </React.Fragment>
              ))}
            </div>

            <p className="text-[14px] leading-[1.64] text-[#262523]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "过去以线下审核为主，上标与违规处理依赖 [[群聊对接]]，缺少复审与复盘，[[流程断层难追溯]]。"
              )}
            </p>
          </div>
        </div>

        {/* 层间支撑箭头：中层 → 顶层 */}
        <ArchitectureBridge label="规则驱动 · 支撑上层质量与时长" direction="up" tone="accent" />

        {/* ==================== 中层：策略制定 ==================== */}
        <div className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch px-3 sm:px-4">
          <div className="lg:pr-5 lg:border-r lg:border-[#ebe8e1] flex flex-col justify-center items-center text-center gap-1.5">
            <div className="flex items-center justify-center gap-2">
              <TierElevationMark active="mid" />
              <span className="text-[13px] font-semibold text-[#52504c] whitespace-nowrap">
                中层 · 规则决策
              </span>
            </div>
            <div className="text-[22px] lg:text-[24px] font-bold text-[#141413] leading-tight tracking-tight whitespace-nowrap">
              策略制定
            </div>
            <div className="text-[13px] text-[#52504c] whitespace-nowrap">
              {ASSETS.rulesQ4} 条规则 · 动态决策
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-y-4 sm:gap-x-5 lg:gap-x-0 lg:gap-y-0 lg:divide-x lg:divide-[#d6d3cc] items-stretch">
              {strategyPillars.map((item, idx) => {
                const isCore = item.ref === "02";
                return (
                  <div
                    key={item.ref}
                    className={`pt-2.5 pb-2 border-t flex flex-col gap-2 min-w-0 ${
                      idx === 0 ? "lg:pr-4" : idx === strategyPillars.length - 1 ? "lg:pl-4" : "lg:px-4"
                    } ${
                      isCore
                        ? "border-t-[#1a365d] bg-[#f6f8fb] px-3 sm:px-3.5 lg:px-4"
                        : "border-t-[#d6d3cc]"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`text-[15px] font-bold whitespace-nowrap ${
                          isCore ? "text-[#1a365d]" : "text-[#141413]"
                        }`}
                      >
                        {item.name}
                      </span>
                      <span
                        className={`text-[13px] font-semibold leading-none shrink-0 tabular-nums ${
                          isCore ? "text-[#1a365d]" : "text-[#66635e]"
                        }`}
                      >
                        {item.ref}
                      </span>
                    </div>
                    <p className="text-[14px] text-[#262523] leading-[1.62]">
                      {highlightNumbers(item.detail)}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="pt-3 border-t border-[#ebe8e1] text-[14px] leading-[1.64] text-[#262523]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "无自动算分与动态派单，主要依赖[[个人经验与口头规则]]，审核尺度不一、规则固化难调整。"
              )}
            </p>
          </div>
        </div>

        {/* 层间支撑箭头：底层 → 中层 */}
        <ArchitectureBridge label="统一数据口径 · 支撑规则计算与判定" direction="up" tone="ink" />

        {/* ==================== 底层：数据治理 ==================== */}
        <div className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch bg-[#f5f3ef]/60 px-3 sm:px-4">
          <div className="lg:pr-5 lg:border-r lg:border-[#d6d3cc] flex flex-col justify-center items-center text-center gap-1.5">
            <div className="flex items-center justify-center gap-2">
              <TierElevationMark active="bot" />
              <span className="text-[13px] font-semibold text-[#52504c] whitespace-nowrap">
                底层 · 基础支撑
              </span>
            </div>
            <div className="text-[22px] lg:text-[24px] font-bold text-[#52504c] leading-tight tracking-tight whitespace-nowrap">
              数据治理
            </div>
            <div className="text-[13px] text-[#52504c] whitespace-nowrap">
              四项基础 · 统一口径
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-4 sm:gap-x-5 lg:gap-x-0 lg:gap-y-0 lg:divide-x lg:divide-[#c7c4bc]/75 items-stretch">
              {governancePillars.map((item, idx) => (
                <div
                  key={item.index}
                  className={`pt-2.5 pb-2 border-t border-t-[#78736a]/70 flex flex-col gap-2 min-w-0 ${
                    idx === 0 ? "lg:pr-5" : idx === governancePillars.length - 1 ? "lg:pl-5" : "lg:px-5"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[15px] font-bold text-[#141413] whitespace-nowrap">
                      {item.name}
                    </span>
                    <span className="text-[13px] font-semibold leading-none text-[#66635e] shrink-0 tabular-nums">
                      {item.index}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#262523] leading-[1.62]">
                    {highlightNumbers(item.detail)}
                  </p>
                </div>
              ))}
            </div>

            <p className="pt-3 border-t border-[#d6d3cc] text-[14px] leading-[1.64] text-[#262523]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "人工流程与特殊规则未入系统，数据[[处于割裂状态]]：缺固定格式、散落表格群聊、线上分散难关联。"
              )}
            </p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

import React from "react";
import { highlightNumbers } from "./utils";

const processNodes = [
  { step: "01", name: "预警上标" },
  { step: "02", name: "风险风流" },
  { step: "03", name: "派单初审" },
  { step: "04", name: "触发复审" },
  { step: "05", name: "违规预警" },
  { step: "06", name: "案例复盘" },
];

const strategyPillars = [
  {
    ref: "01",
    name: "上标策略",
    detail: "提款前自动打标，跨站提前标出关联同伙",
  },
  {
    ref: "2.2",
    name: "系统审核",
    detail: "[[8×16]] 规则表（52 条规则），自动放行或转审",
  },
  {
    ref: "2.3",
    name: "系统派单",
    detail: "按订单与人员 5 项条件动态匹配最优人员",
  },
  {
    ref: "2.5",
    name: "人工复审",
    detail: "筛选高危与异常初审单，放款前拦截",
  },
  {
    ref: "05",
    name: "违规策略",
    detail: "放行后继续扫描，按等级预警或自动扣款",
  },
];

const governancePillars = [
  {
    index: "01",
    name: "数据结构化",
    detail: "将口头流程、特殊规则与零散备注转为标准格式入库",
  },
  {
    index: "02",
    name: "数据连续性",
    detail: "补齐线上断点与线下漏记，接入场馆与跨站数据",
  },
  {
    index: "03",
    name: "数据及时性",
    detail: "提款前实时打标算分，减少跨表跨系统等待",
  },
  {
    index: "04",
    name: "数据准确性",
    detail: "修正算法偏差与人工错记，校对规则边界，减少误判",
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
  <div className="hidden lg:flex items-center justify-center w-4 shrink-0 text-[#1a365d]" aria-hidden="true">
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
      <line x1="0" y1="5" x2="12" y2="5" stroke="currentColor" strokeWidth="1" />
      <path d="M9 1.5L13 5L9 8.5" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  </div>
);

const SupportBridge: React.FC<{ label: string; tone?: "accent" | "ink" }> = ({
  label,
  tone = "ink",
}) => {
  const strokeColor = tone === "accent" ? "#1a365d" : "#8a857d";
  const textColor = tone === "accent" ? "text-[#1a365d]" : "text-[#52504c]";

  return (
    <div className="px-4 sm:px-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] items-center py-2.5">
      <div className="hidden lg:flex justify-center" aria-hidden="true">
        <svg width="10" height="22" viewBox="0 0 10 22" fill="none">
          <line x1="5" y1="22" x2="5" y2="2" stroke={strokeColor} strokeWidth="1" strokeDasharray="2 2" />
          <path d="M1.5 5.5L5 1.5L8.5 5.5" stroke={strokeColor} strokeWidth="1" fill="none" />
        </svg>
      </div>
      <div className="flex items-center gap-3.5 lg:pl-6">
        <div className="flex-1 border-t border-dashed border-[#c7c4bc]" />
        <div className={`inline-flex items-center gap-2 text-[12.5px] font-medium whitespace-nowrap ${textColor}`}>
          <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
            <path d="M4 1L7.5 6.5H0.5L4 1Z" fill="currentColor" />
          </svg>
          <span>{label}</span>
          <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
            <path d="M4 1L7.5 6.5H0.5L4 1Z" fill="currentColor" />
          </svg>
        </div>
        <div className="flex-1 border-t border-dashed border-[#c7c4bc]" />
      </div>
    </div>
  );
};

export const CloudShieldLogicArchitecture: React.FC = () => {
  return (
    <div id="section-2.0-arch" className="space-y-2.5 scroll-mt-18">
      {/* 标题行：直接落于 #fcfcfb 档案纸面，位于 1px 顶线之外 */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-[17px] font-bold text-[#141413] tracking-tight">
            云盾审核三层架构
          </span>
          <span className="text-[13px] font-semibold text-[#1a365d]">
            自底向上支撑 · 自顶向下执行
          </span>
        </div>
        <span className="text-[13.5px] text-[#52504c]">
          顶层审核流程 · 中层策略引擎 · 底层数据底座
        </span>
      </div>

      {/* 出版级三层架构栈：微妙纸色阶梯 + 1px 细框 + 3px 左侧层级脊线（克制不浮夸） */}
      <div className="border-t border-t-[#141413] border-b border-b-[#141413] py-5 tabular-nums space-y-0">
        {/* ==================== 顶层：线上审核流程 ==================== */}
        <div className="bg-[#f6f8fb] border border-[#d6dde8] border-l-[3px] border-l-[#1a365d] px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch">
          <div className="lg:pr-5 lg:border-r lg:border-[#dde3ec] flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <TierElevationMark active="top" />
                <span className="text-[12px] font-semibold text-[#1a365d]">
                  顶层 · 线上步骤
                </span>
              </div>
              <div className="text-[19px] font-bold text-[#1a365d] leading-tight tracking-tight">
                审核流程
              </div>
            </div>
            <div className="text-[12.5px] text-[#52504c] lg:pt-2">
              六步闭环 · 全程留痕
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            {/* 六步 1px 白底线框流水节点 + 1px 箭头（从淡蓝灰底面微微浮出） */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] gap-2.5 lg:gap-1 items-stretch">
              {processNodes.map((node, idx) => (
                <React.Fragment key={node.step}>
                  <div className="bg-[#fcfcfb] border border-[#cfd7e3] border-t border-t-[#1a365d] px-3 py-3 flex flex-col justify-center items-start min-w-0">
                    <span className="text-[12px] font-bold text-[#1a365d] leading-none">
                      {node.step}
                    </span>
                    <span className="text-[15.5px] font-bold text-[#141413] mt-1.5 leading-tight whitespace-nowrap">
                      {node.name}
                    </span>
                  </div>
                  {idx < processNodes.length - 1 && <FlowArrow />}
                </React.Fragment>
              ))}
            </div>

            {/* 次级语境：改造前问题 */}
            <p className="text-[13px] leading-[1.64] text-[#52504c]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "上标与违规处理依赖[[群聊报备]]、人工切换后台，且缺少[[前置打标、复审与复盘]]，流程断节难追溯。"
              )}
            </p>
          </div>
        </div>

        {/* 层间支撑箭头：中层 → 顶层 */}
        <SupportBridge label="规则驱动 · 支撑上层质量与时效" tone="accent" />

        {/* ==================== 中层：策略制定 ==================== */}
        <div className="bg-[#fcfcfb] border border-[#d6d3cc] border-l-[3px] border-l-[#141413] px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch">
          <div className="lg:pr-5 lg:border-r lg:border-[#ebe8e1] flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <TierElevationMark active="mid" />
                <span className="text-[12px] font-semibold text-[#52504c]">
                  中层 · 中枢大脑
                </span>
              </div>
              <div className="text-[19px] font-bold text-[#141413] leading-tight tracking-tight">
                策略制定
              </div>
            </div>
            <div className="text-[12.5px] text-[#52504c] lg:pt-2">
              52 条规则 · 动态决策
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            {/* 五列 Booktabs 开放模块 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-5 gap-y-4 items-stretch">
              {strategyPillars.map((item) => {
                const isCore = item.ref === "2.2";
                return (
                  <div
                    key={item.ref}
                    className={`border-t pt-3 flex flex-col gap-1.5 min-w-0 ${
                      isCore ? "border-t-[#1a365d]" : "border-t-[#141413]"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-1.5">
                      <span
                        className={`text-[15.5px] font-bold whitespace-nowrap ${
                          isCore ? "text-[#1a365d]" : "text-[#141413]"
                        }`}
                      >
                        {item.name}
                      </span>
                      <span
                        className={`text-[12px] font-semibold shrink-0 ${
                          isCore ? "text-[#1a365d]" : "text-[#66635e]"
                        }`}
                      >
                        {item.ref}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-[#262523] leading-[1.64]">
                      {highlightNumbers(item.detail)}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="text-[13px] leading-[1.64] text-[#52504c]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "缺少自动算分与动态派单，主要依赖[[个人经验]]与口头特殊规则判断，审核尺度不一、规则长期固定难调整。"
              )}
            </p>
          </div>
        </div>

        {/* 层间支撑箭头：底层 → 中层 */}
        <SupportBridge label="统一数据口径 · 支撑策略建模与精准判定" tone="ink" />

        {/* ==================== 底层：数据治理 ==================== */}
        <div className="bg-[#f5f3ef] border border-[#dcd7ce] border-l-[3px] border-l-[#66635e] px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch">
          <div className="lg:pr-5 lg:border-r lg:border-[#e3dfd7] flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <TierElevationMark active="bot" />
                <span className="text-[12px] font-semibold text-[#52504c]">
                  底层 · 基础支撑
                </span>
              </div>
              <div className="text-[19px] font-bold text-[#52504c] leading-tight tracking-tight">
                数据治理
              </div>
            </div>
            <div className="text-[12.5px] text-[#52504c] lg:pt-2">
              四维底座 · 线上贯通
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            {/* 四列 Booktabs 开放模块 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 items-stretch">
              {governancePillars.map((item) => (
                <div
                  key={item.index}
                  className="border-t border-t-[#52504c] pt-3 flex flex-col gap-1.5 min-w-0"
                >
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span className="text-[15.5px] font-bold text-[#141413] whitespace-nowrap">
                      {item.name}
                    </span>
                    <span className="text-[12px] font-semibold text-[#66635e] shrink-0">
                      {item.index}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#52504c] leading-[1.64]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-[13px] leading-[1.64] text-[#52504c]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "大量依赖人工约束的流程与特殊规则未进入系统，数据[[处于割裂状态]]：部分缺少固定格式，部分仅记在[[表格与群聊]]，部分虽在线上但[[分散难关联]]。"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

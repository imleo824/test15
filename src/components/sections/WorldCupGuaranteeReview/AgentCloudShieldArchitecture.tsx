import React from "react";
import { highlightNumbers } from "./utils";
import { ArchitectureBridge } from "./ArchitectureBridge";

const agentProcessNodes = [
  { step: "01", name: "系统审核", pending: false },
  { step: "02", name: "系统派单", pending: false },
  { step: "03", name: "人工初审", pending: false },
  { step: "04", name: "人工复审", pending: true },
];

const agentStrategyPillars = [
  {
    ref: "01",
    name: "机审策略",
    detail: "基于风控、转代、凑数与关联规则，[[自动筛查刷子代理]]",
  },
  {
    ref: "02",
    name: "派单策略",
    detail: "系统随机分单且[[同代理不连审]]，严控改派权限并全程留痕",
  },
  {
    ref: "03",
    name: "复审策略",
    detail: "机审高危却人工放行时自动转复审，[[待机审达标后启动]]",
  },
  {
    ref: "04",
    name: "打负策略",
    detail: "聚焦跨站与双线对冲套佣场景，[[交叉识别异常关联与对打]]",
  },
];

const agentGovernancePillars = [
  {
    index: "01",
    name: "明细线上留痕",
    detail: "下级风控明细改由[[系统直录留痕]]，取消月底人工汇总",
  },
  {
    index: "02",
    name: "原始数据补齐",
    detail: "补齐审核所需原始数据并[[接入工作台]]，不再导出表格补数",
  },
  {
    index: "03",
    name: "跨站数据关联",
    detail: "汇总多站点设备、IP、资金与行为数据，支撑[[关联识别]]",
  },
  {
    index: "04",
    name: "比对记录留存",
    detail: "留存机审结论与人审结果[[逐单比对记录]]，支撑校准与复审",
  },
];

const AgentTierElevationMark: React.FC<{ active: "top" | "mid" | "bot" }> = ({ active }) => (
  <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" className="shrink-0">
    <rect x="0" y="0" width="20" height="2.5" fill={active === "top" ? "#1a365d" : "#d6d3cc"} />
    <rect x="0" y="5.5" width="20" height="2.5" fill={active === "mid" ? "#141413" : "#d6d3cc"} />
    <rect x="0" y="11" width="20" height="2.5" fill={active === "bot" ? "#52504c" : "#d6d3cc"} />
  </svg>
);

const AgentFlowArrow: React.FC<{ dashed?: boolean }> = ({ dashed = false }) => (
  <div className="hidden lg:flex items-center justify-center w-5 shrink-0 text-[#1a365d]" aria-hidden="true">
    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
      <line
        x1="0"
        y1="5"
        x2="14"
        y2="5"
        stroke={dashed ? "#66635e" : "currentColor"}
        strokeWidth="1"
        strokeDasharray={dashed ? "2.5 2.5" : undefined}
      />
      <path
        d="M10.5 1.5L14.5 5L10.5 8.5"
        stroke={dashed ? "#66635e" : "currentColor"}
        strokeWidth="1"
        fill="none"
      />
    </svg>
  </div>
);

export const AgentCloudShieldArchitecture: React.FC = () => {
  return (
    <div id="section-3.0-arch" className="report-module-stack scroll-mt-18">
      <div className="space-y-2.5">
      {/* 标题行 */}
      <div className="flex flex-wrap items-baseline gap-2.5">
        <span className="text-[17px] font-bold text-[#141413] tracking-tight">
          代理云盾审核三层架构
        </span>
        <span className="text-[13px] font-semibold text-[#1a365d]">
          自底向上支撑 · 自顶向下执行
        </span>
      </div>

      {/* 三层架构栈：Booktabs 横向细线分层，消除盒套盒嵌套边框 */}
      <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] divide-y divide-[#d6d3cc] tabular-nums">
        {/* ==================== 顶层：审核流程 ==================== */}
        <div className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch bg-[#f6f8fb]/55 px-3 sm:px-4">
          <div className="lg:pr-5 lg:border-r lg:border-[#d6dde8] flex flex-col justify-center items-center text-center gap-1.5">
            <div className="flex items-center justify-center gap-2">
              <AgentTierElevationMark active="top" />
              <span className="text-[13px] font-semibold text-[#1a365d] whitespace-nowrap">
                顶层 · 线上步骤
              </span>
            </div>
            <div className="text-[22px] lg:text-[24px] font-bold text-[#1a365d] leading-tight tracking-tight whitespace-nowrap">
              审核流程
            </div>
            <div className="text-[13px] text-[#52504c] whitespace-nowrap">
              四步衔接 · 预留复审
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-2.5 lg:gap-1 items-stretch">
              {agentProcessNodes.map((node, idx) => (
                <React.Fragment key={node.step}>
                  <div
                    className={`bg-[#fcfcfb] px-3.5 py-3 flex flex-col justify-center items-start min-w-0 ${
                      node.pending
                        ? "border border-dashed border-[#78736a]"
                        : "border border-[#d6dde8]"
                    }`}
                  >
                    <span
                      className={`text-[13px] font-semibold leading-none ${
                        node.pending ? "text-[#52504c]" : "text-[#1a365d]"
                      }`}
                    >
                      {node.step}
                    </span>
                    <span className="text-[16px] font-bold text-[#141413] mt-1.5 leading-tight whitespace-nowrap">
                      {node.name}
                    </span>
                  </div>
                  {idx < agentProcessNodes.length - 1 && (
                    <AgentFlowArrow dashed={idx === 2} />
                  )}
                </React.Fragment>
              ))}
            </div>

            <p className="text-[14px] leading-[1.64] text-[#262523]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "依赖人工分配与线下汇总，[[缺少机审与人审比对复审]]，违规风险高。"
              )}
            </p>
          </div>
        </div>

        <ArchitectureBridge label="规则驱动 · 支撑审核流转与风险识别" direction="up" tone="accent" />

        {/* ==================== 中层：策略制定 ==================== */}
        <div className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch px-3 sm:px-4">
          <div className="lg:pr-5 lg:border-r lg:border-[#ebe8e1] flex flex-col justify-center items-center text-center gap-1.5">
            <div className="flex items-center justify-center gap-2">
              <AgentTierElevationMark active="mid" />
              <span className="text-[13px] font-semibold text-[#52504c] whitespace-nowrap">
                中层 · 规则决策
              </span>
            </div>
            <div className="text-[22px] lg:text-[24px] font-bold text-[#141413] leading-tight tracking-tight whitespace-nowrap">
              策略制定
            </div>
            <div className="text-[13px] text-[#52504c] whitespace-nowrap">
              四类策略 · 协同判定
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-4 sm:gap-x-5 lg:gap-x-0 lg:gap-y-0 lg:divide-x lg:divide-[#d6d3cc] items-stretch">
              {agentStrategyPillars.map((item, idx) => {
                const isSpecial = item.ref === "04";
                const isCore = item.ref === "01";
                return (
                  <div
                    key={item.ref}
                    className={`pt-2.5 pb-2 border-t flex flex-col gap-2 min-w-0 ${
                      idx === 0 ? "lg:pr-5" : idx === agentStrategyPillars.length - 1 ? "lg:pl-5" : "lg:px-5"
                    } ${
                      isSpecial
                        ? "border-dashed border-t-[#78736a]"
                        : isCore
                        ? "border-t-[#1a365d] bg-[#f6f8fb] px-3 sm:px-3.5 lg:px-5"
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
                "人工逐条核对且尺度不一，跨站[[重复凑数与隐蔽打负]]难识别。"
              )}
            </p>
          </div>
        </div>

        <ArchitectureBridge label="统一数据口径 · 支撑跨站关联与规则校准" direction="up" tone="ink" />

        {/* ==================== 底层：数据治理 ==================== */}
        <div className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch bg-[#f5f3ef]/60 px-3 sm:px-4">
          <div className="lg:pr-5 lg:border-r lg:border-[#d6d3cc] flex flex-col justify-center items-center text-center gap-1.5">
            <div className="flex items-center justify-center gap-2">
              <AgentTierElevationMark active="bot" />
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
              {agentGovernancePillars.map((item, idx) => (
                <div
                  key={item.index}
                  className={`pt-2.5 pb-2 border-t border-t-[#78736a]/70 flex flex-col gap-2 min-w-0 ${
                    idx === 0 ? "lg:pr-5" : idx === agentGovernancePillars.length - 1 ? "lg:pl-5" : "lg:px-5"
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
                "风控明细依赖[[线下记录与月底汇总]]，审核原始数据不全，需用 Excel 导表补数。"
              )}
            </p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

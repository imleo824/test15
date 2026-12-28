import React from "react";
import { highlightNumbers } from "./utils";

const agentProcessNodes = [
  { step: "01", name: "系统派单", pending: false },
  { step: "02", name: "系统审核", pending: false },
  { step: "03", name: "人工审核", pending: false },
  { step: "04", name: "违规预警", pending: true },
];

const agentStrategyPillars = [
  {
    ref: "01",
    name: "派单策略",
    detail: "系统随机分单且[[同代理不连审]]，严控改派权限并全程留痕",
  },
  {
    ref: "02",
    name: "机审策略",
    detail: "围绕风控、转代、凑数与关联规则，[[自动筛查刷子代理]]",
  },
  {
    ref: "03",
    name: "预警策略",
    detail: "机审高危却人工放行自动预警复核，[[待机审达标后启动]]",
  },
  {
    ref: "04",
    name: "打负策略",
    detail: "聚焦跨站与双线对冲套佣，[[交叉识别异常关联与对打]]",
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
    detail: "补齐审核所需原始数据并接入页面，[[不再依赖 Excel 导表]]",
  },
  {
    index: "03",
    name: "跨站数据关联",
    detail: "[[汇总多站点]]设备、IP、资金与行为数据，支撑关联识别",
  },
  {
    index: "04",
    name: "比对记录留存",
    detail: "留存机审结论与人审结果[[逐单比对记录]]，支撑校准与预警",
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
    <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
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

const AgentSupportBridge: React.FC<{ label: string; tone?: "accent" | "ink" }> = ({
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
      <div className="flex items-center justify-center lg:pl-6">
        <span className={`text-[12.5px] font-medium whitespace-nowrap ${textColor}`}>
          {label}
        </span>
      </div>
    </div>
  );
};

export const AgentCloudShieldArchitecture: React.FC = () => {
  return (
    <div id="section-3.0-arch" className="space-y-2.5 scroll-mt-18">
      {/* 标题行 */}
      <div className="flex flex-wrap items-baseline gap-2.5">
        <span className="text-[17px] font-bold text-[#141413] tracking-tight">
          代理云盾审核三层架构
        </span>
        <span className="text-[13px] font-semibold text-[#1a365d]">
          从单点思维变为体系思维 · 自底向上支撑 · 自顶向下执行
        </span>
      </div>

      {/* 三层架构栈 */}
      <div className="border-t border-t-[#141413] border-b border-b-[#141413] py-5 tabular-nums space-y-0">
        {/* ==================== 顶层：审核流程 ==================== */}
        <div className="bg-[#f6f8fb] border border-[#d6dde8] border-l-[3px] border-l-[#1a365d] px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch">
          <div className="lg:pr-5 lg:border-r lg:border-[#dde3ec] flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <AgentTierElevationMark active="top" />
                <span className="text-[12px] font-semibold text-[#1a365d]">
                  顶层 · 线上步骤
                </span>
              </div>
              <div className="text-[19px] font-bold text-[#1a365d] leading-tight tracking-tight">
                审核流程
              </div>
            </div>
            <div className="text-[12.5px] text-[#52504c] lg:pt-2">
              四步衔接 · 预留预警
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-2.5 lg:gap-1 items-stretch">
              {agentProcessNodes.map((node, idx) => (
                <React.Fragment key={node.step}>
                  <div
                    className={`bg-[#fcfcfb] px-3.5 py-3 flex flex-col justify-center items-start min-w-0 ${
                      node.pending
                        ? "border border-dashed border-[#8a857d]"
                        : "border border-[#cfd7e3] border-t border-t-[#1a365d]"
                    }`}
                  >
                    <span
                      className={`text-[12px] font-bold leading-none ${
                        node.pending ? "text-[#52504c]" : "text-[#1a365d]"
                      }`}
                    >
                      {node.step}
                    </span>
                    <span className="text-[15.5px] font-bold text-[#141413] mt-1.5 leading-tight whitespace-nowrap">
                      {node.name}
                    </span>
                  </div>
                  {idx < agentProcessNodes.length - 1 && (
                    <AgentFlowArrow dashed={idx === 2} />
                  )}
                </React.Fragment>
              ))}
            </div>

            <p className="text-[13px] leading-[1.64] text-[#52504c]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "依赖人工分配与线下汇总，[[缺少机审与人审比对预警]]，操作与廉洁风险高。"
              )}
            </p>
          </div>
        </div>

        <AgentSupportBridge label="规则驱动 · 支撑审核流转与风险识别" tone="accent" />

        {/* ==================== 中层：策略制定 ==================== */}
        <div className="bg-[#fcfcfb] border border-[#d6d3cc] border-l-[3px] border-l-[#141413] px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch">
          <div className="lg:pr-5 lg:border-r lg:border-[#ebe8e1] flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <AgentTierElevationMark active="mid" />
                <span className="text-[12px] font-semibold text-[#52504c]">
                  中层 · 规则决策
                </span>
              </div>
              <div className="text-[19px] font-bold text-[#141413] leading-tight tracking-tight">
                策略制定
              </div>
            </div>
            <div className="text-[12.5px] text-[#52504c] lg:pt-2">
              四类策略 · 协同判定
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
              {agentStrategyPillars.map((item) => {
                const isSpecial = item.ref === "04";
                const isCore = item.ref === "02";
                return (
                  <div
                    key={item.ref}
                    className={`border border-t-2 p-3.5 flex flex-col gap-2.5 min-w-0 ${
                      isSpecial
                        ? "bg-[#faf9f6] border-[#d6d3cc] border-dashed border-t-[#8a857d]"
                        : isCore
                        ? "bg-[#f5f8fc] border-[#c8d4e3] border-t-[#1a365d]"
                        : "bg-[#f8f7f3] border-[#dfdcd3] border-t-[#141413]"
                    }`}
                  >
                    <div
                      className={`flex items-baseline justify-between gap-2 pb-2 border-b ${
                        isCore ? "border-[#dce4ef]" : "border-[#e7e4dc]"
                      }`}
                    >
                      <span
                        className={`text-[15px] font-bold whitespace-nowrap ${
                          isCore ? "text-[#1a365d]" : "text-[#141413]"
                        }`}
                      >
                        {item.name}
                      </span>
                      <span
                        className={`text-[12px] font-bold px-1.5 py-0.5 leading-none shrink-0 tabular-nums ${
                          isCore
                            ? "bg-[#1a365d] text-[#fcfcfb]"
                            : "bg-[#ece9e1] text-[#52504c]"
                        }`}
                      >
                        {item.ref}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#262523] leading-[1.62]">
                      {highlightNumbers(item.detail)}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="text-[13px] leading-[1.64] text-[#52504c]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "人工逐条核对且[[尺度不一]]，跨站[[重复凑数]]与隐蔽打负行为难识别。"
              )}
            </p>
          </div>
        </div>

        <AgentSupportBridge label="统一数据口径 · 支撑跨站关联与规则校准" tone="ink" />

        {/* ==================== 底层：数据治理 ==================== */}
        <div className="bg-[#f5f3ef] border border-[#d6d3cc] border-l-[3px] border-l-[#66635e] px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch">
          <div className="lg:pr-5 lg:border-r lg:border-[#ebe8e1] flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <AgentTierElevationMark active="bot" />
                <span className="text-[12px] font-semibold text-[#52504c]">
                  底层 · 基础支撑
                </span>
              </div>
              <div className="text-[19px] font-bold text-[#52504c] leading-tight tracking-tight">
                数据治理
              </div>
            </div>
            <div className="text-[12.5px] text-[#52504c] lg:pt-2">
              四项基础 · 统一口径
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
              {agentGovernancePillars.map((item) => (
                <div
                  key={item.index}
                  className="bg-[#fcfcfb] border border-[#dcd8cf] border-t-2 border-t-[#52504c] p-3.5 flex flex-col gap-2.5 min-w-0"
                >
                  <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#ebe8e1]">
                    <span className="text-[15px] font-bold text-[#141413] whitespace-nowrap">
                      {item.name}
                    </span>
                    <span className="text-[12px] font-bold px-1.5 py-0.5 leading-none bg-[#efece5] text-[#52504c] shrink-0 tabular-nums">
                      {item.index}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#52504c] leading-[1.62]">
                    {highlightNumbers(item.detail)}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-[13px] leading-[1.64] text-[#52504c]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "风控明细依赖[[线下记录与月底汇总]]，审核原始数据不全，需用 [[Excel 导表补数]]。"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

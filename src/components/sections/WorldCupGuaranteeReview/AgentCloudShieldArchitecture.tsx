import React from "react";
import { highlightNumbers } from "./utils";

const agentProcessNodes = [
  { step: "01", name: "系统派单", status: "已解决", statusClass: "text-[#1a365d]" },
  { step: "02", name: "系统审核", status: "需完善", statusClass: "text-[#1a365d]" },
  { step: "03", name: "人工审核", status: "已解决", statusClass: "text-[#1a365d]" },
  { step: "04", name: "违规预警", status: "未解决", statusClass: "text-[#52504c]" },
];

const agentStrategyPillars = [
  {
    ref: "01",
    name: "随机防连审",
    detail: "系统随机分配，强制「同代理不连审」，打断固定对应关系",
  },
  {
    ref: "02",
    name: "识别过程（5 项）",
    detail: "已上线成员风控、转代、拼凑数据 [[3 项]]，持续补齐成员/代理关联 [[2 项]]",
  },
  {
    ref: "03",
    name: "定性结果（2 项已支持）",
    detail: "基于过程特征自动定性[[业绩刷子、奖励刷子]]，剔除无效业绩与奖励",
  },
  {
    ref: "04",
    name: "打负建模（结果专项）",
    detail: "针对高隐蔽[[代理打负]]结果，围绕 5 维特征在两类场景交叉印证",
  },
];

const agentGovernancePillars = [
  {
    index: "01",
    name: "明细线上留痕",
    detail: "下级风控明细改由线上系统直接记录，取消月底人工汇总",
  },
  {
    index: "02",
    name: "原始数据补齐",
    detail: "补齐审核所需原始数据并统一接入线上，不再依赖 Excel 导表",
  },
  {
    index: "03",
    name: "跨站数据串联",
    detail: "打通站内多站点设备、IP、资金与行为数据，支撑关联溯源",
  },
  {
    index: "04",
    name: "机审人审比对",
    detail: "预留系统结论与人工结果逐单比对记录，支撑预警与规则校准",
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
  <div className="hidden lg:flex items-center justify-center w-6 shrink-0 text-[#1a365d]" aria-hidden="true">
    <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
      <line
        x1="0"
        y1="5"
        x2="16"
        y2="5"
        stroke={dashed ? "#66635e" : "currentColor"}
        strokeWidth="1"
        strokeDasharray={dashed ? "2.5 2.5" : undefined}
      />
      <path
        d="M12.5 1.5L16.5 5L12.5 8.5"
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

export const AgentCloudShieldArchitecture: React.FC = () => {
  return (
    <div id="section-3.0-arch" className="space-y-2.5 scroll-mt-18">
      {/* 标题行：直接落于 #fcfcfb 档案纸面，位于 1px 顶线之外 */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-[17px] font-bold text-[#141413] tracking-tight">
            代理云盾审核三层架构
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
              四步链路 · 逐步解锁
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            {/* 四步 1px 白底线框流水节点 + 1px 箭头（虚线区分未解锁项） */}
            <div className="grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-2.5 lg:gap-1 items-stretch">
              {agentProcessNodes.map((node, idx) => {
                const isPending = node.status === "未解决";
                return (
                  <React.Fragment key={node.step}>
                    <div
                      className={`bg-[#fcfcfb] px-3.5 py-3 flex flex-col justify-center min-w-0 ${
                        isPending
                          ? "border border-dashed border-[#8a857d]"
                          : "border border-[#cfd7e3] border-t border-t-[#1a365d]"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`text-[12px] font-bold leading-none ${
                            isPending ? "text-[#52504c]" : "text-[#1a365d]"
                          }`}
                        >
                          {node.step}
                        </span>
                        <span className={`text-[12px] font-semibold leading-none ${node.statusClass}`}>
                          {node.status}
                        </span>
                      </div>
                      <span className="text-[15.5px] font-bold text-[#141413] mt-1.5 leading-tight whitespace-nowrap">
                        {node.name}
                      </span>
                    </div>
                    {idx < agentProcessNodes.length - 1 && (
                      <AgentFlowArrow dashed={idx === 2} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <p className="text-[13px] leading-[1.64] text-[#52504c]">
              <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
              {highlightNumbers(
                "线下人工分配、逐个记录下级风控明细并依赖人工汇总，[[缺少机审人审比对预警]]，全链路人为违规风险高。"
              )}
            </p>
          </div>
        </div>

        {/* 层间支撑箭头：中层 → 顶层 */}
        <AgentSupportBridge label="规则驱动 · 支撑上层流转与识别准确率" tone="accent" />

        {/* ==================== 中层：策略制定 ==================== */}
        <div className="bg-[#fcfcfb] border border-[#d6d3cc] border-l-[3px] border-l-[#141413] px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch">
          <div className="lg:pr-5 lg:border-r lg:border-[#ebe8e1] flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <AgentTierElevationMark active="mid" />
                <span className="text-[12px] font-semibold text-[#52504c]">
                  中层 · 中枢大脑
                </span>
              </div>
              <div className="text-[19px] font-bold text-[#141413] leading-tight tracking-tight">
                策略制定
              </div>
            </div>
            <div className="text-[12.5px] text-[#52504c] lg:pt-2">
              3 类结果 × 5 项过程
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            {/* 四列 Booktabs 开放模块 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 items-stretch">
              {agentStrategyPillars.map((item) => {
                const isModeling = item.ref === "04";
                return (
                  <div
                    key={item.ref}
                    className={`border-t pt-3 flex flex-col gap-1.5 min-w-0 ${
                      isModeling
                        ? "border-dashed border-t-[#8a857d]"
                        : "border-t-[#141413]"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-1.5">
                      <span className="text-[15.5px] font-bold text-[#141413] whitespace-nowrap">
                        {item.name}
                      </span>
                      <span
                        className={`text-[12px] font-semibold shrink-0 ${
                          isModeling ? "text-[#66635e]" : "text-[#1a365d]"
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
                "佣金审核依赖人工逐条核对且[[尺度不一]]，跨站[[重复凑数]]与隐蔽打负识别难度大。"
              )}
            </p>
          </div>
        </div>

        {/* 层间支撑箭头：底层 → 中层 */}
        <AgentSupportBridge label="统一数据口径 · 支撑跨站关联与规则校准" tone="ink" />

        {/* ==================== 底层：数据治理 ==================== */}
        <div className="bg-[#f5f3ef] border border-[#dcd7ce] border-l-[3px] border-l-[#66635e] px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch">
          <div className="lg:pr-5 lg:border-r lg:border-[#e3dfd7] flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-2">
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
              四项底座 · 全面上云
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            {/* 四列 Booktabs 开放模块 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 items-stretch">
              {agentGovernancePillars.map((item) => (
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
                "下级风控明细依赖[[线下记录与月底人工汇总]]，线上审核原始数据不全，需另用 [[Excel 导表补数]]。"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

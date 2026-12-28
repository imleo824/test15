import React from "react";
import { ReportBubbleList } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { ASSETS } from "./reportMetrics";

const processNodes = [
  { step: "01", name: "预警上标" },
  { step: "02", name: "系统审核" },
  { step: "03", name: "派单与初审" },
  { step: "04", name: "人工复审" },
  { step: "05", name: "违规预警" },
  { step: "06", name: "复盘校准" },
];

const strategyPillars = [
  {
    ref: "01",
    name: "上标策略",
    detail: "提款前[[自动打标]]，跨站提前标出关联同伙",
  },
  {
    ref: "02",
    name: "系统审核",
    detail: `[[7×17]] 规则表（${ASSETS.rulesQ4} 条规则），自动放行或转审`,
  },
  {
    ref: "03",
    name: "系统派单",
    detail: "按订单与人员 5 项条件[[动态匹配]]最优人员",
  },
  {
    ref: "04",
    name: "人工复审",
    detail: "筛选高危与异常初审单，[[放款前拦截]]",
  },
  {
    ref: "05",
    name: "违规策略",
    detail: "放行后持续扫描，按等级[[预警或自动扣款]]",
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
    detail: "补齐线上断点与线下漏记，[[接入场馆与跨站数据]]",
  },
  {
    index: "03",
    name: "数据及时性",
    detail: "提款前[[实时打标]]并接入 [[B 端 API 直连]]，减少跨表跨系统等待",
  },
  {
    index: "04",
    name: "数据准确性",
    detail: "修正算法偏差与人工错记，[[校对规则边界]]，减少误判",
  },
];

const confidentialityNotes = [
  {
    id: "01",
    title: "最小范围知晓",
    desc: "规则严控知晓范围，[[禁止外传]]并存档。",
  },
  {
    id: "02",
    title: "四段权限隔离",
    desc: "策略规则、权重分值等分段管理，[[无人掌握全部规则]]。",
  },
  {
    id: "03",
    title: "参数每周微调",
    desc: "对照每周线上复盘结果，参数[[定期微调]]。",
  },
  {
    id: "04",
    title: "规则动态更新",
    desc: "跟踪新型套利手法，按周[[动态更新]]。",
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
      <div className="flex items-center justify-center lg:pl-6">
        <span className={`text-[12.5px] font-medium whitespace-normal sm:whitespace-nowrap text-center ${textColor}`}>
          {label}
        </span>
      </div>
    </div>
  );
};

export const CloudShieldLogicArchitecture: React.FC = () => {
  return (
    <div id="section-2.0-arch" className="report-module-stack scroll-mt-18">
      <div className="space-y-2.5">
        {/* 标题行：直接落于 #fcfcfb 档案纸面，位于 1px 顶线之外 */}
        <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-[17px] font-bold text-[#141413] tracking-tight">
            云盾审核三层架构
          </span>
          <span className="text-[13px] font-semibold text-[#1a365d]">
            从单点思维变为体系思维 · 自底向上支撑 · 自顶向下执行
          </span>
        </div>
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
              六步衔接 · 全程留痕
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            {/* 六步 1px 白底线框流水节点 + 1px 箭头（从淡蓝灰底面微微浮出） */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] gap-2.5 lg:gap-1 items-stretch">
              {processNodes.map((node, idx) => (
                <React.Fragment key={node.step}>
                  <div className="bg-[#fcfcfb] border border-[#cfd7e3] border-t border-t-[#1a365d] px-2.5 xl:px-3 py-3 flex flex-col justify-center items-start min-w-0">
                    <span className="text-[12px] font-bold text-[#1a365d] leading-none">
                      {node.step}
                    </span>
                    <span className="text-[15px] xl:text-[15.5px] font-bold text-[#141413] mt-1.5 leading-tight whitespace-nowrap">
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
                "过去以[[线下审核为主]]，上标与违规处理依赖[[TG 群聊对接]]，且缺少[[复审与复盘]]，流程断节难追溯。"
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
                  中层 · 规则决策
                </span>
              </div>
              <div className="text-[19px] font-bold text-[#141413] leading-tight tracking-tight">
                策略制定
              </div>
            </div>
            <div className="text-[12.5px] text-[#52504c] lg:pt-2">
              {ASSETS.rulesQ4} 条规则 · 动态决策
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            {/* 五列独立策略模块卡：显性边线与标题分隔线拉开区隔，核心「系统审核」普鲁士蓝强调 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-stretch">
              {strategyPillars.map((item) => {
                const isCore = item.ref === "02";
                return (
                  <div
                    key={item.ref}
                    className={`border border-t-2 p-3.5 flex flex-col gap-2.5 min-w-0 ${
                      isCore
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
                "缺少[[自动算分与动态派单]]，主要依赖[[个人经验]]与口头特殊规则判断，审核尺度不一、规则长期固定难调整。"
              )}
            </p>
          </div>
        </div>

        {/* 层间支撑箭头：底层 → 中层 */}
        <SupportBridge label="统一数据口径 · 支撑规则计算与判定" tone="ink" />

        {/* ==================== 底层：数据治理 ==================== */}
        <div className="bg-[#f5f3ef] border border-[#d6d3cc] border-l-[3px] border-l-[#66635e] px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch">
          <div className="lg:pr-5 lg:border-r lg:border-[#ebe8e1] flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-2">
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
              四项基础 · 统一口径
            </div>
          </div>

          <div className="lg:pl-6 flex flex-col justify-between gap-4">
            {/* 四列底座模块卡：白底微框落于暖灰底层之上 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
              {governancePillars.map((item) => (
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
                "大量依赖人工约束的流程与特殊规则未进入系统，数据[[处于割裂状态]]：部分缺少固定格式，部分仅记在[[表格与群聊]]，部分虽在线上但[[分散难关联]]。"
              )}
            </p>
          </div>
        </div>
      </div>
      </div>

      {/* 体系规则保密与动态校准机制：位于云盾审核三层架构下方 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[15.5px] font-bold text-[#141413] tracking-tight">
            体系运行保障 · 规则保密与动态微调
          </span>
          <span className="text-[13.5px] text-[#52504c]">
            四段隔离 · 定期校准
          </span>
        </div>

        <ReportBubbleList
          compact
          labelWidthClass="sm:grid-cols-[140px_minmax(0,1fr)]"
          items={confidentialityNotes.map((item) => ({
            code: item.id,
            label: item.title,
            tone: "accent" as const,
            content: highlightNumbers(item.desc),
          }))}
        />
      </div>
    </div>
  );
};

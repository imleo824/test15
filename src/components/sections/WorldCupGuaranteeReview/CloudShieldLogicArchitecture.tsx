import React from "react";
import { highlightNumbers } from "./utils";

const processNodes = [
  { step: "01", name: "预警上标" },
  { step: "02", name: "算分分流" },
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

export const CloudShieldLogicArchitecture: React.FC = () => {
  return (
    <div id="section-2.0-arch" className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] scroll-mt-18">
      {/* 极简标题栏 */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 py-4 border-b border-[#d6d3cc]">
        <span className="text-[17px] font-bold text-[#141413] tracking-tight">
          云盾审核三层架构
        </span>
        <span className="text-[14px] text-[#52504c]">
          上层审核流转 · 下层策略规则与数据治理
        </span>
      </div>

      {/* 顶层：线上审核流程 */}
      <div className="py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-6 items-start">
        <div className="space-y-0.5 lg:pt-0.5">
          <div className="text-[13px] font-semibold text-[#1a365d]">顶层 · 线上步骤</div>
          <div className="text-[17.5px] font-bold text-[#141413]">审核流程</div>
        </div>

        <div className="space-y-3.5">
          <p className="text-[14.5px] leading-[1.68] text-[#262523]">
            <span className="font-semibold text-[#8c2d19] mr-2">改造前问题：</span>
            {highlightNumbers(
              "上标与违规处理依赖[[群聊报备、人工切换后台]]，且[[缺少前置打标、复审与事后复盘]]，流程断节难追溯。"
            )}
          </p>

          <div className="space-y-1.5">
            <div className="border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#e7e4de] tabular-nums">
              {processNodes.map((node, idx) => (
                <div
                  key={node.step}
                  className={`py-3 flex items-center justify-between gap-1.5 ${
                    idx === 0 ? "pr-3" : idx === processNodes.length - 1 ? "pl-3" : "px-3"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-semibold text-[#1a365d] leading-none">{node.step}</div>
                    <div className="text-[15px] font-bold text-[#141413] mt-1.5 whitespace-nowrap">
                      {node.name}
                    </div>
                  </div>
                  {idx < processNodes.length - 1 && (
                    <span className="text-[13px] text-[#787570] shrink-0 hidden sm:inline" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
            {/* 06 案例复盘回连规则的反馈关系线 */}
            <div className="hidden lg:flex items-center justify-between text-[12px] text-[#66635e] tabular-nums px-1">
              <span>↺</span>
              <span className="flex-1 mx-2 border-b border-[#c7c4bc] h-0" aria-hidden="true" />
              <span className="shrink-0">规则与策略迭代闭环</span>
              <span className="flex-1 mx-2 border-b border-[#c7c4bc] h-0" aria-hidden="true" />
              <span>06</span>
            </div>
          </div>
        </div>
      </div>

      {/* 横向层级分界线 */}
      <div className="py-1.5 w-full flex items-center gap-3 text-[13px] tabular-nums">
        <div className="flex-1 border-t border-[#d6d3cc]" />
        <span className="font-medium text-[#52504c] shrink-0 leading-none">
          下层策略与数据治理支撑上层质量与时效
        </span>
        <div className="flex-1 border-t border-[#d6d3cc]" />
      </div>

      {/* 中间层（策略制定）+ 底层（数据治理） */}
      <div className="divide-y divide-[#d6d3cc]">
        {/* 中间层：策略制定 */}
        <div className="py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-6 items-start">
          <div className="space-y-0.5 lg:pt-0.5">
            <div className="text-[13px] font-semibold text-[#141413]">中层 · 中枢大脑</div>
            <div className="text-[17.5px] font-bold text-[#141413]">策略制定</div>
          </div>

          <div className="space-y-3.5">
            <p className="text-[14.5px] leading-[1.68] text-[#262523]">
              <span className="font-semibold text-[#8c2d19] mr-2">改造前问题：</span>
              {highlightNumbers(
                "缺少自动算分与动态派单，主要依赖[[个人经验与口头特殊规则]]判断，审核尺度不一、规则长期固定难调整。"
              )}
            </p>

            <div className="border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-[#e7e4de] items-stretch tabular-nums">
              {strategyPillars.map((item, idx) => (
                <div
                  key={item.ref}
                  className={`py-3.5 flex flex-col gap-1.5 ${
                    idx === 0 ? "lg:pr-4" : idx === strategyPillars.length - 1 ? "lg:pl-4" : "lg:px-4"
                  }`}
                >
                  <div className="text-[15.5px] font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#141413] font-semibold text-[13px] mr-1.5">{item.ref}</span>
                    {item.name}
                  </div>
                  <p className="text-[14px] text-[#262523] leading-[1.65]">
                    {highlightNumbers(item.detail)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 底层：数据治理 */}
        <div className="py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-6 items-start">
          <div className="space-y-0.5 lg:pt-0.5">
            <div className="text-[13px] font-semibold text-[#52504c]">底层 · 基础支撑</div>
            <div className="text-[17.5px] font-bold text-[#141413]">数据治理</div>
          </div>

          <div className="space-y-3.5">
            <p className="text-[14.5px] leading-[1.68] text-[#262523]">
              <span className="font-semibold text-[#8c2d19] mr-2">改造前问题：</span>
              {highlightNumbers(
                "大量[[依赖人工约束的流程与特殊规则]]未进入系统，数据处于割裂状态：部分[[缺少固定格式]]，部分仅记在[[表格与群聊中]]，部分虽在线上但[[分散无法关联]]。"
              )}
            </p>

            <div className="border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#e7e4de] items-stretch tabular-nums">
              {governancePillars.map((item, idx) => (
                <div
                  key={item.index}
                  className={`py-3.5 flex flex-col gap-1.5 ${
                    idx === 0 ? "lg:pr-4" : idx === governancePillars.length - 1 ? "lg:pl-4" : "lg:px-4"
                  }`}
                >
                  <div className="text-[15.5px] font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#52504c] font-semibold text-[13px] mr-1.5">{item.index}</span>
                    {item.name}
                  </div>
                  <p className="text-[14px] text-[#262523] leading-[1.65]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

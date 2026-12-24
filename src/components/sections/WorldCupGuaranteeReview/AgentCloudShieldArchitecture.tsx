import React from "react";
import { highlightNumbers } from "./utils";

const agentProcessNodes = [
  { step: "01", name: "系统派单", status: "已解决", statusClass: "text-[#1a365d]" },
  { step: "02", name: "系统审核", status: "需完善", statusClass: "text-[#1a365d]" },
  { step: "03", name: "人工审核", status: "已解决", statusClass: "text-[#1a365d]" },
  { step: "04", name: "违规预警", status: "未解决", statusClass: "text-[#8c2d19]" },
];

const agentStrategyPillars = [
  {
    ref: "01",
    name: "随机防连审",
    detail: "系统随机分配，强制「同代理不连审」，打断固定对应关系",
  },
  {
    ref: "02",
    name: "自动识别（已支持）",
    detail: "上线成员风控、成员转代、凑新增活跃 [[3 项]]自动识别维度",
  },
  {
    ref: "03",
    name: "关联识别（待完善）",
    detail: "推进成员关联、代理关联 [[2 项]]维度，待引入 2.0 下级违规结果",
  },
  {
    ref: "04",
    name: "打负建模（专项）",
    detail: "围绕 [[5 维]]特征交叉印证，覆盖站内站外与站内站点两类场景",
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

export const AgentCloudShieldArchitecture: React.FC = () => {
  return (
    <div id="section-3.0-arch" className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] scroll-mt-18">
      {/* 极简标题栏 */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 py-4 border-b border-[#d6d3cc]">
        <span className="text-[17px] font-bold text-[#141413] tracking-tight">
          代理云盾审核三层架构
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
              "线下人工分配、逐个记录下级风控明细并依赖人工汇总，[[缺少机审人审比对预警]]，全链路人为违规风险高。"
            )}
          </p>

          <div className="space-y-1.5">
            <div className="border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 sm:divide-x divide-[#e7e4de] tabular-nums">
              {agentProcessNodes.map((node, idx) => (
                <div
                  key={node.step}
                  className={`py-3 flex items-center justify-between gap-2 ${
                    idx === 0 ? "pr-4" : idx === agentProcessNodes.length - 1 ? "pl-4" : "px-4"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-[12.5px] font-semibold leading-none ${node.statusClass}`}>
                        {node.step}
                      </span>
                      <span className={`text-[12px] font-medium leading-none ${node.statusClass}`}>
                        {node.status}
                      </span>
                    </div>
                    <div className="text-[15px] font-bold text-[#141413] mt-1.5 whitespace-nowrap">
                      {node.name}
                    </div>
                  </div>
                  {idx < agentProcessNodes.length - 1 && (
                    <span className="text-[13px] text-[#787570] shrink-0 hidden sm:inline" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
            {/* 02 -> 04 门控及与 2.0 联动关系线 */}
            <div className="hidden lg:flex items-center justify-between text-[12px] text-[#66635e] tabular-nums px-1">
              <span>02</span>
              <span className="flex-1 mx-2 border-b border-[#c7c4bc] h-0" aria-hidden="true" />
              <span className="shrink-0">02 准确率达标解锁 04 违规预警 · 联动 2.0 会员云盾结果</span>
              <span className="flex-1 mx-2 border-b border-[#c7c4bc] h-0" aria-hidden="true" />
              <span>04</span>
            </div>
          </div>
        </div>
      </div>

      {/* 横向层级分界线 */}
      <div className="py-1.5 w-full flex items-center gap-3 text-[13px] tabular-nums">
        <div className="flex-1 border-t border-[#d6d3cc]" />
        <span className="font-medium text-[#52504c] shrink-0 leading-none">
          下层策略与数据治理支撑上层流转与识别准确率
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
                "佣金审核依赖[[人工逐条核对且尺度不一]]，跨站[[重复凑数与隐蔽代理打负]]识别难度大。"
              )}
            </p>

            <div className="border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#e7e4de] items-stretch tabular-nums">
              {agentStrategyPillars.map((item, idx) => (
                <div
                  key={item.ref}
                  className={`py-3.5 flex flex-col gap-1.5 ${
                    idx === 0 ? "lg:pr-4" : idx === agentStrategyPillars.length - 1 ? "lg:pl-4" : "lg:px-4"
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
                "下级风控明细依赖[[线下记录与月底人工汇总]]，线上审核原始数据不全，需另用 [[Excel 导表补数]]。"
              )}
            </p>

            <div className="border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#e7e4de] items-stretch tabular-nums">
              {agentGovernancePillars.map((item, idx) => (
                <div
                  key={item.index}
                  className={`py-3.5 flex flex-col gap-1.5 ${
                    idx === 0 ? "lg:pr-4" : idx === agentGovernancePillars.length - 1 ? "lg:pl-4" : "lg:px-4"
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

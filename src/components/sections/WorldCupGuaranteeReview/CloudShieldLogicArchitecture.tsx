import React from "react";
import { highlightNumbers } from "./utils";

const processNodes = [
  { step: "01", name: "前置上标" },
  { step: "02", name: "算分分流" },
  { step: "03", name: "派单初审" },
  { step: "04", name: "工单复审" },
  { step: "05", name: "违规追责" },
  { step: "06", name: "复盘校准" },
];

const strategyPillars = [
  {
    ref: "01",
    name: "上标策略",
    detail: "提款前自动打标，跨站标出同伙",
  },
  {
    ref: "4.2.1",
    name: "初审策略",
    detail: "8 场馆 × 16 维识别，界定秒放与转审",
  },
  {
    ref: "4.2.2",
    name: "派单策略",
    detail: "外包清零隔离，四维动态随机派审",
  },
  {
    ref: "4.2.3",
    name: "复审策略",
    detail: "高危必复 + 异动抽检，交叉工单留痕",
  },
  {
    ref: "05",
    name: "违规策略",
    detail: "放行后持续扫描，分级预警与接口扣款",
  },
];

const governancePillars = [
  {
    index: "01",
    name: "数据结构化",
    detail: "统一标准字段口径，消除手工断层",
  },
  {
    index: "02",
    name: "数据丰富度",
    detail: "直连场馆与跨站特征，扩充维度原料",
  },
  {
    index: "03",
    name: "数据时效性",
    detail: "前置打标与秒级算分，响应不滞后",
  },
  {
    index: "04",
    name: "数据准确性",
    detail: "清洗脏数据与误报，保障判定可信",
  },
];

export const CloudShieldLogicArchitecture: React.FC = () => {
  return (
    <div className="border-y border-[#e5e2da] bg-[#faf9f6]">
      {/* 极简标题栏 */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 sm:px-6 py-3 bg-[#f3f1ec]/70 border-b border-[#e5e2da]">
        <span className="text-[15px] font-bold text-[#141413] tracking-tight">
          云盾审核三层架构
        </span>
        <span className="text-xs text-[#57534e]">
          水面之上见流程 · 水面之下见核心
        </span>
      </div>

      {/* 顶层：水面之上（等宽，浅底） */}
      <div className="px-4 sm:px-6 py-4 bg-[#faf9f6]">
        <div className="w-full bg-[#f3f1ec]/55 border-t-[2.5px] border-t-[#1b3b82] border-x border-b border-[#e5e2da] px-4 sm:px-5 py-3.5">
          <div className="grid grid-cols-1 lg:grid-cols-[136px_minmax(0,1fr)] gap-3.5 items-center">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-[#1b3b82]">顶层 · 可见部分</div>
              <div className="text-[16px] font-bold text-[#141413]">审核流程</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 tabular-nums">
              {processNodes.map((node, idx) => (
                <div
                  key={node.step}
                  className="bg-[#faf9f6] px-2.5 py-2 flex items-center justify-between gap-1 border border-[#e5e2da]"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#1b3b82] leading-none">{node.step}</div>
                    <div className="text-[13px] font-bold text-[#141413] mt-1 whitespace-nowrap">
                      {node.name}
                    </div>
                  </div>
                  {idx < processNodes.length - 1 && (
                    <span className="text-[11px] text-[#78716c] font-semibold shrink-0 hidden sm:inline" aria-hidden="true">
                      ➔
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 红色横向虚线分界线（水面以上 / 水面以下） */}
      <div className="border-t-2 border-dashed border-[#b91c1c] bg-[#faf9f6] px-5 sm:px-6 py-2.5 flex flex-col items-center text-center gap-0.5 text-xs tabular-nums">
        <span className="font-semibold text-[#b91c1c]">
          分界线 · 下面策略与数据决定上面质效
        </span>
        <span className="text-[#57534e]">▲ 以上：显性运转流程</span>
        <span className="text-[#141413] font-medium">▼ 以下：核心能力壁垒</span>
      </div>

      {/* 水面之下：中间层与底层（三层等宽，颜色略深，无最外层蓝色底） */}
      <div className="bg-[#faf9f6] px-4 sm:px-6 pt-1 pb-5 space-y-3">
        {/* 中间层：策略制定（略深底色） */}
        <div className="w-full bg-[#e4eaf1] border-t-[2.5px] border-t-[#0f766e] border-x border-b border-[#ced8e4] px-4 sm:px-5 py-3.5">
          <div className="grid grid-cols-1 lg:grid-cols-[136px_minmax(0,1fr)] gap-3.5 items-center">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-[#0f766e]">中间 · 风控大脑</div>
              <div className="text-[16px] font-bold text-[#141413]">策略制定</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 tabular-nums">
              {strategyPillars.map((item) => (
                <div key={item.ref} className="bg-[#f5f7fa] px-3 py-2.5 border border-[#d3dce6] space-y-1">
                  <div className="text-[13px] font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#0f766e] font-semibold text-xs mr-1.5">{item.ref}</span>
                    {item.name}
                  </div>
                  <p className="text-xs text-[#57534e] leading-snug">
                    {highlightNumbers(item.detail)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 底层：数据治理（最深沉稳底座，等宽） */}
        <div className="w-full bg-[#d8e0eb] border-t-[2.5px] border-t-[#141413] border-x border-b border-[#c2cddb] px-4 sm:px-5 py-3.5">
          <div className="grid grid-cols-1 lg:grid-cols-[136px_minmax(0,1fr)] gap-3.5 items-center">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-[#292524]">底层 · 根基底座</div>
              <div className="text-[16px] font-bold text-[#141413]">数据治理</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
              {governancePillars.map((item) => (
                <div key={item.index} className="bg-[#eef2f7] px-3.5 py-2.5 border border-[#c6d1de] space-y-1">
                  <div className="text-[13px] font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#57534e] font-semibold text-xs mr-1.5">{item.index}</span>
                    {item.name}
                  </div>
                  <p className="text-xs text-[#292524] leading-snug">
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

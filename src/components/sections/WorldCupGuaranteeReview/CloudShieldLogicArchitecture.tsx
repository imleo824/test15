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
    detail: "提款前自动打标，跨站标出同伙",
  },
  {
    ref: "3.2.1",
    name: "初审策略",
    detail: "8 场馆 × 16 维识别，决定秒放或转审",
  },
  {
    ref: "3.2.2",
    name: "派单策略",
    detail: "按订单和人员 5 项条件即时配人",
  },
  {
    ref: "3.2.3",
    name: "复审策略",
    detail: "只筛高危和异常初审单，放款前止损",
  },
  {
    ref: "05",
    name: "违规策略",
    detail: "放行后继续扫描，预警或调接口扣款",
  },
];

const governancePillars = [
  {
    index: "01",
    name: "数据结构化",
    detail: "将线下靠人约束的流程、特殊规则与零散备注转为标准字段，不再人工拼表",
  },
  {
    index: "02",
    name: "链路连续与丰富度",
    detail: "补齐线上断点与线下记录，直连场馆和跨站特征补全依据",
  },
  {
    index: "03",
    name: "数据时效性",
    detail: "接通提款前实时打标与秒级算分，消除跨表跨系统延迟",
  },
  {
    index: "04",
    name: "数据准确性",
    detail: "清洗口径冲突、脏数据与人工误记，校核特殊规则边界，保证算分准确",
  },
];

export const CloudShieldLogicArchitecture: React.FC = () => {
  return (
    <div id="section-3.0-arch" className="border-y border-[#e5e2da] bg-[#faf9f6] scroll-mt-14">
      {/* 极简标题栏 */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-4 sm:px-5 py-3 bg-[#f3f1ec]/70 border-b border-[#e5e2da]">
        <span className="text-[15px] font-bold text-[#141413] tracking-tight">
          云盾审核三层架构
        </span>
        <span className="text-xs text-[#57534e]">
          上面看审核怎么流转 · 下面看策略和数据底座
        </span>
      </div>

      <div className="py-4 bg-[#faf9f6]">
        {/* 顶层：水面之上（与标题栏左右对齐，无缩进） */}
        <div className="w-full bg-[#f3f1ec]/55 border-t-[2.5px] border-t-[#1b3b82] border-x border-b border-[#e5e2da] px-4 sm:px-5 py-3.5">
          <div className="grid grid-cols-1 lg:grid-cols-[136px_minmax(0,1fr)] gap-3.5 items-center">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-[#1b3b82]">顶层 · 看得到的部分</div>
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

        {/* 红色横向虚线分界线（上下间距严格一致，左右拉齐） */}
        <div className="my-4 w-full flex items-center gap-3 text-xs tabular-nums">
          <div className="flex-1 border-t-2 border-dashed border-[#b91c1c]" />
          <span className="font-semibold text-[#b91c1c] shrink-0 leading-none">
            分界线 · 下面的策略和数据决定了上面的质量与速度
          </span>
          <div className="flex-1 border-t-2 border-dashed border-[#b91c1c]" />
        </div>

        {/* 水面之下：中间层与底层（与上方边框左右对齐，无缩进） */}
        <div className="space-y-3">
          {/* 中间层：策略制定 */}
          <div className="w-full bg-[#e4eaf1] border-t-[2.5px] border-t-[#0f766e] border-x border-b border-[#ced8e4] px-4 sm:px-5 py-3.5">
            <div className="grid grid-cols-1 lg:grid-cols-[136px_minmax(0,1fr)] gap-3.5 items-center">
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-[#0f766e]">中间 · 规则大脑</div>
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

          {/* 底层：数据治理 */}
          <div className="w-full bg-[#d8e0eb] border-t-[2.5px] border-t-[#141413] border-x border-b border-[#c2cddb] px-4 sm:px-5 py-3.5">
            <div className="grid grid-cols-1 lg:grid-cols-[136px_minmax(0,1fr)] gap-3.5 items-start lg:items-center">
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-[#292524]">底层 · 数据底座</div>
                <div className="text-[16px] font-bold text-[#141413]">数据治理</div>
              </div>

              <div className="space-y-2.5">
                <div className="bg-[#eef2f7]/90 border-l-2 border-[#141413] px-3.5 py-2 text-[12.5px] leading-[1.6] text-[#292524]">
                  <span className="font-bold text-[#141413] mr-2">治理前问题</span>
                  {highlightNumbers(
                    "大量[[线下靠人约束的业务流程与特殊规则]]未进系统，核心链路数据存在断层——有的[[非结构化]]、有的仅在[[线下表格/群聊记录]]、有的虽在[[线上但分散不连续]]。"
                  )}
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
      </div>
    </div>
  );
};

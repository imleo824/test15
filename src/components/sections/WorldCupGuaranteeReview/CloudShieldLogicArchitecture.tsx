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
    detail: "[[8×16]] 风控矩阵（52 规则），秒放或转审",
  },
  {
    ref: "2.3",
    name: "系统派单",
    detail: "按订单与人员 5 项条件即时精准配人",
  },
  {
    ref: "2.5",
    name: "人工复审",
    detail: "仅筛高危与异常初审单，放款前拦截止损",
  },
  {
    ref: "05",
    name: "违规策略",
    detail: "放行后持续扫描，依级预警或调接口扣款",
  },
];

const governancePillars = [
  {
    index: "01",
    name: "数据结构化",
    detail: "线下口头流程、特殊规则与零散备注转为标准字段入库",
  },
  {
    index: "02",
    name: "链路连续与丰富度",
    detail: "补齐线上断点与线下记录，直连场馆和跨站特征补依据",
  },
  {
    index: "03",
    name: "数据时效性",
    detail: "接通提款前实时打标与秒级算分，消除跨表跨系统延迟",
  },
  {
    index: "04",
    name: "数据准确性",
    detail: "清洗口径冲突与人工误记，校核规则边界确保算分精准",
  },
];

export const CloudShieldLogicArchitecture: React.FC = () => {
  return (
    <div id="section-2.0-arch" className="bg-[#efece4] scroll-mt-18">
      {/* 极简标题栏 */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 sm:px-6 pt-5 pb-2">
        <span className="text-[17px] font-bold text-[#141413] tracking-tight">
          云盾审核三层架构
        </span>
        <span className="text-[14px] text-[#423e3a]">
          上面看审核流转 · 下面看策略规则与数据治理层
        </span>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        {/* 顶层：水面之上 */}
        <div className="w-full bg-[#faf9f6] px-5 py-4.5">
          <div className="grid grid-cols-1 lg:grid-cols-[144px_minmax(0,1fr)] gap-4 items-center">
            <div className="space-y-0.5">
              <div className="text-[13.5px] font-semibold text-[#1b3b82]">顶层 · 表层流转</div>
              <div className="text-[17.5px] font-bold text-[#141413]">审核流程</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 tabular-nums">
              {processNodes.map((node, idx) => (
                <div
                  key={node.step}
                  className="bg-[#efece4] px-3 py-2.5 flex items-center justify-between gap-1"
                >
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold text-[#1b3b82] leading-none">{node.step}</div>
                    <div className="text-[15px] font-bold text-[#141413] mt-1.5 whitespace-nowrap">
                      {node.name}
                    </div>
                  </div>
                  {idx < processNodes.length - 1 && (
                    <span className="text-[13.5px] text-[#4f4a45] font-semibold shrink-0 hidden sm:inline" aria-hidden="true">
                      ➔
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 陶土红横向虚线分界线 */}
        <div className="py-1 w-full flex items-center gap-3 text-[13.5px] tabular-nums">
          <div className="flex-1 border-t border-dashed border-[#c25e2b]/65" />
          <span className="font-semibold text-[#9a3412] shrink-0 leading-none">
            分界线 · 下层策略与数据治理决定上层质量与时效
          </span>
          <div className="flex-1 border-t border-dashed border-[#c25e2b]/65" />
        </div>

        {/* 水面之下：中间层与底层 */}
        <div className="space-y-4">
          {/* 中间层：策略制定 */}
          <div className="w-full bg-[#faf9f6] px-5 py-4.5">
            <div className="grid grid-cols-1 lg:grid-cols-[144px_minmax(0,1fr)] gap-4 items-center">
              <div className="space-y-0.5">
                <div className="text-[13.5px] font-semibold text-[#0f766e]">中层 · 规则判定</div>
                <div className="text-[17.5px] font-bold text-[#141413]">策略制定</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-stretch tabular-nums">
                {strategyPillars.map((item) => (
                  <div key={item.ref} className="bg-[#efece4] px-3.5 py-3 flex flex-col gap-1.5">
                    <div className="text-[15.5px] font-bold text-[#141413] whitespace-nowrap">
                      <span className="text-[#0f766e] font-semibold text-[14px] mr-1.5">{item.ref}</span>
                      {item.name}
                    </div>
                    <p className="text-[14.5px] text-[#292524] leading-[1.68]">
                      {highlightNumbers(item.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 底层：数据治理 */}
          <div className="w-full bg-[#faf9f6] px-5 py-4.5">
            <div className="grid grid-cols-1 lg:grid-cols-[144px_minmax(0,1fr)] gap-4 items-start lg:items-center">
              <div className="space-y-0.5">
                <div className="text-[13.5px] font-semibold text-[#292524]">底层 · 基础支撑</div>
                <div className="text-[17.5px] font-bold text-[#141413]">数据治理</div>
              </div>

              <div className="space-y-3">
                <div className="bg-[#efece4] px-4 py-2.5 text-[14.5px] leading-[1.68] text-[#292524]">
                  <span className="font-bold text-[#141413] mr-2">治理前瓶颈：</span>
                  {highlightNumbers(
                    "大量[[线下靠人约束的业务流程与特殊规则]]未进系统，核心链路数据存在断层——部分[[非结构化]]、部分仅留存[[线下表格/群聊记录]]、部分虽在[[线上但分散不连续]]。"
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch tabular-nums">
                  {governancePillars.map((item) => (
                    <div key={item.index} className="bg-[#efece4] px-4 py-3 flex flex-col gap-1.5">
                      <div className="text-[15.5px] font-bold text-[#141413] whitespace-nowrap">
                        <span className="text-[#4f4a45] font-semibold text-[14px] mr-1.5">{item.index}</span>
                        {item.name}
                      </div>
                      <p className="text-[14.5px] text-[#292524] leading-[1.68]">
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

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
    detail: "按订单和人员 5 项条件现配最合适的人",
  },
  {
    ref: "2.5",
    name: "人工复审",
    detail: "只挑高危和异常初审单，放款前拦下",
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
    name: "格式统一入库",
    detail: "把口头流程、特殊规则和零散备注改成固定格式存进系统",
  },
  {
    index: "02",
    name: "数据连续和完整",
    detail: "补齐线上断点和线下漏记，接通场馆与跨站信息，判断依据更全",
  },
  {
    index: "03",
    name: "数据够及时",
    detail: "提款前就能实时打标和算分，不用再跨表、跨系统等数据",
  },
  {
    index: "04",
    name: "数据够准确",
    detail: "清掉算法对不上和人工错记，校对规则边界，减少算错分",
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
          <div className="grid grid-cols-1 lg:grid-cols-[144px_minmax(0,1fr)] gap-4 items-start lg:items-center">
            <div className="space-y-0.5">
              <div className="text-[13.5px] font-semibold text-[#1b3b82]">顶层 · 线上步骤</div>
              <div className="text-[17.5px] font-bold text-[#141413]">审核流程</div>
            </div>

            <div className="space-y-3">
              <div className="bg-[#efece4] px-4 py-2.5 text-[14.5px] leading-[1.68] text-[#292524]">
                <span className="font-bold text-[#141413] mr-2">改前卡点：</span>
                {highlightNumbers(
                  "上标和违规处理靠[[群聊报备、人工来回切后台]]，且[[没有前置打标、复审和事后复盘]]，流程断节难追溯。"
                )}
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
            <div className="grid grid-cols-1 lg:grid-cols-[144px_minmax(0,1fr)] gap-4 items-start lg:items-center">
              <div className="space-y-0.5">
                <div className="text-[13.5px] font-semibold text-[#0f766e]">中层 · 策略规则</div>
                <div className="text-[17.5px] font-bold text-[#141413]">策略制定</div>
              </div>

              <div className="space-y-3">
                <div className="bg-[#efece4] px-4 py-2.5 text-[14.5px] leading-[1.68] text-[#292524]">
                  <span className="font-bold text-[#141413] mr-2">改前卡点：</span>
                  {highlightNumbers(
                    "缺少自动算分和动态派单，主要靠[[个人经验和口头特殊规则]]判断，审核尺度不一、规则固化难调整。"
                  )}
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
                  <span className="font-bold text-[#141413] mr-2">改前卡点：</span>
                  {highlightNumbers(
                    "大量[[依赖人工约束的流程和特殊规则]]未进入系统，数据处于割裂状态：部分[[缺少固定格式]]，部分仅记在[[表格和群聊中]]，部分虽在线上但[[分散无法关联]]。"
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

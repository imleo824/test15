import React from "react";
import { ReportSubsectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface SecurityChallengeItem {
  id: string;
  title: string;
  difficulty: "大" | "中" | "小";
  frequency: "高" | "中" | "低";
  status: string;
  detail: string;
}

const l0AuthorityGaps: SecurityChallengeItem[] = [
  {
    id: "01",
    title: "绑定关系待扩面",
    difficulty: "中",
    frequency: "高",
    status: "试点已跑通（WH）· 27 Q1 扩面",
    detail: "维护部用户鉴权[[首个试点已跑通]]（仅查绑定标签玩家），其余沟通角色隔离待 [[27 Q1]] 扩面。",
  },
  {
    id: "02",
    title: "凭单查询待上线",
    difficulty: "大",
    frequency: "高",
    status: "待支持（27 Q1）",
    detail: "一线客服与常规审单尚缺按工单临时授权机制，待落实[[「平时无权、受理即开、审完即销」]]。",
  },
];

const l1ConvergenceGaps: SecurityChallengeItem[] = [
  {
    id: "01",
    title: "敏感字段跨系分散",
    difficulty: "大",
    frequency: "高",
    status: "待收口",
    detail: "部分敏感字段仍散落于各业务页面及财务中台等独立系统，[[统筹管控易遗漏]]且维护成本高。",
  },
  {
    id: "02",
    title: "跨系权限口径收敛",
    difficulty: "中",
    frequency: "中",
    status: "执行中",
    detail: "各业务模块与财务中台独立授权、口径松紧不一，须按[[最小必要原则]]收紧并清理闲置权限。",
  },
];

const l2l3ControlGaps: SecurityChallengeItem[] = [
  {
    id: "01",
    title: "低敏群与流水校准",
    difficulty: "中",
    frequency: "高",
    status: "待配合（27 年 1 月起）",
    detail: "低敏咨询群待对接方工单上线后迁出关停；提款流水口径修准透传预计可减约 [[30%]] 无效单。",
  },
  {
    id: "02",
    title: "红利错派前置校验",
    difficulty: "中",
    frequency: "高",
    status: "待技术开发（重点项）",
    detail: "红利流水错派曾反弹（Q3 涉 [[17.13 万]]，Q4 降 [[28.2%]] 至 [[12.30 万]]），须补齐[[前置二次校验]]。",
  },
];

const challengeColumns = [
  {
    title: "01 L0 源头控制",
    titleColorClass: "text-[#1b3b82]",
    items: l0AuthorityGaps,
  },
  {
    title: "02 L1 信息治理",
    titleColorClass: "text-[#9a3412]",
    items: l1ConvergenceGaps,
  },
  {
    title: "03 L2 / L3 流转与校验",
    titleColorClass: "text-[#0f766e]",
    items: l2l3ControlGaps,
  },
];

export const SafetyComplianceChallenges: React.FC = () => {
  return (
    <div id="section-3.0-challenges" className="scroll-mt-18 space-y-4">
      <ReportSubsectionHeader
        title="待收口与加固清单"
        rightContent="L0 源头 2 项 · L1 收口 2 项 · L2/L3 校验 2 项"
      />

      {/* 桌面端：3 列 × 2 行显式同行对齐矩阵 */}
      <div className="hidden lg:grid lg:grid-cols-3 lg:gap-x-5">
        {challengeColumns.map((col, colIdx) => {
          const colStartClass =
            colIdx === 0 ? "col-start-1" : colIdx === 1 ? "col-start-2" : "col-start-3";
          return (
            <React.Fragment key={col.title}>
              <div className={`${colStartClass} row-start-1 bg-[#efece4] px-5 pt-4.5 pb-3`}>
                <h5 className={`text-[16.5px] font-bold ${col.titleColorClass}`}>
                  {col.title}
                </h5>
              </div>

              {col.items.map((row, rowIdx) => {
                const rowStartClass = rowIdx === 0 ? "row-start-2" : "row-start-3";
                return (
                  <div
                    key={`${col.title}-${row.id}`}
                    className={`${colStartClass} ${rowStartClass} bg-[#efece4] border-t border-[#e5dfd4] px-5 py-4 flex flex-col gap-2 tabular-nums`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="font-bold text-[#141413] text-[15.5px]">
                          <span className="text-[#4f4a45] font-semibold mr-1.5">{row.id}</span>
                          {row.title}
                        </div>
                        <div className="flex items-center gap-1.5 text-[13.5px] whitespace-nowrap">
                          <span className="text-[#423e3a]">
                            难度{" "}
                            <strong className={row.difficulty === "大" ? "text-[#9a3412]" : "text-[#292524]"}>
                              {row.difficulty}
                            </strong>{" "}
                            · 频率{" "}
                            <strong className={row.frequency === "高" ? "text-[#9a3412]" : "text-[#292524]"}>
                              {row.frequency}
                            </strong>
                          </span>
                        </div>
                      </div>
                      <div className="text-[13.5px] text-[#292524] font-medium">{row.status}</div>
                    </div>
                    <p className="text-[14.5px] text-[#292524] leading-[1.7]">
                      {highlightNumbers(row.detail)}
                    </p>
                  </div>
                );
              })}
            </React.Fragment>
          );
        })}
      </div>

      {/* 移动端 / 平板端堆叠 */}
      <div className="lg:hidden grid grid-cols-1 gap-4">
        {challengeColumns.map((col) => (
          <div key={`m-${col.title}`} className="flex flex-col bg-[#efece4]">
            <div className="px-5 pt-4.5 pb-2">
              <h5 className={`text-[16.5px] font-bold ${col.titleColorClass}`}>{col.title}</h5>
            </div>

            <div className="divide-y divide-[#e5dfd4]">
              {col.items.map((row) => (
                <div key={row.id} className="px-5 py-4 flex flex-col gap-2 tabular-nums">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-bold text-[#141413] text-[15.5px]">
                        <span className="text-[#4f4a45] font-semibold mr-1.5">{row.id}</span>
                        {row.title}
                      </div>
                      <div className="text-[13.5px] text-[#423e3a] whitespace-nowrap">
                        难度{" "}
                        <strong className={row.difficulty === "大" ? "text-[#9a3412]" : "text-[#292524]"}>
                          {row.difficulty}
                        </strong>{" "}
                        · 频率{" "}
                        <strong className={row.frequency === "高" ? "text-[#9a3412]" : "text-[#292524]"}>
                          {row.frequency}
                        </strong>
                      </div>
                    </div>
                    <div className="text-[13.5px] text-[#292524] font-medium">{row.status}</div>
                  </div>
                  <p className="text-[14.5px] text-[#292524] leading-[1.7]">
                    {highlightNumbers(row.detail)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

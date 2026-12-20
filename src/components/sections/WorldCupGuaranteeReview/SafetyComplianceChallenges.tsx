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
    title: "绑定权限待扩大范围",
    difficulty: "中",
    frequency: "高",
    status: "试点已跑通（WH）· 27 Q1 扩面",
    detail: "维护部（WH）[[首个试点已经跑通]]（只能查自己绑定的玩家），其他沟通岗位计划 [[27 Q1]] 跟上。",
  },
  {
    id: "02",
    title: "按工单临时查待上线",
    difficulty: "大",
    frequency: "高",
    status: "待支持（27 Q1）",
    detail: "一线客服和常规审单还没有临时授权功能，需要做到[[「平时看不了、接单再开通、审完就收回」]]。",
  },
];

const l1ConvergenceGaps: SecurityChallengeItem[] = [
  {
    id: "01",
    title: "敏感字段分散在不同系统",
    difficulty: "大",
    frequency: "高",
    status: "待统一管理",
    detail: "部分敏感字段散在各业务页面和财务中台等独立系统中，[[统一管理易遗漏]]，维护成本较高。",
  },
  {
    id: "02",
    title: "各系统权限标准不一",
    difficulty: "中",
    frequency: "中",
    status: "推进中",
    detail: "各模块和财务中台各管各的权限、松紧不一，需要[[按实际需要收回多余权限]]，清掉闲置账号。",
  },
];

const l2l3ControlGaps: SecurityChallengeItem[] = [
  {
    id: "01",
    title: "低敏群关停与流水修正",
    difficulty: "中",
    frequency: "高",
    status: "待配合（27 年 1 月起）",
    detail: "等对接方上线工单后就把低敏咨询群关掉；把提款流水算准并显示清楚，预计能少约 [[30%]] 无效咨询单。",
  },
  {
    id: "02",
    title: "红利错派缺少二次检查",
    difficulty: "中",
    frequency: "高",
    status: "待技术开发（重点项）",
    detail: "红利流水错派曾经反弹（Q3 涉及 [[17.13 万]]，Q4 降了 [[28.2%]] 到 [[12.30 万]]），需要在派发前[[加一道系统校验]]。",
  },
];

const challengeColumns = [
  {
    title: "01 L0 源头权限",
    titleColorClass: "text-[#1b3b82]",
    borderClass: "border-[#1b3b82]",
    items: l0AuthorityGaps,
  },
  {
    title: "02 L1 信息管理",
    titleColorClass: "text-[#9a3412]",
    borderClass: "border-[#9a3412]",
    items: l1ConvergenceGaps,
  },
  {
    title: "03 L2 / L3 工单与校验",
    titleColorClass: "text-[#0f766e]",
    borderClass: "border-[#0f766e]",
    items: l2l3ControlGaps,
  },
];

export const SafetyComplianceChallenges: React.FC = () => {
  return (
    <div id="section-4.0-challenges" className="scroll-mt-18 space-y-4">
      <ReportSubsectionHeader
        title="待补齐与加固清单"
        rightContent="L0 权限 2 项 · L1 信息 2 项 · L2/L3 工单校验 2 项"
      />

      {/* 桌面端：3 列 × 2 行显式同行对齐矩阵 */}
      <div className="hidden lg:grid lg:grid-cols-3 lg:gap-x-5">
        {challengeColumns.map((col, colIdx) => {
          const colStartClass =
            colIdx === 0 ? "col-start-1" : colIdx === 1 ? "col-start-2" : "col-start-3";
          return (
            <React.Fragment key={col.title}>
              <div className={`${colStartClass} row-start-1 bg-[#efece4] border-t-2 ${col.borderClass} px-5 pt-4 pb-3`}>
                <h5 className={`text-[16.5px] font-bold ${col.titleColorClass}`}>
                  {col.title}
                </h5>
              </div>

              {col.items.map((row, rowIdx) => {
                const rowStartClass = rowIdx === 0 ? "row-start-2" : "row-start-3";
                return (
                  <div
                    key={`${col.title}-${row.id}`}
                    className={`${colStartClass} ${rowStartClass} bg-[#efece4] border-t border-[#d9d2c5]/80 px-5 py-4 flex flex-col gap-2 tabular-nums`}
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
                      <div className={`text-[13.5px] font-semibold ${col.titleColorClass}`}>{row.status}</div>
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
          <div key={`m-${col.title}`} className={`flex flex-col bg-[#efece4] border-t-2 ${col.borderClass}`}>
            <div className="px-5 pt-4 pb-2">
              <h5 className={`text-[16.5px] font-bold ${col.titleColorClass}`}>{col.title}</h5>
            </div>

            <div className="divide-y divide-[#d9d2c5]/80">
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
                    <div className={`text-[13.5px] font-semibold ${col.titleColorClass}`}>{row.status}</div>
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

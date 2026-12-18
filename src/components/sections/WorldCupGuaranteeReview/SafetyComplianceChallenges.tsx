import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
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
    title: "绑定关系权限待支持",
    difficulty: "中",
    frequency: "高",
    status: "待支持（排期 27 Q1）",
    detail: "仅负责特定客户沟通支持的角色，目前仍缺乏「仅可查看存在绑定关系客户」的强隔离控制。",
  },
  {
    id: "02",
    title: "凭单临时查询待上线",
    difficulty: "大",
    frequency: "高",
    status: "待支持（排期 27 Q1）",
    detail: "一线客服与常规审单尚缺按工单临时授权机制，待落实「平时无权、受理即开、审完即销」。",
  },
];

const l1ConvergenceGaps: SecurityChallengeItem[] = [
  {
    id: "01",
    title: "敏感字段跨体系分散",
    difficulty: "大",
    frequency: "高",
    status: "可优化（待收口）",
    detail: "部分敏感字段分散在各模块页面及财务中台等独立系统，统一管理容易遗漏且维护成本高。",
  },
  {
    id: "02",
    title: "跨体系权限口径收敛",
    difficulty: "中",
    frequency: "中",
    status: "可优化（执行中）",
    detail: "各业务模块与财务中台各自管权限、松紧不一，需按最小必要原则统一收紧并清理闲置授权。",
  },
];

const l2l3ControlGaps: SecurityChallengeItem[] = [
  {
    id: "01",
    title: "低敏群切换与流水口径校准",
    difficulty: "中",
    frequency: "高",
    status: "待配合（27 年 1 月 / Q1）",
    detail: "低敏咨询群待对接方工单上线切走销群；提款流水口径修准透传后预计可减约 [[30%]] 无效单。",
  },
  {
    id: "02",
    title: "红利流水派错前置校验",
    difficulty: "中",
    frequency: "高",
    status: "待技术开发（重点项）",
    detail: "红利流水派错为当前主要反弹项（Q3 涉资 [[17.13 万]]，环比 +152%；Q4 回落 28% 至 [[12.30 万]]），需补齐前置二次校验。",
  },
];

export const SafetyComplianceChallenges: React.FC = () => {
  return (
    <section id="section-3.5" className="scroll-mt-6 report-module-stack">
      <ReportSectionHeader title="当前体系现状：仍存在的问题梳理" />

      <div className="report-thesis-rule">
        {highlightNumbers(
          "定位说明：L2 关群留痕与 L3 日巡追责已跑通见效，但以下 [[6 项底层收口与校验短板]]仍在制约全平台安全闭环，将在 4.2 按排期集中加固。"
        )}
      </div>

      {/* 问题成因梳理矩阵卡片（结构与 3.0 问题成因梳理保持严格一致） */}
      <div className="bg-[#faf9f6] border border-[#e5e2da] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#e5e2da]">
          <h4 className="text-[17px] sm:text-[19px] font-bold text-[#141413] leading-snug">
            待收口与加固清单
          </h4>
          <span className="text-xs text-[#57534e]">L0 源头 2 项 · L1 收口 2 项 · L2/L3 校验 2 项</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {[
            {
              title: "01 L0 源头控制",
              subtitle: "入口权限分级隔离待补齐",
              accentColor: "#1b3b82",
              items: l0AuthorityGaps,
            },
            {
              title: "02 L1 信息治理",
              subtitle: "跨模块与独立体系字段收口",
              accentColor: "#9a3412",
              items: l1ConvergenceGaps,
            },
            {
              title: "03 L2 / L3 流转与校验",
              subtitle: "低敏销群、流水口径与红利校验",
              accentColor: "#0f766e",
              items: l2l3ControlGaps,
            },
          ].map((col) => (
            <div
              key={col.title}
              className="flex flex-col bg-[#f3f1ec]/65 border border-[#e5e2da]"
              style={{ borderTop: `2.5px solid ${col.accentColor}` }}
            >
              <div className="px-4 py-3 border-b border-[#e5e2da] bg-[#faf9f6] flex items-baseline justify-between gap-2">
                <h5 className="text-[15px] font-bold" style={{ color: col.accentColor }}>
                  {col.title}
                </h5>
                <span className="text-xs text-[#57534e]">{col.subtitle}</span>
              </div>

              <div className="flex-1 flex flex-col divide-y divide-[#e5e2da]">
                {col.items.map((row) => (
                  <div key={row.id} className="flex-1 p-4 flex flex-col justify-between space-y-2 tabular-nums">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="font-bold text-[#141413] text-[13.5px]">
                          <span className="text-[#78716c] font-semibold mr-1.5">{row.id}</span>
                          {row.title}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs whitespace-nowrap">
                          <span className="text-[#57534e]">
                            难度{" "}
                            <strong className={row.difficulty === "大" ? "text-[#9a3412]" : "text-[#57534e]"}>
                              {row.difficulty}
                            </strong>{" "}
                            · 频率{" "}
                            <strong className={row.frequency === "高" ? "text-[#9a3412]" : "text-[#57534e]"}>
                              {row.frequency}
                            </strong>
                          </span>
                        </div>
                      </div>
                      <div className="text-xs text-[#292524] font-medium">{row.status}</div>
                    </div>
                    <p className="text-[13px] text-[#57534e] leading-relaxed">
                      {highlightNumbers(row.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

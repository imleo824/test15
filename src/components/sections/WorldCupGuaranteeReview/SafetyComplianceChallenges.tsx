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
    status: "试点已上线（WH）· 27 Q1 扩面",
    detail: "维护部（WH）[[首个试点已上线]]（仅可查询绑定玩家），其余沟通岗计划 [[27 Q1]] 推广。",
  },
  {
    id: "02",
    title: "按工单临时查待上线",
    difficulty: "大",
    frequency: "高",
    status: "待支持（27 Q1）",
    detail: "一线客服与常规审单尚未上线临时授权，目标为[[「无单不可查、接单临时开、完结即收回」]]。",
  },
];

const l1ConvergenceGaps: SecurityChallengeItem[] = [
  {
    id: "01",
    title: "敏感字段分散在不同系统",
    difficulty: "大",
    frequency: "高",
    status: "待统一管理",
    detail: "部分敏感字段分散于业务页面与财务中台等独立系统，[[统一管控易遗漏]]、维护成本较高。",
  },
  {
    id: "02",
    title: "各系统权限标准不一",
    difficulty: "中",
    frequency: "中",
    status: "推进中",
    detail: "各模块与财务中台独立维护权限、松紧不一，需[[按职责回收冗余权限]]并清理闲置账号。",
  },
];

const l2l3ControlGaps: SecurityChallengeItem[] = [
  {
    id: "01",
    title: "低敏群关停与流水修正",
    difficulty: "中",
    frequency: "高",
    status: "待配合（27 年 1 月起）",
    detail: "待对接方工单上线后关闭低敏咨询群；校准并清晰展示提款流水，预计减少约 [[30%]] 无效咨询单。",
  },
  {
    id: "02",
    title: "红利错派缺少二次检查",
    difficulty: "中",
    frequency: "高",
    status: "待技术开发（重点项）",
    detail: "红利流水错派曾在 Q3 反弹至 [[17.13 万]]（Q4 降至 [[12.30 万]]，-28.2%），需在派发前[[增加系统二次校验]]。",
  },
];

export const SafetyComplianceChallenges: React.FC = () => {
  const allItems = [
    ...l0AuthorityGaps.map((i) => ({ ...i, layer: "L0 源头权限", color: "text-[#1a365d]" })),
    ...l1ConvergenceGaps.map((i) => ({ ...i, layer: "L1 信息管理", color: "text-[#8c2d19]" })),
    ...l2l3ControlGaps.map((i) => ({ ...i, layer: "L2/L3 工单与校验", color: "text-[#1a365d]" })),
  ];

  const qHighHardHighFreq = allItems.filter((i) => i.difficulty === "大" && i.frequency === "高");
  const qMedHardHighFreq = allItems.filter((i) => i.difficulty !== "大" && i.frequency === "高");
  const qHighHardMedFreq = allItems.filter((i) => i.difficulty === "大" && i.frequency !== "高");
  const qMedHardMedFreq = allItems.filter((i) => i.difficulty !== "大" && i.frequency !== "高");

  const renderItem = (item: (typeof allItems)[number]) => (
    <div key={`${item.layer}-${item.id}`} className="py-3 first:pt-2 last:pb-0 space-y-1 tabular-nums">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-[15px] font-bold text-[#141413]">{item.title}</span>
        <span className={`text-[12.5px] font-bold whitespace-nowrap ${item.color}`}>
          {item.layer}
        </span>
      </div>
      <div className="text-[13px] font-semibold text-[#52504c]">{item.status}</div>
      <p className="text-[13.5px] text-[#262523] leading-[1.6]">{highlightNumbers(item.detail)}</p>
    </div>
  );

  return (
    <div id="section-4.0-challenges" className="scroll-mt-18 space-y-4">
      <ReportSubsectionHeader
        title="待补齐与加固优先级矩阵（实施难度 × 发生频率）"
        rightContent="共 6 项：L0 2 项 · L1 2 项 · L2/L3 2 项"
      />

      {/* 2×2 优先级矩阵（纯白档案纸面 + 1px 细线分隔） */}
      <div className="grid grid-cols-1 lg:grid-cols-[72px_1fr_1fr] gap-px bg-[#d6d3cc] border-t border-t-[#141413] border-b border-[#d6d3cc]">
        {/* 左上占位 */}
        <div className="hidden lg:flex items-center justify-center bg-[#fcfcfb] text-[12.5px] font-semibold text-[#52504c] p-2">
          难度 / 频率
        </div>
        {/* 顶部列头 */}
        <div className="bg-[#fcfcfb] px-5 py-2.5 flex items-baseline justify-between">
          <span className="text-[14px] font-bold text-[#141413]">发生频率：高</span>
          <span className="text-[12.5px] text-[#8c2d19] font-semibold">优先处理区</span>
        </div>
        <div className="bg-[#fcfcfb] px-5 py-2.5 flex items-baseline justify-between">
          <span className="text-[14px] font-bold text-[#141413]">发生频率：中</span>
          <span className="text-[12.5px] text-[#52504c] font-medium">稳步推进区</span>
        </div>

        {/* 第一行：难度大 */}
        <div className="bg-[#fcfcfb] px-3 py-3 lg:py-4 flex lg:flex-col items-center justify-center gap-1 text-[13.5px] font-bold text-[#8c2d19]">
          <span>实施难度</span>
          <span>大</span>
        </div>
        <div className="bg-[#fcfcfb] px-5 py-4 space-y-2">
          <div className="flex items-baseline justify-between text-[13px] font-bold text-[#8c2d19] pb-1.5 border-b border-[#e7e4de]">
            <span>P0 重点攻坚</span>
            <span>{qHighHardHighFreq.length} 项</span>
          </div>
          <div className="divide-y divide-[#e7e4de]">
            {qHighHardHighFreq.map(renderItem)}
          </div>
        </div>
        <div className="bg-[#fcfcfb] px-5 py-4 space-y-2">
          <div className="flex items-baseline justify-between text-[13px] font-bold text-[#52504c] pb-1.5 border-b border-[#e7e4de]">
            <span>中长期专项</span>
            <span>{qHighHardMedFreq.length} 项</span>
          </div>
          {qHighHardMedFreq.length > 0 ? (
            <div className="divide-y divide-[#e7e4de]">
              {qHighHardMedFreq.map(renderItem)}
            </div>
          ) : (
            <div className="py-5 text-center text-[13.5px] text-[#66635e]">当前无此类事项</div>
          )}
        </div>

        {/* 第二行：难度中 */}
        <div className="bg-[#fcfcfb] px-3 py-3 lg:py-4 flex lg:flex-col items-center justify-center gap-1 text-[13.5px] font-bold text-[#1a365d]">
          <span>实施难度</span>
          <span>中</span>
        </div>
        <div className="bg-[#fcfcfb] px-5 py-4 space-y-2">
          <div className="flex items-baseline justify-between text-[13px] font-bold text-[#1a365d] pb-1.5 border-b border-[#e7e4de]">
            <span>P1 快速推进</span>
            <span>{qMedHardHighFreq.length} 项</span>
          </div>
          <div className="divide-y divide-[#e7e4de]">
            {qMedHardHighFreq.map(renderItem)}
          </div>
        </div>
        <div className="bg-[#fcfcfb] px-5 py-4 space-y-2">
          <div className="flex items-baseline justify-between text-[13px] font-bold text-[#1a365d] pb-1.5 border-b border-[#e7e4de]">
            <span>日常收口</span>
            <span>{qMedHardMedFreq.length} 项</span>
          </div>
          <div className="divide-y divide-[#e7e4de]">
            {qMedHardMedFreq.map(renderItem)}
          </div>
        </div>
      </div>
    </div>
  );
};

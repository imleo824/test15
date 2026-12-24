import React from "react";
import { highlightNumbers } from "./utils";
import { MonthlyQualityTrendChart } from "./MonthlyQualityTrendChart";
import { CloudShieldTopLevelFramework } from "./CloudShieldTopLevelFramework";
import { CloudShieldCoverageMatrix } from "./CloudShieldCoverageMatrix";
import { CloudShieldDispatchStrategy } from "./CloudShieldDispatchStrategy";
import { AuditOverviewSection } from "./AuditOverviewSection";
import { CloudShieldReviewStrategy } from "./CloudShieldReviewStrategy";
import { CloudShieldAuditChallenges } from "./CloudShieldAuditChallenges";
import { CloudShieldLogicArchitecture } from "./CloudShieldLogicArchitecture";
import { SpecialProjectsSection } from "./SpecialProjectsSection";
import {
  ChapterStructuredIntro,
  ChapterNextFocusSection,
  ConciseStageBlock,
} from "./ChapterStructuredIntro";

const cloudShieldProblems: ConciseStageBlock = {
  summary:
    "过去审核依赖[[人工逐笔排查]]和远程及外包混审，存在[[泄露隐患]]、标准不统一及[[差错率偏高]]等问题。",
  points: [
    {
      label: "依赖堆砌人工审核",
      text: "低风险订单和高危单均依赖人工逐笔审核，其中外包和远程差错率高（[[1.861%]]），且存在信息泄露风险。",
    },
    {
      label: "依赖经验、难复用",
      text: "主要依据个人经验和口头规则，[[判断标准因人而异]]，经验难以固化复用。",
    },
    {
      label: "数据和系统基础薄弱",
      text: "[[数据分散]]、口径不一，核心流程仍依赖[[群聊和表格]]等线下方式。",
    },
  ],
};

const cloudShieldStrategies: ConciseStageBlock = {
  summary:
    "围绕[[数据治理]]、[[流程线上化]]、[[规则替代经验]]推进，减少人工重复审单（人工审单量较 7 月峰值 [[-51.3%]]）。",
  points: [],
};

const cloudShieldOutcomes: ConciseStageBlock = {
  summary:
    "年内提报需求【待补充】个、上线【待补充】个；云盾体系[[已投入日常运行]]，人效、时效、质量、资产与灵活度[[五项指标与能力均有进展]]。",
  points: [],
};

interface OutcomeScorecardRow {
  label: string;
  delta: string;
  value: string;
}

interface OutcomeScorecard {
  index: string;
  title: string;
  accentClass: string;
  headline: string;
  headlineSizeClass?: string;
  headlineLabel: string;
  rows: OutcomeScorecardRow[];
  note: string;
}

const outcomeScorecards: OutcomeScorecard[] = [
  {
    index: "01",
    title: "人效（人均承载提升）",
    accentClass: "text-[#1a365d]",
    headline: "+47.2%",
    headlineLabel: "人均单量较年初提升（同 0.2 口径）",
    rows: [
      { label: "人均单量", delta: "+4,400单", value: "9,323 → 13,723 单" },
      { label: "在职人数", delta: "-168人 · -32.1%", value: "524 → 356 人" },
    ],
    note: "月均 488.5 万总单口径，12 月暂估待月底更新。",
  },
  {
    index: "02",
    title: "时效（客户体验提升）",
    accentClass: "text-[#1a365d]",
    headline: "-96.9%",
    headlineLabel: "优质单（65%）平均耗时",
    rows: [
      { label: "优质单耗时", delta: "-7.75分", value: "8.00分 → 0.25分" },
      { label: "折合秒数", delta: "自动放行", value: "480秒 → 15秒" },
    ],
    note: "仅含系统直出单（65%）；人工高危均长 9.97 分。",
  },
  {
    index: "03",
    title: "质量（差错率与差错额）",
    accentClass: "text-[#1a365d]",
    headline: "-44.2%",
    headlineLabel: "整体差错比例下降（同 0.2 口径）",
    rows: [
      { label: "差错比例", delta: "-0.285pp · -44.2%", value: "0.645% → 0.360%" },
      { label: "差错金额", delta: "-2.47 · -23.4%", value: "10.57 → 8.10 百万" },
    ],
    note: "同 0.2 全盘口径，12 月差错按暂估测算。",
  },
  {
    index: "04",
    title: "资产（规则与特征）",
    accentClass: "text-[#141413]",
    headline: "流程与策略线上化",
    headlineSizeClass: "text-[16px] xl:text-[18px]",
    headlineLabel: "线上运行并按周校准",
    rows: [
      { label: "流程改造", delta: "线上流转", value: "6 环节线上审核流程" },
      { label: "规则特征", delta: "+162.3%", value: "52 规则 / 108 特征" },
    ],
    note: "规则特征 Q1 合计 61 增至 160 项，已转入线上配置。",
  },
  {
    index: "05",
    title: "灵活度（实时适配）",
    accentClass: "text-[#141413]",
    headline: "实时生效",
    headlineLabel: "按阶段规则与目标动态调整",
    rows: [
      { label: "风控尺度", delta: "动态可调", value: "适配不同阶段目标" },
      { label: "出单比例", delta: "参数切换", value: "调整后实时生效" },
    ],
    note: "规则参数在线调整后即时生效，无需人工逐单切换。",
  },
];

export const SystemAuditEvolutionSection: React.FC = () => {
  return (
    <div id="section-system-audit-evolution" className="report-chapter-content">
      {/* 2.0 章节开头结构：01 面临问题 → 02 解决策略 → 03 阶段成果 → 04 详细说明 */}
      <ChapterStructuredIntro
        sectionIdPrefix="2.0"
        problems={cloudShieldProblems}
        strategies={cloudShieldStrategies}
        strategyChildren={<CloudShieldLogicArchitecture />}
        outcomes={cloudShieldOutcomes}
        outcomeChildren={
          <section id="section-2.0-outcomes-proof" className="scroll-mt-18 report-module-stack">
            {/* 五列统一成果记分卡：直接落于档案纸面，上下 1px 书线收口 */}
            <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-transparent tabular-nums">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-[#ebe8e1]">
                {outcomeScorecards.map((card) => (
                  <div
                    key={card.index}
                    className="py-5 sm:py-6 sm:px-3.5 xl:px-4 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-4 min-w-0"
                  >
                    <div className="space-y-4">
                      <div className="text-[13.5px] xl:text-[14px] font-bold text-[#141413] flex items-baseline min-h-[40px] xl:min-h-[24px]">
                        <span className={`${card.accentClass} text-[12.5px] font-bold mr-1.5 shrink-0`}>
                          {card.index}
                        </span>
                        <span className="leading-snug">{card.title}</span>
                      </div>

                      <div className="space-y-1.5">
                        <div className="min-h-[30px] flex items-end">
                          <span
                            className={`font-bold leading-none tracking-tight ${
                              card.headlineSizeClass
                                ? `${card.headlineSizeClass} xl:whitespace-nowrap`
                                : "text-[23px] xl:text-[26px] whitespace-nowrap"
                            } ${card.accentClass}`}
                          >
                            {card.headline}
                          </span>
                        </div>
                        <div className="text-[12px] xl:text-[12.5px] text-[#52504c] leading-snug min-h-[34px]">
                          {card.headlineLabel}
                        </div>
                      </div>

                      <div className="border-t border-[#f0ede6] pt-3 space-y-2.5">
                        {card.rows.map((row) => (
                          <div key={`${card.index}-${row.label}`} className="flex flex-col gap-0.5">
                            <div className="flex items-baseline justify-between gap-1.5 text-[12px]">
                              <span className="font-medium text-[#52504c] whitespace-nowrap">{row.label}</span>
                              <span className={`font-semibold whitespace-nowrap ${card.accentClass}`}>
                                {row.delta}
                              </span>
                            </div>
                            <div className="text-[13px] xl:text-[13.5px] font-bold text-[#141413] leading-snug">
                              {row.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="text-[13px] text-[#52504c] leading-[1.6] pt-2.5 border-t border-[#f0ede6]">
                      {highlightNumbers(card.note)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 季度质检差错金额与差错率趋势 */}
            <div className="pt-4">
              <MonthlyQualityTrendChart />
            </div>
          </section>
        }
        detailLinks={[
          { label: "2.1 审核流程", href: "#section-2.1" },
          { label: "2.2 系统审核", href: "#section-2.2" },
          { label: "2.3 系统派单", href: "#section-2.3" },
          { label: "2.4 人工初审", href: "#section-2.4" },
          { label: "2.5 人工复审", href: "#section-2.5" },
          { label: "2.6 重点专项", href: "#section-2.6" },
        ]}
      />

      {/* 2.1 云盾体系：审核流程 */}
      <CloudShieldTopLevelFramework />

      {/* 2.2 云盾体系：初审策略 */}
      <CloudShieldCoverageMatrix />

      {/* 2.3 云盾体系：系统派单 */}
      <CloudShieldDispatchStrategy />

      {/* 2.4 云盾体系：人工审核 */}
      <AuditOverviewSection />

      {/* 2.5 云盾体系：复审策略 */}
      <CloudShieldReviewStrategy />

      {/* 2.6 云盾体系：专项升级 */}
      <SpecialProjectsSection />

      {/* 05 后续重点（现存问题梳理） */}
      <ChapterNextFocusSection
        sectionId="section-2.0-next-focus"
        summary="针对云盾还存在的「系统盲区、人工约束、共性规则」[[6 项]]短板，其中核心系统盲区已纳入 5.2 排期推进，持续提升系统覆盖与审单准度。"
      >
        <CloudShieldAuditChallenges />
      </ChapterNextFocusSection>
    </div>
  );
};

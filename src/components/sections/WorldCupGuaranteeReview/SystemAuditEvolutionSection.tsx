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
    "过去审核依赖人工逐笔排查和外包混审，信息存在较大泄露隐患，[[标准不统一、差错率偏高]]。",
  points: [
    {
      label: "依赖堆砌人工审核",
      text: "低风险订单和高危单均依赖人工逐笔审核，其中外包和远程差错率高（[[1.861%]]），且存在信息泄露风险。",
    },
    {
      label: "依赖经验、难复用",
      text: "主要依据个人经验和口头规则处理，[[不同人员、甚至同人不同订单的判断标准存在差异]]。",
    },
    {
      label: "数据和系统基础薄弱",
      text: "原始数据分散、口径不一，核心业务流程仍依赖群聊和表格等[[非结构化的线下处理执行]]。",
    },
  ],
};

const cloudShieldStrategies: ConciseStageBlock = {
  summary:
    "围绕[[数据治理、流程线上化、规则替代经验]]三件事推进，减少人工重复审单（人工审单较峰值 [[-51.3%]]）。",
  points: [
    {
      label: "流程线上化",
      text: "将「上标 → 算分 → 派单 → 复审 → 违规 → 复盘」六步流程接入线上，减少群聊报备和手工流转。",
    },
    {
      label: "规则替代经验",
      text: "上线 [[8 类游戏 × 16 维]]规则表和 5 项条件实时派单，[[低风险单自动放行]]，高危单交由人工细审。",
    },
    {
      label: "推进数据治理",
      text: "将线下记录转为标准字段，重点保障数据的[[时效性、丰富性和准确性]]，支撑规则判定准确度。",
    },
  ],
};

const cloudShieldOutcomes: ConciseStageBlock = {
  summary:
    "年内提报需求【待补充】个、上线【待补充】个；云盾体系已投入日常运行，[[成本、时效、质量、资产与灵活度]]五项均取得实际进展。",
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
    title: "成本（精简人力）",
    accentClass: "text-[#1b3b82]",
    headline: "-217 人",
    headlineLabel: "年度累计清退外包与远程",
    rows: [
      { label: "外包与远程", delta: "-100%", value: "217人 → 0人（133/84）" },
      { label: "Q4 清退低效", delta: "-2.5%", value: "365人 → 356人（-9人）" },
    ],
    note: "年度累计清退外包 133、远程 84，另 Q4 清退低效 9 人；外包约省 150 万/月，手审月减约 25 万笔约省 100 万/月。",
  },
  {
    index: "02",
    title: "时效（客户体验提升）",
    accentClass: "text-[#0f766e]",
    headline: "-96.9%",
    headlineLabel: "优质单（65%）平均耗时",
    rows: [
      { label: "优质单耗时", delta: "-7.75分", value: "8.00分 → 0.25分" },
      { label: "折合秒数", delta: "自动放行", value: "480秒 → 15秒" },
    ],
    note: "统计范围为系统直出覆盖的优质单（65%）；其余 35% 人工高危单均长仍为 9.97 分。",
  },
  {
    index: "03",
    title: "质量（差错率与差错额）",
    accentClass: "text-[#1b3b82]",
    headline: "-44.2%",
    headlineLabel: "整体差错比例下降（同 0.2 口径）",
    rows: [
      { label: "差错比例", delta: "-0.285pp · -44.2%", value: "0.645% → 0.360%" },
      { label: "差错金额", delta: "-2.47 · -23.4%", value: "10.57 → 8.10 百万" },
    ],
    note: "与 0.2 质量指标同口径（全盘整体）：差错比例 0.645% → 0.360%，差错金额 10.57 → 8.10 百万（12 月暂估）。",
  },
  {
    index: "04",
    title: "资产（规则与特征）",
    accentClass: "text-[#141413]",
    headline: "流程与策略线上化",
    headlineSizeClass: "text-[20px] 2xl:text-[23px]",
    headlineLabel: "线上运行并按周校准",
    rows: [
      { label: "流程重构", delta: "线上流转", value: "全新 6 环节审核流程" },
      { label: "规则特征", delta: "+162.3%", value: "52 规则 / 108 特征" },
    ],
    note: "规则与特征由 Q1 合计 61 项扩充至 160 项，线下经验转为线上资产。",
  },
  {
    index: "05",
    title: "灵活度（实时适配）",
    accentClass: "text-[#141413]",
    headline: "实时生效",
    headlineLabel: "按阶段规则与目标动态调整",
    rows: [
      { label: "风控尺度", delta: "动态可调", value: "适配不同阶段目标" },
      { label: "出单比例", delta: "参数切换", value: "调整后全部实时生效" },
    ],
    note: "可基于不同阶段的业务规则和目标灵活调整，从风控尺度到出单比例均实时生效。",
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
        outcomes={cloudShieldOutcomes}
        outcomeChildren={
          <section id="section-2.0-outcomes-proof" className="scroll-mt-18 report-module-stack">
            {/* 两层式成果记分卡：上排 3 项量化经营指标（宽幅聚焦），下排 2 项底层能力建设（横向收口） */}
            <div className="border-t-2 border-t-[#1b3b82] bg-[#efece4] divide-y divide-[#d9d2c5] tabular-nums">
              {/* 第一层：成本 / 时效 / 质量（三项核心量化指标） */}
              <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#d9d2c5]">
                {outcomeScorecards.slice(0, 3).map((card) => (
                  <div
                    key={card.index}
                    className="p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0"
                  >
                    <div className="space-y-4">
                      <div className="text-[15px] font-bold text-[#141413] flex items-baseline">
                        <span className={`${card.accentClass} text-[13.5px] font-bold mr-1.5 shrink-0`}>
                          {card.index}
                        </span>
                        <span className="leading-snug">{card.title}</span>
                      </div>

                      <div className="space-y-1">
                        <div
                          className={`text-[30px] sm:text-[34px] font-bold leading-none tracking-tight whitespace-nowrap ${card.accentClass}`}
                        >
                          {card.headline}
                        </div>
                        <div className="text-[13.5px] text-[#423e3a]">
                          {card.headlineLabel}
                        </div>
                      </div>

                      <div className="border-t border-[#d9d2c5] pt-3.5 space-y-2.5">
                        {card.rows.map((row) => (
                          <div key={`${card.index}-${row.label}`} className="flex items-baseline justify-between gap-3 text-[14px]">
                            <span className="font-medium text-[#423e3a] whitespace-nowrap">{row.label}</span>
                            <div className="text-right min-w-0">
                              <span className="font-bold text-[#141413] whitespace-nowrap mr-2">
                                {row.value}
                              </span>
                              <span className={`text-[13px] font-semibold whitespace-nowrap ${card.accentClass}`}>
                                {row.delta}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="text-[13.5px] text-[#423e3a] leading-[1.64] pt-3 border-t border-[#d9d2c5]">
                      {highlightNumbers(card.note)}
                    </p>
                  </div>
                ))}
              </div>

              {/* 第二层：资产 / 灵活度（两项底层体系能力） */}
              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#d9d2c5] bg-[#f3f0e8]">
                {outcomeScorecards.slice(3).map((card) => (
                  <div
                    key={card.index}
                    className="p-5 sm:p-6 flex flex-col gap-3.5 min-w-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#d9d2c5]">
                      <div className="text-[15.5px] font-bold text-[#141413] flex items-baseline">
                        <span className={`${card.accentClass} text-[13.5px] font-bold mr-1.5 shrink-0`}>
                          {card.index}
                        </span>
                        <span>{card.title}</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className={`text-[18px] font-bold ${card.accentClass}`}>
                          {card.headline}
                        </span>
                        <span className="text-[13px] text-[#423e3a]">· {card.headlineLabel}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[14px]">
                      {card.rows.map((row) => (
                        <div key={`${card.index}-${row.label}`} className="flex flex-col gap-0.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[13px] font-medium text-[#423e3a]">{row.label}</span>
                            <span className={`text-[13px] font-semibold ${card.accentClass}`}>
                              {row.delta}
                            </span>
                          </div>
                          <div className="font-bold text-[#141413]">{row.value}</div>
                        </div>
                      ))}
                    </div>

                    <p className="text-[13.5px] text-[#423e3a] leading-[1.62]">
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
        detailSummary="按流程、策略与数据三层说明云盾运行方式，以下依次呈现[[三层逻辑架构]]与 2.1–2.6 各环节情况。"
        detailLinks={[
          { label: "2.1 审核流程", href: "#section-2.1" },
          { label: "2.2 系统审核", href: "#section-2.2" },
          { label: "2.3 系统派单", href: "#section-2.3" },
          { label: "2.4 人工初审", href: "#section-2.4" },
          { label: "2.5 人工复审", href: "#section-2.5" },
          { label: "2.6 重点专项", href: "#section-2.6" },
        ]}
        detailChildren={<CloudShieldLogicArchitecture />}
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
        summary="针对云盾还存在的「系统盲区、人工约束、共性规则」[[6 项]]短板，其中核心系统与流水规则项已纳入 5.2 排期推进，持续提升系统覆盖与审单准度。"
      >
        <CloudShieldAuditChallenges />
      </ChapterNextFocusSection>
    </div>
  );
};

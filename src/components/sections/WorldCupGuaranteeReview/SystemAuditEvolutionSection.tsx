import React from "react";
import { highlightNumbers } from "./utils";
import { HEADCOUNT, PER_CAPITA_ORDERS, QUALITY_METRICS, ASSETS } from "./reportMetrics";
import { MonthlyQualityTrendChart } from "./MonthlyQualityTrendChart";
import { CloudShieldTopLevelFramework } from "./CloudShieldTopLevelFramework";
import { CloudShieldCoverageMatrix } from "./CloudShieldCoverageMatrix";
import { CloudShieldDispatchStrategy } from "./CloudShieldDispatchStrategy";
import { AuditOverviewSection } from "./AuditOverviewSection";
import { CloudShieldReviewStrategy } from "./CloudShieldReviewStrategy";
import { CloudShieldLogicArchitecture } from "./CloudShieldLogicArchitecture";
import { SpecialProjectsSection } from "./SpecialProjectsSection";
import {
  ChapterStructuredIntro,
  ConciseStageBlock,
} from "./ChapterStructuredIntro";

const cloudShieldProblems: ConciseStageBlock = {
  summary:
    "过去依赖[[人工逐笔审核]]并混用外包与远程，尺度难统一、质检订单率高，且存在信息泄露隐患。",
  points: [
    {
      label: "依赖人海逐笔审核",
      text: "多数订单人工核验，26 Q1–Q3 外包远程质检订单率达 [[1.831%]]，存泄密风险。",
    },
    {
      label: "依赖经验、难复用",
      text: "依赖个人经验与口头传递，[[尺度因人而异]]，优秀做法难复用。",
    },
    {
      label: "数据不结构化",
      text: "数据分散在各场馆与三方后台，[[口径不一且缺标准]]，难入模。",
    },
    {
      label: "系统基础较差",
      text: "自动化策略与线上流转缺失，上标、派单仍靠[[群聊和表格]]。",
    },
  ],
};

const cloudShieldStrategies: ConciseStageBlock = {
  summary:
    "针对高并发提款，转向系统主导、统一口径并用规则替代经验，重建「预警—机审—派单—初审—复审—复盘」[[六步全线上流程]]：低风险直出，高风险精细核验。",
  points: [],
};

const cloudShieldOutcomes: ConciseStageBlock = {
  summary:
    `会员云盾于 [[Q4 正式投用]]，同步改善了[[人效、质量、时长与信息安全]]：人员精简后效率提升、低风险单自动放行、整体质检订单率明显下降；并将经验沉淀为 [[${ASSETS.rulesQ4} 条]]流程规则与 [[${ASSETS.paramsQ4} 项]]风控参数（较 Q1 ${ASSETS.rulesQ1} 条 / ${ASSETS.paramsQ1} 项），风控尺度与系统直出占比支持[[后台调参、实时生效]]，无需停线改码即可适配不同阶段目标。`,
  points: [],
};

interface OutcomeScorecardMetric {
  label: string;
  value: string;
}

interface OutcomeScorecard {
  code: string;
  title: string;
  kicker: string;
  metrics: OutcomeScorecardMetric[];
  valueSize: string;
  desc: string | string[];
}

const fmtMinus = (val: string | number) => String(val).replace(/-/g, "−");

const outcomeScorecards: OutcomeScorecard[] = [
  {
    code: "01",
    title: "人效",
    kicker: `基线 25 Q4 → 26 Q4（对应裁剪 ${fmtMinus(HEADCOUNT.netPct)}）`,
    valueSize: "text-[28px] sm:text-[32px]",
    metrics: [
      { label: "在职人数", value: fmtMinus(HEADCOUNT.netPct) },
      { label: "人均单量", value: PER_CAPITA_ORDERS.pct },
    ],
    desc: [
      `在职人数 [[${HEADCOUNT.baseline25Q4} → ${HEADCOUNT.q4} 人]]（${fmtMinus(HEADCOUNT.netDelta)} 人）`,
      `人均单量 [[${PER_CAPITA_ORDERS.baseline25Q4.toLocaleString("en-US")} → ${PER_CAPITA_ORDERS.q4.toLocaleString("en-US")} 单]]（${PER_CAPITA_ORDERS.delta} 单，当季月均审核总单量 ÷ 当季期末在职总人数）`,
    ],
  },
  {
    code: "02",
    title: "质量",
    kicker: "双项压降",
    valueSize: "text-[28px] sm:text-[32px]",
    metrics: [
      { label: "质检订单率", value: fmtMinus(QUALITY_METRICS.ratePctVs25Q4) },
      { label: "质检金额", value: fmtMinus(QUALITY_METRICS.amountPctVs25Q4) },
    ],
    desc: [
      `订单率 [[${QUALITY_METRICS.rateBaseline25Q4.toFixed(3)}% → ${QUALITY_METRICS.rateQ4.toFixed(3)}%]]（${QUALITY_METRICS.rateDeltaVs25Q4}%）`,
      `金额 [[${QUALITY_METRICS.amountBaseline25Q4.toFixed(2)} → ${QUALITY_METRICS.amountQ4.toFixed(2)} bw]]（${QUALITY_METRICS.amountDeltaVs25Q4}）`,
    ],
  },
  {
    code: "03",
    title: "时长",
    kicker: "对比原人工处理",
    valueSize: "text-[36px] sm:text-[40px]",
    metrics: [{ label: "系统直出耗时", value: "−96.9%" }],
    desc: "优质单改走自动直出后耗时由 [[8.00 分 → 0.25 分]]（[[480 秒 → 15 秒]]）；全盘单均时长与人工均长见 0.2。",
  },
];

export const SystemAuditEvolutionSection: React.FC = () => {
  return (
    <div id="section-system-audit-evolution" className="report-chapter-content">
      {/* 2.0 章节开头结构：01 面临问题 → 02 解决策略 → 03 阶段成果 → 2.1–2.6 细项 */}
      <ChapterStructuredIntro
        sectionIdPrefix="2.0"
        problems={cloudShieldProblems}
        strategies={cloudShieldStrategies}
        strategyChildren={<CloudShieldLogicArchitecture />}
        outcomes={cloudShieldOutcomes}
        outcomeChildren={
          <section id="section-2.0-outcomes-proof" className="scroll-mt-18 report-module-stack">
            {/* 三列成果指标卡（结构对齐 5.1 近期目标） */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9 items-stretch tabular-nums">
              {outcomeScorecards.map((card) => (
                <div
                  key={card.code}
                  className="px-5 py-6 sm:px-6 sm:py-7 flex flex-col justify-between gap-6 bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8]"
                >
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3.5 border-b border-[#e5e1d8]">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[14px] font-semibold tracking-[0.04em] leading-none text-[#66635e]">
                          {card.code}
                        </span>
                        <span className="text-[18px] sm:text-[19px] font-bold tracking-[-0.01em] text-[#141413]">
                          {card.title}
                        </span>
                      </div>
                      <span className="text-[14px] leading-none whitespace-nowrap text-[#52504c]">
                        {card.kicker}
                      </span>
                    </div>
                    <div className="flex items-stretch gap-x-5">
                      {card.metrics.map((m, mIdx) => (
                        <div
                          key={m.label}
                          className={`space-y-2.5 ${mIdx > 0 ? "pl-5 border-l border-[#e5e1d8]" : ""}`}
                        >
                          <div className="text-[14px] font-medium text-[#66635e] leading-none">
                            {m.label}
                          </div>
                          <div className={`${card.valueSize} font-bold tracking-[-0.035em] leading-none text-[#141413]`}>
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {Array.isArray(card.desc) ? (
                    <div className="text-[14px] text-[#2b2a27] leading-[1.72] pt-4 border-t border-[#e5e1d8] space-y-0.5">
                      {card.desc.map((line) => (
                        <p key={line}>{highlightNumbers(line)}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[15px] text-[#2b2a27] leading-[1.74] pt-4 border-t border-[#e5e1d8]">
                      {highlightNumbers(card.desc)}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* 季度质检金额与质检订单率趋势 */}
            <MonthlyQualityTrendChart />
          </section>
        }
      />

      {/* 2.1 会员云盾：审核流程 */}
      <CloudShieldTopLevelFramework />

      {/* 2.2 会员云盾：系统审核 */}
      <CloudShieldCoverageMatrix />

      {/* 2.3 会员云盾：系统派单 */}
      <CloudShieldDispatchStrategy />

      {/* 2.4 会员云盾：人工初审 */}
      <AuditOverviewSection />

      {/* 2.5 会员云盾：人工复审 */}
      <CloudShieldReviewStrategy />

      {/* 2.6 会员云盾：重点专项 */}
      <SpecialProjectsSection />
    </div>
  );
};

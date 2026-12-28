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
    "过去提款审核高度依赖[[人工逐笔排查]]并混用远程与外包人力，不仅敏感信息存在[[泄露隐患]]、把握尺度难统一，且整体[[差错率偏高]]。",
  points: [
    {
      label: "依赖人海逐笔审核",
      text: "低风险订单与高危单均靠人工逐笔审核，外包和远程差错率达 [[1.831%]]，且存在[[信息泄露风险]]。",
    },
    {
      label: "依赖经验、难复用",
      text: "主要依据个人经验和口头规则，[[判断标准因人而异]]，[[经验难以固化复用]]。",
    },
    {
      label: "数据和系统基础薄弱",
      text: "[[数据分散]]、[[口径不一]]与[[策略缺失]]，核心流程仍依赖[[群聊和表格]]等线下方式。",
    },
  ],
};

const cloudShieldStrategies: ConciseStageBlock = {
  summary:
    "转向[[系统主导]]，同步推进[[数据口径治理]]、[[审核流程线上化]]与[[策略规则替代人工经验]]，持续[[提升系统直出比例]]并集中人力负责[[人工复审]]。",
  points: [],
};

const cloudShieldOutcomes: ConciseStageBlock = {
  summary:
    "年内提报需求【待补充】个、上线【待补充】个；云盾体系于 Q4 [[已正式投入使用]]，[[人效]]、[[时效]]、[[质量]]、[[系统资产]]与[[灵活度]]五项能力[[均有突破]]。",
  points: [
    {
      label: "策略需求",
      text: "年内提报需求【待补充】个、上线【待补充】个",
    },
    {
      label: "安全需求",
      text: "年内提报需求【待补充】个、上线【待补充】个",
    },
  ],
  pointsLayout: "rows",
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
    headline: PER_CAPITA_ORDERS.pct,
    headlineLabel: "人均单量较 Q1 提升（同 0.2 口径）",
    rows: [
      {
        label: "人均单量",
        delta: `${PER_CAPITA_ORDERS.delta}单`,
        value: `${PER_CAPITA_ORDERS.q1.toLocaleString("en-US")} → ${PER_CAPITA_ORDERS.q4.toLocaleString("en-US")} 单`,
      },
      {
        label: "在职人数",
        delta: `${HEADCOUNT.netDelta}人 · ${HEADCOUNT.netPct}`,
        value: `${HEADCOUNT.q1} → ${HEADCOUNT.q4} 人`,
      },
    ],
    note: "[[系统分流低风险单]]叠加减员，直接推高[[单人日均承载]]。",
  },
  {
    index: "02",
    title: "时效（客户体验提升）",
    accentClass: "text-[#1a365d]",
    headline: "-96.9%",
    headlineLabel: "优质单（67%）平均耗时",
    rows: [
      { label: "优质单耗时", delta: "-7.75分", value: "8.00分 → 0.25分" },
      { label: "折合秒数", delta: "自动放行", value: "480秒 → 15秒" },
    ],
    note: "云盾[[自动校验低风险单直放]]，省去[[人工排队与核验耗时]]。",
  },
  {
    index: "03",
    title: "质量（差错整体下降）",
    accentClass: "text-[#1a365d]",
    headline: QUALITY_METRICS.ratePct,
    headlineLabel: "整体差错比例下降（同 0.2 口径）",
    rows: [
      {
        label: "差错比例",
        delta: `${QUALITY_METRICS.rateDelta}pp · ${QUALITY_METRICS.ratePct}`,
        value: `${QUALITY_METRICS.rateQ1.toFixed(3)}% → ${QUALITY_METRICS.rateQ4.toFixed(3)}%`,
      },
      {
        label: "差错金额",
        delta: `${QUALITY_METRICS.amountDelta} · ${QUALITY_METRICS.amountPct}`,
        value: `${QUALITY_METRICS.amountQ1.toFixed(2)} → ${QUALITY_METRICS.amountQ4.toFixed(2)} 百万`,
      },
    ],
    note: "[[清退高差错外包与远程]]，机审统一尺度减少[[人为漏误判]]。",
  },
  {
    index: "04",
    title: "资产（规则与流程）",
    accentClass: "text-[#141413]",
    headline: "流程与策略线上化",
    headlineSizeClass: "text-[16px] xl:text-[18px]",
    headlineLabel: "规则参数较 Q1 合计 +162.3%（同 0.2 口径）",
    rows: [
      { label: "流程改造", delta: "线上流转", value: "6 环节线上审核流程" },
      {
        label: "规则参数",
        delta: `+162.3% · ${ASSETS.rulesQ1 + ASSETS.paramsQ1}→${ASSETS.rulesQ4 + ASSETS.paramsQ4}`,
        value: `${ASSETS.rulesQ4} 规则 / ${ASSETS.paramsQ4} 参数`,
      },
    ],
    note: "[[流程线上运行]]并按周校准，将个人经验拆解为[[可复用规则与可调参数]]。",
  },
  {
    index: "05",
    title: "灵活（实时适配生效）",
    accentClass: "text-[#141413]",
    headline: "实时生效",
    headlineLabel: "按阶段规则与目标动态调整",
    rows: [
      { label: "风控尺度", delta: "动态可调", value: "适配不同阶段目标" },
      { label: "出单比例", delta: "参数切换", value: "调整后实时生效" },
    ],
    note: "风控目标变化仅需[[后台调参]]，[[无需停线改码]]即可全量切换。",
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
            {/* 五列统一成果记分卡：直接落于档案纸面，上下 1px 书线收口 */}
            <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-transparent tabular-nums">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
                {outcomeScorecards.map((card, idx) => (
                  <div
                    key={card.index}
                    className={`py-5 sm:py-6 flex flex-col justify-between gap-4 min-w-0 ${
                      idx > 0 ? "border-t border-[#ebe8e1]" : ""
                    } ${
                      idx >= 2 ? "sm:border-t sm:border-t-[#ebe8e1]" : "sm:border-t-0"
                    } ${
                      idx % 2 === 1
                        ? "sm:border-l sm:border-l-[#ebe8e1] sm:pl-5 sm:pr-0"
                        : "sm:pl-0 sm:pr-5"
                    } lg:border-t-0 ${
                      idx > 0 ? "lg:border-l lg:border-l-[#ebe8e1]" : "lg:border-l-0"
                    } lg:px-3.5 xl:px-4 lg:first:pl-0 lg:last:pr-0`}
                  >
                    <div className="space-y-4">
                      <div className="text-[13.5px] xl:text-[14px] font-bold text-[#141413] flex items-baseline min-h-[40px] xl:min-h-[24px]">
                        <span className={`${card.accentClass} text-[12.5px] font-bold mr-1.5 shrink-0`}>
                          {card.index}
                        </span>
                        <span className="leading-snug">{card.title}</span>
                      </div>

                      <div className="space-y-1.5">
                        <div className="min-h-[34px] flex items-end">
                          <span
                            className={`font-bold leading-none tracking-tight ${
                              card.headlineSizeClass
                                ? `${card.headlineSizeClass} xl:whitespace-nowrap`
                                : "text-[24px] xl:text-[26px] whitespace-nowrap"
                            } ${card.accentClass}`}
                          >
                            {card.headline}
                          </span>
                        </div>
                        <div className="text-[12px] xl:text-[12.5px] text-[#52504c] leading-snug min-h-[34px]">
                          {card.headlineLabel}
                        </div>
                      </div>

                      <div className="border-t border-[#eeebe4] pt-3 space-y-2.5">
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

                    <p className="text-[12.5px] text-[#52504c] leading-[1.58] pt-1">
                      {highlightNumbers(card.note)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 季度质检差错金额与差错率趋势 */}
            <MonthlyQualityTrendChart />
          </section>
        }
        includeNextFocus={false}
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
    </div>
  );
};

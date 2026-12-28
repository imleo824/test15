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
    "过去依赖[[人工逐笔审核]]并混用外包与远程，尺度难统一、差错率偏高，且存在信息泄露隐患。",
  points: [
    {
      label: "依赖人海逐笔审核",
      text: "大部分订单均靠人工逐笔核验，外包和远程差错率达 [[1.831%]]，且存在[[信息泄露风险]]。",
    },
    {
      label: "依赖经验、难复用",
      text: "依赖个人经验和口头规则，[[判断标准因人而异]]，经验难固化复用。",
    },
    {
      label: "数据不结构化",
      text: "数据分散在各场馆与三方后台，口径不一且[[缺乏结构化标准]]，无法直接入模。",
    },
    {
      label: "系统基础较差",
      text: "自动化策略与线上流转能力缺失，上标、派单等环节仍依赖[[群聊和表格]]。",
    },
  ],
};

const cloudShieldStrategies: ConciseStageBlock = {
  summary:
    "转向[[系统主导]]，统一数据口径、线上化流程并用规则替代个人经验，实现[[低风险直出、高风险人工复核]]。",
  points: [],
};

const cloudShieldOutcomes: ConciseStageBlock = {
  summary:
    "年内提报需求【待补充】个、上线【待补充】个；会员云盾于 Q4 [[正式投用]]，[[人效、时长、质量、资产与灵活度]]五项能力均有突破。",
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
  rows: OutcomeScorecardRow[];
  note: string;
}

const outcomeScorecards: OutcomeScorecard[] = [
  {
    index: "01",
    title: "人效（人均承载提升）",
    accentClass: "text-[#1a365d]",
    headline: PER_CAPITA_ORDERS.pct,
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
    title: "时长（客户体验提升）",
    accentClass: "text-[#1a365d]",
    headline: "-96.9%",
    rows: [
      { label: "优质单耗时", delta: "-7.75 分", value: "8.00 分 → 0.25 分" },
      { label: "折合秒数", delta: "自动放行", value: "480 秒 → 15 秒" },
    ],
    note: "低风险单由系统自动校验放行，省去[[人工排队与核验耗时]]。",
  },
  {
    index: "03",
    title: "质量（差错整体下降）",
    accentClass: "text-[#1a365d]",
    headline: QUALITY_METRICS.ratePct,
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
    headline: "全面线上化",
    headlineSizeClass: "text-[22px] xl:text-[24px]",
    rows: [
      { label: "流程改造", delta: "线上流转", value: "6 环节全线上" },
      {
        label: "规则参数",
        delta: `+162.3% · ${ASSETS.rulesQ1 + ASSETS.paramsQ1} → ${ASSETS.rulesQ4 + ASSETS.paramsQ4}`,
        value: `${ASSETS.rulesQ4} 条规则 · ${ASSETS.paramsQ4} 项参数`,
      },
    ],
    note: "流程线上运行并按周校准，将经验固化为[[可复用规则与参数]]。",
  },
  {
    index: "05",
    title: "灵活（后台动态调参）",
    accentClass: "text-[#141413]",
    headline: "实时生效",
    headlineSizeClass: "text-[22px] xl:text-[24px]",
    rows: [
      { label: "风控尺度", delta: "动态可调", value: "适配不同阶段目标" },
      { label: "出单比例", delta: "参数切换", value: "调整后实时生效" },
    ],
    note: "风控目标调整仅需[[后台调参]]，无需停线改码即可实时切换。",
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
                    className={`py-5 sm:py-6 flex flex-col gap-3.5 min-w-0 ${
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

                      <div className="min-h-[34px] flex items-baseline">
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

                    <p className="flex-1 border-t border-[#eeebe4] pt-2.5 text-[12.5px] text-[#52504c] leading-[1.58]">
                      {highlightNumbers(card.note)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 季度差错金额与差错率趋势 */}
            <MonthlyQualityTrendChart />
          </section>
        }
        includeNextFocus={false}
      />

      {/* 2.1 会员云盾：审核流程 */}
      <CloudShieldTopLevelFramework />

      {/* 2.2 会员云盾：人工初审 */}
      <CloudShieldCoverageMatrix />

      {/* 2.3 会员云盾：系统派单 */}
      <CloudShieldDispatchStrategy />

      {/* 2.4 会员云盾：人工审核 */}
      <AuditOverviewSection />

      {/* 2.5 会员云盾：人工复审 */}
      <CloudShieldReviewStrategy />

      {/* 2.6 会员云盾：专项升级 */}
      <SpecialProjectsSection />
    </div>
  );
};

import React from "react";
import { highlightNumbers } from "./utils";
import { SmartDispatchOrderStructure } from "./SmartDispatchOrderStructure";
import { MonthlyQualityTrendChart } from "./MonthlyQualityTrendChart";
import { SystemAuditMonthlyTrendChart } from "./SystemAuditMonthlyTrendChart";
import { QuarterlyTrendChart, QuarterlyTrendConfig } from "./QuarterlyTrendChart";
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
  OutcomeMetricRow,
  METRIC_SUBGRID_CLASS,
  METRIC_OUTER_GRID_CLASS,
} from "./ChapterStructuredIntro";

const cloudShieldProblems: ConciseStageBlock = {
  summary:
    "过往风控审核不成体系、少有机制沉淀，长期停留在单点补漏与事后灭火——依赖人工，甚至外包，导致[[标准不一、差错偏高]]。",
  points: [
    {
      label: "人治与低质混审",
      text: "常规与高危订单混杂由人工逐笔核查，外包与远程审核差错率高（[[1.910%]]）且存在泄密隐患。",
    },
    {
      label: "单点打补丁、难沉淀",
      text: "依赖个人经验与数十条线下口头规则、单点应对而非系统沉淀，[[不同人员与场馆审核尺度波动大]]。",
    },
    {
      label: "事后灭火、缺专项防线",
      text: "缺少放款前复审及体育、跨站团伙、代理刷负等成体系识别工具，[[风险往往出险后才被动追责]]。",
    },
  ],
};

const cloudShieldStrategies: ConciseStageBlock = {
  summary:
    "上线「云盾」风控体系，围绕[[「流程 + 策略」双维度重构]]，推动系统接管常规审批与高危识别，显著压降人工依赖。",
  points: [
    {
      label: "流程线上串联",
      text: "[[先补齐底层数据断点]]，再打通「上标 → 算分 → 派单 → 复审 → 违规 → 复盘」线上自动流转。",
    },
    {
      label: "策略替代经验",
      text: "上线 [[8 类游戏 × 16 维]]风控矩阵与五维即时派单，[[低风险秒级直出]]，高危与异常单集中复审止损。",
    },
    {
      label: "专项模型固化",
      text: "将体育先 C 后 B 与双轨团伙识别模型固化入引擎，每周抽样复盘调优。",
    },
  ],
};

const cloudShieldOutcomes: ConciseStageBlock = {
  summary:
    "搭好可复用的「云盾」风控体系并持续补齐短板，年内累计提报需求【待补充】个、上线【待补充】个，同步兑现[[人效、时效与质量]]三项阶段性改善。",
  points: [
    {
      label: "核心资产",
      text: "沉淀 [[52 项]]系统规则、[[108 项]]风控特征及六步线上流程，固化放款前复审（Q4 挽损率 [[18.6%]]）与体育先 C 后 B、全网团伙双轨模型（Q4 团伙拦截约 [[3,920 万]]、误伤 [[<0.08%]]）。",
    },
    {
      label: "阶段成果",
      text: "系统直出升至 [[65.0%]] 并清退全部外包后，人力成本、审批时效与差错率同步改善，实现[[「减人不降质、放量不放水」]]。",
    },
  ],
};

interface CoreBenefitItem {
  target: string;
  before: string;
  after: string;
  delta: string;
  change: string;
  accentChange?: boolean;
  milestoneMode?: boolean;
}

interface CoreBenefitDimension {
  index: string;
  title: string;
  items: CoreBenefitItem[];
  quarterlyTrend: QuarterlyTrendConfig;
}

const coreBenefitDimensions: CoreBenefitDimension[] = [
  {
    index: "01",
    title: "人效与成本",
    items: [
      {
        target: "系统出单",
        before: "50.4%",
        after: "65.0%",
        delta: "+14.6pp",
        change: "+29.0%",
        accentChange: true,
      },
      {
        target: "外包审单",
        before: "9.7%",
        after: "0%",
        delta: "-9.7pp",
        change: "-100%",
        accentChange: true,
      },
      {
        target: "总部人工",
        before: "40.0%",
        after: "35.0%",
        delta: "-5.0pp",
        change: "-12.5%",
        accentChange: false,
      },
    ],
    quarterlyTrend: {
      unit: "%",
      chartType: "barLine",
      seriesLabels: ["外包审单占比", "系统直出占比"],
      yDomain: [0, 34],
      secondaryYDomain: [24, 78],
      data: [
        { quarter: "8月", value: 11.9, displayValue: "11.9%", secondaryValue: 48.4, secondaryDisplayValue: "48.4%" },
        { quarter: "9月切入", value: 7.0, displayValue: "7.0%", secondaryValue: 55.8, secondaryDisplayValue: "55.8%" },
        { quarter: "10月", value: 0, displayValue: "0%", secondaryValue: 60.7, secondaryDisplayValue: "60.7%" },
        { quarter: "11月", value: 0, displayValue: "0%", secondaryValue: 63.4, secondaryDisplayValue: "63.4%" },
        { quarter: "12月", value: 0, displayValue: "0%", secondaryValue: 65.0, secondaryDisplayValue: "65.0%" },
      ],
    },
  },
  {
    index: "02",
    title: "审批时效",
    items: [
      {
        target: "全盘均长",
        before: "4.13分",
        after: "2.96分",
        delta: "-1.17分",
        change: "-28.2%",
        accentChange: true,
      },
      {
        target: "优质单65%",
        before: "8.00分",
        after: "0.25分",
        delta: "-7.75分",
        change: "-96.9%",
        accentChange: true,
      },
      {
        target: "风险单35%",
        before: "混杂排查",
        after: "10分内",
        delta: "精准审结",
        change: "专审提质",
        accentChange: false,
        milestoneMode: true,
      },
    ],
    quarterlyTrend: {
      unit: "分钟",
      chartType: "bar",
      seriesLabel: "全盘单均时长（分）",
      yDomain: [0, 5.2],
      data: [
        { quarter: "26 Q1", value: 4.16, displayValue: "4.16分" },
        { quarter: "26 Q2", value: 4.05, displayValue: "4.05分" },
        { quarter: "26 Q3", value: 4.07, displayValue: "4.07分" },
        { quarter: "26 Q4", value: 2.96, displayValue: "2.96分" },
      ],
    },
  },
  {
    index: "03",
    title: "审核质量",
    items: [
      {
        target: "系统自比",
        before: "0.141%",
        after: "0.072%",
        delta: "-0.069pp",
        change: "-48.9%",
        accentChange: true,
      },
      {
        target: "对比外包",
        before: "1.910%",
        after: "0.072%",
        delta: "-1.838pp",
        change: "26.5倍",
        accentChange: true,
      },
      {
        target: "对比总部",
        before: "0.840%",
        after: "0.072%",
        delta: "-0.768pp",
        change: "11.7倍",
        accentChange: true,
      },
    ],
    quarterlyTrend: {
      unit: "万元 / %",
      chartType: "barLine",
      seriesLabels: ["系统错误金额", "系统差错率"],
      yDomain: [0, 660],
      secondaryYDomain: [-0.18, 0.25],
      data: [
        { quarter: "26 Q1", value: 309.0, displayValue: "309.0万", secondaryValue: 0.217, secondaryDisplayValue: "0.217%" },
        { quarter: "26 Q2", value: 271.7, displayValue: "271.7万", secondaryValue: 0.103, secondaryDisplayValue: "0.103%" },
        { quarter: "26 Q3", value: 185.7, displayValue: "185.7万", secondaryValue: 0.102, secondaryDisplayValue: "0.102%" },
        { quarter: "26 Q4", value: 165.4, displayValue: "165.4万", secondaryValue: 0.072, secondaryDisplayValue: "0.072%" },
      ],
    },
  },
];

export const SystemAuditEvolutionSection: React.FC = () => {
  return (
    <div id="section-system-audit-evolution" className="report-chapter-content">
      {/* 2.0 章节开头结构：01 面临问题 ➔ 02 解决策略 ➔ 03 阶段成果 ➔ 04 详细说明 */}
      <ChapterStructuredIntro
        sectionIdPrefix="2.0"
        problems={cloudShieldProblems}
        strategies={cloudShieldStrategies}
        outcomes={cloudShieldOutcomes}
        outcomeChildren={
          <section id="section-2.0-outcomes-proof" className="scroll-mt-18 report-module-stack">
            {/* 参照 0.2 全年：核心指标完成情况结构 —— 左数右图对照 */}
            <div className="bg-[#faf9f6]">
              <div
                className={`hidden lg:grid ${METRIC_OUTER_GRID_CLASS} px-4 sm:px-6 py-3.5 bg-[#efece4] border-b border-b-[#d9d2c5] text-[14.5px] font-semibold text-[#423e3a] items-center`}
              >
                <div className={`grid ${METRIC_SUBGRID_CLASS} items-center`}>
                  <div>指标</div>
                  <div className="text-right">过去</div>
                  <div className="text-right">现在</div>
                  <div className="text-right">变化</div>
                  <div className="text-right">幅度</div>
                </div>
                <div className="lg:pl-6 xl:pl-7">走势</div>
              </div>

              <div className="divide-y divide-[#d9d2c5]">
                {coreBenefitDimensions.map((dim, idx) => (
                  <div
                    key={dim.index}
                    className={`py-5 lg:py-6 px-4 sm:px-6 grid grid-cols-1 ${METRIC_OUTER_GRID_CLASS} gap-y-4 items-start ${
                      idx % 2 === 1 ? "bg-[#efece4]/60" : ""
                    }`}
                  >
                    <div>
                      <div className="text-[17.5px] xl:text-[19px] font-bold text-[#141413] tracking-tight leading-none mb-4.5 flex items-baseline">
                        <span className="text-[#1b3b82] font-bold text-[14px] mr-2 tabular-nums">
                          {dim.index}
                        </span>
                        <span>{dim.title}</span>
                      </div>
                      {dim.items.map((item, itemIdx) => (
                        <OutcomeMetricRow
                          key={`${dim.index}-${item.target}`}
                          item={item}
                          isSecondary={itemIdx > 0}
                        />
                      ))}
                    </div>

                    <div className="min-w-0 pt-3.5 lg:pt-0 lg:pl-6 xl:pl-7">
                      <QuarterlyTrendChart
                        config={dim.quarterlyTrend}
                        heightClass="h-[164px] sm:h-[172px]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[14px] text-[#423e3a] leading-relaxed tabular-nums">
              {highlightNumbers(
                "口径说明：人效与成本以 1–8 月均值（50.4% / 9.7% / 40.0%，含 1 位小数舍入）对比 12 月稳态（65.0% / 0% / 35.0%；外包清退 133 人约省 150 万/月，人工手审单量月减约 25 万笔约省 100 万/月）；时效以年初基线对比 26 Q4；质量以系统前期基线（0.141%）、外包均值（1.910%）与总部历史均值（0.840%）对比 26 Q4 系统差错率（0.072%）。"
              )}
            </p>

            {/* 审单主体结构演进、系统出单与月度质检趋势、季度质检金额拆解 */}
            <div className="flex flex-col gap-12 pt-4">
              <SmartDispatchOrderStructure />
              <SystemAuditMonthlyTrendChart />
              <MonthlyQualityTrendChart />
            </div>
          </section>
        }
        detailSummary="跑通「云盾」风控体系：以下先展示[[「审核流转 ➔ 策略规则 ➔ 数据治理层」]]三层逻辑全景，再按 2.1–2.6 分节展开细节。"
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
        summary="针对云盾现存的「系统盲区、人工约束、共性规则」[[6 项]]短板，下阶段在 4.3 集中收口清零，持续突破系统覆盖与人工审单精度上限。"
      >
        <CloudShieldAuditChallenges />
      </ChapterNextFocusSection>
    </div>
  );
};

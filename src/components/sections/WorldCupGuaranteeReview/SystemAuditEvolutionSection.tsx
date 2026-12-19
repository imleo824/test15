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
    "过往风控审核不成体系、少有机制沉淀，长期停留在单点补漏与事后被动处置——依赖人工甚至外包，导致[[标准不一、差错偏高]]。",
  points: [
    {
      label: "人治与低质混审",
      text: "常规与高危订单混杂由人工逐笔核查，外包与远程审核差错率高（[[1.861%]]）且存在泄密隐患。",
    },
    {
      label: "单点补漏、难沉淀",
      text: "依赖个人经验与数十条线下口头规则、单点应对而非系统沉淀，[[不同人员与场馆审核尺度波动大]]。",
    },
    {
      label: "被动追责、缺专项防线",
      text: "缺少放款前复审及体育、跨站团伙、代理刷负等成体系识别工具，[[风险往往出险后才被动追责]]。",
    },
  ],
};

const cloudShieldStrategies: ConciseStageBlock = {
  summary:
    "围绕[[「流程 + 策略」双维度重构]]，推动系统接管常规审批与高危识别，压降人工依赖（人工审单较峰值 [[-46.9%]]）。",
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
      text: "将体育[[先 C 后 B]]与[[双轨团伙识别]]模型固化入风控引擎，并每周抽检 [[500+]] 样本持续调优迭代。",
    },
  ],
};

const cloudShieldOutcomes: ConciseStageBlock = {
  summary:
    "建成可复用的「云盾」风控体系并持续补齐短板，年内累计提报需求【待补充】个、上线【待补充】个，同步兑现[[人效、时效与质量]]三项阶段性改善。",
  points: [
    {
      label: "核心资产沉淀",
      text: "固化 [[52 项]]规则、[[108 项]]特征及六步流程，建成放款前复审（挽损率 [[18.6%]]）与体育/团伙双轨模型（Q4 拦截约 [[3,920 万]]）。",
    },
    {
      label: "运营模式跃迁",
      text: "系统直出升至 [[65.0%]] 并清退全部外包后，人工队列专审 [[35%]] 高危单，稳定实现[[「减员提质、扩量不降标」]]（量化对比见下表）。",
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
        before: "47.6%",
        after: "65.0%",
        delta: "+17.4pp",
        change: "+36.6%",
        accentChange: true,
      },
      {
        target: "外包审单",
        before: "10.3%",
        after: "0%",
        delta: "-10.3pp",
        change: "-100%",
        accentChange: true,
      },
      {
        target: "总部人工",
        before: "42.1%",
        after: "35.0%",
        delta: "-7.1pp",
        change: "-16.9%",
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
        { quarter: "8月", value: 12.8, displayValue: "12.8%", secondaryValue: 44.6, secondaryDisplayValue: "44.6%" },
        { quarter: "9月切入", value: 7.0, displayValue: "7.0%", secondaryValue: 55.6, secondaryDisplayValue: "55.6%" },
        { quarter: "10月", value: 0, displayValue: "0%", secondaryValue: 60.0, secondaryDisplayValue: "60.0%" },
        { quarter: "11月", value: 0, displayValue: "0%", secondaryValue: 64.1, secondaryDisplayValue: "64.1%" },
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
        before: "0.146%",
        after: "0.072%",
        delta: "-0.074pp",
        change: "-50.7%",
        accentChange: true,
      },
      {
        target: "对比外包",
        before: "1.861%",
        after: "0.072%",
        delta: "-1.789pp",
        change: "-96.1%",
        accentChange: true,
      },
      {
        target: "对比总部",
        before: "0.808%",
        after: "0.072%",
        delta: "-0.736pp",
        change: "-91.1%",
        accentChange: true,
      },
    ],
    quarterlyTrend: {
      unit: "万元 / %",
      chartType: "barLine",
      seriesLabels: ["系统差错金额", "系统差错率"],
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
                className={`hidden lg:grid ${METRIC_OUTER_GRID_CLASS} px-4 sm:px-6 py-3.5 bg-[#efece4] text-[14.5px] font-semibold text-[#423e3a] items-center`}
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

              <div className="divide-y divide-[#e5dfd4]">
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

            <p className="report-no-underline text-[14px] text-[#423e3a] leading-relaxed tabular-nums">
              {highlightNumbers(
                "口径说明：人效与成本以 1–8 月加权均值（47.6% / 10.3% / 42.1%，总部含远程，含 1 位小数舍入）对比 12 月稳态（65.0% / 0% / 35.0%；外包清退 133 人约省 150 万/月，人工手审单量月减约 25 万笔约省 100 万/月）；时效以年初基线对比 26 Q4；质量以系统 1–8 月加权基线（0.146%）、外包 1–9 月加权均值（1.861%）与总部 1–9 月历史加权均值（0.808%）对比 26 Q4 系统差错率（0.072%，仅约为外包的 1/26、总部的 1/11）。"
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
        detailSummary="从流程串联、策略判定与数据治理拆解「云盾」运转逻辑：先看[[三层逻辑架构]]，再按 2.1–2.6 展开各环节明细。"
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

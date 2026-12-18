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
    "长期高度依赖人工审核（并存在外包、远程等高危低质群体），导致审核能力参差不齐、执行标准不一，且伴随违规操作、差错偏高与时效滞后风险。",
  points: [
    {
      label: "人治与低质混审",
      text: "常规与高危订单混杂由人工逐笔核查，外包与远程审核差错率高（1.910%）且存在泄密隐患。",
    },
    {
      label: "标准不一、体验割裂",
      text: "依赖人工经验与数十条线下口头规则，不同人员与场馆审核尺度波动大，误拦与漏放并存。",
    },
    {
      label: "滞后追责、缺专项工具",
      text: "缺少放款前复审止损及体育、跨站团伙、代理刷负等系统化识别能力，出险后追责被动。",
    },
  ],
};

const cloudShieldStrategies: ConciseStageBlock = {
  summary:
    "启用先进的风控框架「云盾」，围绕「流程 + 策略」双维度全面重构，推动系统接管常规审批与高危识别，实现系统取代人工。",
  points: [
    {
      label: "流程重构闭环",
      text: "先补齐底层数据断点，再打通「上标 → 算分 → 派单 → 复审 → 违规 → 复盘」全线上自动化闭环。",
    },
    {
      label: "策略替代经验",
      text: "上线 8 场馆 × 16 维风险矩阵与五维即时派单，低风险秒级直出，高危与异常单集中复审止损。",
    },
    {
      label: "专项模型收编",
      text: "将体育先 C 后 B 与双轨团伙识别模型固化入引擎，每周抽样复盘调优。",
    },
  ],
};

const cloudShieldOutcomes: ConciseStageBlock = {
  summary:
    "建成可长期复用的「云盾体系」及安全风控机制核心资产，并阶段性兑现人效、时效与质量改善。",
  points: [
    {
      label: "核心资产",
      text: "建成可长期复用的「云盾体系与安全机制」：完成底层数据治理、[[52 项]]系统规则、[[108 项]]风控特征及「初审 + 派单 + 复审 + 违规 + 复盘」全线上闭环，并将「违规预警」、放款前「复审环节」（Q4 挽损率 [[18.6%]]）与体育及全网团伙拦截机制（约 [[3,920 万]]、误伤 [[<0.08%]]）一并固化为体系与安全资产；后续围绕该体系持续调优完善即可。",
    },
    {
      label: "阶段成果",
      text: "围绕人效、时效与质量三方面，按「系统 vs 外包 vs 总部人工」分渠道拆账，验证系统直出放量至 [[65.0%]] 并清退外包后，人力成本、审批时效与审核质量同步改善，实现「减人不降质、放量不放水」的真实收益（对照见下表）。",
    },
  ],
};

interface CoreBenefitItem {
  target: string;
  before: string;
  after: string;
  afterNote?: string;
  delta: string;
  change: string;
  changeNote?: string;
  accentChange?: boolean;
}

interface CoreBenefitDimension {
  index: string;
  title: string;
  squeezeTag: string;
  items: CoreBenefitItem[];
  quarterlyTrend: QuarterlyTrendConfig;
}

const coreBenefitDimensions: CoreBenefitDimension[] = [
  {
    index: "01",
    title: "人效与成本",
    squeezeTag: "剥离外包与低效手工单",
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
        afterNote: "清退133人",
        delta: "-9.7pp",
        change: "-100%",
        changeNote: "约省150万/月",
        accentChange: true,
      },
      {
        target: "总部人工",
        before: "40.0%",
        after: "35.0%",
        afterNote: "减25万手单",
        delta: "-5.0pp",
        change: "-12.5%",
        changeNote: "约省100万/月",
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
    squeezeTag: "系统直出替代人工等待",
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
        target: "优质客户",
        before: "约8分",
        after: "15秒内",
        afterNote: "系统直出",
        delta: "占比65%",
        change: "秒级放行",
        accentChange: true,
      },
      {
        target: "风险玩家",
        before: "混杂排查",
        after: "10分内",
        afterNote: "集中复核",
        delta: "占比35%",
        change: "精准审结",
        accentChange: false,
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
    squeezeTag: "消除高差错外包与人工波动",
    items: [
      {
        target: "系统自比",
        before: "0.141%",
        after: "0.072%",
        delta: "-0.069",
        change: "-48.9%",
        changeNote: "质量1.96倍",
        accentChange: true,
      },
      {
        target: "对比外包",
        before: "1.910%",
        after: "0.072%",
        afterNote: "外包清零",
        delta: "-1.838",
        change: "26.5倍",
        changeNote: "质量领先",
        accentChange: true,
      },
      {
        target: "对比总部",
        before: "0.840%",
        after: "0.072%",
        afterNote: "Q4系统",
        delta: "-0.768",
        change: "11.6倍",
        changeNote: "基线对比",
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
          <section id="section-2.0-outcomes-proof" className="scroll-mt-6 report-module-stack">
            {/* 参照 0.2 全年：核心指标完成情况结构 —— 左数右图对照 */}
            <div className="border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6]">
              <div
                className={`hidden lg:grid ${METRIC_OUTER_GRID_CLASS} px-4 sm:px-6 py-3 bg-[#f3f1ec] border-b border-b-[#d6d2c8] text-[12.5px] font-semibold text-[#57534e] items-center`}
              >
                <div className={`grid ${METRIC_SUBGRID_CLASS} items-center`}>
                  <div>指标</div>
                  <div className="text-right">过去</div>
                  <div className="text-right">现在</div>
                  <div className="text-right">变化</div>
                  <div className="text-right">幅度</div>
                </div>
                <div className="lg:border-l lg:border-[#dcd8ce] lg:pl-6 xl:pl-7">走势</div>
              </div>

              <div className="divide-y divide-[#e5e2da]">
                {coreBenefitDimensions.map((dim, idx) => (
                  <div
                    key={dim.index}
                    className={`py-5 lg:py-5.5 px-4 sm:px-6 grid grid-cols-1 ${METRIC_OUTER_GRID_CLASS} gap-y-4 items-start ${
                      idx % 2 === 1 ? "bg-[#f3f1ec]/55" : ""
                    }`}
                  >
                    <div>
                      <div className="text-[16.5px] xl:text-[18px] font-bold text-[#141413] tracking-tight leading-none mb-4.5 flex items-baseline">
                        <span className="text-[#1b3b82] font-bold text-[13.5px] mr-2 tabular-nums">
                          {dim.index}
                        </span>
                        <span>{dim.title}</span>
                        <span className="ml-2.5 text-xs font-medium text-[#57534e]">
                          {dim.squeezeTag}
                        </span>
                      </div>
                      {dim.items.map((item, itemIdx) => (
                        <OutcomeMetricRow
                          key={`${dim.index}-${item.target}`}
                          item={item}
                          isSecondary={itemIdx > 0}
                        />
                      ))}
                    </div>

                    <div className="min-w-0 pt-3.5 border-t border-dashed border-[#dcd8ce] lg:pt-0 lg:border-t-0 lg:border-l lg:border-[#e5e2da] lg:pl-6 xl:pl-7">
                      <QuarterlyTrendChart
                        config={dim.quarterlyTrend}
                        heightClass={
                          dim.quarterlyTrend.chartType === "barLine"
                            ? "h-[164px] sm:h-[172px]"
                            : "h-[150px] sm:h-[158px]"
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 审单主体结构演进、系统出单与月度质检趋势、季度质检金额拆解 */}
            <div className="flex flex-col gap-12 pt-4">
              <SmartDispatchOrderStructure />
              <SystemAuditMonthlyTrendChart />
              <MonthlyQualityTrendChart />
            </div>
          </section>
        }
        detailSummary="从 0 到 1 建成「云盾」风控体系：以下展示「审核流转 ➔ 策略规则 ➔ 数据治理底座」三层逻辑全景。"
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
        summary="针对云盾现存的「系统盲区、人工约束、共性规则」[[6 项]]短板，下阶段将在 4.3 集中清理并联动人机质检走势逐项闭环，持续突破系统覆盖与人工审单精度上限。"
      >
        <CloudShieldAuditChallenges />
      </ChapterNextFocusSection>
    </div>
  );
};

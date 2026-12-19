import React from "react";
import { highlightNumbers, ANNUAL_SUMMARY_NODES } from "./utils";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { QuarterlyTrendChart, QuarterlyTrendConfig } from "./QuarterlyTrendChart";
import {
  OutcomeMetricRow,
  METRIC_SUBGRID_CLASS,
  METRIC_OUTER_GRID_CLASS,
} from "./ChapterStructuredIntro";

interface MetricComparison {
  metricName: string;
  beforeValue: string;
  afterValue: string;
  changeValue: string;
  deltaValue: string;
}

interface DimensionBlock extends MetricComparison {
  index: string;
  title: string;
  secondaryMetric?: MetricComparison;
  quarterlyTrend: QuarterlyTrendConfig;
}

const dimensions: DimensionBlock[] = [
  {
    index: "01",
    title: "人效",
    metricName: "在职人数/人",
    beforeValue: "524",
    afterValue: "356",
    changeValue: "-32.1%",
    deltaValue: "-168",
    secondaryMetric: {
      metricName: "人均单量/单",
      beforeValue: "9,542",
      afterValue: "14,045",
      changeValue: "+47.2%",
      deltaValue: "+4,503",
    },
    quarterlyTrend: {
      unit: "人 / 单",
      chartType: "barLine",
      seriesLabels: ["总在职人数", "人均承载单量"],
      yDomain: [0, 1400],
      yTickFormatter: (v: number) => `${v}人`,
      secondaryYDomain: [-4500, 16000],
      secondaryYTickFormatter: (v: number) => (v === 0 ? "0" : `${(v / 10000).toFixed(1)}万`),
      data: [
        {
          quarter: "26 Q1",
          value: 515,
          displayValue: "515人",
          secondaryValue: 9709,
          secondaryDisplayValue: "9,709单",
        },
        {
          quarter: "26 Q2",
          value: 487,
          displayValue: "487人",
          secondaryValue: 10267,
          secondaryDisplayValue: "10,267单",
        },
        {
          quarter: "26 Q3",
          value: 456,
          displayValue: "456人",
          secondaryValue: 10965,
          secondaryDisplayValue: "10,965单",
        },
        {
          quarter: "26 Q4",
          value: 356,
          displayValue: "356人",
          secondaryValue: 14045,
          secondaryDisplayValue: "14,045单",
        },
      ],
    },
  },
  {
    index: "02",
    title: "时效",
    metricName: "单均时长/分",
    beforeValue: "4.13",
    afterValue: "2.96",
    changeValue: "-28.2%",
    deltaValue: "-1.17",
    secondaryMetric: {
      metricName: "人工均长/分",
      beforeValue: "9.43",
      afterValue: "9.97",
      changeValue: "+5.7%",
      deltaValue: "+0.54",
    },
    quarterlyTrend: {
      unit: "分钟",
      chartType: "barLine",
      seriesLabels: ["单均时长", "人工均长"],
      yDomain: [0, 8.8],
      yTickFormatter: (v: number) => `${v.toFixed(1)}`,
      secondaryYDomain: [4.5, 11.2],
      secondaryYTickFormatter: (v: number) => `${v.toFixed(1)}分`,
      data: [
        { quarter: "26 Q1", value: 4.16, displayValue: "4.16分", secondaryValue: 9.43, secondaryDisplayValue: "9.43分" },
        { quarter: "26 Q2", value: 4.05, displayValue: "4.05分", secondaryValue: 8.75, secondaryDisplayValue: "8.75分" },
        { quarter: "26 Q3", value: 4.07, displayValue: "4.07分", secondaryValue: 9.26, secondaryDisplayValue: "9.26分" },
        { quarter: "26 Q4", value: 2.96, displayValue: "2.96分", secondaryValue: 9.97, secondaryDisplayValue: "9.97分" },
      ],
    },
  },
  {
    index: "03",
    title: "质量",
    metricName: "系统差错/%",
    beforeValue: "0.146",
    afterValue: "0.072",
    changeValue: "-50.7%",
    deltaValue: "-0.074",
    secondaryMetric: {
      metricName: "差错金额/万",
      beforeValue: "1,056.7",
      afterValue: "862.5",
      changeValue: "-18.4%",
      deltaValue: "-194.2",
    },
    quarterlyTrend: {
      unit: "万元 / %",
      chartType: "barLine",
      seriesLabels: ["差错金额", "系统差错率"],
      yDomain: [0, 3400],
      yTickFormatter: (v: number) => `${v}万`,
      secondaryYDomain: [-0.17, 0.24],
      secondaryYTickFormatter: (v: number) => `${v.toFixed(2)}%`,
      data: [
        {
          quarter: "26 Q1",
          value: 1056.7,
          displayValue: "1,056.7万",
          secondaryValue: 0.217,
          secondaryDisplayValue: "0.217%",
        },
        {
          quarter: "26 Q2",
          value: 892.8,
          displayValue: "892.8万",
          secondaryValue: 0.103,
          secondaryDisplayValue: "0.103%",
        },
        {
          quarter: "26 Q3",
          value: 1338.0,
          displayValue: "1,338.0万",
          secondaryValue: 0.102,
          secondaryDisplayValue: "0.102%",
        },
        {
          quarter: "26 Q4",
          value: 862.5,
          displayValue: "862.5万",
          secondaryValue: 0.072,
          secondaryDisplayValue: "0.072%",
        },
      ],
    },
  },
  {
    index: "04",
    title: "资产",
    metricName: "系统规则/项",
    beforeValue: "21",
    afterValue: "52",
    changeValue: "+147.6%",
    deltaValue: "+31",
    secondaryMetric: {
      metricName: "风控特征/项",
      beforeValue: "40",
      afterValue: "108",
      changeValue: "+170.0%",
      deltaValue: "+68",
    },
    quarterlyTrend: {
      unit: "项",
      chartType: "barLine",
      seriesLabels: ["系统规则数", "风控特征数"],
      yDomain: [0, 130],
      yTickFormatter: (v: number) => `${v}项`,
      secondaryYDomain: [-140, 130],
      secondaryYTickFormatter: (v: number) => `${v}项`,
      data: [
        { quarter: "26 Q1", value: 21, displayValue: "21项", secondaryValue: 40, secondaryDisplayValue: "40项" },
        { quarter: "26 Q2", value: 33, displayValue: "33项", secondaryValue: 62, secondaryDisplayValue: "62项" },
        { quarter: "26 Q3", value: 46, displayValue: "46项", secondaryValue: 94, secondaryDisplayValue: "94项" },
        { quarter: "26 Q4", value: 52, displayValue: "52项", secondaryValue: 108, secondaryDisplayValue: "108项" },
      ],
    },
  },
];

interface ConceptWhyPoint {
  num: string;
  label: string;
  text: React.ReactNode;
}

interface ConceptShiftItem {
  index: string;
  anchorId: string;
  name: string;
  problemTitle: string;
  whyPoints: ConceptWhyPoint[];
  nowTitle: string;
  nowDesc: string;
}

interface UnifiedCoreDimension {
  title: string;
  desc: string;
}

const phasedOutcomeDimensions: UnifiedCoreDimension[] = [
  { title: "人效", desc: "在职人数 · 人均单量" },
  { title: "时效", desc: "系统秒出 · 全盘时长" },
  { title: "质量", desc: "质检差错率 · 差错额" },
];

const longTermCoreDimensions: UnifiedCoreDimension[] = [
  { title: "资产", desc: "系统规则 · 风控特征 · 严谨流程 · 安全机制与防线框架" },
];

const coreConcepts: ConceptShiftItem[] = [
  {
    index: "01",
    anchorId: "section-0.1-concept-1",
    name: "从唯拦截及时长改为盯全盘质效",
    problemTitle: "只考核拦截金额或硬压人工时长，**口径失真且容易把动作带偏**。",
    whyPoints: [
      {
        num: "01",
        label: "拦截额口径失真",
        text: (
          <>
            <strong className="font-bold text-[#141413]">
              拦截额 = (提款 + 红利) ×{" "}
              <span className="text-[#9a3412]">套利规模↓</span> ×{" "}
              <span className="text-[#0f766e]">风控质量↑</span>
            </strong>
            ，防线越严套利越少，用金额评好坏失真。
          </>
        ),
      },
      {
        num: "02",
        label: "时效看全盘而非压人审",
        text: "时长是全盘整体指标；疑难复杂单不应硬压人工精审，而应靠[[系统秒放拉低全盘均长]]。",
      },
      {
        num: "03",
        label: "激励动作跑偏",
        text: "唯拦截额考核易诱发[[先发后截、轻事前堵漏]]，怠于修补前置漏洞，导致事后拦截越做越大。",
      },
    ],
    nowTitle: "以单笔质效为核心",
    nowDesc:
      "不再唯拦截额与硬压人工时长，用[[质检差错率]]守住审单精度，依靠[[系统秒放]]拉低全盘均长。",
  },
  {
    index: "02",
    anchorId: "section-0.1-concept-2",
    name: "从靠人审改为系统策略审核",
    problemTitle: "高度依赖人力规模与个人经验，**审核标准波动、抗风险弱且成本高企**。",
    whyPoints: [
      {
        num: "01",
        label: "尺度不稳经验易散",
        text: "人工尺度因人而异，[[经验难沉淀且随流动流失]]；团队越大，数据泄密风险越高。",
      },
      {
        num: "02",
        label: "外部风险与停摆成本",
        text: "监管或环境变化导致办公受限时，大团队迁移成本极高、审单易停摆，[[冲击业务连续性]]。",
      },
      {
        num: "03",
        label: "人力成本与管理风险",
        text: "人力属刚性成本且伴随管理与泄密风险，[[无法沉淀为长期复用的组织资产]]。",
      },
    ],
    nowTitle: "以系统策略审核为核心",
    nowDesc:
      "[[先治理底层数据，再运行云盾策略]]：低风险单秒级直出，高危单交人工精审，把研判经验沉淀为系统规则。",
  },
  {
    index: "03",
    anchorId: "section-0.1-concept-3",
    name: "从只管审核安全改为全平台信息安全",
    problemTitle: "**只管审单口远远不够**，过往安全不成体系、缺沉淀，多靠事后被动处置，存在全平台盲区。",
    whyPoints: [
      {
        num: "01",
        label: "责任边界割裂",
        text: "过往防护仅围绕审核内部展开，[[跨体系、跨系统各自为战]]，风险一旦跨越业务边界即成管理盲区。",
      },
      {
        num: "02",
        label: "缺乏系统性治理",
        text: "数据与权限靠约定和零散配置维持，既缺统一脱敏规范，也无[[全链路流转留痕]]，外泄难追溯。",
      },
      {
        num: "03",
        label: "缺事前预防与监督",
        text: "缺少独立的日常合规稽查与[[越权熔断机制]]，发现异常常沦为出险后追责，难以及时止损。",
      },
    ],
    nowTitle: "共建 L0–L3 全平台防线",
    nowDesc:
      "升级为[[源头分权（L0）、信息治理（L1）、流转留痕（L2）与独立监督（L3）]]的系统化防控（详见 3.0）。",
  },
];

const toOutcomeRow = (metric: MetricComparison) => ({
  target: metric.metricName,
  before: metric.beforeValue,
  after: metric.afterValue,
  delta: metric.deltaValue,
  change: metric.changeValue,
  accentChange: true,
});

const renderDimensionRow = (dim: DimensionBlock, idx: number) => (
  <div
    key={dim.index}
    className={`py-5 lg:py-6 px-4 sm:px-6 grid grid-cols-1 ${METRIC_OUTER_GRID_CLASS} gap-y-4 items-start ${
      idx % 2 === 1 ? "bg-[#efece4]/60" : ""
    }`}
  >
    <div>
      <div className="text-[17.5px] xl:text-[19px] font-bold text-[#141413] tracking-tight leading-none mb-4.5 flex items-baseline">
        <span className="text-[#1b3b82] font-bold text-[14px] mr-2 tabular-nums">{dim.index}</span>
        <span>{dim.title}</span>
      </div>
      <OutcomeMetricRow item={toOutcomeRow(dim)} beforeLabel="年初" afterLabel="年末(Q4)" />
      {dim.secondaryMetric && (
        <OutcomeMetricRow
          item={toOutcomeRow(dim.secondaryMetric)}
          isSecondary
          beforeLabel="年初"
          afterLabel="年末(Q4)"
        />
      )}
      {dim.index === "04" && (
        <div className="pt-3.5 mt-3.5 border-t border-[#e5dfd4] flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3.5 xl:gap-4.5">
          <div className="sm:w-[124px] xl:w-[132px] shrink-0 text-[14.5px] font-semibold text-[#423e3a] whitespace-nowrap">
            安全框架
          </div>
          <div className="text-[15px] font-medium text-[#292524] leading-relaxed">
            {highlightNumbers("全平台 **L0–L3 四层安全防线**已构建主干（L2/L3 常态运行，L0/L1 按计划收口）。")}
          </div>
        </div>
      )}
    </div>

    <div className="min-w-0 pt-3.5 lg:pt-0 lg:pl-6 xl:pl-7">
      <QuarterlyTrendChart
        config={dim.quarterlyTrend}
        heightClass={dim.quarterlyTrend.chartType === "barLine" ? "h-[146px] sm:h-[152px]" : "h-[130px] sm:h-[136px]"}
      />
    </div>
  </div>
);

export const AnnualSummarySection: React.FC = () => {
  return (
    <div id="section-annual-summary" className="report-chapter-content">
      {/* 0.1 年初思路与规划：无断缝四栏对比矩阵，极简细分隔线与底色区块保证对齐与呼吸感 */}
      <div
        id="section-0.1"
        className="report-module-stack scroll-mt-18"
      >
        <ReportSectionHeader
          title="0.1 年初：推动三个理念变化"
          rightContent={<SectionTrail nodes={ANNUAL_SUMMARY_NODES} currentIndex={0} />}
        />

        <div className="report-thesis-rule space-y-1.5">
          <p className="text-[16.5px] sm:text-[17.5px] text-[#141413] leading-relaxed font-semibold">
            理念不变，越做越错。
          </p>
          <p className="text-[16px] sm:text-[16.5px] text-[#292524] leading-[1.75] font-normal">
            {highlightNumbers(
              "核心目标是在[[极低风险]]前提下，以[[最少人力、极低差错、较短时效]]完成审核；围绕这一目标，年内推进质效考核改革、系统策略接管与全平台安全管控，实现风控模式由「人力规模驱动」转向[[「系统主导、人工精审、全平台控险」]]。"
            )}
          </p>
        </div>

        {/* 桌面端：四栏对比矩阵（去重外框与粗顶线，以浅纸色与极细分隔保持齐平对齐） */}
        <div className="hidden lg:grid lg:grid-cols-[100px_repeat(3,minmax(0,1fr))] xl:grid-cols-[112px_repeat(3,minmax(0,1fr))] bg-[#faf9f6]">
          {/* Row 1: 表头带（暖纸底色通栏，底色自然区分行带，无需粗边框） */}
          <div className="col-start-1 row-start-1 bg-[#efece4] px-4 py-4.5 flex items-center">
            <span className="text-[14.5px] font-semibold text-[#423e3a]">维度</span>
          </div>

          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            return (
              <div
                key={`head-${concept.index}`}
                id={concept.anchorId}
                className={`${colPos} row-start-1 bg-[#efece4] border-l border-l-[#faf9f6] px-5 xl:px-6 py-4.5 flex flex-col justify-center scroll-mt-18`}
              >
                <span className="text-[14px] font-bold tracking-[0.06em] text-[#1b3b82] tabular-nums">
                  理念 {concept.index}
                </span>
                <h4 className="font-display text-[18.5px] xl:text-[20px] font-bold text-[#141413] leading-[1.35] mt-1">
                  {concept.name}
                </h4>
              </div>
            );
          })}

          {/* Row 2–5: 为什么变（核心问题 + 01 / 02 / 03 三点严格横向齐平） */}
          <div className="col-start-1 row-start-2 row-span-4 px-4 py-5 flex items-start">
            <span className="text-[15px] font-bold text-[#141413] leading-snug">
              为什么变
            </span>
          </div>

          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            const pointRowClasses = ["row-start-3", "row-start-4", "row-start-5"] as const;

            return (
              <React.Fragment key={`why-${concept.index}`}>
                <div
                  className={`${colPos} row-start-2 border-l border-l-[#e5dfd4] px-5 xl:px-6 pt-5 pb-3.5 flex items-start`}
                >
                  <div className="text-[16px] xl:text-[16.5px] font-semibold text-[#141413] leading-[1.54]">
                    {highlightNumbers(concept.problemTitle)}
                  </div>
                </div>

                {concept.whyPoints.map((pt, pIdx) => {
                  const isFirst = pIdx === 0;
                  const isLast = pIdx === concept.whyPoints.length - 1;
                  return (
                    <div
                      key={`${concept.index}-${pt.label}`}
                      className={`${colPos} ${pointRowClasses[pIdx]} border-l border-l-[#e5dfd4] ${
                        isFirst ? "border-t border-t-[#e5dfd4] pt-3.5" : "pt-2.5"
                      } ${isLast ? "pb-5" : "pb-3"} px-5 xl:px-6 flex flex-col justify-start text-[15px] leading-[1.7] tabular-nums`}
                    >
                      <div className="font-bold text-[#141413] mb-0.5">
                        <span className="text-[#4f4a45] mr-1.5 tabular-nums">{pt.num}</span>
                        {pt.label}
                      </div>
                      <p className="text-[#292524]">
                        {typeof pt.text === "string" ? highlightNumbers(pt.text) : pt.text}
                      </p>
                    </div>
                  );
                })}
              </React.Fragment>
            );
          })}

          {/* Row 6: 现在做法 */}
          <div className="col-start-1 row-start-6 border-t border-t-[#e5dfd4] px-4 py-5 flex items-start">
            <span className="text-[15.5px] font-bold text-[#141413] leading-snug">
              现在做法
            </span>
          </div>

          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            return (
              <div
                key={`now-${concept.index}`}
                className={`${colPos} row-start-6 border-t border-t-[#e5dfd4] border-l border-l-[#e5dfd4] px-5 xl:px-6 py-5 flex flex-col gap-1.5`}
              >
                <div className="text-[16px] font-bold text-[#1b3b82] leading-snug">
                  {concept.nowTitle}
                </div>
                <p className="text-[15px] xl:text-[15.5px] text-[#292524] leading-[1.7]">
                  {highlightNumbers(concept.nowDesc)}
                </p>
              </div>
            );
          })}

          {/* Row 7: 核心指标（跨三列合并为统一一行，暖纸底色自然收口） */}
          <div className="col-start-1 row-start-7 bg-[#efece4] px-4 py-5 flex items-start">
            <span className="text-[15.5px] font-bold text-[#141413] leading-snug">
              核心指标
            </span>
          </div>

          <div className="col-start-2 col-span-3 row-start-7 bg-[#efece4] border-l border-l-[#faf9f6] px-5 xl:px-6 py-5">
            <div className="grid grid-cols-5">
              <div className="col-span-3 pr-5 border-r border-[#e5dfd4]">
                <div className="text-[14px] font-bold tracking-[0.04em] text-[#423e3a]">
                  阶段成果
                </div>
                <div className="mt-2 grid grid-cols-3 gap-4">
                  {phasedOutcomeDimensions.map((dim) => (
                    <div key={dim.title} className="min-w-0">
                      <div className="text-[17px] font-bold text-[#141413] leading-snug">
                        {dim.title}
                      </div>
                      <div className="text-[14.5px] text-[#423e3a] mt-0.5 leading-snug">
                        {dim.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-2 pl-5">
                <div className="text-[14px] font-bold tracking-[0.04em] text-[#1b3b82]">
                  长期核心
                </div>
                <div className="mt-2 grid grid-cols-1 gap-4">
                  {longTermCoreDimensions.map((dim) => (
                    <div key={dim.title} className="min-w-0">
                      <div className="text-[17px] font-bold text-[#1b3b82] leading-snug">
                        {dim.title}
                      </div>
                      <div className="text-[14.5px] text-[#423e3a] mt-0.5 leading-snug">
                        {dim.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 移动端 / 平板端：统一暖纸卡片视觉（去边框、提字号） */}
        <div className="lg:hidden space-y-5 pt-1">
          {coreConcepts.map((concept) => (
            <div
              key={`mobile-${concept.index}`}
              className="bg-[#efece4] p-5 sm:p-6 space-y-4"
            >
              <div className="pb-1">
                <span className="text-[14px] font-bold tracking-[0.06em] text-[#1b3b82] tabular-nums block">
                  理念 {concept.index}
                </span>
                <h4 className="font-display text-[18.5px] font-bold text-[#141413] leading-snug mt-0.5">
                  {concept.name}
                </h4>
              </div>

              <div className="space-y-3">
                <div className="text-[14px] font-bold text-[#423e3a]">为什么变</div>
                <div className="text-[16px] font-semibold text-[#141413] leading-snug">
                  {highlightNumbers(concept.problemTitle)}
                </div>
                <div className="border-t border-[#e5dfd4] pt-3 space-y-3">
                  {concept.whyPoints.map((pt) => (
                    <div key={pt.label} className="text-[15px] text-[#292524] leading-[1.7]">
                      <div className="font-bold text-[#141413] mb-0.5">
                        <span className="text-[#4f4a45] mr-1.5 tabular-nums">{pt.num}</span>
                        {pt.label}
                      </div>
                      <p className="text-[#292524]">
                        {typeof pt.text === "string" ? highlightNumbers(pt.text) : pt.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#e5dfd4] pt-3.5 space-y-1.5">
                <div className="text-[14px] font-bold text-[#423e3a]">现在做法</div>
                <div className="text-[16px] font-bold text-[#1b3b82]">{concept.nowTitle}</div>
                <p className="text-[15px] text-[#292524] leading-[1.7]">
                  {highlightNumbers(concept.nowDesc)}
                </p>
              </div>
            </div>
          ))}

          {/* 移动端统一核心指标收口 */}
          <div className="bg-[#efece4] p-5 sm:p-6 space-y-3.5">
            <div className="text-[14.5px] font-bold text-[#423e3a]">核心指标</div>

            <div className="pt-1 grid grid-cols-1 sm:grid-cols-5 gap-4">
              <div className="sm:col-span-3 space-y-2">
                <div className="text-[14px] font-bold text-[#423e3a]">阶段成果</div>
                <div className="grid grid-cols-3 gap-3">
                  {phasedOutcomeDimensions.map((dim) => (
                    <div key={`m-out-${dim.title}`}>
                      <div className="text-[16px] font-bold text-[#141413]">{dim.title}</div>
                      <div className="text-[14px] text-[#423e3a] mt-0.5 leading-snug">{dim.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2 pt-3 sm:pt-0 sm:pl-4 space-y-2">
                <div className="text-[14px] font-bold text-[#1b3b82]">长期核心</div>
                <div className="grid grid-cols-1 gap-3">
                  {longTermCoreDimensions.map((dim) => (
                    <div key={`m-core-${dim.title}`}>
                      <div className="text-[16px] font-bold text-[#1b3b82]">{dim.title}</div>
                      <div className="text-[14px] text-[#423e3a] mt-0.5 leading-snug">{dim.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 0.2 核心指标完成情况 */}
      <div
        id="section-0.2"
        className="report-module-stack scroll-mt-18"
      >
        <ReportSectionHeader
          title="0.2 全年：核心指标完成情况"
          rightContent={<SectionTrail nodes={ANNUAL_SUMMARY_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule space-y-1.5">
          <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers("沉淀[[52 项]]系统规则、[[108 项]]风控特征与 L0–L3 安全防线，全年同步兑现人效（[[-32.1%]] 人力）、时效（[[-28.2%]] 均长）与系统质量（[[-50.7%]] 差错）三项改善。")}
          </p>
          <p className="text-[15.5px] sm:text-[16px] text-[#423e3a] leading-relaxed font-normal">
            {highlightNumbers("同时须客观看待，虽有持续向好改善，但[[质量仍有提升空间——尤其是人工审核环节差错率仍明显高于系统]]（11 月人工 [[0.764%]] vs 系统 [[0.071%]]，后文 2.0 短板梳理与 4.3 将重点拆解整改）。")}
          </p>
        </div>

        <div className="space-y-3">
          <div className="bg-[#faf9f6]">
            <div
              className={`hidden lg:grid ${METRIC_OUTER_GRID_CLASS} px-4 sm:px-6 py-3.5 bg-[#efece4] text-[14.5px] font-semibold text-[#423e3a] items-center`}
            >
              <div className={`grid ${METRIC_SUBGRID_CLASS} items-center`}>
                <div>指标</div>
                <div className="text-right">年初</div>
                <div className="text-right">年末</div>
                <div className="text-right">变化</div>
                <div className="text-right">幅度</div>
              </div>
              <div className="lg:pl-6 xl:pl-7">走势</div>
            </div>
            <div className="divide-y divide-[#e5dfd4]">
              {dimensions.map((dim, idx) => renderDimensionRow(dim, idx))}
            </div>
          </div>
          <div className="pt-2 border-t border-[#e5dfd4] grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5 text-[14px] text-[#423e3a] leading-relaxed tabular-nums">
            <p className="report-no-underline">
              <strong className="text-[#141413] font-semibold mr-1.5">人数口径</strong>
              2026 年度对比；524 人净减至 356 人（清退外包 133 人与远程 84 人共 217 人，补强场地全职 49 人）。
            </p>
            <p className="report-no-underline">
              <strong className="text-[#141413] font-semibold mr-1.5">人效口径</strong>
              组织全盘折算（月均 500 万总单 ÷ 总在职人数），人工队列专审云盾分流后的 35% 高危疑难单（详见 1.0）。
            </p>
            <p className="report-no-underline">
              <strong className="text-[#141413] font-semibold mr-1.5">时效口径</strong>
              按系统 0.25 分、原人工基准 8.0 分加权测算（直出 50% ➔ 65% 对应 4.13 分 ➔ 2.96 分）；右图同步列示 2.4 人工初审实测均长（9.43 ➔ 9.97 分）。
            </p>
            <p className="report-no-underline">
              <strong className="text-[#141413] font-semibold mr-1.5">质量口径</strong>
              系统差错率年初取 1–8 月加权基线 0.146%（右图分季展示 Q1 0.217% ➔ Q4 0.072% 实测）；差错金额为当季总部与系统质检差错合计金额。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

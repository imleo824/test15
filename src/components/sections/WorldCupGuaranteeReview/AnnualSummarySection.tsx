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
      beforeValue: "9,323",
      afterValue: "13,723",
      changeValue: "+47.2%",
      deltaValue: "+4,400",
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
          secondaryValue: 9486,
          secondaryDisplayValue: "9,486单",
        },
        {
          quarter: "26 Q2",
          value: 487,
          displayValue: "487人",
          secondaryValue: 10032,
          secondaryDisplayValue: "10,032单",
        },
        {
          quarter: "26 Q3",
          value: 456,
          displayValue: "456人",
          secondaryValue: 10714,
          secondaryDisplayValue: "10,714单",
        },
        {
          quarter: "26 Q4",
          value: 356,
          displayValue: "356人",
          secondaryValue: 13723,
          secondaryDisplayValue: "13,723单",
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
    metricName: "差错比例/%",
    beforeValue: "0.146",
    afterValue: "0.070",
    changeValue: "-52.1%",
    deltaValue: "-0.076",
    secondaryMetric: {
      metricName: "差错金额/%",
      beforeValue: "100.0",
      afterValue: "77.7",
      changeValue: "-22.3%",
      deltaValue: "-22.3",
    },
    quarterlyTrend: {
      unit: "%",
      chartType: "barLine",
      seriesLabels: ["差错金额（较Q1）", "差错比例"],
      yDomain: [0, 320],
      yTickFormatter: (v: number) => `${v}%`,
      secondaryYDomain: [-0.17, 0.24],
      secondaryYTickFormatter: (v: number) => `${v.toFixed(2)}%`,
      data: [
        {
          quarter: "26 Q1",
          value: 100.0,
          displayValue: "基线",
          secondaryValue: 0.217,
          secondaryDisplayValue: "0.217%",
        },
        {
          quarter: "26 Q2",
          value: 84.5,
          displayValue: "-15.5%",
          secondaryValue: 0.103,
          secondaryDisplayValue: "0.103%",
        },
        {
          quarter: "26 Q3",
          value: 126.6,
          displayValue: "+26.6%",
          secondaryValue: 0.102,
          secondaryDisplayValue: "0.102%",
        },
        {
          quarter: "26 Q4",
          value: 77.7,
          displayValue: "-22.3%",
          secondaryValue: 0.070,
          secondaryDisplayValue: "0.070%",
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
  { title: "时效", desc: "系统直出 · 全盘时长" },
  { title: "质量", desc: "质检差错率 · 差错额" },
];

const longTermCoreDimensions: UnifiedCoreDimension[] = [
  { title: "资产", desc: "系统规则 · 风控特征 · 严谨流程 · 信息安全" },
];

const coreConcepts: ConceptShiftItem[] = [
  {
    index: "01",
    anchorId: "section-0.1-concept-1",
    name: "从盯拦截耗时，改为看整体质效",
    problemTitle: "仅考核拦截金额或压缩人工时长，**指标失真且易偏离风控目标**。",
    whyPoints: [
      {
        num: "01",
        label: "拦截额不能代表好坏",
        text: (
          <>
            <strong className="font-bold text-[#141413]">
              拦截额=(提款+红利)×<span className="text-[#9a3412]">套利规模↓</span>×
              <span className="text-[#0f766e]">风控质量↑</span>
            </strong>
            <br />
            前两项不可控，质量高时套利会减少，单看拦截额易失真。
          </>
        ),
      },
      {
        num: "02",
        label: "时效要看整体",
        text: "时效是全盘结果；复杂单不宜压缩人工时长，通过[[系统自动放行降低整体均长]]。",
      },
      {
        num: "03",
        label: "考核容易带偏动作",
        text: "唯拦截额易导向[[先放后拦，指标虚高但问题未解决]]。",
      },
    ],
    nowTitle: "看单笔质量和整体时效",
    nowDesc:
      "不再只比拦截额和人工速度：用[[质检差错率]]衡量准确度，用[[系统自动放行]]缩短整体处理时间。",
  },
  {
    index: "02",
    anchorId: "section-0.1-concept-2",
    name: "从依赖人工，转为系统策略为主",
    problemTitle: "过度依赖人数和个人经验，**标准不统一、风险大、成本高**。",
    whyPoints: [
      {
        num: "01",
        label: "标准不稳、经验会走",
        text: "人工判断因人而异，[[人员变动易造成经验流失]]；人员规模越大，信息外泄风险越高。",
      },
      {
        num: "02",
        label: "搬迁和停摆成本高",
        text: "遇环境或政策变化需调整办公时，大团队难快速迁移，[[易影响出款]]。",
      },
      {
        num: "03",
        label: "成本固定、无法复用",
        text: "人力属长期固定支出且伴随管理风险，[[难转化为可复用的系统规则]]。",
      },
    ],
    nowTitle: "系统初筛，人工处理高危",
    nowDesc:
      "[[先完成数据校准，再启用云盾规则审核]]：低风险单由系统直接放行，高危单转交人工复核，将核验经验转为线上规则。",
  },
  {
    index: "03",
    anchorId: "section-0.1-concept-3",
    name: "从管审核，改为看全平台安全",
    problemTitle: "**仅覆盖审核部门存在盲区**，过往安全措施分散且偏重事后处理。",
    whyPoints: [
      {
        num: "01",
        label: "跨部门存在盲区",
        text: "过去管理范围局限于审核部门，[[不同部门和系统各自维护]]，跨边界缺少统筹。",
      },
      {
        num: "02",
        label: "敏感信息分散漏管",
        text: "[[敏感信息分散在各模块]]和独立系统中，标准不一，容易出现遗漏。",
      },
      {
        num: "03",
        label: "缺少日常检查",
        text: "缺少独立的日常巡检和[[越权拦截]]，通常在异常发生后才追责，难以提前发现。",
      },
    ],
    nowTitle: "共建 L0–L3 四层安全防线",
    nowDesc:
      "按[[源头分权（L0）、信息管理（L1）、工单留痕（L2）、独立巡检（L3）]]四层推进。",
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
            {highlightNumbers("全平台 **L0–L3 四层安全防线**框架已建立（L2/L3 已日常运行，L0/L1 按计划推进）。")}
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

        <div className="report-thesis-rule">
          <p className="text-[16px] sm:text-[16.5px] text-[#292524] leading-[1.75] font-normal">
            {highlightNumbers(
              "推进考核、系统与安全改造前，必须先纠偏旧的风控理念；[[理念不对，投入越多、偏差越大]]。"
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
                        isFirst
                          ? "border-t border-t-[#d9d2c5] pt-3.5"
                          : "border-t border-t-[#e5dfd4] pt-3.5"
                      } ${isLast ? "pb-5" : "pb-3.5"} px-5 xl:px-6 flex flex-col justify-start text-[14.5px] xl:text-[15px] leading-[1.68] tabular-nums`}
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

          {/* Row 6: 现在做法（顶线蓝标 + 浅蓝纸底色，与上方问题分析形成清晰转折） */}
          <div className="col-start-1 row-start-6 bg-[#eff2f7] border-t-2 border-t-[#1b3b82] px-4 py-5 flex items-start">
            <span className="text-[15px] font-bold text-[#1b3b82] leading-snug">
              现在做法
            </span>
          </div>

          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            return (
              <div
                key={`now-${concept.index}`}
                className={`${colPos} row-start-6 bg-[#eff2f7] border-t-2 border-t-[#1b3b82] border-l border-l-[#faf9f6] px-5 xl:px-6 py-5 flex flex-col gap-1.5`}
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
            <span className="text-[15px] font-bold text-[#141413] leading-snug">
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
            {highlightNumbers("年内将系统规则增至 [[52 项]]、风控特征增至 [[108 项]]，建立 L0–L3 信息安全框架；在职人数（[[-32.1%]]）、加权单均时长（[[-28.2%]]）及系统口径差错比例（[[-52.1%]]）均较年初下降。")}
          </p>
          <p className="text-[15.5px] sm:text-[16px] text-[#423e3a] leading-relaxed font-normal">
            {highlightNumbers("待改进项：[[人工审核差错率仍明显高于系统]]（11 月实测人工 [[0.764%]] vs 系统 [[0.071%]]；12 月为暂估口径，待月底结束后更新）。")}
          </p>
        </div>

        {/* 一屏总览：年初 → 年末（Q4）哑铃对比带（按各自实测数值等比绘制，先看方向与幅度） */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y lg:divide-y-0 divide-[#d9d2c5] border-y border-[#d9d2c5] bg-[#efece4] tabular-nums">
          {[
            { label: "在职人数", from: "524", to: "356 人", pct: "-32.1%", fromPos: 92, toPos: 62 },
            { label: "人均单量", from: "9,323", to: "13,723", pct: "+47.2%", fromPos: 62, toPos: 92 },
            { label: "单均时长", from: "4.13", to: "2.96 分", pct: "-28.2%", fromPos: 92, toPos: 66 },
            { label: "差错比例", from: "0.146%", to: "0.070%", pct: "-52.1%", fromPos: 92, toPos: 44 },
            { label: "系统规则", from: "21", to: "52 项", pct: "+147.6%", fromPos: 37, toPos: 92 },
            { label: "风控特征", from: "40", to: "108 项", pct: "+170.0%", fromPos: 34, toPos: 92 },
          ].map((k) => {
            const minX = Math.min(k.fromPos, k.toPos);
            const maxX = Math.max(k.fromPos, k.toPos);
            return (
              <div key={k.label} className="px-3.5 py-3.5 flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-1.5">
                  <span className="text-[13px] font-semibold text-[#423e3a]">{k.label}</span>
                  <span className="text-[14.5px] font-bold text-[#1b3b82]">{k.pct}</span>
                </div>
                <div className="text-[13.5px] text-[#4f4a45] whitespace-nowrap">
                  {k.from} → <strong className="text-[#141413] font-bold">{k.to}</strong>
                </div>
                <svg viewBox="0 0 100 10" className="w-full h-2.5 mt-0.5 block" aria-hidden="true">
                  <line x1="0" y1="5" x2="100" y2="5" stroke="#d9d2c5" strokeWidth="1.5" />
                  <line x1={minX} y1="5" x2={maxX} y2="5" stroke="#1b3b82" strokeWidth="2.5" />
                  <circle cx={k.fromPos} cy="5" r="2.6" fill="#efece4" stroke="#6e675e" strokeWidth="1.5" />
                  <circle cx={k.toPos} cy="5" r="3.2" fill="#1b3b82" />
                </svg>
              </div>
            );
          })}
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
              按 1–12 月月均 488.5 万总单 ÷ 总在职人数计算（全年 5,862.6 万单，12 月暂估待月底更新），包含系统分流拉动，反映整体人均承载。
            </p>
            <p className="report-no-underline">
              <strong className="text-[#141413] font-semibold mr-1.5">时效口径</strong>
              按系统 0.25 分、原人工 8.0 分加权计算（直出 50% → 65% 对应 4.13 分 → 2.96 分）；右图同时标出 2.4 人工初审实测均长（9.43 → 9.97 分）。
            </p>
            <p className="report-no-underline">
              <strong className="text-[#141413] font-semibold mr-1.5">质量口径</strong>
              差错比例年初取 1–8 月加权基线 0.146%（右图分季展示 Q1 0.217% → Q4 0.070%，12 月按较 11 月质量提升 10% 暂估）；差错金额以 Q1 合计为基线（100.0%），仅展示相对变化比例。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

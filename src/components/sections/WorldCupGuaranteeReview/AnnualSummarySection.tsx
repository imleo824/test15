import React from "react";
import { highlightNumbers } from "./utils";
import { ReportSectionHeader } from "../../ReportSections";
import { QuarterlyTrendChart, QuarterlyTrendConfig } from "./QuarterlyTrendChart";
import { InterceptionScissorValidation } from "./InterceptionScissorValidation";

interface MetricComparison {
  metricName: string;
  beforeValue: string;
  afterValue: string;
  afterNote?: string;
  changeValue: string;
  changeNote?: string;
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
    metricName: "在职人数",
    beforeValue: "524人",
    afterValue: "288人",
    changeValue: "-45.0%",
    deltaValue: "-236 人",
    secondaryMetric: {
      metricName: "人均单量",
      beforeValue: "9,542单",
      afterValue: "17,361单",
      changeValue: "+81.9%",
      deltaValue: "+7,819 单",
    },
    quarterlyTrend: {
      unit: "人 / 单",
      chartType: "barLine",
      seriesLabels: ["总在职人数", "人均承载单量"],
      yDomain: [0, 1400],
      yTickFormatter: (v: number) => `${v}人`,
      secondaryYDomain: [-4500, 18500],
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
          value: 288,
          displayValue: "288人",
          secondaryValue: 17361,
          secondaryDisplayValue: "17,361单",
        },
      ],
    },
  },
  {
    index: "02",
    title: "时效",
    metricName: "单均时长",
    beforeValue: "4.13分",
    afterValue: "2.96分",
    changeValue: "-28.2%",
    deltaValue: "-1.17 分",
    quarterlyTrend: {
      unit: "分钟",
      chartType: "bar",
      yDomain: [0, 5.2],
      yTickFormatter: (v: number) => `${v.toFixed(1)}`,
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
    title: "质量",
    metricName: "错误比例",
    beforeValue: "0.141%",
    afterValue: "0.072%",
    changeValue: "-48.9%",
    deltaValue: "1.96 倍优",
    secondaryMetric: {
      metricName: "质检金额",
      beforeValue: "1,056.7万",
      afterValue: "294.3万",
      changeValue: "-72.1%",
      deltaValue: "-762.4 万",
    },
    quarterlyTrend: {
      unit: "万元 / %",
      chartType: "barLine",
      seriesLabels: ["质检金额", "错误比例"],
      yDomain: [0, 3400],
      yTickFormatter: (v: number) => `${v}万`,
      secondaryYDomain: [-0.17, 0.225],
      secondaryYTickFormatter: (v: number) => `${v.toFixed(2)}%`,
      data: [
        {
          quarter: "26 Q1",
          value: 1056.7,
          displayValue: "1,056.7万",
          secondaryValue: 0.205,
          secondaryDisplayValue: "0.205%",
        },
        {
          quarter: "26 Q2",
          value: 892.8,
          displayValue: "892.8万",
          secondaryValue: 0.105,
          secondaryDisplayValue: "0.105%",
        },
        {
          quarter: "26 Q3",
          value: 1338.0,
          displayValue: "1,338.0万",
          secondaryValue: 0.09,
          secondaryDisplayValue: "0.090%",
        },
        {
          quarter: "26 Q4",
          value: 294.3,
          displayValue: "294.3万",
          secondaryValue: 0.072,
          secondaryDisplayValue: "0.072%",
        },
      ],
    },
  },
  {
    index: "04",
    title: "资产",
    metricName: "系统规则",
    beforeValue: "21项",
    afterValue: "50+项",
    changeValue: "+138%",
    deltaValue: "+29 项",
    secondaryMetric: {
      metricName: "风控特征",
      beforeValue: "0项",
      afterValue: "100+项",
      changeValue: "体系新建",
      deltaValue: "+100 项",
    },
    quarterlyTrend: {
      unit: "项",
      chartType: "barLine",
      seriesLabels: ["系统规则数", "风控特征数"],
      yDomain: [0, 125],
      yTickFormatter: (v: number) => `${v}项`,
      secondaryYDomain: [-170, 120],
      secondaryYTickFormatter: (v: number) => `${v}项`,
      data: [
        { quarter: "26 Q1", value: 21, displayValue: "21项", secondaryValue: 0, secondaryDisplayValue: "0项" },
        { quarter: "26 Q2", value: null, displayValue: "", secondaryValue: null, secondaryDisplayValue: "" },
        { quarter: "26 Q3", value: null, displayValue: "", secondaryValue: null, secondaryDisplayValue: "" },
        { quarter: "26 Q4", value: 50, displayValue: "50+项", secondaryValue: 100, secondaryDisplayValue: "100+项" },
      ],
    },
  },
];

interface CoreTargetMetric {
  label: string;
  value: string;
  accent?: boolean;
}

interface ConceptWhyPoint {
  label: string;
  text: string;
  hasFormula?: boolean;
}

interface ConceptShiftItem {
  index: string;
  anchorId?: string;
  name: string;
  problemTitle: string;
  whyPoints: ConceptWhyPoint[];
  nowTitle: string;
  nowDesc: string;
  coreTargets: CoreTargetMetric[];
}

const coreConcepts: ConceptShiftItem[] = [
  {
    index: "01",
    name: "从盯拦截金额改为盯审核质量",
    problemTitle: "只考核拦截金额，既反映不出真实水平，还会把动作带偏。",
    whyPoints: [
      {
        label: "01 公式拆解",
        hasFormula: true,
        text: "提款规模和套利多少由盘面决定，只有「风控质量」是团队自己能管好的。",
      },
      {
        label: "02 口径失真",
        text: "防线严了以后套利会减少，拦截金额反而会下降，用金额评好坏不客观。",
      },
      {
        label: "03 激励跑偏",
        text: "死盯拦截额容易变成“放进来再抓”，重事后截款、轻事前堵漏。",
      },
    ],
    nowTitle: "改盯「质检差错率」",
    nowDesc:
      "考核日常每一单审得准不准、快不快；把日常防线守住，该拦的自然不会漏。",
    coreTargets: [
      { label: "01 审单质量", value: "日常质检差错率", accent: true },
      { label: "02 审核速度", value: "全盘单均处理时长", accent: true },
      { label: "03 考核纠偏", value: "不再只按拦截金额考核", accent: true },
    ],
  },
  {
    index: "02",
    anchorId: "section-0.1-concept-2",
    name: "从靠人审改为系统策略审核",
    problemTitle: "全靠人海和老师傅经验，标准不稳、扛不住波动且成本高。",
    whyPoints: [
      {
        label: "01 尺度不稳还易泄密",
        text: "不同审核员宽严不一；一线人越多，接触敏感信息和越权泄密的风险越大。",
      },
      {
        label: "02 扩人慢且容易断档",
        text: "单量一涨就只能招人，一旦场地或人员受限，马上出现积压断档。",
      },
      {
        label: "03 人走经验跟着走",
        text: "人员只是工时开销，沉淀下来的特征标签和系统规则才是能反复用的能力。",
      },
    ],
    nowTitle: "数据打底，系统接走常规单",
    nowDesc:
      "先治数据再跑云盾规则：低风险自动秒放，人工集中审高危单，并把经验做成规则。",
    coreTargets: [
      { label: "01 人效释放", value: "在职人数 · 人均月审单", accent: true },
      { label: "02 系统接管", value: "系统直出占比", accent: true },
      { label: "03 规则沉淀", value: "系统规则数 · 特征库", accent: true },
    ],
  },
  {
    index: "03",
    name: "从只管审核安全改为全平台信息安全",
    problemTitle: "只管住审单环节，防不住内部越权查数和线下群外泄。",
    whyPoints: [
      {
        label: "01 权限和导出有漏洞",
        text: "过去存在越权查账号、明文看敏感字段和批量导出，一处出事就容易整批外泄。",
      },
      {
        label: "02 线下群传图难追查",
        text: "跨部门靠微信群或私聊传资料办单，没有工单留痕，外部渗透面大。",
      },
      {
        label: "03 缺少独立日巡",
        text: "过去没有独立于审核之外的日常稽查，违规操作和错漏很难及时发现并挽损。",
      },
    ],
    nowTitle: "L0–L3 四层全平台防线",
    nowDesc:
      "按岗拆权（L0）、敏感熔断（L1）、线上工单留痕（L2）加独立日巡追责（L3）。",
    coreTargets: [
      { label: "L0–L1 权限控", value: "按岗拆权 · 敏感熔断" },
      { label: "L2 工单防泄", value: "线下群清零 · 工单留痕" },
      { label: "L3 专职稽查", value: "日巡查处 · 追责挽损" },
    ],
  },
];

const METRIC_SUBGRID =
  "grid-cols-2 sm:grid-cols-[80px_92px_110px_92px_104px] lg:grid-cols-[80px_96px_120px_92px_104px] xl:grid-cols-[92px_104px_132px_100px_112px] gap-x-2 xl:gap-x-3";

const TrendArrow: React.FC<{ direction: "up" | "down"; variant?: "emerald" | "blue" }> = ({
  direction,
  variant = "emerald",
}) => {
  const isUp = direction === "up";
  const tone = variant === "blue" ? "text-[#1b3b82]" : "text-[#0f766e]";

  return (
    <svg
      className={`w-4 h-4 shrink-0 ${tone} ml-1.5 translate-y-[0.5px]`}
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isUp ? (
        <>
          <path d="M2.8 13.8Q7.5 6.5 14.6 4.7" />
          <path d="M10.3 2.5L14.8 4.7L11.9 8.7" />
        </>
      ) : (
        <>
          <path d="M2.8 4.2Q7.5 11.5 14.6 13.3" />
          <path d="M10.3 15.5L14.8 13.3L11.9 9.3" />
        </>
      )}
    </svg>
  );
};

const renderMetricRow = (metric: MetricComparison, keyPrefix: string, isSecondary = false) => {
  const isDownChange = metric.changeValue.startsWith("-");
  const direction = isDownChange ? "down" : "up";
  const variant = metric.metricName.includes("规则") || metric.metricName.includes("特征") ? "blue" : "emerald";
  const isTextualChange = !metric.changeValue.startsWith("+") && !metric.changeValue.startsWith("-");

  return (
    <div
      key={keyPrefix}
      className={`grid ${METRIC_SUBGRID} items-baseline ${
        isSecondary ? "pt-3.5 mt-3.5 border-t border-dashed border-[#dcd8ce]" : ""
      }`}
    >
      <div className="text-[13.5px] font-semibold text-[#57534e] whitespace-nowrap">
        {metric.metricName}
      </div>

      <div className="text-[19px] sm:text-[21px] xl:text-[22px] font-semibold text-[#78716c] tabular-nums tracking-tight leading-none whitespace-nowrap">
        {metric.beforeValue}
      </div>

      <div className="leading-none whitespace-nowrap tabular-nums">
        <span className="text-[19px] sm:text-[21px] xl:text-[22px] font-bold text-[#141413] tracking-tight">
          {metric.afterValue}
        </span>
        {metric.afterNote && (
          <span className="block text-[11px] font-medium text-[#78716c] mt-1">
            {metric.afterNote}
          </span>
        )}
      </div>

      <div className="text-[19px] sm:text-[21px] xl:text-[22px] font-bold text-[#141413] tabular-nums tracking-tight leading-none whitespace-nowrap">
        {metric.deltaValue}
      </div>

      <div className="leading-none whitespace-nowrap tabular-nums">
        <span className="inline-flex items-center">
          <span
            className={`text-[18px] sm:text-[20px] xl:text-[21px] font-bold tracking-tight ${
              isTextualChange ? "text-[#1b3b82] text-[15px] sm:text-[16px]" : "text-[#1b3b82]"
            }`}
          >
            {metric.changeValue}
          </span>
          {!isTextualChange && <TrendArrow direction={direction} variant={variant} />}
        </span>
        {metric.changeNote && (
          <span className="block text-[11px] font-medium text-[#78716c] mt-1">
            {metric.changeNote}
          </span>
        )}
      </div>
    </div>
  );
};

const renderDimensionRow = (dim: DimensionBlock, idx: number) => (
  <div
    key={dim.index}
    className={`py-4 lg:py-4.5 px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[84px_536px_minmax(0,1fr)] xl:grid-cols-[92px_596px_minmax(0,1fr)] gap-x-6 xl:gap-x-8 gap-y-3 items-start lg:items-center ${
      idx % 2 === 1 ? "bg-[#f3f1ec]/70" : ""
    }`}
  >
    <div className="text-lg xl:text-xl font-bold text-[#141413] tracking-tight leading-none whitespace-nowrap">
      <span className="text-[#78716c] font-medium text-sm mr-1.5 tabular-nums">{dim.index}</span>
      {dim.title}
    </div>

    <div>
      {renderMetricRow(dim, `${dim.index}-primary`)}
      {dim.secondaryMetric && renderMetricRow(dim.secondaryMetric, `${dim.index}-secondary`, true)}
    </div>

    <div className="min-w-0">
      <QuarterlyTrendChart
        config={dim.quarterlyTrend}
        heightClass={dim.quarterlyTrend.chartType === "barLine" ? "h-[164px] sm:h-[172px]" : "h-[144px] sm:h-[150px]"}
      />
    </div>
  </div>
);

export const AnnualSummarySection: React.FC = () => {
  return (
    <div id="section-annual-summary" className="report-chapter-content">
      {/* 0.1 年初思路与规划：左侧独立维度列 + 右侧三大理念列统一对齐，适配投屏满屏 */}
      <div
        id="section-0.1"
        className="report-module-stack scroll-mt-14 lg:min-h-[calc(100vh-84px)] lg:gap-3.5 flex flex-col justify-between"
      >
        <ReportSectionHeader
          title="0.1 年初：推动三个理念变化"
          className="shrink-0"
        />

        {/* 桌面端：4 列 × 7 行统一对齐矩阵（第 1 列维度列 + 第 2–4 列三大理念列，为什么变 01/02/03 严格横向对齐） */}
        <div className="hidden lg:grid lg:grid-cols-[112px_repeat(3,minmax(0,1fr))] xl:grid-cols-[124px_repeat(3,minmax(0,1fr))] lg:grid-rows-[auto_auto_auto_auto_1fr_auto_auto] gap-x-4 xl:gap-x-5 gap-y-0 flex-1 items-stretch">
          {/* Row 1, Col 1: 左上角标 */}
          <div className="col-start-1 row-start-1 border-t-[2.5px] border-t-[#141413] border-b-[1.5px] border-b-[#141413] px-2.5 py-3.5 xl:py-4 flex flex-col justify-between">
            <span className="text-[14px] xl:text-[15px] font-bold text-[#141413]">维度</span>
          </div>

          {/* Row 1, Cols 2–4: 三大核心理念标题行 */}
          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            const colTheme =
              idx === 0
                ? "bg-[#f4f1ea] border-t-[2.5px] border-t-[#141413]"
                : idx === 1
                  ? "bg-[#faf9f6] border-t-[2.5px] border-t-[#57534e] border-x border-x-[#e5e2da]"
                  : "bg-[#eef2f7]/80 border-t-[2.5px] border-t-[#1b3b82]";
            const badgeTone =
              idx === 0 ? "text-[#141413]" : idx === 1 ? "text-[#57534e]" : "text-[#1b3b82]";

            return (
              <div
                key={`head-${concept.index}`}
                id={concept.anchorId}
                className={`row-start-1 border-b-[1.5px] border-b-[#141413] px-4 py-3.5 xl:px-5 xl:py-4 flex items-baseline gap-2 scroll-mt-16 ${colPos} ${colTheme}`}
              >
                <span className={`text-[13px] font-bold tabular-nums shrink-0 ${badgeTone}`}>
                  {concept.index}
                </span>
                <h3 className="font-display text-[16.5px] xl:text-[18px] font-bold text-[#141413] leading-[1.35]">
                  {concept.name}
                </h3>
              </div>
            );
          })}

          {/* Row 2–5, Col 1: 维度 01 为什么变（纵向跨导语 + 01/02/03 三点） */}
          <div className="col-start-1 row-start-2 row-span-4 px-2.5 py-3.5 xl:py-4 flex flex-col justify-start">
            <span className="text-[15px] xl:text-[16px] font-bold text-[#141413] leading-snug">
              为什么变
            </span>
          </div>

          {/* Row 2–5, Cols 2–4: 各理念导语 + 01/02/03 逐点横向对齐 */}
          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            const colTheme =
              idx === 0
                ? "bg-[#f4f1ea]"
                : idx === 1
                  ? "bg-[#faf9f6] border-x border-x-[#e5e2da]"
                  : "bg-[#eef2f7]/80";
            const pointRowClasses = ["row-start-3", "row-start-4", "row-start-5"] as const;

            return (
              <React.Fragment key={`why-${concept.index}`}>
                {/* Row 2: 核心问题导语 */}
                <div className={`row-start-2 px-4 pt-3.5 xl:px-5 xl:pt-4 pb-2.5 flex items-start ${colPos} ${colTheme}`}>
                  <div className="text-[13.5px] xl:text-[14.5px] font-bold text-[#141413] leading-snug">
                    {concept.problemTitle}
                  </div>
                </div>

                {/* Rows 3–5: 01 / 02 / 03 三条理由分别占独立网格行，保证三列严格横向齐平 */}
                {concept.whyPoints.map((pt, pIdx) => {
                  const isFirst = pIdx === 0;
                  const isLast = pIdx === concept.whyPoints.length - 1;
                  return (
                    <div
                      key={`${concept.index}-${pt.label}`}
                      className={`${pointRowClasses[pIdx]} ${colPos} ${colTheme} px-4 xl:px-5 ${
                        isLast ? "pb-3.5 xl:pb-4" : "pb-2"
                      } flex flex-col justify-start`}
                    >
                      <div
                        className={`text-[12.5px] xl:text-[13px] text-[#292524] leading-[1.58] tabular-nums ${
                          isFirst
                            ? "border-t border-dashed border-[#dcd8ce] pt-2.5"
                            : "border-t border-dotted border-[#e2ded5] pt-2"
                        }`}
                      >
                        <div className="font-semibold text-[#141413] mb-0.5">
                          {pt.label}
                        </div>
                        {pt.hasFormula && (
                          <div className="my-1.5 bg-[#faf9f6] border-l-2 border-[#1b3b82] px-2.5 py-1.5 flex flex-wrap items-baseline gap-x-1 gap-y-0.5 text-[12px] font-semibold text-[#141413] leading-snug">
                            <span>拦截金额 = (提款 + 红利) ×</span>
                            <span className="border-b border-[#9a3412] text-[#9a3412] font-bold">
                              套利规模
                            </span>
                            <span>×</span>
                            <span className="border-b border-[#1b3b82] text-[#1b3b82] font-bold">
                              风控质量
                            </span>
                          </div>
                        )}
                        <div>{pt.text}</div>
                      </div>
                    </div>
                  );
                })}
              </React.Fragment>
            );
          })}

          {/* Row 6, Col 1: 维度 02 现在做法 */}
          <div className="col-start-1 row-start-6 border-t border-t-[#e5e2da] px-2.5 py-3.5 xl:py-4 flex flex-col justify-start">
            <span className="text-[15px] xl:text-[16px] font-bold text-[#141413] leading-snug">
              现在做法
            </span>
          </div>

          {/* Row 6, Cols 2–4: 各理念的「现在做法」内容（横向对齐） */}
          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            const colTheme =
              idx === 0
                ? "bg-[#f4f1ea] border-t border-t-[#e5e2da]"
                : idx === 1
                  ? "bg-[#faf9f6] border-t border-t-[#e5e2da] border-x border-x-[#e5e2da]"
                  : "bg-[#eef2f7]/80 border-t border-t-[#dce2ec]";

            return (
              <div
                key={`now-${concept.index}`}
                className={`row-start-6 px-4 py-3.5 xl:px-5 xl:py-4 flex flex-col justify-start gap-1.5 ${colPos} ${colTheme}`}
              >
                <div className="text-[13.5px] xl:text-[14.5px] font-bold text-[#141413] leading-snug">
                  {concept.nowTitle}
                </div>
                <p className="text-[12.5px] xl:text-[13px] text-[#292524] leading-[1.58]">
                  {concept.nowDesc}
                </p>
              </div>
            );
          })}

          {/* Row 7, Col 1: 维度 03 核心目标 */}
          <div className="col-start-1 row-start-7 border-t border-t-[#e5e2da] border-b border-b-[#d6d2c8] px-2.5 py-3.5 xl:py-4 flex flex-col justify-start">
            <span className="text-[15px] xl:text-[16px] font-bold text-[#141413] leading-snug">
              核心目标
            </span>
          </div>

          {/* Row 7, Cols 2–4: 各理念核心规划指标（仅指标名称，不含完成结果） */}
          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            const colTheme =
              idx === 0
                ? "bg-[#f4f1ea] border-t border-t-[#e5e2da] border-b border-b-[#d6d2c8]"
                : idx === 1
                  ? "bg-[#faf9f6] border-t border-t-[#e5e2da] border-b border-b-[#d6d2c8] border-x border-x-[#e5e2da]"
                  : "bg-[#eef2f7]/80 border-t border-t-[#dce2ec] border-b border-b-[#cbd5e1]";

            return (
              <div
                key={`target-${concept.index}`}
                className={`row-start-7 px-4 py-3.5 xl:px-5 xl:py-4 flex flex-col justify-start gap-1.5 tabular-nums ${colPos} ${colTheme}`}
              >
                {concept.coreTargets.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-3 text-[12.5px] leading-[1.5]"
                  >
                    <span
                      className={`shrink-0 ${
                        item.accent ? "font-bold text-[#1b3b82]" : "font-semibold text-[#57534e]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="text-right font-medium text-[#141413]">{item.value}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* 移动端 / 平板端：逐理念纵向卡片 */}
        <div className="lg:hidden space-y-5 pt-1">
          {coreConcepts.map((concept, idx) => {
            const cardTheme =
              idx === 0
                ? "bg-[#f4f1ea] border-t-[2.5px] border-t-[#141413]"
                : idx === 1
                  ? "bg-[#faf9f6] border border-[#e5e2da] border-t-[2.5px] border-t-[#57534e]"
                  : "bg-[#eef2f7]/80 border-t-[2.5px] border-t-[#1b3b82]";

            return (
              <div key={`mobile-${concept.index}`} className={`p-5 space-y-4 ${cardTheme}`}>
                <div className="pb-3 border-b border-[#141413] flex items-baseline gap-2">
                  <span className="text-xs font-bold text-[#1b3b82] tabular-nums shrink-0">
                    {concept.index}
                  </span>
                  <h3 className="font-display text-[17.5px] font-bold text-[#141413] leading-snug">
                    {concept.name}
                  </h3>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#1b3b82]">为什么变</div>
                  <div className="text-[14px] font-bold text-[#141413] leading-snug">
                    {concept.problemTitle}
                  </div>
                  <div className="border-t border-dashed border-[#dcd8ce] pt-2 space-y-2">
                    {concept.whyPoints.map((pt) => (
                      <div key={pt.label} className="text-[13px] text-[#292524] leading-relaxed">
                        <div className="font-semibold text-[#141413] mb-0.5">{pt.label}</div>
                        {pt.hasFormula && (
                          <div className="my-1.5 bg-[#faf9f6] border-l-2 border-[#1b3b82] px-2.5 py-1.5 flex flex-wrap items-baseline gap-x-1 gap-y-0.5 text-[12.5px] font-semibold text-[#141413] leading-snug">
                            <span>拦截金额 = (提款 + 红利) ×</span>
                            <span className="border-b border-[#9a3412] text-[#9a3412] font-bold">
                              套利规模
                            </span>
                            <span>×</span>
                            <span className="border-b border-[#1b3b82] text-[#1b3b82] font-bold">
                              风控质量
                            </span>
                          </div>
                        )}
                        <div>{pt.text}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#e5e2da] pt-3.5 space-y-1.5">
                  <div className="text-xs font-bold text-[#1b3b82]">现在做法</div>
                  <div className="text-[14px] font-bold text-[#141413]">{concept.nowTitle}</div>
                  <p className="text-[13px] text-[#292524] leading-relaxed">{concept.nowDesc}</p>
                </div>

                <div className="border-t border-[#e5e2da] pt-3.5 space-y-1.5 tabular-nums">
                  <span className="text-xs font-bold text-[#1b3b82] block">核心目标</span>
                  {concept.coreTargets.map((item) => (
                    <div key={item.label} className="flex items-baseline justify-between gap-2 text-[13px]">
                      <span
                        className={item.accent ? "font-bold text-[#1b3b82]" : "font-semibold text-[#57534e]"}
                      >
                        {item.label}
                      </span>
                      <span className="font-medium text-[#141413] text-right">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 0.2 核心目标完成情况 */}
      <div
        id="section-0.2"
        className="report-module-stack scroll-mt-14"
      >
        <ReportSectionHeader title="0.2 年末：核心目标完成情况" />

        <div className="report-thesis-rule">
          <p className="text-[14.5px] sm:text-[15.5px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "「[[精简 ≠ 降标]]、[[人少 ≠ 变慢]]、[[放量 ≠ 放水]]」——用系统规则和特征接管常规审核、挤掉低效人工与冗余排队后，实现了人效提升、审核提速、差错下降与系统资产沉淀的同步兑现。"
            )}
          </p>
        </div>

        <div className="space-y-2">
          <div className="hidden lg:grid lg:grid-cols-[84px_536px_minmax(0,1fr)] xl:grid-cols-[92px_596px_minmax(0,1fr)] gap-x-6 xl:gap-x-8 px-4 sm:px-6 py-2.5 bg-[#f3f1ec] text-[12.5px] font-semibold text-[#57534e] items-center">
            <div>维度</div>
            <div className={`grid ${METRIC_SUBGRID} items-center`}>
              <div>指标</div>
              <div>年初</div>
              <div>年末</div>
              <div>变化</div>
              <div>幅度</div>
            </div>
            <div>走势</div>
          </div>
          <div className="border-t border-b border-[#e5e2da] divide-y divide-[#e5e2da]/70">
            {dimensions.map((dim, idx) => renderDimensionRow(dim, idx))}
          </div>
          <p className="text-[12.5px] text-[#57534e] pt-1 leading-relaxed tabular-nums">
            {highlightNumbers(
              "口径说明：年初 524 人，26 Q4 目前 356 人（按月均 500 万单算人均约 14,045 单），288 人与 17,361 单为 Q4 收口目标；单均时长按系统 0.25 分、人工 8.0 分加权测算；质检金额为当季全口径质检总额（Q4 为截至目前数据）；11–12 月完整数据与规则/特征精确盘点数【待补充】。"
            )}
          </p>
        </div>
      </div>

      {/* 0.3 当前风控处于阶段 */}
      <div
        id="section-0.3"
        className="report-module-stack scroll-mt-14"
      >
        <ReportSectionHeader title="0.3 状态：当前所处风控阶段" />
        <InterceptionScissorValidation />
      </div>
    </div>
  );
};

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
      metricName: "人均时长/分",
      beforeValue: "9.43",
      afterValue: "9.97",
      changeValue: "+5.7%",
      deltaValue: "+0.54",
    },
    quarterlyTrend: {
      unit: "分钟",
      chartType: "barLine",
      seriesLabels: ["单均时长", "人均时长"],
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
    metricName: "错误比例/%",
    beforeValue: "0.141",
    afterValue: "0.072",
    changeValue: "-48.9%",
    deltaValue: "-0.069",
    secondaryMetric: {
      metricName: "质检金额/万",
      beforeValue: "1,056.7",
      afterValue: "862.5",
      changeValue: "-18.4%",
      deltaValue: "-194.2",
    },
    quarterlyTrend: {
      unit: "万元 / %",
      chartType: "barLine",
      seriesLabels: ["质检金额", "错误比例"],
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
  label: string;
  text: React.ReactNode;
}

interface ConceptShiftItem {
  index: string;
  anchorId?: string;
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
  { title: "质量", desc: "质检差错率 · 质检额" },
];

const longTermCoreDimensions: UnifiedCoreDimension[] = [
  { title: "资产", desc: "系统规则 · 风控特征 · 严谨流程 · 安全机制与防线框架" },
];

const coreConcepts: ConceptShiftItem[] = [
  {
    index: "01",
    name: "从唯拦截及时长改为盯全盘质效",
    problemTitle: "只考核拦截金额或硬压人工时长，既失真又会把动作带偏。",
    whyPoints: [
      {
        label: "01 拦截额口径失真",
        text: (
          <>
            <strong className="font-bold text-[#141413]">
              拦截额=(提款+红利)×
              <span className="text-[#9a3412]">套利规模↓</span>×
              <span className="text-[#0f766e]">风控质量↑</span>
            </strong>
            ，防线越严套利越少，用金额评好坏失真。
          </>
        ),
      },
      {
        label: "02 时效看全盘而非压人审",
        text: "时长是全盘整体指标，疑难复杂单不应硬压人工精审，应靠系统秒出拉低整体时长。",
      },
      {
        label: "03 激励动作跑偏",
        text: "死盯拦截额易变成“放进来再抓”，重事后截款、轻事前堵漏与玩家体验，甚至希望越差越好。",
      },
    ],
    nowTitle: "每个订单质效为核心",
    nowDesc:
      "不再唯拦截额与硬压人工时长，用质检差错率守住审单精度，靠系统秒出拉低全盘时长。",
  },
  {
    index: "02",
    anchorId: "section-0.1-concept-2",
    name: "从靠人审改为系统策略审核",
    problemTitle: "高度依赖人力规模与个人经验，导致审核标准波动、抗风险能力弱且成本高企。",
    whyPoints: [
      {
        label: "01 尺度不稳经验易散",
        text: "人工尺度因人而异，经验难积累，人一走经验就流失；人越多，泄密风险也越大。",
      },
      {
        label: "02 外部风险与停摆成本",
        text: "政策变化或办公受限时，大团队转移成本极高、审单容易停摆，直接拖累业务。",
      },
      {
        label: "03 人力成本与管理风险",
        text: "人力属刚性成本且伴随管理与泄密风险，无法积累为公司资产。",
      },
    ],
    nowTitle: "系统审核为核心",
    nowDesc:
      "先把数据理顺再跑云盾规则：低风险单自动放行，高危单交人精审，把人审经验写成系统规则。",
  },
  {
    index: "03",
    name: "从只管审核安全改为全平台信息安全",
    problemTitle: "只管住审单还不够，分散在各系统的敏感信息、线下群流转和日常稽查盲区管不到。",
    whyPoints: [
      {
        label: "01 敏感信息跨体系分散",
        text: "敏感字段分散在各业务页面及财务中台等独立系统里，统一管控容易漏管且维护成本高。",
      },
      {
        label: "02 线下传敏感信息缺乏监管",
        text: "跨部门靠群聊发资料截图，脱离线上工单留痕，一旦外泄很难查清来源。",
      },
      {
        label: "03 缺少独立日常稽查",
        text: "缺少独立的日常巡检和异常熔断，越权查数、违规操作难以及时发现止损。",
      },
    ],
    nowTitle: "L0–L3 四层全平台防线",
    nowDesc:
      "按岗拆权（L0）、敏感信息治理（L1）、线上工单留痕（L2）加独立日巡追责（L3）。",
  },
];

const METRIC_SUBGRID =
  "sm:grid-cols-[100px_76px_76px_76px_76px] xl:grid-cols-[108px_84px_84px_84px_84px] gap-x-4 xl:gap-x-5";

const TABLE_OUTER_GRID =
  "lg:grid-cols-[468px_minmax(0,1fr)] xl:grid-cols-[524px_minmax(0,1fr)] gap-x-6 xl:gap-x-7";

const renderMetricRow = (metric: MetricComparison, keyPrefix: string, isSecondary = false) => {
  const isTextualChange = !metric.changeValue.startsWith("+") && !metric.changeValue.startsWith("-");

  return (
    <div
      key={keyPrefix}
      className={isSecondary ? "pt-3.5 mt-3.5 border-t border-dashed border-[#dcd8ce]" : ""}
    >
      {/* 移动端：带字段标签的 4 列紧凑网格 */}
      <div className="sm:hidden">
        <div className="text-[13px] font-semibold text-[#57534e] mb-1.5">{metric.metricName}</div>
        <div className="grid grid-cols-4 gap-2 tabular-nums">
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">年初</div>
            <div className="text-[16px] font-medium text-[#78716c] leading-none">{metric.beforeValue}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">年末(Q4)</div>
            <div className="text-[17px] font-bold text-[#141413] leading-none">{metric.afterValue}</div>
            {metric.afterNote && (
              <div className="text-[10.5px] font-medium text-[#78716c] mt-1 leading-tight">{metric.afterNote}</div>
            )}
          </div>
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">变化</div>
            <div className="text-[16px] font-semibold text-[#292524] leading-none">{metric.deltaValue}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">幅度</div>
            <div className="leading-none">
              <span
                className={`font-bold ${
                  isTextualChange ? "text-[#1b3b82] text-[13.5px]" : "text-[#1b3b82] text-[16px]"
                }`}
              >
                {metric.changeValue}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 平板 / 桌面端：左文右数精密对齐 */}
      <div className={`hidden sm:grid ${METRIC_SUBGRID} items-baseline`}>
        <div className="text-[13.5px] font-semibold text-[#57534e] whitespace-nowrap">
          {metric.metricName}
        </div>

        <div className="text-right text-[17.5px] xl:text-[18.5px] font-medium text-[#78716c] tabular-nums tracking-tight leading-none whitespace-nowrap">
          {metric.beforeValue}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span className="text-[18.5px] xl:text-[20px] font-bold text-[#141413] tracking-tight">
            {metric.afterValue}
          </span>
          {metric.afterNote && (
            <span className="block text-[11px] font-medium text-[#78716c] mt-1">
              {metric.afterNote}
            </span>
          )}
        </div>

        <div className="text-right text-[17.5px] xl:text-[18.5px] font-semibold text-[#292524] tabular-nums tracking-tight leading-none whitespace-nowrap">
          {metric.deltaValue}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span
            className={`font-bold tracking-tight ${
              isTextualChange
                ? "text-[#1b3b82] text-[14.5px] xl:text-[15.5px]"
                : "text-[#1b3b82] text-[18px] xl:text-[19px]"
            }`}
          >
            {metric.changeValue}
          </span>
          {metric.changeNote && (
            <span className="block text-[11px] font-medium text-[#78716c] mt-1">
              {metric.changeNote}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const renderDimensionRow = (dim: DimensionBlock, idx: number) => (
  <div
    key={dim.index}
    className={`py-5 lg:py-5.5 px-4 sm:px-6 grid grid-cols-1 ${TABLE_OUTER_GRID} gap-y-4 items-start ${
      idx % 2 === 1 ? "bg-[#f3f1ec]/55" : ""
    }`}
  >
    <div>
      <div className="text-[16.5px] xl:text-[18px] font-bold text-[#141413] tracking-tight leading-none mb-4.5 flex items-baseline">
        <span className="text-[#1b3b82] font-bold text-[13.5px] mr-2 tabular-nums">{dim.index}</span>
        <span>{dim.title}</span>
      </div>
      {renderMetricRow(dim, `${dim.index}-primary`)}
      {dim.secondaryMetric && renderMetricRow(dim.secondaryMetric, `${dim.index}-secondary`, true)}
      {dim.index === "04" && (
        <div className="pt-3.5 mt-3.5 border-t border-dashed border-[#dcd8ce] flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4 xl:gap-5">
          <div className="sm:w-[100px] xl:w-[108px] shrink-0 text-[13.5px] font-semibold text-[#57534e] whitespace-nowrap">
            安全框架
          </div>
          <div className="text-[13.5px] font-semibold text-[#141413] leading-relaxed">
            全平台 L0–L3 四层安全防线已搭好，后续持续补全细节。
          </div>
        </div>
      )}
    </div>

    <div className="min-w-0 pt-3.5 border-t border-dashed border-[#dcd8ce] lg:pt-0 lg:border-t-0 lg:border-l lg:border-[#e5e2da] lg:pl-6 xl:pl-7">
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
      {/* 0.1 年初思路与规划：无断缝四栏对比矩阵，连续横线与统一色阶保证对齐与呼吸感 */}
      <div
        id="section-0.1"
        className="report-module-stack scroll-mt-14"
      >
        <ReportSectionHeader
          title="0.1 年初：推动三个理念变化"
        />

        <div className="report-thesis-rule">
          <p className="text-[14.5px] sm:text-[15.5px] text-[#141413] leading-relaxed font-medium">
            理念不变，越做越错：若沿用旧有的依赖人工与经验思维，不仅无法破解效率与漏防瓶颈，反而会陷入被动泥潭；必须从底层逻辑打破路径依赖，转向系统策略与全平台安全治理。
          </p>
        </div>

        {/* 桌面端：无间隙连续网格（左维度列 + 三大理念列，所有横线贯通、无行间拉伸空洞） */}
        <div className="hidden lg:grid lg:grid-cols-[96px_repeat(3,minmax(0,1fr))] xl:grid-cols-[108px_repeat(3,minmax(0,1fr))] border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6]">
          {/* Row 1: 表头带（暖纸底色通栏） */}
          <div className="col-start-1 row-start-1 bg-[#f3f1ec] border-b border-b-[#d6d2c8] px-4 py-4 flex items-center">
            <span className="text-[13px] font-semibold text-[#57534e]">维度</span>
          </div>

          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            return (
              <div
                key={`head-${concept.index}`}
                id={concept.anchorId}
                className={`${colPos} row-start-1 bg-[#f3f1ec] border-b border-b-[#d6d2c8] border-l border-l-[#e5e2da] px-5 xl:px-6 py-4 flex flex-col justify-center scroll-mt-16`}
              >
                <span className="text-[12px] font-bold tracking-[0.06em] text-[#1b3b82] tabular-nums">
                  理念 {concept.index}
                </span>
                <h3 className="font-display text-[17px] xl:text-[18px] font-bold text-[#141413] leading-[1.35] mt-1">
                  {concept.name}
                </h3>
              </div>
            );
          })}

          {/* Row 2–5: 为什么变（核心问题 + 01 / 02 / 03 三点严格横向齐平） */}
          <div className="col-start-1 row-start-2 row-span-4 px-4 py-5 flex items-start">
            <span className="text-[14px] font-bold text-[#141413] leading-snug">
              为什么变
            </span>
          </div>

          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            const pointRowClasses = ["row-start-3", "row-start-4", "row-start-5"] as const;

            return (
              <React.Fragment key={`why-${concept.index}`}>
                <div
                  className={`${colPos} row-start-2 border-l border-l-[#e5e2da] px-5 xl:px-6 pt-5 pb-3.5 flex items-start`}
                >
                  <div className="text-[14px] xl:text-[14.5px] font-bold text-[#141413] leading-[1.52]">
                    {concept.problemTitle}
                  </div>
                </div>

                {concept.whyPoints.map((pt, pIdx) => {
                  const isFirst = pIdx === 0;
                  const isLast = pIdx === concept.whyPoints.length - 1;
                  return (
                    <div
                      key={`${concept.index}-${pt.label}`}
                      className={`${colPos} ${pointRowClasses[pIdx]} border-l border-l-[#e5e2da] ${
                        isFirst
                          ? "border-t border-dashed border-t-[#dcd8ce] pt-3.5"
                          : "border-t border-dotted border-t-[#e5e2da] pt-3"
                      } ${isLast ? "pb-5" : "pb-3"} px-5 xl:px-6 flex flex-col justify-start text-[13px] leading-[1.62] tabular-nums`}
                    >
                      <div className="font-semibold text-[#141413] mb-0.5">
                        {pt.label}
                      </div>
                      <div className="text-[#57534e]">{pt.text}</div>
                    </div>
                  );
                })}
              </React.Fragment>
            );
          })}

          {/* Row 6: 现在做法（贯通细横线） */}
          <div className="col-start-1 row-start-6 border-t border-t-[#e5e2da] px-4 py-4.5 flex items-start">
            <span className="text-[14px] font-bold text-[#141413] leading-snug">
              现在做法
            </span>
          </div>

          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            return (
              <div
                key={`now-${concept.index}`}
                className={`${colPos} row-start-6 border-t border-t-[#e5e2da] border-l border-l-[#e5e2da] px-5 xl:px-6 py-4.5 flex flex-col gap-1.5`}
              >
                <div className="text-[14.5px] font-bold text-[#1b3b82] leading-snug">
                  {concept.nowTitle}
                </div>
                <p className="text-[13.5px] text-[#292524] leading-[1.62]">
                  {concept.nowDesc}
                </p>
              </div>
            );
          })}

          {/* Row 7: 核心目标（跨三列合并为统一一行，区分长期核心与阶段性成果） */}
          <div className="col-start-1 row-start-7 bg-[#f3f1ec]/55 border-t border-t-[#e5e2da] px-4 py-4.5 flex items-start">
            <span className="text-[14px] font-bold text-[#141413] leading-snug">
              核心目标
            </span>
          </div>

          <div className="col-start-2 col-span-3 row-start-7 bg-[#f3f1ec]/55 border-t border-t-[#e5e2da] border-l border-l-[#e5e2da] px-5 xl:px-6 py-4.5">
            <div className="text-[13.5px] font-semibold text-[#141413] leading-relaxed">
              <span className="text-[#1b3b82]">资产沉淀</span>是长期核心（含规则特征、严谨流程与安全机制框架），阶段性成果体现在
              <span className="text-[#141413] font-bold">人效、时效与质量</span>。
            </div>

            <div className="mt-3.5 pt-3.5 border-t border-[#dcd8ce] grid grid-cols-5">
              <div className="col-span-3 pr-5 border-r border-dashed border-[#d6d2c8]">
                <div className="text-[11.5px] font-bold tracking-[0.04em] text-[#57534e]">
                  阶段成果
                </div>
                <div className="mt-2 grid grid-cols-3 gap-4">
                  {phasedOutcomeDimensions.map((dim) => (
                    <div key={dim.title} className="min-w-0">
                      <div className="text-[15px] font-bold text-[#141413] leading-snug">
                        {dim.title}
                      </div>
                      <div className="text-[12.5px] text-[#57534e] mt-0.5 leading-snug">
                        {dim.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-2 pl-5">
                <div className="text-[11.5px] font-bold tracking-[0.04em] text-[#1b3b82]">
                  长期核心
                </div>
                <div className="mt-2 grid grid-cols-1 gap-4">
                  {longTermCoreDimensions.map((dim) => (
                    <div key={dim.title} className="min-w-0">
                      <div className="text-[15px] font-bold text-[#1b3b82] leading-snug">
                        {dim.title}
                      </div>
                      <div className="text-[12.5px] text-[#57534e] mt-0.5 leading-snug">
                        {dim.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 移动端 / 平板端：统一暖纸卡片视觉 */}
        <div className="lg:hidden space-y-5 pt-1">
          {coreConcepts.map((concept) => (
            <div
              key={`mobile-${concept.index}`}
              className="bg-[#f3f1ec]/65 border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] p-5 space-y-4"
            >
              <div className="pb-3 border-b border-[#dcd8ce]">
                <span className="text-xs font-bold tracking-[0.06em] text-[#1b3b82] tabular-nums block">
                  理念 {concept.index}
                </span>
                <h3 className="font-display text-[17.5px] font-bold text-[#141413] leading-snug mt-0.5">
                  {concept.name}
                </h3>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold text-[#57534e]">为什么变</div>
                <div className="text-[14px] font-bold text-[#141413] leading-snug">
                  {concept.problemTitle}
                </div>
                <div className="border-t border-dashed border-[#dcd8ce] pt-2.5 space-y-2.5">
                  {concept.whyPoints.map((pt) => (
                    <div key={pt.label} className="text-[13px] text-[#292524] leading-relaxed">
                      <div className="font-semibold text-[#141413] mb-0.5">{pt.label}</div>
                      <div className="text-[#57534e]">{pt.text}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#e5e2da] pt-3.5 space-y-1.5">
                <div className="text-xs font-bold text-[#57534e]">现在做法</div>
                <div className="text-[14px] font-bold text-[#1b3b82]">{concept.nowTitle}</div>
                <p className="text-[13px] text-[#292524] leading-relaxed">{concept.nowDesc}</p>
              </div>
            </div>
          ))}

          {/* 移动端统一核心目标收口 */}
          <div className="bg-[#f3f1ec]/75 border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] p-5 space-y-3.5">
            <div>
              <div className="text-xs font-bold text-[#57534e] mb-1">核心目标</div>
              <div className="text-[13.5px] font-semibold text-[#141413] leading-relaxed">
                <span className="text-[#1b3b82]">资产沉淀</span>是长期核心（含规则特征、严谨流程与安全机制框架），阶段性成果体现在
                <span className="font-bold">人效、时效与质量</span>。
              </div>
            </div>

            <div className="border-t border-[#dcd8ce] pt-3 grid grid-cols-1 sm:grid-cols-5 gap-4">
              <div className="sm:col-span-3 space-y-2">
                <div className="text-[11.5px] font-bold text-[#57534e]">阶段性成果体现</div>
                <div className="grid grid-cols-3 gap-3">
                  {phasedOutcomeDimensions.map((dim) => (
                    <div key={`m-out-${dim.title}`}>
                      <div className="text-[14px] font-bold text-[#141413]">{dim.title}</div>
                      <div className="text-[12px] text-[#57534e] mt-0.5 leading-snug">{dim.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2 border-t sm:border-t-0 sm:border-l border-dashed border-[#d6d2c8] pt-3 sm:pt-0 sm:pl-4 space-y-2">
                <div className="text-[11.5px] font-bold text-[#1b3b82]">长期核心</div>
                <div className="grid grid-cols-1 gap-3">
                  {longTermCoreDimensions.map((dim) => (
                    <div key={`m-core-${dim.title}`}>
                      <div className="text-[14px] font-bold text-[#1b3b82]">{dim.title}</div>
                      <div className="text-[12px] text-[#57534e] mt-0.5 leading-snug">{dim.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 0.2 核心目标完成情况 */}
      <div
        id="section-0.2"
        className="report-module-stack scroll-mt-14"
      >
        <ReportSectionHeader title="0.2 全年：核心指标完成情况" />

        <div className="report-thesis-rule">
          <p className="text-[14.5px] sm:text-[15.5px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "用系统规则接管常规单、清退外包并剥离低效手工单后，减人与降本并未牺牲质量与时效：至 Q4 末，人均单量、单均时长与质检差错率均明显优于年初，云盾规则与 L0–L3 安全框架等核心资产同步落地。"
            )}
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6]">
            <div
              className={`hidden lg:grid ${TABLE_OUTER_GRID} px-4 sm:px-6 py-3 bg-[#f3f1ec] border-b border-b-[#d6d2c8] text-[12.5px] font-semibold text-[#57534e] items-center`}
            >
              <div className={`grid ${METRIC_SUBGRID} items-center`}>
                <div>指标</div>
                <div className="text-right">年初</div>
                <div className="text-right">年末（26 Q4）</div>
                <div className="text-right">变化</div>
                <div className="text-right">幅度</div>
              </div>
              <div className="lg:border-l lg:border-[#dcd8ce] lg:pl-6 xl:pl-7">走势</div>
            </div>
            <div className="divide-y divide-[#e5e2da]">
              {dimensions.map((dim, idx) => renderDimensionRow(dim, idx))}
            </div>
          </div>
          <p className="text-[12.5px] text-[#57534e] pt-0.5 leading-relaxed tabular-nums">
            {highlightNumbers(
              "口径说明：本表为 2026 年度全口径对比；在职人数与人均单量（按月均 500 万单折算）与 1.0 章节一致；单均时长按系统 0.25 分、人工 8.0 分加权测算，人均时长按 2.2.3 人工审核平均时长分季均值折算（Q1 9.43 分 ➔ Q4 9.97 分，高危精审稳控在 10 分钟以内）；质检金额为当季全口径质检总额，错误比例为系统审核差错率。"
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

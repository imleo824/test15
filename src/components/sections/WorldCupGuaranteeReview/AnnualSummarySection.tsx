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
    metricName: "总编制",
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
      seriesLabels: ["总在职人数（左轴）", "人均承载单量（右轴）"],
      yDomain: [0, 650],
      yTickFormatter: (v: number) => `${v}人`,
      secondaryYDomain: [0, 22000],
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
    metricName: "差错率",
    beforeValue: "0.141%",
    afterValue: "0.072%",
    changeValue: "-48.9%",
    deltaValue: "1.96 倍优",
    quarterlyTrend: {
      unit: "%",
      chartType: "bar",
      yDomain: [0, 0.26],
      yTickFormatter: (v: number) => `${v.toFixed(2)}%`,
      data: [
        { quarter: "26 Q1", value: 0.205, displayValue: "0.205%" },
        { quarter: "26 Q2", value: 0.105, displayValue: "0.105%" },
        { quarter: "26 Q3", value: 0.090, displayValue: "0.090%" },
        { quarter: "26 Q4", value: 0.072, displayValue: "0.072%" },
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
      seriesLabels: ["系统规则数（左轴）", "风控特征数（右轴）"],
      yDomain: [0, 90],
      yTickFormatter: (v: number) => `${v}项`,
      secondaryYDomain: [0, 120],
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

interface ConceptShiftItem {
  index: string;
  anchorId?: string;
  name: string;
  problemTitle: string;
  whyFormula?: boolean;
  whyFormulaNote?: string;
  whyPoints: { label: string; text: string }[];
  nowTitle: string;
  nowDesc: string;
  coreTargets: CoreTargetMetric[];
}

const coreConcepts: ConceptShiftItem[] = [
  {
    index: "01",
    name: "从拦截金导向转变为质量为核心",
    problemTitle: "单以拦截金额论成败，评价口径失真且诱发逆向激励。",
    whyFormula: true,
    whyFormulaNote:
      "前两项受外部盘面与黑产活跃度左右，唯有「风控质量」是可控内因；质量越高、套利越无利可图，长期套利规模必然萎缩。",
    whyPoints: [
      {
        label: "01 指标失真",
        text: "盘面扩张或套利集中时拦截额被动走高，防线收紧后套利退潮反而走低，结果数字无法真实衡量风控能力。",
      },
      {
        label: "02 激励扭曲",
        text: "强绑定拦截额易诱发「养寇自重」（漏洞不修只抓贼）与「水浑鱼多」（环境越差捞越多），导致重事后拦截、轻事前防堵。",
      },
    ],
    nowTitle: "以单笔质量为核心，抓“因”带“果”",
    nowDesc:
      "并非放弃拦截考核，而是把重心前移至每一笔审单的「日常质检差错率」；质效是可控的“因”，防线守稳后，拦截成果与风控收益是自然兑现的“果”。",
    coreTargets: [
      { label: "01 过程质量", value: "日常质检差错率", accent: true },
      { label: "02 审核效率", value: "全盘单均处理时长", accent: true },
      { label: "03 考核纠偏", value: "脱离单一拦截额绑定", accent: true },
    ],
  },
  {
    index: "02",
    anchorId: "section-0.1-concept-2",
    name: "从依赖人力转变为策略驱动的系统审核",
    problemTitle: "高度依赖人手与个人经验，能力无法沉淀且系统性抗压极弱。",
    whyPoints: [
      {
        label: "01 稳定性与安全短板",
        text: "人工尺度因人而异，核心经验随人员离职归零；一线高频触敏，人员规模越大，越权与泄密风险敞口越高。",
      },
      {
        label: "02 成本刚性与抗压脆弱",
        text: "单量上升只能线性堆人，人力成本刚性膨胀；一旦遇场地或政策突发受限，团队极难补位，时效与防线极易断档。",
      },
      {
        label: "03 系统化的前置约束",
        text: "破局不能“空谈上系统”，必须先完成「数据治理」——拉齐标准字段、打通线上流转并消除手工断层，系统才有可用原料。",
      },
    ],
    nowTitle: "数据打底，系统规模化降本与抗压",
    nowDesc:
      "先做好数据治理再沉淀系统规则，风控能力留在公司账上不随人员流动流失：放量无需同步增人，抗住极端突发不断档，稳住毛利与利润率。",
    coreTargets: [
      { label: "01 人效释放", value: "在职编制 · 人均月审单", accent: true },
      { label: "02 系统接管", value: "系统直出占比", accent: true },
      { label: "03 资产沉淀", value: "系统规则数 · 特征库", accent: true },
    ],
  },
  {
    index: "03",
    name: "从风控内部转变为平台信息安全",
    problemTitle: "安全边界仅局限于审单环节，权限管控与跨部门协同存在系统性漏洞。",
    whyPoints: [
      {
        label: "01 单点权限敞口",
        text: "仅盯审单动作无法约束账号越权、后台明文回显与批量导出拖库，内部单点失守即可直接演变为全局数据外泄。",
      },
      {
        label: "02 跨端流转黑盒",
        text: "跨部门长期依赖线下私聊报单与群内传图，沟通无留痕、流转无闭环，既暴露外部渗透面，也使异常事件失去溯源抓手。",
      },
      {
        label: "03 专职稽查缺位",
        text: "日常缺少独立于业务审核之外的巡检与追责机制，敏感操作异常与错派漏损难以及时纠偏并完成经济挽损。",
      },
    ],
    nowTitle: "前移至全平台的多层内控防线",
    nowDesc:
      "将防线从审单单点前移至全平台，打通按岗拆权（L0）、敏感熔断（L1）、工单留痕（L2）与专职日巡稽查（L3），形成端到端内控闭环。",
    coreTargets: [
      { label: "L0–L1 内控", value: "按岗拆权 · 敏感熔断" },
      { label: "L2 流转防泄", value: "线下群清零 · 工单留痕" },
      { label: "L3 专职稽查", value: "日巡查处 · 追责挽损" },
    ],
  },
];

const METRIC_SUBGRID =
  "grid-cols-2 sm:grid-cols-[80px_92px_110px_96px_96px] lg:grid-cols-[80px_96px_120px_96px_96px] xl:grid-cols-[92px_104px_132px_104px_104px] gap-x-2 xl:gap-x-3";

const CurvedTrendArrow: React.FC<{ direction: "up" | "down"; variant?: "emerald" | "blue" }> = ({
  direction,
  variant = "emerald",
}) => {
  const isUp = direction === "up";
  const colorStyles =
    variant === "emerald"
      ? "text-[#0f766e] bg-[#e6f4f1] border border-[#b2dfdb]/60"
      : "text-[#1b3b82] bg-[#eef2f7] border border-[#cbd5e1]/60";

  return (
    <span className={`inline-flex items-center justify-center w-4 h-4 rounded-full ${colorStyles} mr-1 shrink-0 shadow-xs align-baseline`}>
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {isUp ? (
          <path d="M4 18C4 12 10 6 18 6M12 6H18V12" />
        ) : (
          <path d="M4 6C4 12 10 18 18 18M12 18H18V12" />
        )}
      </svg>
    </span>
  );
};

const renderMetricRow = (metric: MetricComparison, keyPrefix: string, isSecondary = false) => {
  const isDownChange = metric.changeValue.startsWith("-");
  const direction = isDownChange ? "down" : "up";
  const variant = metric.metricName.includes("规则") || metric.metricName.includes("特征") ? "blue" : "emerald";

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

      <div className="leading-none whitespace-nowrap tabular-nums flex items-baseline">
        <CurvedTrendArrow direction={direction} variant={variant} />
        <span className="text-[19px] sm:text-[21px] xl:text-[22px] font-bold text-[#1b3b82] tracking-tight">
          {metric.changeValue}
        </span>
        {metric.changeNote && (
          <span className="block text-[11px] font-medium text-[#78716c] mt-1">
            {metric.changeNote}
          </span>
        )}
      </div>

      <div className="text-[19px] sm:text-[21px] xl:text-[22px] font-bold text-[#141413] tabular-nums tracking-tight leading-none whitespace-nowrap flex items-baseline">
        <CurvedTrendArrow direction={direction} variant={variant} />
        <span>{metric.deltaValue}</span>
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
      <QuarterlyTrendChart config={dim.quarterlyTrend} heightClass="h-[144px] sm:h-[150px]" />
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
          title="0.1 年初思路与规划：三个理念变化"
          className="shrink-0"
        />

        {/* 桌面端：4 列 × 4 行统一对齐矩阵（第 1 列维度列 + 第 2–4 列淡雅区分的三大理念列） */}
        <div className="hidden lg:grid lg:grid-cols-[112px_repeat(3,minmax(0,1fr))] xl:grid-cols-[124px_repeat(3,minmax(0,1fr))] lg:grid-rows-[auto_1fr_auto_auto] gap-x-4 xl:gap-x-5 gap-y-0 flex-1 items-stretch">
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

          {/* Row 2, Col 1: 维度 01 为什么变 */}
          <div className="col-start-1 row-start-2 px-2.5 py-3.5 xl:py-4 flex flex-col justify-start">
            <span className="text-[15px] xl:text-[16px] font-bold text-[#141413] leading-snug">
              为什么变
            </span>
          </div>

          {/* Row 2, Cols 2–4: 各理念的「为什么变」内容（连续列底色 + 横向顶部对齐） */}
          {coreConcepts.map((concept, idx) => {
            const colPos = idx === 0 ? "col-start-2" : idx === 1 ? "col-start-3" : "col-start-4";
            const colTheme =
              idx === 0
                ? "bg-[#f4f1ea]"
                : idx === 1
                  ? "bg-[#faf9f6] border-x border-x-[#e5e2da]"
                  : "bg-[#eef2f7]/80";

            return (
              <div
                key={`why-${concept.index}`}
                className={`row-start-2 px-4 py-3.5 xl:px-5 xl:py-4 flex flex-col justify-start gap-2.5 ${colPos} ${colTheme}`}
              >
                <div className="text-[13.5px] xl:text-[14.5px] font-bold text-[#141413] leading-snug">
                  {concept.problemTitle}
                </div>

                {concept.whyFormula && (
                  <div className="bg-[#faf9f6] border-t border-b border-[#d6d2c8] px-3 py-2.5 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-[12px] xl:text-[12.5px] font-semibold text-[#141413] leading-snug">
                      <span>拦截金额 = (提款 + 红利) ×</span>
                      <span className="border-b border-[#9a3412] text-[#9a3412] font-bold">
                        套利规模
                      </span>
                      <span>×</span>
                      <span className="border-b border-[#1b3b82] text-[#1b3b82] font-bold">
                        风控质量
                      </span>
                    </div>
                    <div className="text-[12px] text-[#57534e] leading-snug">
                      {concept.whyFormulaNote}
                    </div>
                  </div>
                )}

                <div className="border-t border-dashed border-[#dcd8ce] pt-2.5 space-y-2">
                  {concept.whyPoints.map((pt) => (
                    <div
                      key={pt.label}
                      className="text-[12.5px] xl:text-[13px] text-[#292524] leading-[1.58] tabular-nums"
                    >
                      <span className="font-semibold text-[#141413] mr-1">
                        {pt.label}：
                      </span>
                      {pt.text}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Row 3, Col 1: 维度 02 现在做法 */}
          <div className="col-start-1 row-start-3 border-t border-t-[#e5e2da] px-2.5 py-3.5 xl:py-4 flex flex-col justify-start">
            <span className="text-[15px] xl:text-[16px] font-bold text-[#141413] leading-snug">
              现在做法
            </span>
          </div>

          {/* Row 3, Cols 2–4: 各理念的「现在做法」内容（横向对齐） */}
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
                className={`row-start-3 px-4 py-3.5 xl:px-5 xl:py-4 flex flex-col justify-start gap-1.5 ${colPos} ${colTheme}`}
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

          {/* Row 4, Col 1: 维度 03 核心目标 */}
          <div className="col-start-1 row-start-4 border-t border-t-[#e5e2da] border-b border-b-[#d6d2c8] px-2.5 py-3.5 xl:py-4 flex flex-col justify-start">
            <span className="text-[15px] xl:text-[16px] font-bold text-[#141413] leading-snug">
              核心目标
            </span>
          </div>

          {/* Row 4, Cols 2–4: 各理念核心规划指标（仅指标名称，不含完成结果） */}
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
                className={`row-start-4 px-4 py-3.5 xl:px-5 xl:py-4 flex flex-col justify-start gap-1.5 tabular-nums ${colPos} ${colTheme}`}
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
                  {concept.whyFormula && (
                    <div className="bg-[#faf9f6] border-t border-b border-[#d6d2c8] px-3 py-2.5 space-y-1">
                      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-[12.5px] font-semibold text-[#141413] leading-snug">
                        <span>拦截金额 = (提款 + 红利) ×</span>
                        <span className="border-b border-[#9a3412] text-[#9a3412] font-bold">
                          套利规模
                        </span>
                        <span>×</span>
                        <span className="border-b border-[#1b3b82] text-[#1b3b82] font-bold">
                          风控质量
                        </span>
                      </div>
                      <div className="text-[12px] text-[#57534e] leading-snug">
                        {concept.whyFormulaNote}
                      </div>
                    </div>
                  )}
                  <div className="border-t border-dashed border-[#dcd8ce] pt-2 space-y-2">
                    {concept.whyPoints.map((pt) => (
                      <div key={pt.label} className="text-[13px] text-[#292524] leading-relaxed">
                        <span className="font-semibold text-[#141413] mr-1">{pt.label}：</span>
                        {pt.text}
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
        <ReportSectionHeader title="0.2 核心目标完成情况" />

        <div className="space-y-2">
          <div className="hidden lg:grid lg:grid-cols-[84px_536px_minmax(0,1fr)] xl:grid-cols-[92px_596px_minmax(0,1fr)] gap-x-6 xl:gap-x-8 px-4 sm:px-6 py-2.5 bg-[#f3f1ec] text-[12.5px] font-semibold text-[#57534e] items-center">
            <div>维度</div>
            <div className={`grid ${METRIC_SUBGRID} items-center`}>
              <div>指标</div>
              <div>年初</div>
              <div>年末</div>
              <div>幅度</div>
              <div>变化</div>
            </div>
            <div>走势</div>
          </div>
          <div className="border-t border-b border-[#e5e2da] divide-y divide-[#e5e2da]/70">
            {dimensions.map((dim, idx) => renderDimensionRow(dim, idx))}
          </div>
          <p className="text-[12.5px] text-[#57534e] pt-1 leading-relaxed tabular-nums">
            {highlightNumbers(
              "口径：编制年初 524 人、26 Q4 实盘 356 人（按 500 万单人均 ~14,045 单），288 人与 17,361 单为 Q4 目标；时效按系统 0.25 分 / 人工 8.0 分加权测算；11–12 月收官实盘及规则/特征精确盘点数【待补充】。"
            )}
          </p>
        </div>
      </div>

      {/* 0.3 当前风控处于阶段 */}
      <div
        id="section-0.3"
        className="report-module-stack scroll-mt-14"
      >
        <ReportSectionHeader title="0.3 当前风控处于阶段" />
        <InterceptionScissorValidation />
      </div>
    </div>
  );
};

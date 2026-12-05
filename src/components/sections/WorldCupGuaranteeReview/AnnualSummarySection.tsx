import React from "react";
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
import { SummaryBox, highlightNumbers } from "./utils";
import {
  ReportSectionHeader,
  ReportTableFrame,
} from "../../ReportSections";
import { QuarterlyTrendChart, QuarterlyTrendConfig } from "./QuarterlyTrendChart";

interface MetricComparison {
  beforeLabel: string;
  beforeValue: string;
  afterLabel: string;
  afterValue: string;
  changeLabel: string;
  changeValue: string;
  changeTrend: "up" | "down";
  deltaLabel: string;
  deltaValue: string;
  deltaTrend: "up" | "down";
}

interface DimensionBlock extends MetricComparison {
  index: string;
  title: string;
  secondaryMetric?: MetricComparison;
  quarterlyTrend: QuarterlyTrendConfig;
  summaryExplanation: string;
  summaryPoints?: Array<{ key: string; desc: string }>;
}

const dimensions: DimensionBlock[] = [
  {
    index: "01",
    title: "人效",
    beforeLabel: "26年初(人数)",
    beforeValue: "524人",
    afterLabel: "26年末(人数)",
    afterValue: "288人",
    changeLabel: "总体压降",
    changeValue: "-45.0%",
    changeTrend: "down",
    deltaLabel: "人数净减",
    deltaValue: "-236 人",
    deltaTrend: "down",
    secondaryMetric: {
      beforeLabel: "26年初(人效)",
      beforeValue: "9,542单",
      afterLabel: "26年末(人效)",
      afterValue: "17,361单",
      changeLabel: "总体提升",
      changeValue: "+81.9%",
      changeTrend: "up",
      deltaLabel: "人均净增",
      deltaValue: "+7,819 单",
      deltaTrend: "up",
    },
    quarterlyTrend: {
      unit: "人 / 单",
      chartType: "barLine",
      seriesLabels: ["总在职人数（左轴）", "人均订单数（右轴）"],
      yDomain: [0, 650],
      yTickFormatter: (v: number) => `${v}人`,
      secondaryYDomain: [0, 22000],
      secondaryYTickFormatter: (v: number) => (v === 0 ? "0" : `${(v / 10000).toFixed(1)}万`),
      data: [
        { quarter: "26 Q1", value: 515, displayValue: "515人", secondaryValue: 9709, secondaryDisplayValue: "9,709单" },
        { quarter: "26 Q2", value: 487, displayValue: "487人", secondaryValue: 10267, secondaryDisplayValue: "10,267单" },
        { quarter: "26 Q3", value: 456, displayValue: "456人", secondaryValue: 10965, secondaryDisplayValue: "10,965单" },
        { quarter: "26 Q4", value: 288, displayValue: "288人", secondaryValue: 17361, secondaryDisplayValue: "17,361单" },
      ],
    },
    summaryExplanation:
      "推进系统自动审单替代人工并动态调配职场，总在职人数由 524 人压降至 288 人（-45.0%，口径与「1.2 人员分布」一致）；按「4.2」月均 500w 总单量 ÷ 各期在职人数折算，人均订单数由 9,542 单跃升至 17,361 单（+81.9%），实现编制精简与人均产能协同提效。",
  },
  {
    index: "02",
    title: "时效",
    beforeLabel: "26年初",
    beforeValue: "4.13分",
    afterLabel: "26年末",
    afterValue: "2.96分",
    changeLabel: "总体提速",
    changeValue: "+28.2%",
    changeTrend: "up",
    deltaLabel: "单均缩短",
    deltaValue: "-1.17 分钟",
    deltaTrend: "down",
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
    summaryExplanation:
      "沿用「4.2 带来核心收益」加权口径（系统占比×0.25 分 + 人工占比×8.00 分，Q1–Q3 按各季系统出单均值折算，Q4 按 9.30 全量 65.00% 测算），伴随系统自动化占比提升与跨部门线上工单替代线下核对，单均审核时长由 4.13 分钟缩短至 2.96 分钟（+28.2%）。",
  },
  {
    index: "03",
    title: "质量",
    beforeLabel: "26年初",
    beforeValue: "0.141%",
    afterLabel: "26年末",
    afterValue: "0.072%",
    changeLabel: "差错压降",
    changeValue: "-48.9%",
    changeTrend: "down",
    deltaLabel: "质量提升",
    deltaValue: "+1.96 倍",
    deltaTrend: "up",
    quarterlyTrend: {
      unit: "%",
      chartType: "line",
      yDomain: [0, 0.26],
      yTickFormatter: (v: number) => `${v.toFixed(2)}%`,
      data: [
        { quarter: "26 Q1", value: 0.205, displayValue: "0.205%" },
        { quarter: "26 Q2", value: 0.105, displayValue: "0.105%" },
        { quarter: "26 Q3", value: 0.090, displayValue: "0.090%" },
        { quarter: "26 Q4", value: 0.072, displayValue: "0.072%" },
      ],
    },
    summaryExplanation:
      "源自「4.2 带来核心收益」月度系统质检差错率统计，通过规则引擎前置承接低风险订单并让人工聚焦高危单复核，形成「单量聚焦—误判减少—结论回流」正循环，质检差错率由 0.141% 压降至 9.30 全量节点的 0.072%（-48.9%，质量提升 1.96 倍）。",
  },
  {
    index: "04",
    title: "安全",
    beforeLabel: "26年初",
    beforeValue: "248人",
    afterLabel: "26年末",
    afterValue: "192人",
    changeLabel: "总体压降",
    changeValue: "-22.58%",
    changeTrend: "down",
    deltaLabel: "人数净减",
    deltaValue: "-56 人",
    deltaTrend: "down",
    quarterlyTrend: {
      unit: "人",
      chartType: "bar",
      yDomain: [0, 320],
      yTickFormatter: (v: number) => `${v}`,
      data: [
        { quarter: "26 Q1", value: 248, displayValue: "248人" },
        { quarter: "26 Q2", value: 248, displayValue: "248人" },
        { quarter: "26 Q3", value: 192, displayValue: "192人" },
        { quarter: "26 Q4", value: 192, displayValue: "192人" },
      ],
    },
    summaryExplanation:
      "源自「L3.2 稽查违规监控」审计统计（Q2 实盘 248 人、Q3 实盘 192 人，Q1 与 Q4 暂沿用对应基线占位），依托四道安全防线、专职 L3 日常巡检与敏感操作全量留痕追责，发现违规人数压降 22.58%（净减 56 人）。",
  },
  {
    index: "05",
    title: "资产",
    beforeLabel: "26年初(规则)",
    beforeValue: "21项",
    afterLabel: "26年末(规则)",
    afterValue: "50+项",
    changeLabel: "规则增幅",
    changeValue: "+138%",
    changeTrend: "up",
    deltaLabel: "规则净增",
    deltaValue: "+29 项",
    deltaTrend: "up",
    secondaryMetric: {
      beforeLabel: "26年初(特征)",
      beforeValue: "0项",
      afterLabel: "26年末(特征)",
      afterValue: "100+项",
      changeLabel: "体系建设",
      changeValue: "从0到1",
      changeTrend: "up",
      deltaLabel: "特征沉淀",
      deltaValue: "+100+ 项",
      deltaTrend: "up",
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
        { quarter: "26年初", value: 21, displayValue: "21项", secondaryValue: 0, secondaryDisplayValue: "0项" },
        { quarter: "26年末", value: 50, displayValue: "50+项", secondaryValue: 100, secondaryDisplayValue: "100+项" },
      ],
    },
    summaryExplanation:
      "源自「4.3 云盾风控体系」，治理前核心痛点在于「留不住、不均齐、难管住」（套利规则 0 项、特征体系 0 项，仅 21 项基础额度规则）；9.30 全量上线后正式沉淀为 50+ 项系统规则与 100+ 项风控特征，将个人经验真正转化为归属平台的长期系统资产：",
    summaryPoints: [
      { key: "留不住 · 不是公司资产", desc: "风控经验留在个人脑子里，人员一流动能力就走" },
      { key: "不均齐 · 水平参差不齐", desc: "个人能力差异大，且老员工不愿分享核心本领" },
      { key: "难管住 · 状态与违规", desc: "人易疲劳状态波动，且存在越权操作等违规风险" },
    ],
  },
];

const earlyYearPillars = [
  {
    index: "01",
    title: "云盾审核",
    directive: "坚决推进系统为核心的风控体系",
    thinking: "破除重人力经验、轻系统沉淀的审核惯性，将系统自动化作为提质增效的核心切入点。",
    execution: "搭建「云盾」自动审单与规则特征引擎，沉淀 50+ 项规则与 100+ 项特征，低风险系统放行、高危人工复核。",
    targetChapter: "对应落地：4.0 云盾审核",
  },
  {
    index: "02",
    title: "安全合规",
    directive: "全部升级内控安全",
    thinking: "针对权限越界、敏感数据导出与线下沟通盲区，对内控安全防线进行全链路体系化重构。",
    execution: "建成 L0–L3 四道防御体系，落地权限分级、敏感操作限制、线上工单流转与 L3 专职巡检追责止损。",
    targetChapter: "对应落地：3.0 安全合规 · 5.2 安全",
  },
  {
    index: "03",
    title: "组织升级",
    directive: "优胜劣汰",
    thinking: "打破人海战术与平均主义，通过公开透明的量化考评机制推动团队优胜劣汰与骨干聚焦。",
    execution: "按质量与效率双维度量化排序，动态调配职场并清退低效及远程外包人员（在职 524 人 ➔ 288 人）。",
    targetChapter: "对应落地：1.0 组织升级",
  },
  {
    index: "04",
    title: "风控理念",
    directive: "从拦截金导向升级为：质量和效率",
    thinking: "摒弃单纯追求“总拦截金额”的粗放考核导向，回归审核准确性与处理时效的真实业务价值。",
    execution: "将核心标尺聚焦到单均时长（4.13分 ➔ 2.96分）、质检差错率（0.141% ➔ 0.072%）与人均订单数（+81.9%）。",
    targetChapter: "对应落地：0.2 核心目标 · 4.2 核心收益",
  },
];

const strategicDirections = [
  {
    chapterId: "1.0",
    chapterTitle: "组织升级",
    direction: "精简人员编制与调配职场",
    targets: "人效",
    summary:
      "推进系统替代人工、量化考核与职场动态调配，逐步清退远程及外包人员，优化团队结构并提升人均产能。",
  },
  {
    chapterId: "3.0",
    chapterTitle: "安全合规",
    direction: "建立四道防线与专职日常巡检",
    targets: "安全 · 时效",
    summary:
      "明确 L0–L3 四层防御体系，重点落实 L3 专职角色日常巡检、敏感操作全量留痕与违规追责止损。",
  },
  {
    chapterId: "4.0",
    chapterTitle: "云盾审核",
    direction: "建设云盾自动审单并按周调优",
    targets: "人效 · 时效 · 质量 · 资产",
    summary:
      "建设云盾自动审单体系并按周校准规则参数，形成「系统自动放行低风险、人工复核高风险」的分工模式。",
  },
  {
    chapterId: "5.0",
    chapterTitle: "专项",
    direction: "体育、安全与团伙专项推进",
    targets: "安全 · 质量",
    summary:
      "体育专项推进操盘早盘监控、体育工具及拦截体系升级并组建专审小组；安全专项落实 L0 权限升级、L1 敏感操作限制及 L2 风控工单治理；团伙专项构建跨站点关联网状与投注行为识别融合机制。",
  },
];

const renderMetricRow = (metric: MetricComparison, keyPrefix: string, isSecondary = false) => (
  <div
    key={keyPrefix}
    className={`grid grid-cols-[auto_14px_auto_auto_auto] sm:grid-cols-[1fr_auto_1fr_1.15fr_1.25fr] lg:grid-cols-[102px_18px_102px_116px_130px] xl:grid-cols-[116px_20px_120px_136px_158px] gap-x-2 lg:gap-x-1.5 xl:gap-x-3 gap-y-2.5 items-center ${
      isSecondary ? "pt-4 mt-4 border-t border-slate-200/80" : ""
    }`}
  >
    {/* 第一行：标签 */}
    <div className="text-base sm:text-[17px] xl:text-[19px] font-bold text-slate-950 tracking-tight leading-none whitespace-nowrap">
      {metric.beforeLabel}
    </div>
    <div />
    <div className="text-base sm:text-[17px] xl:text-[19px] font-bold text-slate-950 tracking-tight leading-none whitespace-nowrap">
      {metric.afterLabel}
    </div>
    <div className="text-base sm:text-[17px] xl:text-[19px] font-bold text-slate-950 tracking-tight leading-none whitespace-nowrap">
      {metric.changeLabel}
    </div>
    <div className="text-base sm:text-[17px] xl:text-[19px] font-bold text-slate-950 tracking-tight leading-none whitespace-nowrap">
      {metric.deltaLabel}
    </div>

    {/* 第二行：数值与箭头 */}
    <div className="text-[22px] sm:text-[24px] lg:text-[23px] xl:text-[28px] font-semibold text-slate-600 tabular-nums tracking-tight leading-none whitespace-nowrap">
      {metric.beforeValue}
    </div>
    <div className="flex items-center justify-center">
      <ArrowRight className="w-4 h-4 xl:w-[18px] xl:h-[18px] text-slate-400 shrink-0" />
    </div>
    <div className="text-[22px] sm:text-[24px] lg:text-[23px] xl:text-[28px] font-bold text-slate-950 tabular-nums tracking-tight leading-none whitespace-nowrap">
      {metric.afterValue}
    </div>
    <div className="text-[22px] sm:text-[24px] lg:text-[23px] xl:text-[28px] font-bold text-[#1e40af] tabular-nums tracking-tight leading-none whitespace-nowrap inline-flex items-center gap-1">
      {metric.changeTrend === "down" ? (
        <ArrowDown className="w-[18px] h-[18px] xl:w-[22px] xl:h-[22px] shrink-0 text-[#1e40af] stroke-[2.75]" />
      ) : (
        <ArrowUp className="w-[18px] h-[18px] xl:w-[22px] xl:h-[22px] shrink-0 text-[#1e40af] stroke-[2.75]" />
      )}
      <span>{metric.changeValue}</span>
    </div>
    <div className="text-[22px] sm:text-[24px] lg:text-[23px] xl:text-[28px] font-bold text-slate-950 tabular-nums tracking-tight leading-none whitespace-nowrap inline-flex items-center gap-1">
      {metric.deltaTrend === "down" ? (
        <ArrowDown className="w-[18px] h-[18px] xl:w-[22px] xl:h-[22px] shrink-0 text-slate-950 stroke-[2.75]" />
      ) : (
        <ArrowUp className="w-[18px] h-[18px] xl:w-[22px] xl:h-[22px] shrink-0 text-slate-950 stroke-[2.75]" />
      )}
      <span>{metric.deltaValue}</span>
    </div>
  </div>
);

const renderDimensionCard = (dim: DimensionBlock) => (
  <div
    key={dim.index}
    className="px-3.5 py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-[88px_510px_minmax(0,1fr)] xl:grid-cols-[100px_630px_minmax(0,1fr)] gap-x-3 xl:gap-x-4 gap-y-4 items-start lg:items-center"
  >
    {/* 第一列：核心目标 */}
    <div className="text-xl xl:text-[22px] font-bold text-slate-950 tracking-tight leading-none whitespace-nowrap">
      <span className="text-[#1e40af] mr-1">{dim.index}</span>
      {dim.title}
    </div>

    {/* 第二列：指标变化（两行对齐：表头行 + 数值行，带向上/向下箭头，支持双指标纵向对比） */}
    <div className="lg:border-l lg:border-slate-200/80 lg:pl-4 xl:pl-5">
      {renderMetricRow(dim, `${dim.index}-primary`)}
      {dim.secondaryMetric && renderMetricRow(dim.secondaryMetric, `${dim.index}-secondary`, true)}
    </div>

    {/* 第三列：季度趋势图表 */}
    <div className="min-w-0 lg:border-l lg:border-slate-200/80 lg:pl-3.5 xl:pl-4">
      <QuarterlyTrendChart config={dim.quarterlyTrend} />
    </div>

    {/* 跨三列：总结说明模块 */}
    <div className="lg:col-span-3 bg-[#f8fafc] border border-slate-200/90 px-4 py-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
      <span className="font-bold text-[#1e40af] shrink-0 whitespace-nowrap">
        总结说明
      </span>
      <div className="min-w-0 flex-1">
        <div>{highlightNumbers(dim.summaryExplanation)}</div>
        {dim.summaryPoints && dim.summaryPoints.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-2 pt-2.5 mt-2.5 border-t border-slate-200/80 text-sm leading-relaxed">
            {dim.summaryPoints.map((pt) => (
              <div key={pt.key} className="flex items-start gap-1.5">
                <span className="text-[#1e40af] font-bold shrink-0">·</span>
                <span>
                  <strong className="font-semibold text-slate-950">{pt.key}：</strong>
                  {pt.desc}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);

export const AnnualSummarySection: React.FC = () => {
  return (
    <div id="section-annual-summary" className="report-chapter-content">
      {/* 年度总结导语 */}
      <SummaryBox
        variant="chapter"
        lead="2026 年围绕「[[人效、时效、质量、安全、资产]]」五个核心目标系统重塑审核体系，实现编制精简与人效跃升、处理提速、差错下降、风险受控与风控资产沉淀。"
      >
        {highlightNumbers(
          "对内推进[[云盾系统自动审单]]、精简人员编制并建立四道安全防线；对外关停线下工作群、取消冗余核对环节，将跨部门协作全部迁入线上工单流转。"
        )}
      </SummaryBox>

      {/* 模块一：0.1 年初思考：破局思路与推进主线 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="0.1 年初思考：破局思路与推进主线"
          rightContent={
            <span className="text-sm sm:text-base text-slate-600">
              年初定调与四大核心抓手
            </span>
          }
        />

        <SummaryBox
          variant="module"
          lead="2026 年初面对人员规模大、风控经验留在人脑及安全效率承压的现状，确立了[[云盾审核、安全合规、组织升级、风控理念]]四大推进主线，先定方向、再拆指标、逐层落地。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-slate-200 border-t-[1.5px] border-t-slate-900 border-b border-b-slate-300 border-x border-x-slate-200">
          {earlyYearPillars.map((pillar) => (
            <div key={pillar.index} className="bg-white p-5 flex flex-col gap-3.5">
              <div className="space-y-2.5">
                <div className="text-lg font-bold text-slate-950 tracking-tight leading-snug">
                  <span className="text-[#1e40af] mr-1.5 tabular-nums">{pillar.index}</span>
                  {pillar.title}
                </div>
                <div className="md:min-h-[54px] flex items-center text-[15px] font-semibold text-[#1e40af] bg-[#f8faff] border border-[#1e40af]/20 px-3 py-1.5 leading-snug">
                  {pillar.directive}
                </div>
              </div>

              <div className="space-y-2 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                <p>
                  <strong className="font-semibold text-slate-950">核心思路：</strong>
                  {highlightNumbers(pillar.thinking)}
                </p>
                <p>
                  <strong className="font-semibold text-slate-950">落地推进：</strong>
                  {highlightNumbers(pillar.execution)}
                </p>
              </div>

              <div className="mt-auto pt-2.5 border-t border-slate-100 text-sm font-medium text-slate-500 tabular-nums">
                {pillar.targetChapter}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 模块二：0.2 核心目标：核心目标年度完成情况 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="0.2 核心目标：核心目标年度完成情况"
          rightContent={
            <span className="text-sm sm:text-base text-slate-600">
              五维指标对比与趋势演进
            </span>
          }
        />

        <SummaryBox
          variant="module"
          lead="总在职人数压降 45.0% 的同时[[未牺牲效率、质量与风控防线]]，反而实现人均订单数 +81.9%、单均提速 +28.2%、差错率压降 48.9% 与违规人数压降 22.58%，并将人脑经验沉淀为 [[50+ 项规则与 100+ 项特征]]的平台系统资产。"
        />

        <div className="border-t-[1.5px] border-t-slate-900 border-b border-b-slate-300 bg-white">
          <div className="hidden lg:grid lg:grid-cols-[88px_510px_minmax(0,1fr)] xl:grid-cols-[100px_630px_minmax(0,1fr)] gap-3 xl:gap-4 px-3.5 py-3 text-[15px] xl:text-[17px] font-bold text-slate-950 bg-[#f8fafc] border-b border-slate-300 whitespace-nowrap">
            <div>核心目标</div>
            <div className="lg:pl-4 xl:pl-5">指标变化</div>
            <div className="lg:pl-3.5 xl:pl-4">趋势演进</div>
          </div>
          <div className="divide-y divide-slate-200">
            {dimensions.map(renderDimensionCard)}
          </div>
        </div>
      </div>

      {/* 模块三：0.3 实现路径：核心目标拆解落地方向 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="0.3 实现路径：核心目标拆解落地方向"
          rightContent={
            <span className="text-sm sm:text-base text-slate-600">
              路径概览 · 详参 1.0 · 3.0 · 4.0 · 5.0 章节
            </span>
          }
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr>
                <th className="w-[16%]">对应章节</th>
                <th className="w-[24%]">推进方向</th>
                <th className="w-[16%]">对应目标</th>
                <th className="w-[44%]">主要做法</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {strategicDirections.map((item) => (
                <tr key={item.chapterId}>
                  <td className="align-top">
                    <span className="font-semibold text-slate-950 tabular-nums">
                      <span className="text-[#1e40af] mr-1.5">{item.chapterId}</span>
                      {item.chapterTitle}
                    </span>
                  </td>
                  <td className="align-top font-semibold text-slate-900">
                    {item.direction}
                  </td>
                  <td className="align-top font-semibold text-[#1e40af]">
                    {item.targets}
                  </td>
                  <td className="align-top text-slate-700 leading-relaxed">
                    {item.summary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

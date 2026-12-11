import React from "react";
import { highlightNumbers } from "./utils";
import { ReportSectionHeader } from "../../ReportSections";
import { QuarterlyTrendChart, QuarterlyTrendConfig } from "./QuarterlyTrendChart";

interface MetricComparison {
  beforeLabel: string;
  beforeValue: string;
  afterLabel: string;
  afterValue: string;
  changeLabel: string;
  changeValue: string;
  deltaLabel: string;
  deltaValue: string;
}

interface DimensionBlock extends MetricComparison {
  index: string;
  title: string;
  secondaryMetric?: MetricComparison;
  quarterlyTrend: QuarterlyTrendConfig;
  summaryExplanation: string;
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
    deltaLabel: "人数净减",
    deltaValue: "-236 人",
    secondaryMetric: {
      beforeLabel: "26年初(人效)",
      beforeValue: "9,542单",
      afterLabel: "26年末(人效)",
      afterValue: "17,361单",
      changeLabel: "总体提升",
      changeValue: "+81.9%",
      deltaLabel: "人均净增",
      deltaValue: "+7,819 单",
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
      "云盾系统替代人工审单，远程与外包全部清退为 0（0 人 0 订单），在职人数由 524 人压降至当前 356 人、26 Q4 目标 [[288 人]]（-45.0%）；按月均 500w 总单量折算，人均月审单效率提升 +81.9%。",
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
    deltaLabel: "单均缩短",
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
    summaryExplanation:
      "系统自动放行升至 65.00%，叠加跨部门流转迁入线上工单、去掉冗余核对，加权审单均长从 4.13 分降至 2.96 分（提速 +28.2%，系统 0.25 分 / 人工 8.00 分）。",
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
    deltaLabel: "质量提升",
    deltaValue: "1.96 倍",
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
      "低风险单系统秒放、人工聚焦高危单并按周将复查问题反哺规则库，系统质检差错率由 0.141% 降至 0.072%（-48.9%，准确率提升 1.96 倍）。",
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
    deltaLabel: "人数净减",
    deltaValue: "-56 人",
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
      "依托 L0–L3 四道防线与专职日常巡检、敏感操作全量留痕，内控违规人数由 248 人降至 192 人（-22.58%，净减 56 人）。",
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
    deltaLabel: "规则净增",
    deltaValue: "+29 项",
    secondaryMetric: {
      beforeLabel: "26年初(特征)",
      beforeValue: "0项",
      afterLabel: "26年末(特征)",
      afterValue: "100+项",
      changeLabel: "体系建设",
      changeValue: "从0到1",
      deltaLabel: "特征新增",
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
        { quarter: "26年初", value: 21, displayValue: "21项", secondaryValue: 0, secondaryDisplayValue: "0项" },
        { quarter: "26年末", value: 50, displayValue: "50+项", secondaryValue: 100, secondaryDisplayValue: "100+项" },
      ],
    },
    summaryExplanation:
      "扭转过去人工审单**「留不住、不均齐、难管住」**困局，将一线经验沉淀为 50+ 项系统规则与 100+ 项风控特征，正式转化为平台可复用的组织资产。",
  },
];

const earlyYearPillars = [
  {
    index: "01",
    title: "组织升级",
    directive: "优胜劣汰 · 编制重塑",
    detail:
      "退出人海战术，按质量与效率指标末位淘汰；全面清退远程与外包（现 0 人 0 订单），在职 524 人 ➔ 当前 356 人 ➔ 目标 288 人。",
    targetChapter: "1.0 组织升级",
    targetHref: "#section-1.0",
  },
  {
    index: "02",
    title: "安全合规",
    directive: "四道防线 · 内控升级",
    detail:
      "落地 L0–L3 防线：按岗拆权、限制敏感导出与修改、关停线下群转线上工单，并配 L3 专职日巡与追责。",
    targetChapter: "3.0 安全合规",
    targetHref: "#section-3.0",
  },
  {
    index: "03",
    title: "云盾审核",
    directive: "系统主导 · 经验资产化",
    detail:
      "以云盾自动审单替代人手，沉淀 50+ 规则与 100+ 特征；低风险单秒级放行，高危单交人工复核。",
    targetChapter: "4.0 云盾审核",
    targetHref: "#section-4.0",
  },
];

const strategicDirections = [
  {
    chapterId: "1.0",
    chapterTitle: "组织升级",
    targets: "人效",
    direction: "精简人员编制与调配职场",
    summary: "清退远程与外包至 0 人 0 订单，结合绩效淘汰与场地调整，减员同时提升人均审单量。",
  },
  {
    chapterId: "3.0",
    chapterTitle: "安全合规",
    targets: "安全 · 时效",
    direction: "建立四道防线与专职日巡",
    summary: "打通 L0–L3 四层防御与操作全量留痕，L3 专岗每日核查明文、红利与 IM 风险并追责止损。",
  },
  {
    chapterId: "4.0",
    chapterTitle: "云盾审核",
    targets: "人效 · 时效 · 质量 · 资产",
    direction: "建设云盾自动审单并按周调优",
    summary: "三层闭环架构于 11 月推全，系统放行率达 65.00% 且差错率降至 0.072%，每周样本回溯反哺策略。",
  },
  {
    chapterId: "5.0",
    chapterTitle: "专项升级",
    targets: "安全 · 质量",
    direction: "体育、安全与团伙三大专项攻坚",
    summary: "体育早盘/工具/专审联动；安全落地凭单权限与 11 项工单；团伙打通显性关联与隐形同手法聚团。",
  },
];

const renderMetricRow = (metric: MetricComparison, keyPrefix: string, isSecondary = false) => (
  <div
    key={keyPrefix}
    className={`grid grid-cols-[auto_16px_auto_auto_auto] sm:grid-cols-[1fr_auto_1fr_1fr_1.15fr] lg:grid-cols-[100px_18px_100px_106px_124px] xl:grid-cols-[112px_20px_112px_120px_142px] gap-x-2 xl:gap-x-3 gap-y-2 items-baseline ${
      isSecondary ? "pt-4 mt-4 border-t border-[#e5e2da]" : ""
    }`}
  >
    <div className="text-sm font-medium text-[#57534e] whitespace-nowrap">{metric.beforeLabel}</div>
    <div />
    <div className="text-sm font-medium text-[#57534e] whitespace-nowrap">{metric.afterLabel}</div>
    <div className="text-sm font-medium text-[#57534e] whitespace-nowrap">{metric.changeLabel}</div>
    <div className="text-sm font-medium text-[#57534e] whitespace-nowrap">{metric.deltaLabel}</div>

    <div className="text-[20px] sm:text-[22px] xl:text-[24px] font-semibold text-[#78716c] tabular-nums tracking-tight leading-none whitespace-nowrap">
      {metric.beforeValue}
    </div>
    <div className="text-center text-sm text-[#a8a29e]">➔</div>
    <div className="text-[20px] sm:text-[22px] xl:text-[24px] font-bold text-[#141413] tabular-nums tracking-tight leading-none whitespace-nowrap">
      {metric.afterValue}
    </div>
    <div className="text-[20px] sm:text-[22px] xl:text-[24px] font-bold text-[#1b3b82] tabular-nums tracking-tight leading-none whitespace-nowrap">
      {metric.changeValue}
    </div>
    <div className="text-[20px] sm:text-[22px] xl:text-[24px] font-bold text-[#141413] tabular-nums tracking-tight leading-none whitespace-nowrap">
      {metric.deltaValue}
    </div>
  </div>
);

const renderDimensionRow = (dim: DimensionBlock) => (
  <div
    key={dim.index}
    className="py-6 grid grid-cols-1 lg:grid-cols-[84px_490px_minmax(0,1fr)] xl:grid-cols-[96px_556px_minmax(0,1fr)] gap-x-6 xl:gap-x-8 gap-y-4 items-start lg:items-center"
  >
    <div className="text-xl xl:text-[22px] font-bold text-[#141413] tracking-tight leading-none whitespace-nowrap">
      <span className="text-[#1b3b82] mr-1.5 tabular-nums">{dim.index}</span>
      {dim.title}
    </div>

    <div>
      {renderMetricRow(dim, `${dim.index}-primary`)}
      {dim.secondaryMetric && renderMetricRow(dim.secondaryMetric, `${dim.index}-secondary`, true)}
    </div>

    <div className="min-w-0">
      <QuarterlyTrendChart config={dim.quarterlyTrend} />
    </div>

    <div className="lg:col-span-3 lg:pl-[108px] xl:pl-[128px] pt-2 text-sm sm:text-[15.5px] text-[#57534e] leading-relaxed max-w-[84ch]">
      {highlightNumbers(dim.summaryExplanation)}
    </div>
  </div>
);

export const AnnualSummarySection: React.FC = () => {
  return (
    <div id="section-annual-summary" className="report-chapter-content">
      {/* 0.1 年初思考：非对称 4/8 编辑分栏 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="0.1 年初思考：工作思路与重点"
          rightContent={<span>年初定位与三大推进主线</span>}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-start pt-1">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-sm font-semibold text-[#1b3b82]">战略转向</div>
            <p className="text-base sm:text-[17.5px] font-medium text-[#141413] leading-relaxed">
              {highlightNumbers(
                "2026 年围绕「[[人效、时效、质量、安全、资产]]」五项目标，将风控重心由单点拦截升级为[[质量效率并重与平台全局安全]]。"
              )}
            </p>
          </div>

          <div className="lg:col-span-8 border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#edeae2]">
            {earlyYearPillars.map((pillar) => (
              <div
                key={pillar.index}
                className="py-4 grid grid-cols-1 sm:grid-cols-[120px_minmax(0,1fr)] gap-x-6 gap-y-1.5 items-baseline"
              >
                <div className="font-bold text-[#141413] text-base tabular-nums whitespace-nowrap">
                  <span className="text-[#1b3b82] mr-1.5">{pillar.index}</span>
                  {pillar.title}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#1b3b82] text-base leading-snug">
                      {pillar.directive}
                    </span>
                    <a
                      href={pillar.targetHref}
                      className="text-sm text-[#57534e] hover:text-[#1b3b82] hover:underline underline-offset-4 tabular-nums whitespace-nowrap"
                    >
                      {pillar.targetChapter} ↗
                    </a>
                  </div>
                  <p className="text-sm sm:text-[15.5px] text-[#292524] leading-relaxed">
                    {highlightNumbers(pillar.detail)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 0.2 年度核心目标完成情况 */}
      <div id="section-0.2" className="report-module-stack scroll-mt-6">
        <ReportSectionHeader
          title="0.2 年度核心目标完成情况"
          rightContent={<span>五个目标前后对比与过程演进</span>}
        />

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2]">
          <div className="hidden lg:grid lg:grid-cols-[84px_490px_minmax(0,1fr)] xl:grid-cols-[96px_556px_minmax(0,1fr)] gap-x-6 xl:gap-x-8 py-3 text-[15px] font-semibold text-[#141413] border-b border-[#cfcbc2] whitespace-nowrap">
            <div>核心目标</div>
            <div>指标变化</div>
            <div>过程趋势</div>
          </div>
          <div className="divide-y divide-[#e5e2da]">
            {dimensions.map(renderDimensionRow)}
          </div>
        </div>
      </div>

      {/* 0.3 推进路径：各章主要做法（开放式索引矩阵表，避免卡片复制） */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="0.3 推进路径：各章主要做法"
          rightContent={<span>对应 1.0 · 3.0 · 4.0 · 5.0 章节</span>}
        />

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#e5e2da]">
          {strategicDirections.map((item) => (
            <a
              key={item.chapterId}
              href={`#section-${item.chapterId}`}
              className="group py-4 grid grid-cols-1 md:grid-cols-[160px_190px_minmax(0,1fr)_40px] gap-x-6 gap-y-1.5 items-baseline no-underline"
            >
              <div className="font-bold text-[#141413] group-hover:text-[#1b3b82] text-base sm:text-[17px] tabular-nums">
                <span className="text-[#1b3b82] mr-2">{item.chapterId}</span>
                {item.chapterTitle}
              </div>
              <div className="text-sm font-semibold text-[#1b3b82]">
                {item.targets}
              </div>
              <div className="space-y-0.5">
                <div className="font-semibold text-[#141413] text-base">
                  {item.direction}
                </div>
                <p className="text-sm sm:text-[15px] text-[#57534e] leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <div className="hidden md:block text-right text-sm text-[#78716c] group-hover:text-[#1b3b82]">
                ↗
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

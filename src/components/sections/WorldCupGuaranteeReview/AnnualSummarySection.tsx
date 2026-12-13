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
  },
  {
    index: "04",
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
      changeLabel: "新建特征",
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
  },
];

interface ConceptShiftItem {
  index: string;
  name: string;
  targets: string;
  beforeTitle: string;
  beforeDesc: string;
  whyFormula?: boolean;
  whyFormulaNote?: string;
  whyPoints?: { label: string; text: string }[];
  whyText?: string;
  nowTitle: string;
  nowDesc: string;
}

const twoConcepts: ConceptShiftItem[] = [
  {
    index: "01",
    name: "从拦截金导向转变为质量为核心",
    targets: "人效 · 时效 · 质量 · 资产",
    beforeTitle: "拦截金为绝对导向",
    beforeDesc: "以单一结果数字论成败，重结果而轻日常过程质量。",
    whyFormula: true,
    whyFormulaNote:
      "唯有「风控质量」是风控可控因子；质量越高，套利风险与成本越高，套利规模自然越少。",
    whyPoints: [
      {
        label: "01 结果失真",
        text: "提款、HL 派发与套利规模动态变化；实际损失依赖质检发现（如漏 900w/查 110w 对比漏 1000w/查 100w 存在“误区”）。",
      },
      {
        label: "02 两大弊端",
        text: "强绑易诱发「养寇自重」（门坏不修只抓贼）与「水浑鱼多」（环境越差捞越多）。",
      },
    ],
    nowTitle: "以单笔质量为核心，抓“因”带“果”",
    nowDesc:
      "并非不考核拦截金，而是抓每个人每个单子的质量，紧盯「日常工作错误率」核心指标；质量和效率是不会说谎的“因”，做好了，拦截金与整体风控提升是自然发生的“果”。",
  },
  {
    index: "02",
    name: "从风控内部转变为平台信息安全",
    targets: "平台安全 · 全链路内控",
    beforeTitle: "只是以审核为核心的安全",
    beforeDesc: "局限于风控审单内部环节，缺乏前置防护与全局统筹。",
    whyText:
      "单点审核防不住权限越权、敏感信息外泄与线下私聊等跨环节系统性隐患，必须将安全防线前移并覆盖全平台业务链路。",
    nowTitle: "全平台安全合规管控",
    nowDesc:
      "覆盖敏感信息保护、风险预警、专职日巡稽查与按岗拆权模式等全链路治理。",
  },
];

const earlyYearPillars = [
  {
    index: "01",
    title: "组织升级",
    directive: "压缩编制、重塑考核",
    targets: "人效",
    detail:
      "清退远程与外包至 0 人 0 订单，改单人考核为按组竞争，编制 524 ➔ 356 ➔ 目标 288 人。",
    targetChapter: "1.0 组织升级",
    targetHref: "#section-1.0",
  },
  {
    index: "02",
    title: "安全合规",
    directive: "管住权限与线下群",
    targets: "时效 · 质量（承接平台信息安全理念）",
    detail:
      "按岗拆权、限制敏感操作、关停线下群入工单，配 L3 专职日巡与追责挽损。",
    targetChapter: "3.0 安全合规",
    targetHref: "#section-3.0",
  },
  {
    index: "03",
    title: "云盾审核",
    directive: "系统接管低风险单",
    targets: "人效 · 时效 · 质量 · 资产",
    detail:
      "低风险单秒级直放，人工聚焦高危单，经验沉淀为 50+ 规则与 100+ 特征。",
    targetChapter: "4.0 云盾审核",
    targetHref: "#section-4.0",
  },
];

const strategicDirections = [
  {
    chapterId: "1.0",
    chapterTitle: "组织升级",
    targets: "人效",
    direction: "精简编制并调整职场",
    summary: "清退外包与远程，集中职场分布，压降人力同时拉升人均月审单。",
  },
  {
    chapterId: "3.0",
    chapterTitle: "安全合规",
    targets: "时效 · 平台安全",
    direction: "四道防线与专职日巡",
    summary: "敏感操作全留痕，L3 专岗日巡明文、红利、改参、登录与 IM 风险。",
  },
  {
    chapterId: "4.0",
    chapterTitle: "云盾审核",
    targets: "人效 · 时效 · 质量 · 资产",
    direction: "三层分流与周度校准",
    summary: "系统直出 65.00%、差错率降至 0.072%，每周抽查样本修规。",
  },
  {
    chapterId: "5.0",
    chapterTitle: "专项升级",
    targets: "质量 · 平台安全",
    direction: "体育、安全与团伙攻坚",
    summary: "体育先 C 后 B 专审，安全凭单拆权入单，团伙推三轨识别与打负模型。",
  },
];

const renderMetricRow = (metric: MetricComparison, keyPrefix: string, isSecondary = false) => (
  <div
    key={keyPrefix}
    className={`grid grid-cols-[auto_16px_auto_auto_auto] sm:grid-cols-[1fr_auto_1fr_1fr_1.15fr] lg:grid-cols-[100px_18px_100px_106px_124px] xl:grid-cols-[112px_20px_112px_120px_142px] gap-x-2 xl:gap-x-3 gap-y-2 items-baseline ${
      isSecondary ? "pt-4 mt-4" : ""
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
    <div className="text-center text-sm text-[#78716c]">➔</div>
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

const renderDimensionRow = (dim: DimensionBlock, idx: number) => (
  <div
    key={dim.index}
    className={`py-7 px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[84px_490px_minmax(0,1fr)] xl:grid-cols-[96px_556px_minmax(0,1fr)] gap-x-8 xl:gap-x-10 gap-y-4 items-start lg:items-center ${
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
      <QuarterlyTrendChart config={dim.quarterlyTrend} />
    </div>
  </div>
);

export const AnnualSummarySection: React.FC = () => {
  return (
    <div id="section-annual-summary" className="report-chapter-content">
      {/* 0.1 年初思考：两个理念 ➔ 三条主线 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="0.1 年初思路：两个理念与三条主线" />

        <div className="space-y-8 pt-1">
          {/* 第一层：两个核心理念 */}
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold tracking-wider text-[#1b3b82]">
                两个核心理念
              </div>
              <div className="text-xs sm:text-sm text-[#57534e]">
                2026 年风控工作总重心
              </div>
            </div>

            <div className="space-y-5">
              {twoConcepts.map((concept) => (
                <div
                  key={concept.index}
                  className="bg-[#f3f1ec] p-6 sm:p-7 space-y-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-display text-[19px] font-bold text-[#141413] tabular-nums">
                      <span className="text-[#78716c] font-sans font-medium text-xs mr-2">{concept.index}</span>
                      {concept.name}
                    </div>
                    <span className="text-xs text-[#57534e]">{concept.targets}</span>
                  </div>

                  {/* 三列演进布局：第1列 原来 ➔ 第2列 为什么变化 ➔ 第3列 现在 */}
                  <div className="grid grid-cols-1 lg:grid-cols-[0.78fr_1.38fr_1.04fr] gap-4 items-stretch">
                    {/* 第一列：原来 */}
                    <div className="bg-[#faf9f6]/60 p-5 flex flex-col justify-start gap-2.5">
                      <div className="flex items-center justify-between text-xs font-medium text-[#78716c]">
                        <span>原来</span>
                        <span className="hidden lg:inline text-[#a8a29e]">➔</span>
                      </div>
                      <div className="text-[15px] font-bold text-[#57534e] leading-snug">
                        {concept.beforeTitle}
                      </div>
                      <p className="text-[13px] text-[#57534e] leading-[1.68]">
                        {concept.beforeDesc}
                      </p>
                    </div>

                    {/* 第二列：为什么变化 */}
                    <div className="bg-[#faf9f6]/85 p-5 flex flex-col justify-start gap-3">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#1b3b82]">
                        <span>为什么变化</span>
                        <span className="hidden lg:inline text-[#1b3b82]/60">➔</span>
                      </div>

                      {concept.whyFormula ? (
                        <div className="space-y-3">
                          <div className="bg-[#f3f1ec] px-3.5 py-2.5 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-semibold text-[#141413] leading-relaxed">
                              <span>拦截金额 = (提款规模 + 红利规模) ×</span>
                              <span className="inline-flex items-center gap-1 bg-[#faf9f6] px-2 py-0.5 text-[#b91c1c]">
                                套利规模
                                <span className="text-[15px] font-extrabold leading-none">↓</span>
                              </span>
                              <span>×</span>
                              <span className="inline-flex items-center gap-1 bg-[#faf9f6] px-2 py-0.5 text-[#1b3b82]">
                                风控质量
                                <span className="text-[15px] font-extrabold leading-none">↑</span>
                              </span>
                            </div>
                            <div className="text-[11.5px] text-[#57534e] leading-relaxed">
                              {concept.whyFormulaNote}
                            </div>
                          </div>

                          <div className="space-y-2">
                            {concept.whyPoints?.map((pt) => (
                              <div
                                key={pt.label}
                                className="text-[12.5px] text-[#57534e] leading-[1.65] tabular-nums"
                              >
                                <span className="font-semibold text-[#141413] mr-1.5">
                                  {pt.label}：
                                </span>
                                {pt.text}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <p className="text-[13.5px] text-[#292524] leading-[1.72]">
                          {concept.whyText}
                        </p>
                      )}
                    </div>

                    {/* 第三列：现在 */}
                    <div className="bg-[#faf9f6] p-5 flex flex-col justify-start gap-2.5">
                      <div className="text-xs font-semibold text-[#1b3b82]">
                        现在
                      </div>
                      <div className="text-[15px] font-bold text-[#141413] leading-snug">
                        {concept.nowTitle}
                      </div>
                      <p className="text-[13px] text-[#292524] leading-[1.7]">
                        {concept.nowDesc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 第二层：三条实施主线 */}
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold tracking-wider text-[#1b3b82]">
                三条实施主线
              </div>
              <div className="text-xs sm:text-sm text-[#57534e]">
                ↓ 围绕两个核心理念拆解三条全年落地抓手
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {earlyYearPillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="bg-[#f3f1ec] p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="font-bold text-[#141413] text-[17px] tabular-nums">
                        <span className="text-[#78716c] font-medium text-xs mr-2">{pillar.index}</span>
                        {pillar.title}
                      </div>
                      <a
                        href={pillar.targetHref}
                        className="text-xs text-[#57534e] hover:text-[#1b3b82] hover:underline underline-offset-4 tabular-nums whitespace-nowrap"
                      >
                        {pillar.targetChapter} ↗
                      </a>
                    </div>

                    <div className="font-semibold text-[#1b3b82] text-[14.5px] leading-snug">
                      {pillar.directive}
                    </div>

                    <p className="text-sm text-[#292524] leading-[1.72]">
                      {highlightNumbers(pillar.detail)}
                    </p>
                  </div>

                  <div className="pt-1 text-xs text-[#57534e]">
                    对应目标：<span className="font-semibold text-[#141413]">{pillar.targets}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 0.2 核心目标完成情况 */}
      <div id="section-0.2" className="report-module-stack scroll-mt-6">
        <ReportSectionHeader title="0.2 核心目标完成情况" />

        <div>
          {dimensions.map((dim, idx) => renderDimensionRow(dim, idx))}
        </div>
      </div>

      {/* 0.3 分章落地脉络：2x2 无框暖灰编辑块 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="0.3 分章落地脉络" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
          {strategicDirections.map((item) => (
            <a
              key={item.chapterId}
              href={`#section-${item.chapterId}`}
              className="group bg-[#f3f1ec] hover:bg-[#ebe8e0] p-6 sm:p-7 flex flex-col justify-between gap-4 no-underline"
            >
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-bold text-[#141413] group-hover:text-[#1b3b82] text-base sm:text-[17px] tabular-nums">
                    <span className="text-[#78716c] font-medium text-sm mr-2">{item.chapterId}</span>
                    {item.chapterTitle}
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-[#57534e] whitespace-nowrap">
                    {item.targets}
                  </span>
                </div>
                <div className="font-semibold text-[#141413] text-[15.5px]">
                  {item.direction}
                </div>
                <p className="text-sm text-[#57534e] leading-[1.72]">
                  {item.summary}
                </p>
              </div>
              <div className="text-xs text-[#78716c] group-hover:text-[#1b3b82] tabular-nums">
                进入 {item.chapterId} ↗
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

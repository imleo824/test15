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
        quarter: "26 Q4(目标)",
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
    beforeLabel: "26年初",
    beforeValue: "4.13分",
    afterLabel: "当前测算",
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
        { quarter: "26 Q4(10月)", value: 2.96, displayValue: "2.96分" },
      ],
    },
  },
  {
    index: "03",
    title: "质量",
    beforeLabel: "26年初",
    beforeValue: "0.141%",
    afterLabel: "26 Q4(10月)",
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
        { quarter: "26 Q4(10月)", value: 0.072, displayValue: "0.072%" },
      ],
    },
  },
  {
    index: "04",
    title: "资产",
    beforeLabel: "26年初(规则)",
    beforeValue: "21项",
    afterLabel: "当前(规则)",
    afterValue: "50+项",
    changeLabel: "规则增幅",
    changeValue: "+138%",
    deltaLabel: "规则净增",
    deltaValue: "+29 项",
    secondaryMetric: {
      beforeLabel: "26年初(特征)",
      beforeValue: "0项",
      afterLabel: "当前(特征)",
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
        { quarter: "当前", value: 50, displayValue: "50+项", secondaryValue: 100, secondaryDisplayValue: "100+项" },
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
  beforeTitle: string;
  beforeDesc: string;
  whyFormula?: boolean;
  whyFormulaNote?: string;
  whyPoints?: { label: string; text: string }[];
  nowTitle: string;
  nowDesc: string;
  pillarTitle: string;
  pillarDirective: string;
  pillarDetail: string;
  pillarChapter: string;
  pillarHref: string;
  coreTargets: CoreTargetMetric[];
}

const coreConcepts: ConceptShiftItem[] = [
  {
    index: "01",
    name: "从拦截金导向转变为质量为核心",
    beforeTitle: "拦截金为绝对导向",
    beforeDesc: "以单一结果数字论成败，重结果而轻日常过程质量。",
    whyFormula: true,
    whyFormulaNote:
      "唯有「风控质量」是风控可控因子；质量越高，套利风险与成本越高，套利规模自然越少。",
    whyPoints: [
      {
        label: "01 结果失真",
        text: "提款、红利、套利等规模动态变化；拦截金额高和低，并不能真实反映实际风控效果。",
      },
      {
        label: "02 两大弊端",
        text: "强绑易诱发「养寇自重」（门坏不修只抓贼）与「水浑鱼多」（环境越差捞越多）。",
      },
    ],
    nowTitle: "以单笔质量为核心，抓“因”带“果”",
    nowDesc:
      "并非不考核拦截金，而是抓每个人每个单子的质量，紧盯「日常工作错误率」核心指标；质量和效率是不会说谎的“因”，做好了，拦截金与整体风控提升是自然发生的“果”。",
    pillarTitle: "组织升级",
    pillarDirective: "压缩编制、调整考核",
    pillarDetail:
      "清退远程与外包至 0 人 0 订单，改单人考核为按组竞争，编制 524 ➔ 当前 356 ➔ Q4 目标 288 人。",
    pillarChapter: "1.0 组织升级",
    pillarHref: "#section-1.0",
    coreTargets: [
      { label: "01 人效", value: "在职编制 · 人均月审单", accent: true },
      { label: "02 时效", value: "全盘单均处理时长", accent: true },
      { label: "03 质量", value: "日常质检差错率", accent: true },
    ],
  },
  {
    index: "02",
    anchorId: "section-0.1-concept-2",
    name: "从依赖人力转变为策略驱动的系统审核",
    beforeTitle: "高度依赖人手与个人经验",
    beforeDesc: "把风控能力押在人身上，单量一涨只能同步堆人，效率与稳定性长期受限。",
    whyPoints: [
      {
        label: "01 人为什么是问题",
        text: "人会波动与流失（尺度参差、离职归零），触敏易生泄密越权，且面对突发场地/政策受限难补位、人力成本刚性膨胀。",
      },
      {
        label: "02 数据治理是前提",
        text: "解法不在“空谈上系统”，而在先做「数据治理」——补齐标准字段与流程线上化、消除手工断层，系统才有可用原料规模化接管。",
      },
    ],
    nowTitle: "数据打底，系统规模化降本与抗压",
    nowDesc:
      "先做好数据治理再沉淀系统规则，风控能力留在公司账上不随人员流动流失：放量无需同步增人，抗住极端突发不断档，稳住毛利与利润率。",
    pillarTitle: "云盾审核",
    pillarDirective: "系统接管低风险单",
    pillarDetail:
      "低风险单秒级直放，人工聚焦高危单，经验固化为 50+ 规则与 100+ 特征。",
    pillarChapter: "4.0 云盾审核",
    pillarHref: "#section-4.0",
    coreTargets: [
      { label: "01 人效", value: "在职编制 · 人均月审单", accent: true },
      { label: "02 时效", value: "全盘单均处理时长", accent: true },
      { label: "03 质量", value: "日常质检差错率", accent: true },
      { label: "04 资产", value: "系统规则数 · 特征库", accent: true },
    ],
  },
  {
    index: "03",
    name: "从风控内部转变为平台信息安全",
    beforeTitle: "仅盯审单环节的局部安全",
    beforeDesc: "视野局限于风控审单内部，缺少前端权限收口与跨部门防线联动。",
    whyPoints: [
      {
        label: "01 单点失防",
        text: "只管审单防不住权限越权、敏感回显与导出拖库，内部单点易酿成全局漏损。",
      },
      {
        label: "02 跨环联动",
        text: "线下私聊报单与跨部门无痕对接是核心漏洞，必须把防线前移至全平台。",
      },
    ],
    nowTitle: "前移至全平台的多层内控防线",
    nowDesc:
      "贯穿按岗拆权（L0）、敏感操作熔断（L1）、工单流转留痕（L2）与专职日巡稽查（L3），实现全平台闭环防泄漏。",
    pillarTitle: "安全合规",
    pillarDirective: "管住权限与线下群",
    pillarDetail:
      "按岗拆权、限制敏感操作、关停线下群入工单，配 L3 专职日巡与追责挽损。",
    pillarChapter: "3.0 / 5.2 安全",
    pillarHref: "#section-3.0",
    coreTargets: [
      { label: "底层内控", value: "按岗拆权 · 敏感熔断" },
      { label: "流转防泄", value: "线下群清零 · 工单留痕" },
      { label: "专职稽查", value: "日巡查处 · 追责挽损" },
    ],
  },
];

const strategicDirections = [
  {
    chapterId: "1.0",
    chapterTitle: "组织升级",
    targets: "人效 · 时效 · 质量",
    direction: "精简编制并调整职场",
    summary: "清退外包（133 人）与远程（84 人）至 0，按组竞争提效，编制由 524 压降至 356 人、人均月审单 +81.9%。",
  },
  {
    chapterId: "2.0",
    chapterTitle: "数据概览",
    targets: "规模 · 时效 · 分布",
    direction: "盘点 Q3 拦截与审单基线",
    summary: "梳理 2.98E 拦截金额与 09:15 均时，拆解体育（46.6%）、代理（19.7%）、工作室与高 V 四类头部集中特征。",
  },
  {
    chapterId: "3.0",
    chapterTitle: "安全合规",
    targets: "全平台内控 · 日巡稽查",
    direction: "四道防线与专职日巡",
    summary: "敏感操作全留痕，L3 日巡明文、红利、改参、登录与 IM 风险，查处追责 192 人 · 63,423 U。",
  },
  {
    chapterId: "4.0",
    chapterTitle: "云盾审核",
    targets: "人效 · 时效 · 质量 · 资产",
    direction: "三层分流与周度校准",
    summary: "建成云盾三层框架，系统直出升至 65.00%、差错率降至 0.072%，每周抽查 500+ 样本修规。",
  },
  {
    chapterId: "5.0",
    chapterTitle: "专项升级",
    targets: "体育 · 安全 · 团伙",
    direction: "三大重点专项治理",
    summary: "重构体育先 C 后 B 流；安全 L0–L2 全量入工单；团伙建起三轨识别与打负盈利模型。",
  },
  {
    chapterId: "6.0",
    chapterTitle: "后续计划",
    targets: "会员深化 · 代理落地",
    direction: "会员云盾优化与代理云盾落地",
    summary: "会员云盾向 75% 近期目标（极限 80%）推进（支撑 26 Q4 288 人目标），代理云盾修稳后推行动态随机派单。",
  },
];

const renderMetricRow = (metric: MetricComparison, keyPrefix: string, isSecondary = false) => (
  <div
    key={keyPrefix}
    className={`grid grid-cols-[auto_16px_auto_auto_auto] sm:grid-cols-[1fr_auto_1fr_1fr_1.15fr] lg:grid-cols-[100px_18px_100px_106px_124px] xl:grid-cols-[112px_20px_112px_120px_142px] gap-x-2 xl:gap-x-3 gap-y-1.5 items-baseline ${
      isSecondary ? "pt-3 mt-3" : ""
    }`}
  >
    <div className="text-[13.5px] font-medium text-[#57534e] whitespace-nowrap">{metric.beforeLabel}</div>
    <div />
    <div className="text-[13.5px] font-medium text-[#57534e] whitespace-nowrap">{metric.afterLabel}</div>
    <div className="text-[13.5px] font-medium text-[#57534e] whitespace-nowrap">{metric.changeLabel}</div>
    <div className="text-[13.5px] font-medium text-[#57534e] whitespace-nowrap">{metric.deltaLabel}</div>

    <div className="text-[20px] sm:text-[22px] xl:text-[23px] font-semibold text-[#78716c] tabular-nums tracking-tight leading-none whitespace-nowrap">
      {metric.beforeValue}
    </div>
    <div className="text-center text-sm text-[#78716c]">➔</div>
    <div className="text-[20px] sm:text-[22px] xl:text-[23px] font-bold text-[#141413] tabular-nums tracking-tight leading-none whitespace-nowrap">
      {metric.afterValue}
    </div>
    <div className="text-[20px] sm:text-[22px] xl:text-[23px] font-bold text-[#1b3b82] tabular-nums tracking-tight leading-none whitespace-nowrap">
      {metric.changeValue}
    </div>
    <div className="text-[20px] sm:text-[22px] xl:text-[23px] font-bold text-[#141413] tabular-nums tracking-tight leading-none whitespace-nowrap">
      {metric.deltaValue}
    </div>
  </div>
);

const renderDimensionRow = (dim: DimensionBlock, idx: number) => (
  <div
    key={dim.index}
    className={`py-4 lg:py-4.5 px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[84px_490px_minmax(0,1fr)] xl:grid-cols-[96px_556px_minmax(0,1fr)] gap-x-8 xl:gap-x-10 gap-y-3 items-start lg:items-center ${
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
          rightContent={<span>三个理念逐维拆解 · 同维度横向对齐</span>}
          className="shrink-0"
        />

        {/* 桌面端：4 列 × 5 行统一对齐矩阵（第 1 列维度列 + 第 2–4 列淡雅区分的三大理念列） */}
        <div className="hidden lg:grid lg:grid-cols-[112px_repeat(3,minmax(0,1fr))] xl:grid-cols-[124px_repeat(3,minmax(0,1fr))] lg:grid-rows-[auto_1fr_auto_auto_auto] gap-x-4 xl:gap-x-5 gap-y-0 flex-1 items-stretch">
          {/* Row 1, Col 1: 左上角标 */}
          <div className="col-start-1 row-start-1 border-t-[2.5px] border-t-[#141413] border-b-[1.5px] border-b-[#141413] px-2.5 py-3.5 xl:py-4 flex flex-col justify-between">
            <span className="text-[14px] xl:text-[15px] font-bold text-[#141413]">维度</span>
          </div>

          {/* Row 1, Cols 2–4: 三大核心理念标题行（去除冗余指标串，按列区分顶线与底色） */}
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
                className={`row-start-1 border-b-[1.5px] border-b-[#141413] px-4 py-3.5 xl:px-5 xl:py-4 flex flex-col justify-start gap-1.5 scroll-mt-16 ${colPos} ${colTheme}`}
              >
                <span className={`text-[11.5px] font-bold tabular-nums tracking-wider ${badgeTone}`}>
                  核心理念 {concept.index}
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
                <div className="space-y-1">
                  <div className="text-[13px] xl:text-[13.5px] font-bold text-[#44403c] leading-snug">
                    原来：{concept.beforeTitle}
                  </div>
                  <p className="text-[12.5px] xl:text-[13px] text-[#57534e] leading-[1.58]">
                    {concept.beforeDesc}
                  </p>
                </div>

                {concept.whyFormula && (
                  <div className="bg-[#faf9f6] border border-[#ddd9cf] px-3 py-2 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-1 gap-y-1 text-[12px] xl:text-[12.5px] font-semibold text-[#141413] leading-snug">
                      <span>拦截金额 = (提款 + 红利) ×</span>
                      <span className="inline-flex items-center gap-0.5 bg-[#f3f1ec] px-1.5 py-0.5 text-[#9a3412] font-bold">
                        套利规模<span className="text-[13px] font-extrabold leading-none">↓</span>
                      </span>
                      <span>×</span>
                      <span className="inline-flex items-center gap-0.5 bg-[#f3f1ec] px-1.5 py-0.5 text-[#1b3b82] font-bold">
                        风控质量<span className="text-[13px] font-extrabold leading-none">↑</span>
                      </span>
                    </div>
                    <div className="text-[12px] text-[#57534e] leading-snug">
                      {concept.whyFormulaNote}
                    </div>
                  </div>
                )}

                <div className="border-t border-dashed border-[#dcd8ce] pt-2.5 space-y-1.5">
                  {concept.whyPoints?.map((pt) => (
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

          {/* Row 4, Col 1: 维度 03 实施主线 */}
          <div className="col-start-1 row-start-4 border-t border-t-[#e5e2da] px-2.5 py-3.5 xl:py-4 flex flex-col justify-start">
            <span className="text-[15px] xl:text-[16px] font-bold text-[#141413] leading-snug">
              实施主线
            </span>
          </div>

          {/* Row 4, Cols 2–4: 各理念的「实施主线」内容（横向对齐） */}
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
                key={`pillar-${concept.index}`}
                className={`row-start-4 px-4 py-3.5 xl:px-5 xl:py-4 flex flex-col justify-start gap-1.5 ${colPos} ${colTheme}`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="text-[13.5px] xl:text-[14.5px] font-bold text-[#141413] leading-snug">
                    {concept.pillarTitle} · {concept.pillarDirective}
                  </div>
                  <a
                    href={concept.pillarHref}
                    className="text-xs font-semibold text-[#1b3b82] hover:underline underline-offset-4 tabular-nums whitespace-nowrap shrink-0"
                  >
                    {concept.pillarChapter} ↗
                  </a>
                </div>
                <p className="text-[12.5px] xl:text-[13px] text-[#292524] leading-[1.56]">
                  {highlightNumbers(concept.pillarDetail)}
                </p>
              </div>
            );
          })}

          {/* Row 5, Col 1: 维度 04 核心目标（仅列规划指标，对应 0.2 看达成） */}
          <div className="col-start-1 row-start-5 border-t border-t-[#e5e2da] border-b border-b-[#d6d2c8] px-2.5 py-3.5 xl:py-4 flex flex-col justify-start gap-1">
            <span className="text-[15px] xl:text-[16px] font-bold text-[#141413] leading-snug">
              核心目标
            </span>
            <a
              href="#section-0.2"
              className="text-[11.5px] font-semibold text-[#1b3b82] hover:underline underline-offset-4 tabular-nums"
            >
              见 0.2 达成 ↓
            </a>
          </div>

          {/* Row 5, Cols 2–4: 各理念核心规划指标（仅指标名称，不含完成结果） */}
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
                className={`row-start-5 px-4 py-3.5 xl:px-5 xl:py-4 flex flex-col justify-start gap-1.5 tabular-nums ${colPos} ${colTheme}`}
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
                <div className="pb-3 border-b border-[#141413] space-y-1.5">
                  <div className="text-xs font-bold text-[#1b3b82] tabular-nums">
                    核心理念 {concept.index}
                  </div>
                  <h3 className="font-display text-[17.5px] font-bold text-[#141413] leading-snug">
                    {concept.name}
                  </h3>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#1b3b82]">为什么变</div>
                  <div className="text-[13.5px] font-bold text-[#44403c]">原来：{concept.beforeTitle}</div>
                  <p className="text-[13px] text-[#57534e] leading-relaxed">{concept.beforeDesc}</p>
                  <div className="border-t border-dashed border-[#dcd8ce] pt-2 space-y-1.5">
                    {concept.whyPoints?.map((pt) => (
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

                <div className="border-t border-[#e5e2da] pt-3.5 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-bold text-[#1b3b82]">实施主线</span>
                    <a href={concept.pillarHref} className="text-xs font-semibold text-[#1b3b82]">
                      {concept.pillarChapter} ↗
                    </a>
                  </div>
                  <div className="text-[14px] font-bold text-[#141413]">
                    {concept.pillarTitle} · {concept.pillarDirective}
                  </div>
                  <p className="text-[13px] text-[#292524] leading-relaxed">
                    {highlightNumbers(concept.pillarDetail)}
                  </p>
                </div>

                <div className="border-t border-[#e5e2da] pt-3.5 space-y-1.5 tabular-nums">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-bold text-[#1b3b82]">核心目标</span>
                    <a href="#section-0.2" className="text-xs font-semibold text-[#1b3b82]">
                      见 0.2 达成 ↓
                    </a>
                  </div>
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
          <div className="border-t border-b border-[#e5e2da] divide-y divide-[#e5e2da]/70">
            {dimensions.map((dim, idx) => renderDimensionRow(dim, idx))}
          </div>
          <p className="text-[12.5px] text-[#57534e] pt-1 leading-relaxed tabular-nums">
            {highlightNumbers(
              "口径说明：编制当前实盘 356 人（较年初 524 人已降 -32.1%），288 人为 Q4 收口目标；质量仅含截至 10 月实盘数据（11–12 月【待补充】），时效按系统 0.25 分 / 人工 8.0 分加权测算。"
            )}
          </p>
        </div>
      </div>

      {/* 0.3 分章落地脉络：改用报纸专题导读清单版式，避免卡片阵列视觉疲劳 */}
      <div
        id="section-0.3"
        className="report-module-stack scroll-mt-14"
      >
        <ReportSectionHeader
          title="0.3 分章落地脉络"
          rightContent={<span>安全纳入全平台底层内控，四项年度指标分章闭环</span>}
        />

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] divide-y divide-[#e5e2da]">
          {strategicDirections.map((item) => (
            <a
              key={item.chapterId}
              href={`#section-${item.chapterId}`}
              className="group grid grid-cols-1 md:grid-cols-[150px_220px_minmax(0,1fr)_96px] gap-x-6 gap-y-2 py-4 px-3 -mx-3 hover:bg-[#f3f1ec] items-baseline no-underline"
            >
              <div className="font-display font-bold text-[#141413] group-hover:text-[#1b3b82] text-[17px] tabular-nums">
                <span className="text-[#78716c] font-sans font-semibold text-xs mr-2">
                  {item.chapterId}
                </span>
                {item.chapterTitle}
              </div>

              <div className="space-y-0.5">
                <div className="font-semibold text-[#141413] text-[14.5px]">
                  {item.direction}
                </div>
                <div className="text-xs font-medium text-[#1b3b82]">
                  {item.targets}
                </div>
              </div>

              <p className="text-[13.5px] sm:text-sm text-[#292524] leading-[1.65]">
                {highlightNumbers(item.summary)}
              </p>

              <div className="text-xs font-semibold text-[#78716c] group-hover:text-[#1b3b82] md:text-right tabular-nums whitespace-nowrap">
                进入 {item.chapterId} ↗
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

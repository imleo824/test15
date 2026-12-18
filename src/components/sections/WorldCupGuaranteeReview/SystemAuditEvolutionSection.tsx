import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, CLOUD_SHIELD_NODES } from "./utils";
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
  SectionNarrativeTriad,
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
      text: "将体育先 C 后 B、三轨团伙识别与代理打负盈利模型固化入引擎，每周抽样复盘调优。",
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

const OUTCOME_METRIC_SUBGRID =
  "sm:grid-cols-[100px_76px_76px_76px_76px] xl:grid-cols-[108px_84px_84px_84px_84px] gap-x-4 xl:gap-x-5";

const OUTCOME_TABLE_OUTER_GRID =
  "lg:grid-cols-[468px_minmax(0,1fr)] xl:grid-cols-[524px_minmax(0,1fr)] gap-x-6 xl:gap-x-7";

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
        delta: "-0.768",
        change: "11.6倍",
        changeNote: "质量领先",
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

const renderOutcomeMetricRow = (item: CoreBenefitItem, keyPrefix: string, isSecondary = false) => {
  const isTextualChange = !item.change.startsWith("+") && !item.change.startsWith("-");

  return (
    <div
      key={keyPrefix}
      className={isSecondary ? "pt-3.5 mt-3.5 border-t border-dashed border-[#dcd8ce]" : ""}
    >
      {/* 移动端：带字段标签的 4 列紧凑网格 */}
      <div className="sm:hidden">
        <div className="text-[13px] font-semibold text-[#57534e] mb-1.5">{item.target}</div>
        <div className="grid grid-cols-4 gap-2 tabular-nums">
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">过去</div>
            <div className="text-[15px] font-medium text-[#78716c] leading-none">{item.before}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">现在</div>
            <div className="text-[16px] font-bold text-[#141413] leading-none">{item.after}</div>
            {item.afterNote && (
              <div className="text-[10.5px] font-medium text-[#78716c] mt-1 leading-tight">{item.afterNote}</div>
            )}
          </div>
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">变化</div>
            <div className="text-[15px] font-semibold text-[#292524] leading-none">{item.delta}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">幅度</div>
            <div className="leading-none">
              <span
                className={`font-bold ${
                  isTextualChange ? "text-[13px]" : "text-[15.5px]"
                } ${item.accentChange ? "text-[#1b3b82]" : "text-[#141413]"}`}
              >
                {item.change}
              </span>
              {item.changeNote && (
                <div className="text-[10.5px] font-medium text-[#78716c] mt-1 leading-tight">{item.changeNote}</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 平板 / 桌面端：左文右数精密对齐（参照 0.2 结构） */}
      <div className={`hidden sm:grid ${OUTCOME_METRIC_SUBGRID} items-baseline`}>
        <div className="text-[13.5px] font-semibold text-[#57534e] whitespace-nowrap">
          {item.target}
        </div>

        <div className="text-right text-[16.5px] xl:text-[17.5px] font-medium text-[#78716c] tabular-nums tracking-tight leading-none whitespace-nowrap">
          {item.before}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span className="text-[17.5px] xl:text-[19px] font-bold text-[#141413] tracking-tight">
            {item.after}
          </span>
          {item.afterNote && (
            <span className="block text-[11px] font-medium text-[#78716c] mt-1">
              {item.afterNote}
            </span>
          )}
        </div>

        <div className="text-right text-[16.5px] xl:text-[17.5px] font-semibold text-[#292524] tabular-nums tracking-tight leading-none whitespace-nowrap">
          {item.delta}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span
            className={`font-bold tracking-tight ${
              isTextualChange
                ? "text-[14px] xl:text-[15px]"
                : "text-[17.5px] xl:text-[18.5px]"
            } ${item.accentChange ? "text-[#1b3b82]" : "text-[#141413]"}`}
          >
            {item.change}
          </span>
          {item.changeNote && (
            <span className="block text-[11px] font-medium text-[#78716c] mt-1">
              {item.changeNote}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export const SystemAuditEvolutionSection: React.FC = () => {
  return (
    <div id="section-system-audit-evolution" className="report-chapter-content">
      {/* 2.0 章节开头结构：01 核心问题 ➔ 02 解决策略 ➔ 03 取得成果 ➔ 04 详细说明 */}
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
                className={`hidden lg:grid ${OUTCOME_TABLE_OUTER_GRID} px-4 sm:px-6 py-3 bg-[#f3f1ec] border-b border-b-[#d6d2c8] text-[12.5px] font-semibold text-[#57534e] items-center`}
              >
                <div className={`grid ${OUTCOME_METRIC_SUBGRID} items-center`}>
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
                    className={`py-5 lg:py-5.5 px-4 sm:px-6 grid grid-cols-1 ${OUTCOME_TABLE_OUTER_GRID} gap-y-4 items-start ${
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
                      {dim.items.map((item, itemIdx) =>
                        renderOutcomeMetricRow(item, `${dim.index}-${item.target}`, itemIdx > 0)
                      )}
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
        detailSummary="从 0 到 1 建立了一套风控体系「云盾」"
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

      {/* 2.7 云盾体系：待优化点（自动化提升空间与结构收口目标） */}
      <section id="section-2.7" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="2.7 云盾体系：待优化点"
          rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={6} />}
        />

        <SectionNarrativeTriad
          problems={{
            tag: "人机边界与底层短板",
            summary: "系统直出仍停在 65.0%，剩余 35.0% 人工占比及流水偏差、线下规则等短板制约提效上限。",
            points: [
              { label: "误拦占用人力", text: "强关联多账号(10%)与其他风险单(10%)存在识别边界偏宽，挤占 [[10%]] 人工空间。" },
              { label: "底层规则待清", text: "流水计算偏差、线下口头规则、时长考核重压及代理云盾初期误报仍在影响精度。" },
            ],
          }}
          strategies={{
            tag: "调参释能 · 清理短板",
            summary: "一面校准规则压降误拦、释放 10%–15% 人工空间，一面清理流水与线下积弊。",
            points: [
              { label: "分两步提直出", text: "压缩强关联边界(10%➔5%)并调优其他风险单(10%➔5%)，稳守底线逐步放量。" },
              { label: "治本清零积弊", text: "联合技术修准流水计算、清退线下特殊规则、松绑高危时长重压并整改代理误报。" },
            ],
          }}
          outcomes={{
            tag: "阶段目标与收口路径",
            summary: "明确「近期 75.0% ➔ 极限 80.0%」人机演进路线，既释放骨干人力又守住漏放风险底线。",
            points: [
              { label: "近期直出 75%", text: "先释放 [[10.0%]] 人工空间（人工 [[35.0% ➔ 25.0%]]），保留 [[15%]] 存量风控人工复核。" },
              { label: "极限冲刺 80%", text: "中长期再释放 [[5.0%]]（人工压至 [[20.0%]]），同步推进下方 6 项短板在 4.2 集中清零。" },
            ],
          }}
        />

        {/* 统一视图：全宽放大四阶段双柱演进图 + 正上方对应位置直接引出 10% 构成说明 */}
        <div className="report-module-stack">
          {/* 桌面端（md+）：全宽大尺度双柱演进图 + 正上方锁定目标（近期）的 10% 构成说明 */}
          <div className="hidden md:block">
            <svg
              viewBox="0 0 1040 444"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="审单模式全宽放大双柱演进图：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标（近期）整体采用松石青碧色系展示系统 75.0%（含 10.0% 提升空间，并在其正上方直接引出 10% 构成说明）与人工 25.0%，目标（极限）系统 80.0%（含 15.0% 钴蓝提升空间）与人工 20.0%"
            >
              {/* 直接位于目标（近期）+10% 柱正上方的 10% 构成说明框（x=426..826，cx=626 对齐 +10% 柱心） */}
              <g>
                <rect x="426" y="6" width="400" height="112" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
                <line x1="426" y1="6" x2="826" y2="6" stroke="#0f766e" strokeWidth="2.5" />

                <text x="444" y="28" fill="#0f766e" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  近期提升空间 10.0% 构成
                </text>
                <text x="808" y="28" textAnchor="end" fill="#57534e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工 35.0% ➔ 25.0%
                </text>
                <line x1="444" y1="39" x2="808" y2="39" stroke="#d6d2c8" strokeWidth="1" />

                <text x="444" y="59" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  强关联多账号
                </text>
                <text x="546" y="59" fill="#57534e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  10% ➔ 5%（识别边界压缩）
                </text>
                <text x="808" y="59" textAnchor="end" fill="#0f766e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  释放 5%
                </text>

                <text x="444" y="82" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  其他风险订单
                </text>
                <text x="546" y="82" fill="#57534e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  10% ➔ 5%（策略调优降误拦）
                </text>
                <text x="808" y="82" textAnchor="end" fill="#0f766e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  释放 5%
                </text>

                <text x="444" y="105" fill="#57534e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  存量风控标签
                </text>
                <text x="546" y="105" fill="#78716c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  15% ➔ 15%（维持人工复核）
                </text>
                <text x="808" y="105" textAnchor="end" fill="#78716c" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  释放 0%
                </text>
              </g>

              {/* 纵轴基准线（0% -> 100%，总高 230px，y=158..388，1% = 2.3px） */}
              <line x1="54" y1="158" x2="1014" y2="158" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="54" y1="273" x2="1014" y2="273" stroke="#cfcbc2" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="54" y1="388" x2="1014" y2="388" stroke="#cfcbc2" strokeWidth="1.25" />

              <text x="44" y="162" textAnchor="end" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                100%
              </text>
              <text x="44" y="277" textAnchor="end" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                50%
              </text>
              <text x="44" y="392" textAnchor="end" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                0%
              </text>

              {/* 阶段 1：过去（基线）— barWidth=72 */}
              <g>
                <rect x="84" y="273" width="72" height="115" fill="#292524" />
                <text x="120" y="261" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  50.0%
                </text>
                <text x="120" y="410" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="168" y="273" width="72" height="115" fill="#cfcbc2" />
                <text x="204" y="261" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  50.0%
                </text>
                <text x="204" y="410" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="162" y="436" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  过去（基线）
                </text>
              </g>

              <text x="288" y="436" textAnchor="middle" fill="#78716c" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 2：现在（全量）— barWidth=72 */}
              <g>
                <rect x="337" y="238.5" width="72" height="149.5" fill="#292524" />
                <text x="373" y="226.5" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="373" y="410" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="421" y="307.5" width="72" height="80.5" fill="#cfcbc2" />
                <text x="457" y="295.5" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  35.0%
                </text>
                <text x="457" y="410" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="415" y="436" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  现在（全量）
                </text>
              </g>

              <text x="541" y="436" textAnchor="middle" fill="#78716c" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 3：目标（近期）— 松石青碧色系，barWidth=72 */}
              <g>
                <rect x="590" y="215.5" width="72" height="23" fill="#0d9488" />
                <line x1="590" y1="238.5" x2="662" y2="238.5" stroke="#faf9f6" strokeWidth="1.25" />
                <text x="626" y="231.5" textAnchor="middle" fill="#faf9f6" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  +10%
                </text>
                <rect x="590" y="238.5" width="72" height="149.5" fill="#134e4a" />
                <text x="626" y="318" textAnchor="middle" fill="#faf9f6" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="626" y="203.5" textAnchor="middle" fill="#0f766e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  近期 75.0%
                </text>
                <text x="626" y="410" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="674" y="330.5" width="72" height="57.5" fill="#b8d4d0" />
                <text x="710" y="318.5" textAnchor="middle" fill="#0f766e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  25.0%
                </text>
                <text x="710" y="410" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="668" y="436" textAnchor="middle" fill="#0f766e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  目标（近期）
                </text>
              </g>

              {/* 垂直引线：由目标（近期）正上方说明框底中点直连近期 75.0% (+10%) */}
              <g>
                <circle cx="626" cy="118" r="2.5" fill="#0f766e" />
                <line
                  x1="626"
                  y1="118"
                  x2="626"
                  y2="184"
                  stroke="#0f766e"
                  strokeWidth="1.4"
                  strokeDasharray="3.5 3"
                />
                <polygon points="622.5,183 629.5,183 626,189" fill="#0f766e" />
              </g>

              <text x="794" y="436" textAnchor="middle" fill="#78716c" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 4：目标（极限）— 系统与人工柱体均采用虚线轮廓展示远期目标态 */}
              <g>
                <rect x="843.75" y="204.75" width="70.5" height="33.75" fill="rgba(27, 59, 130, 0.14)" />
                <rect x="843.75" y="238.5" width="70.5" height="148.75" fill="rgba(27, 59, 130, 0.05)" />
                <line x1="843.75" y1="238.5" x2="914.25" y2="238.5" stroke="#1b3b82" strokeWidth="1.2" strokeDasharray="3.5 3" />
                <rect
                  x="843.75"
                  y="204.75"
                  width="70.5"
                  height="182.5"
                  fill="none"
                  stroke="#1b3b82"
                  strokeWidth="1.8"
                  strokeDasharray="5 3.5"
                />
                <text x="879" y="226" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  +15%
                </text>
                <text x="879" y="318" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="879" y="192" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  极限 80.0%
                </text>
                <text x="879" y="410" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect
                  x="927.75"
                  y="342.75"
                  width="70.5"
                  height="44.5"
                  fill="rgba(120, 113, 108, 0.1)"
                  stroke="#78716c"
                  strokeWidth="1.8"
                  strokeDasharray="5 3.5"
                />
                <text x="963" y="330" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  20.0%
                </text>
                <text x="963" y="410" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="921" y="436" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  目标（极限）
                </text>
              </g>
            </svg>
          </div>

          {/* 移动端（< md）：紧凑说明置顶 + 全宽四阶段双柱图 */}
          <div className="md:hidden space-y-3">
            <div className="bg-[#f3f1ec]/75 border-t-2 border-t-[#0f766e] border-b border-b-[#cfcbc2] px-4 py-3.5 space-y-2 tabular-nums text-xs">
              <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-[#e5e2da]">
                <span className="font-bold text-[#0f766e] text-[13.5px]">近期提升空间 10.0% 构成</span>
                <span className="text-[#57534e] font-semibold">人工 35.0% ➔ 25.0%</span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[#141413]">强关联多账号（10% ➔ 5%）</span>
                <span className="font-bold text-[#0f766e]">释放 5%</span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[#141413]">其他风险订单（10% ➔ 5%）</span>
                <span className="font-bold text-[#0f766e]">释放 5%</span>
              </div>
              <div className="flex items-baseline justify-between gap-2 text-[#78716c]">
                <span className="font-medium">存量风控标签（15% ➔ 15%）</span>
                <span>释放 0%</span>
              </div>
            </div>

            <svg
              viewBox="0 0 580 282"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="审单模式双柱演进：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标（近期）整体松石青碧色系系统 75.0%（+10%）与人工 25.0%，目标（极限）系统 80.0%（+15% 钴蓝）与人工 20.0%"
            >
              <line x1="44" y1="30" x2="554" y2="30" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="130" x2="554" y2="130" stroke="#cfcbc2" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="230" x2="554" y2="230" stroke="#cfcbc2" strokeWidth="1.25" />

              <text x="38" y="34" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">100%</text>
              <text x="38" y="134" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">50%</text>
              <text x="38" y="234" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">0%</text>

              {/* 过去（基线） */}
              <rect x="64" y="130" width="38" height="100" fill="#292524" />
              <text x="83" y="122" textAnchor="middle" fill="#141413" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
              <text x="83" y="247" textAnchor="middle" fill="#292524" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="106" y="130" width="38" height="100" fill="#cfcbc2" />
              <text x="125" y="122" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
              <text x="125" y="247" textAnchor="middle" fill="#78716c" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="104" y="270" textAnchor="middle" fill="#57534e" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">过去（基线）</text>

              <text x="166" y="270" textAnchor="middle" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 现在（全量） */}
              <rect x="188" y="100" width="38" height="130" fill="#292524" />
              <text x="207" y="92" textAnchor="middle" fill="#141413" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="207" y="247" textAnchor="middle" fill="#292524" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="230" y="160" width="38" height="70" fill="#cfcbc2" />
              <text x="249" y="152" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">35.0%</text>
              <text x="249" y="247" textAnchor="middle" fill="#78716c" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="228" y="270" textAnchor="middle" fill="#57534e" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">现在（全量）</text>

              <text x="290" y="270" textAnchor="middle" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 目标（近期） */}
              <rect x="312" y="80" width="38" height="20" fill="#0d9488" />
              <line x1="312" y1="100" x2="350" y2="100" stroke="#faf9f6" strokeWidth="1" />
              <text x="331" y="93.5" textAnchor="middle" fill="#faf9f6" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">+10%</text>
              <rect x="312" y="100" width="38" height="130" fill="#134e4a" />
              <text x="331" y="168" textAnchor="middle" fill="#faf9f6" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="331" y="72" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">近期 75.0%</text>
              <text x="331" y="247" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="354" y="180" width="38" height="50" fill="#b8d4d0" />
              <text x="373" y="172" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">25.0%</text>
              <text x="373" y="247" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="352" y="270" textAnchor="middle" fill="#0f766e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（近期）</text>

              <text x="414" y="270" textAnchor="middle" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 目标（极限）— 系统与人工均采用虚线轮廓 */}
              <rect x="436.6" y="70.6" width="36.8" height="29.4" fill="rgba(27, 59, 130, 0.14)" />
              <rect x="436.6" y="100" width="36.8" height="129.4" fill="rgba(27, 59, 130, 0.05)" />
              <line x1="436.6" y1="100" x2="473.4" y2="100" stroke="#1b3b82" strokeWidth="1" strokeDasharray="3 2.5" />
              <rect
                x="436.6"
                y="70.6"
                width="36.8"
                height="158.8"
                fill="none"
                stroke="#1b3b82"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text x="455" y="88.5" textAnchor="middle" fill="#1b3b82" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">+15%</text>
              <text x="455" y="168" textAnchor="middle" fill="#1b3b82" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="455" y="62" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">极限 80.0%</text>
              <text x="455" y="247" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect
                x="478.6"
                y="190.6"
                width="36.8"
                height="38.8"
                fill="rgba(120, 113, 108, 0.1)"
                stroke="#78716c"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text x="497" y="182" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">20.0%</text>
              <text x="497" y="247" textAnchor="middle" fill="#78716c" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="476" y="270" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（极限）</text>
            </svg>
          </div>
        </div>
      </section>

      {/* 05 后续重点（现存问题梳理） */}
      <ChapterNextFocusSection
        sectionId="section-2.0-next-focus"
        summary="云盾主干框架已跑通并沉淀为核心资产，下阶段围绕框架内盲区与人机瓶颈集中攻坚：补齐无关联跨平台对打与场馆多钱识别、清理数十条线下口头规则与系统流水偏差，并校准人工时长考核与追责机制。"
      >
        <CloudShieldAuditChallenges />
      </ChapterNextFocusSection>
    </div>
  );
};

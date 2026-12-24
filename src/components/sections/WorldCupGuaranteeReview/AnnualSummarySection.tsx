import React from "react";
import { highlightNumbers, ANNUAL_SUMMARY_NODES } from "./utils";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";

interface MetricLedgerRow {
  metricName: string;
  q1Value: string;
  q1Note?: string;
  q2Value: string;
  q3Value: string;
  q3SubLabel?: string;
  q4Value: string;
  q4Note?: string;
  changeValue: string;
  deltaValue: string;
  values: [number, number, number, number];
  goodWhen: "up" | "down";
}

interface DimensionBlock {
  index: string;
  title: string;
  metrics: MetricLedgerRow[];
}

const dimensions: DimensionBlock[] = [
  {
    index: "01",
    title: "人效",
    metrics: [
      {
        metricName: "在职人数/人",
        q1Value: "515",
        q1Note: "‡",
        q2Value: "487",
        q3Value: "456",
        q4Value: "356",
        deltaValue: "-168",
        changeValue: "-32.1%",
        values: [515, 487, 456, 356],
        goodWhen: "down",
      },
      {
        metricName: "人均单量/单",
        q1Value: "9,486",
        q1Note: "‡",
        q2Value: "10,032",
        q3Value: "10,714",
        q4Value: "13,723",
        q4Note: "†",
        deltaValue: "+4,400",
        changeValue: "+47.2%",
        values: [9486, 10032, 10714, 13723],
        goodWhen: "up",
      },
    ],
  },
  {
    index: "02",
    title: "时效",
    metrics: [
      {
        metricName: "单均时长/分",
        q1Value: "4.16",
        q1Note: "§",
        q2Value: "4.05",
        q3Value: "4.07",
        q4Value: "2.96",
        deltaValue: "-1.17",
        changeValue: "-28.2%",
        values: [4.16, 4.05, 4.07, 2.96],
        goodWhen: "down",
      },
      {
        metricName: "人工均长/分",
        q1Value: "9.43",
        q2Value: "8.75",
        q3Value: "9.26",
        q4Value: "9.97",
        deltaValue: "+0.54",
        changeValue: "+5.7%",
        values: [9.43, 8.75, 9.26, 9.97],
        goodWhen: "down",
      },
    ],
  },
  {
    index: "03",
    title: "质量",
    metrics: [
      {
        metricName: "差错比例/%",
        q1Value: "0.645",
        q2Value: "0.526",
        q3Value: "0.637",
        q3SubLabel: "世界杯",
        q4Value: "0.360",
        q4Note: "†",
        deltaValue: "-0.285",
        changeValue: "-44.2%",
        values: [0.645, 0.526, 0.637, 0.360],
        goodWhen: "down",
      },
      {
        metricName: "差错金额/百万",
        q1Value: "10.57",
        q2Value: "8.93",
        q3Value: "13.38",
        q3SubLabel: "世界杯",
        q4Value: "8.10",
        q4Note: "†",
        deltaValue: "-2.47",
        changeValue: "-23.4%",
        values: [10.57, 8.93, 13.38, 8.10],
        goodWhen: "down",
      },
    ],
  },
  {
    index: "04",
    title: "资产",
    metrics: [
      {
        metricName: "流程规则/项",
        q1Value: "21",
        q2Value: "33",
        q3Value: "46",
        q4Value: "52",
        deltaValue: "+31",
        changeValue: "+147.6%",
        values: [21, 33, 46, 52],
        goodWhen: "up",
      },
      {
        metricName: "风控特征/项",
        q1Value: "40",
        q2Value: "62",
        q3Value: "94",
        q4Value: "108",
        deltaValue: "+68",
        changeValue: "+170.0%",
        values: [40, 62, 94, 108],
        goodWhen: "up",
      },
    ],
  },
];

const QoqArrow: React.FC<{
  prev: number;
  curr: number;
  goodWhen: "up" | "down";
  prevLabel: string;
}> = ({ prev, curr, goodWhen, prevLabel }) => {
  if (curr === prev) {
    return (
      <span
        className="ml-1 inline-block w-[0.9em] text-center text-[12px] font-bold leading-none text-[#66635e]"
        title={`较${prevLabel}持平`}
        aria-label={`较${prevLabel}持平`}
      >
        —
      </span>
    );
  }
  const isUp = curr > prev;
  const isGood = goodWhen === "up" ? isUp : !isUp;
  const label = `较${prevLabel}${isUp ? "上升" : "下降"} · ${isGood ? "向好" : "承压"}`;

  return (
    <span
      className={`ml-1 inline-block w-[0.9em] text-center text-[12.5px] font-bold leading-none ${
        isGood ? "text-[#1a365d]" : "text-[#8c2d19]"
      }`}
      title={label}
      aria-label={label}
    >
      {isUp ? "↑" : "↓"}
    </span>
  );
};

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
    name: "从盯拦截，改为看质效",
    problemTitle: "以拦截核心或压缩人工时长，**指标失真且易偏离风控目标**。",
    whyPoints: [
      {
        num: "01",
        label: "拦截额不能代表好坏",
        text: (
          <>
            <strong className="font-bold text-[#141413]">
              拦截额 = (提款 + 红利) × <span className="text-[#8c2d19]">套利规模↓</span> ×{" "}
              <span className="text-[#1a365d]">风控质量↑</span>
            </strong>
            <br />
            前两项不可控，质量高时套利会减少，单看拦截额易失真。
          </>
        ),
      },
      {
        num: "02",
        label: "时效要看整体",
        text: "时效是全盘结果；复杂单不宜压缩人工时长，通过[[系统自动放行降低整体审核均长]]。",
      },
      {
        num: "03",
        label: "拦截容易带偏动作",
        text: "唯拦截额易导向[[先放后拦，指标虚高，但问题却一直未得到解决]]。当质量高了，拦截就是一个自然的结果",
      },
    ],
    nowTitle: "看单笔质量和整体时效",
    nowDesc:
      "不再只比拦截额和人工速度：用[[差错率]]为核心考核指标，用[[系统自动放行]]缩短整体处理时间。",
  },
  {
    index: "02",
    anchorId: "section-0.1-concept-2",
    name: "从靠人工，转为系统为主",
    problemTitle: "过度依赖人数和个人经验，**标准不统一、风险大、成本高**。",
    whyPoints: [
      {
        num: "01",
        label: "标准不稳、经验会走",
        text: "人工判断因人而异，[[人员变动易造成经验流失]]；人员规模越大，信息外泄风险越高。",
      },
      {
        num: "02",
        label: "环境变化，成本标高",
        text: "遇环境或政策变化需调整办公时，大团队难快速迁移，[[易影响日常审核业务]]。",
      },
      {
        num: "03",
        label: "成本固定、无法复用",
        text: "人力属长期固定支出且伴随管理风险，[[难转化为可复用的系统规则]]。",
      },
    ],
    nowTitle: "低风险直接出，高风险给人复核",
    nowDesc:
      "[[系统自动识别订单风险程度]]：低风险直接出，高风险由人工复核，将核验经验转为线上规则。",
  },
  {
    index: "03",
    anchorId: "section-0.1-concept-3",
    name: "从管审核，改为平台安全",
    problemTitle: "**仅覆盖审核部门存在盲区**，过往安全措施分散且偏重事后处理。",
    whyPoints: [
      {
        num: "01",
        label: "跨部门存在盲区",
        text: "原管理范围仅限审核部门，[[各部门和系统各自维护]]，跨边界缺少统筹。",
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

export const AnnualSummarySection: React.FC = () => {
  return (
    <div id="section-annual-summary" className="report-chapter-content">
      {/* 0.1 年初：推动三个理念变化 — 统一四列转型对照账本（去碎框、对齐 0.2 视觉语法） */}
      <div id="section-0.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="0.1 年初：推动三个理念变化"
          rightContent={<SectionTrail nodes={ANNUAL_SUMMARY_NODES} currentIndex={0} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[16px] sm:text-[16.5px] text-[#262523] leading-[1.75] font-normal">
            {highlightNumbers(
              "推进考核、系统与安全改造前，必须先纠偏旧的风控理念；[[理念不对，投入越多、偏差越大]]。"
            )}
          </p>
        </div>

        {/* 统一理念转型对照矩阵：左看转型主题与旧问题，中看三条纵向依据，右看深蓝底纹新做法 */}
        <div className="report-exhibit-band border-b border-b-[#141413] bg-[#fcfcfb]">
          {/* 桌面端统一表头（与 0.2 表头语法完全一致） */}
          <div className="hidden lg:grid lg:grid-cols-[19%_20%_37%_24%] items-stretch text-[13px] font-bold tracking-[0.04em]">
            <div className="border-t border-t-[#141413] border-b border-b-[#c7c4bc] py-2.5 pr-4 text-[#52504c]">
              理念转型
            </div>
            <div className="border-t border-t-[#141413] border-b border-b-[#c7c4bc] py-2.5 px-4 text-[#8c2d19]">
              原有问题
            </div>
            <div className="border-t border-t-[#141413] border-b border-b-[#c7c4bc] py-2.5 px-5 text-[#52504c]">
              为什么变
            </div>
            <div className="border-t border-t-[#1a365d] border-l border-l-[#c7c4bc] border-b border-b-[#1a365d] py-2.5 px-5 text-[#1a365d]">
              现在做法
            </div>
          </div>

          {/* 三行转型对照 */}
          <div className="divide-y divide-[#d6d3cc]">
            {coreConcepts.map((concept) => (
              <article
                key={concept.index}
                id={concept.anchorId}
                className="grid grid-cols-1 lg:grid-cols-[19%_20%_37%_24%] items-stretch scroll-mt-18 border-t border-t-[#141413] lg:border-t-0"
              >
                {/* 1. 理念转型标题 */}
                <div className="py-4 lg:py-5 lg:pr-4 flex flex-col justify-start gap-1.5 border-b border-[#e7e4de] lg:border-b-0">
                  <span className="text-[12.5px] font-bold tracking-[0.06em] text-[#1a365d] tabular-nums">
                    理念 {concept.index}
                  </span>
                  <h4 className="font-display text-[17.5px] font-bold text-[#141413] leading-[1.42]">
                    {concept.name}
                  </h4>
                </div>

                {/* 2. 原有问题判断 */}
                <div className="py-3.5 lg:py-5 lg:px-4 flex flex-col justify-start gap-1 border-b border-[#e7e4de] lg:border-b-0 lg:border-l lg:border-l-[#e7e4de]">
                  <span className="lg:hidden text-[12px] font-bold tracking-[0.04em] text-[#8c2d19]">
                    原有问题
                  </span>
                  <div className="text-[14.5px] text-[#262523] leading-[1.7]">
                    {highlightNumbers(concept.problemTitle)}
                  </div>
                </div>

                {/* 3. 三条核心依据（纵向自然阅读流，无嵌套网格/碎框） */}
                <div className="py-3.5 lg:py-5 lg:px-5 flex flex-col justify-start gap-2.5 border-b border-[#e7e4de] lg:border-b-0 lg:border-l lg:border-l-[#e7e4de]">
                  <span className="lg:hidden text-[12px] font-bold tracking-[0.04em] text-[#52504c]">
                    为什么变
                  </span>
                  <ol className="space-y-3 text-[13.5px] leading-[1.62] tabular-nums">
                    {concept.whyPoints.map((pt) => (
                      <li
                        key={`${concept.index}-${pt.label}`}
                        className="grid grid-cols-[20px_minmax(0,1fr)] gap-x-2 items-baseline"
                      >
                        <span className="text-[12px] font-bold text-[#66635e] tabular-nums">
                          {pt.num}
                        </span>
                        <div className="space-y-0.5 min-w-0">
                          <div className="font-bold text-[#141413]">{pt.label}</div>
                          <p className="text-[#52504c]">
                            {typeof pt.text === "string" ? highlightNumbers(pt.text) : pt.text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* 4. 现在做法（纯白档案纸面 + 1px 竖向细线，靠字色与字号拉开层级） */}
                <div className="py-4 px-4 lg:py-5 lg:px-5 border-l border-l-[#c7c4bc] flex flex-col justify-start gap-1.5">
                  <span className="lg:hidden text-[12px] font-bold tracking-[0.04em] text-[#1a365d]">
                    现在做法
                  </span>
                  <div className="text-[15.5px] font-bold text-[#1a365d] leading-[1.4]">
                    {concept.nowTitle}
                  </div>
                  <p className="text-[13.5px] text-[#262523] leading-[1.68]">
                    {highlightNumbers(concept.nowDesc)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 收口映射带：与上方四列矩阵左轴对齐，收束至 0.2 四类核心指标 */}
        <div className="report-exhibit-band border-t border-[#141413] border-b border-[#d6d3cc] py-4 grid grid-cols-1 lg:grid-cols-[19%_81%] gap-3 lg:gap-0 items-center">
          <span className="text-[14px] font-bold text-[#141413] lg:pr-4">核心指标</span>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 sm:gap-6 items-baseline lg:pl-4 lg:border-l lg:border-l-[#e7e4de]">
            <div className="sm:col-span-3 sm:pr-6 sm:border-r sm:border-[#d6d3cc]">
              <div className="text-[12.5px] font-bold tracking-[0.04em] text-[#52504c] mb-1.5">
                阶段成果
              </div>
              <div className="grid grid-cols-3 gap-4">
                {phasedOutcomeDimensions.map((dim) => (
                  <div key={dim.title} className="min-w-0">
                    <div className="text-[16.5px] font-bold text-[#141413] leading-snug">
                      {dim.title}
                    </div>
                    <div className="text-[13.5px] text-[#52504c] mt-0.5 leading-snug">
                      {dim.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="sm:col-span-2">
              <div className="text-[12.5px] font-bold tracking-[0.04em] text-[#1a365d] mb-1.5">
                长期核心
              </div>
              {longTermCoreDimensions.map((dim) => (
                <div key={dim.title} className="min-w-0">
                  <div className="text-[16.5px] font-bold text-[#1a365d] leading-snug">
                    {dim.title}
                  </div>
                  <div className="text-[13.5px] text-[#52504c] mt-0.5 leading-snug">
                    {dim.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 0.2 全年：核心指标完成情况 — Q1–Q4 单表合一账本（含环比好坏箭头） */}
      <div id="section-0.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="0.2 全年：核心指标完成情况"
          rightContent={<SectionTrail nodes={ANNUAL_SUMMARY_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule space-y-1.5">
          <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers("阶段成果实现[[降本、增效、提质同步达成]]，更具长期价值的是沉淀了一套全新的[[风控体系作为核心资产]]；整体指标在 Q3 至 Q4 阶段迎来明显改善，核心得益于[[云盾正式启用与推全]]。")}
          </p>
          <p className="text-[15.5px] sm:text-[16px] text-[#52504c] leading-relaxed font-normal">
            {highlightNumbers("待改进项：[[人工审核差错率仍具有优化空间]]。")}
          </p>
        </div>

        {/* 图版 A：年度核心指标总览账本（Q1–Q4 与变化幅度合一，Q2–Q4 标注环比向好/承压箭头） */}
        <div className="report-exhibit-band space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-[16px] font-bold text-[#141413]">
              表 0.2-A · 年度核心指标总览账本
            </h4>
            <div className="text-[12.5px] text-[#52504c] tabular-nums flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span>
                <span className="text-[#8c2d19] font-semibold">†</span> 含 12 月暂估
              </span>
              <span className="text-[#c7c4bc]">|</span>
              <span>
                <span className="font-semibold text-[#141413]">‡</span> 变化/幅度按年初峰值 524 人计（人均 9,323 单）
              </span>
              <span className="text-[#c7c4bc]">|</span>
              <span>
                <span className="font-semibold text-[#141413]">§</span> 变化/幅度按直出 50% 基线 4.13 分计
              </span>
            </div>
          </div>

          <div className="overflow-x-auto border-b border-b-[#141413]">
            <table className="w-full min-w-[760px] border-collapse tabular-nums bg-[#fcfcfb] text-[15px]">
              <thead>
                <tr>
                  <th
                    rowSpan={2}
                    className="border-t border-t-[#141413] border-b border-b-[#c7c4bc] py-2.5 px-3 text-left align-bottom text-[13px] font-bold text-[#52504c] tracking-wide w-[10%]"
                  >
                    维度
                  </th>
                  <th
                    rowSpan={2}
                    className="border-t border-t-[#141413] border-b border-b-[#c7c4bc] py-2.5 px-3 text-left align-bottom text-[13px] font-bold text-[#52504c] tracking-wide w-[17%]"
                  >
                    指标名称
                  </th>
                  <th
                    colSpan={2}
                    className="border-t border-t-[#1a365d] border-l border-l-[#c7c4bc] border-r border-r-[#c7c4bc] border-b border-b-[#1a365d] py-1.5 px-3 text-center text-[12px] font-bold tracking-[0.08em] text-[#1a365d]"
                  >
                    年度成果
                  </th>
                  <th
                    colSpan={4}
                    className="border-t border-t-[#141413] border-b border-b-[#e7e4de] py-1.5 px-3 text-center text-[11.5px] font-semibold tracking-[0.06em] text-[#66635e]"
                  >
                    季度过程（Q4 → Q1）
                  </th>
                </tr>
                <tr className="border-b border-[#c7c4bc] text-[13px] tracking-wide">
                  <th className="border-l border-l-[#c7c4bc] py-2 px-3 text-right font-bold text-[#1a365d] text-[13.5px] w-[12%]">
                    变化
                  </th>
                  <th className="border-r border-r-[#c7c4bc] py-2 px-3 text-right font-bold text-[#1a365d] text-[13.5px] w-[13%]">
                    幅度
                  </th>
                  <th className="py-2 px-3 text-right font-semibold text-[#141413] w-[13%]">
                    Q4（年末）
                  </th>
                  <th className="py-2 px-3 text-right font-semibold text-[#52504c] w-[12%]">
                    Q3
                  </th>
                  <th className="py-2 px-3 text-right font-semibold text-[#52504c] w-[12%]">
                    Q2
                  </th>
                  <th className="py-2 px-3 text-right font-semibold text-[#52504c] w-[11%]">
                    Q1（年初）
                  </th>
                </tr>
              </thead>
              <tbody>
                {dimensions.map((dim, dIdx) => (
                  <React.Fragment key={dim.index}>
                    {dim.metrics.map((m, mIdx) => {
                      const isFirstInDim = mIdx === 0;
                      const isLastInDim = mIdx === dim.metrics.length - 1;
                      const rowBorder = isLastInDim && dIdx < dimensions.length - 1
                        ? "border-b border-[#d6d3cc]"
                        : !isLastInDim
                          ? "border-b border-[#e7e4de]"
                          : "";
                      const isAnnualUp = m.deltaValue.startsWith("+");
                      const isAnnualGood = m.goodWhen === "up" ? isAnnualUp : !isAnnualUp;
                      return (
                        <tr key={`${dim.index}-${m.metricName}`} className={rowBorder}>
                          {isFirstInDim && (
                            <td
                              rowSpan={dim.metrics.length}
                              className="py-3 px-3 align-top text-left font-bold text-[#141413] whitespace-nowrap border-r border-[#e7e4de]"
                            >
                              <span className="text-[#1a365d] text-[13px] font-bold mr-2 tabular-nums">
                                {dim.index}
                              </span>
                              <span>{dim.title}</span>
                            </td>
                          )}
                          <td className="py-3 px-3 text-left text-[#262523] font-medium whitespace-nowrap">
                            {m.metricName}
                          </td>
                          <td className="border-l border-l-[#c7c4bc] py-3 px-3 text-right text-[#141413] font-semibold text-[15.5px] whitespace-nowrap">
                            {m.deltaValue}
                          </td>
                          <td
                            className={`border-r border-r-[#c7c4bc] py-3 px-3 text-right font-bold text-[16px] whitespace-nowrap ${
                              isAnnualGood ? "text-[#1a365d]" : "text-[#8c2d19]"
                            }`}
                          >
                            {m.changeValue}
                          </td>
                          <td className="py-3 px-3 text-right font-semibold text-[#141413] whitespace-nowrap">
                            <span>
                              {m.q4Value}
                              {m.q4Note && (
                                <sup className="ml-0.5 text-[11px] font-bold text-[#8c2d19]">
                                  {m.q4Note}
                                </sup>
                              )}
                            </span>
                            <QoqArrow
                              prev={m.values[2]}
                              curr={m.values[3]}
                              goodWhen={m.goodWhen}
                              prevLabel="Q3"
                            />
                          </td>
                          <td className="py-3 px-3 text-right text-[#52504c] whitespace-nowrap align-middle">
                            <span className="inline-flex items-baseline justify-end">
                              <span className={m.q3SubLabel ? "text-[#8c2d19] font-semibold" : undefined}>
                                {m.q3Value}
                              </span>
                              <QoqArrow
                                prev={m.values[1]}
                                curr={m.values[2]}
                                goodWhen={m.goodWhen}
                                prevLabel="Q2"
                              />
                            </span>
                            {m.q3SubLabel && (
                              <span className="block text-[11px] leading-tight text-[#8c2d19] mt-0.5 pr-[1.2em]">
                                {m.q3SubLabel}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-right text-[#52504c] whitespace-nowrap">
                            <span>{m.q2Value}</span>
                            <QoqArrow
                              prev={m.values[0]}
                              curr={m.values[1]}
                              goodWhen={m.goodWhen}
                              prevLabel="Q1"
                            />
                          </td>
                          <td className="py-3 px-3 text-right text-[#52504c] whitespace-nowrap">
                            {m.q1Value}
                            {m.q1Note && (
                              <sup className="ml-0.5 text-[11px] font-bold text-[#141413]">
                                {m.q1Note}
                              </sup>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 统计口径说明账本（100% 保留原文） */}
        <div className="report-exhibit-band border-t border-b border-[#d6d3cc] bg-[#fcfcfb] px-4 sm:px-5 py-3.5 tabular-nums">
          <div className="text-[13px] font-bold tracking-[0.04em] text-[#52504c] pb-2 border-b border-[#e7e4de]">
            统计口径说明（0.2 全盘指标基准）
          </div>
          <dl className="divide-y divide-[#e7e4de] text-[13.5px] leading-[1.68]">
            <div className="py-2 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-bold text-[#141413]">人数口径</dt>
              <dd className="text-[#52504c] report-no-underline">
                {highlightNumbers(
                  "2026 年度对比；年初峰值 524 人净减至 356 人（净减 168 人）。Q1 → Q4 净减 159 人（515 → 356 人），其中清退外包 131 人、远程 19 人、低效 9 人（年度累计清退外包 133 人、远程 84 人）。"
                )}
              </dd>
            </div>
            <div className="py-2 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-bold text-[#141413]">人效口径</dt>
              <dd className="text-[#52504c]">
                按 1–12 月月均 488.5 万总单 ÷ 总在职人数计算（全年 5,862.6 万单，12 月暂估待月底更新），包含系统分流拉动，反映整体人均承载。
              </dd>
            </div>
            <div className="py-2 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-bold text-[#141413]">时效口径</dt>
              <dd className="text-[#52504c]">
                按系统 0.25 分、原人工 8.0 分加权计算（直出 50% → 65% 对应 4.13 分 → 2.96 分）；右图同时标出 2.4 人工初审实测均长（9.43 → 9.97 分）。
              </dd>
            </div>
            <div className="py-2 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-bold text-[#141413]">质量口径</dt>
              <dd className="text-[#52504c]">
                均为全盘整体口径（不拆分系统与人工，仅在 2.2 系统模块中单独列示系统指标）。差错比例为 26 Q1 0.645% → Q4 0.360%（12 月按较 11 月质量提升 10% 暂估）；差错金额单位为百万，12 月暂按较 11 月总单量 -10%、差错率 -10%（11 月 × 0.81）测算，待月底更新。
              </dd>
            </div>
            <div className="py-2 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-bold text-[#141413]">资产口径</dt>
              <dd className="text-[#52504c]">
                指沉淀下来的可复用核心能力，涵盖系统规则（21 → 52 项）、风控特征（40 → 108 项）以及线上化审核流程、判定标准与信息安全机制等长期资产。
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

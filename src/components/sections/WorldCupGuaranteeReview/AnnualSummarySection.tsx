import React from "react";
import { highlightNumbers, ANNUAL_SUMMARY_NODES } from "./utils";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";

interface MetricLedgerRow {
  metricName: string;
  q1Value: string;
  q2Value: string;
  q3Value: string;
  q3SubLabel?: string;
  q3LabelPos?: "above" | "below";
  q3LabelOffset?: number;
  q4Value: string;
  q4SubLabel?: string;
  changeValue: string;
  deltaValue: string;
  values: [number, number, number, number];
  goodWhen: "up" | "down";
}

interface DimensionBlock {
  index: string;
  title: string;
  statusLabel: string;
  metrics: MetricLedgerRow[];
}

const dimensions: DimensionBlock[] = [
  {
    index: "01",
    title: "人效",
    statusLabel: "变好",
    metrics: [
      {
        metricName: "在职人数",
        q1Value: "515",
        q2Value: "487",
        q3Value: "456",
        q4Value: "356",
        q4SubLabel: "云盾",
        deltaValue: "-168",
        changeValue: "-32.1%",
        values: [515, 487, 456, 356],
        goodWhen: "down",
      },
      {
        metricName: "人均单量",
        q1Value: "9,486",
        q2Value: "10,032",
        q3Value: "10,714",
        q4Value: "13,723",
        q4SubLabel: "云盾",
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
    statusLabel: "变好",
    metrics: [
      {
        metricName: "单均时长",
        q1Value: "4.16",
        q2Value: "4.05",
        q3Value: "4.07",
        q4Value: "2.96",
        q4SubLabel: "云盾",
        deltaValue: "-1.17",
        changeValue: "-28.2%",
        values: [4.16, 4.05, 4.07, 2.96],
        goodWhen: "down",
      },
      {
        metricName: "人工均长",
        q1Value: "9.43",
        q2Value: "8.75",
        q3Value: "9.26",
        q4Value: "9.97",
        q4SubLabel: "云盾",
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
    statusLabel: "变好",
    metrics: [
      {
        metricName: "差错比例",
        q1Value: "0.644",
        q2Value: "0.550",
        q3Value: "0.637",
        q3SubLabel: "世界杯",
        q3LabelPos: "above",
        q4Value: "0.337",
        deltaValue: "-0.307",
        changeValue: "-47.7%",
        values: [0.644, 0.550, 0.637, 0.337],
        goodWhen: "down",
      },
      {
        metricName: "差错金额",
        q1Value: "13.92",
        q2Value: "10.12",
        q3Value: "14.48",
        q3SubLabel: "世界杯",
        q3LabelPos: "below",
        q3LabelOffset: 20,
        q4Value: "8.10",
        deltaValue: "-5.82",
        changeValue: "-41.8%",
        values: [13.92, 10.12, 14.48, 8.10],
        goodWhen: "down",
      },
    ],
  },
  {
    index: "04",
    title: "资产",
    statusLabel: "变好",
    metrics: [
      {
        metricName: "流程规则",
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
        metricName: "风控特征",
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
        isGood ? "text-[#1a365d]" : "text-[#52504c]"
      }`}
      title={label}
      aria-label={label}
    >
      {isUp ? "↑" : "↓"}
    </span>
  );
};

const TrendSparkline: React.FC<{
  values: [number, number, number, number];
  goodWhen: "up" | "down";
  metricName: string;
  q3Label?: string;
  q3LabelPos?: "above" | "below";
  q3LabelOffset?: number;
  q4Label?: string;
}> = ({ values, goodWhen, metricName, q3Label, q3LabelPos = "above", q3LabelOffset, q4Label }) => {
  const width = 124;
  const height = 46;
  const padX = 7;
  const padY = 4;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const isOverallUp = values[3] > values[0];
  const isOverallGood = goodWhen === "up" ? isOverallUp : !isOverallUp;

  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const rawSpan = maxVal - minVal || 1;
  // 向好指标直接贴合 [min, max] 满幅拉伸，最大程度拉开 Q1→Q4 视觉落差；反向指标保留温和留白
  const marginRatio = isOverallGood ? 0 : 0.35;
  const domainMin = minVal - rawSpan * marginRatio;
  const domainMax = maxVal + rawSpan * marginRatio;
  const domainSpan = domainMax - domainMin || 1;

  const points = values.map((v, i) => ({
    x: padX + (i / (values.length - 1)) * plotW,
    y: padY + (1 - (v - domainMin) / domainSpan) * plotH,
    v,
  }));

  const q1BaselineY = points[0].y;
  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  // 填充折线与 Q1 基准虚线之间的差值区域，突出变动幅度
  const deltaAreaPath = `${linePath} L ${points[3].x.toFixed(1)} ${q1BaselineY.toFixed(1)} L ${points[0].x.toFixed(1)} ${q1BaselineY.toFixed(1)} Z`;

  const strokeColor = isOverallGood ? "#1a365d" : "#7c7870";
  const fillColor = isOverallGood ? "rgba(26, 54, 93, 0.14)" : "rgba(124, 120, 112, 0.1)";
  const formatVal = (n: number) =>
    Number.isInteger(n) ? n.toLocaleString("en-US") : String(n);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="inline-block w-[124px] h-[46px] align-middle overflow-visible"
      role="img"
      aria-label={`${metricName} Q1至Q4走势`}
    >
      <title>
        {`${metricName}：Q1 ${formatVal(values[0])} → Q2 ${formatVal(values[1])} → Q3 ${formatVal(values[2])} → Q4 ${formatVal(values[3])}（纵轴区间 ${formatVal(Number(domainMin.toFixed(2)))}–${formatVal(Number(domainMax.toFixed(2)))}）`}
      </title>
      <line
        x1={padX}
        y1={padY}
        x2={width - padX}
        y2={padY}
        stroke="#efede7"
        strokeWidth={1}
      />
      <line
        x1={padX}
        y1={height - padY}
        x2={width - padX}
        y2={height - padY}
        stroke="#efede7"
        strokeWidth={1}
      />
      <path d={deltaAreaPath} fill={fillColor} />
      <line
        x1={padX}
        y1={q1BaselineY}
        x2={width - padX}
        y2={q1BaselineY}
        stroke="#b8b3a8"
        strokeWidth={1}
        strokeDasharray="2.5 2.5"
      />
      <path
        d={linePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={points[0].x}
        cy={points[0].y}
        r={2.4}
        fill="#fcfcfb"
        stroke={strokeColor}
        strokeWidth={1.6}
      />
      <circle
        cx={points[1].x}
        cy={points[1].y}
        r={2.2}
        fill="#fcfcfb"
        stroke={strokeColor}
        strokeWidth={1.5}
      />
      <circle
        cx={points[2].x}
        cy={points[2].y}
        r={2.4}
        fill="#fcfcfb"
        stroke={q3Label === "世界杯" ? "#52504c" : strokeColor}
        strokeWidth={1.6}
      />
      {q3Label && (
        <text
          x={points[2].x}
          y={
            q3LabelPos === "below"
              ? points[2].y + (q3LabelOffset ?? 13)
              : points[2].y - (q3LabelOffset ?? 6.5)
          }
          textAnchor="middle"
          fill="#52504c"
          fontSize={9}
          fontWeight={600}
          fontFamily="var(--font-sans, sans-serif)"
          paintOrder="stroke fill"
          stroke="#fcfcfb"
          strokeWidth={2.5}
          strokeLinejoin="round"
        >
          {q3Label}
        </text>
      )}
      {q4Label && (
        <text
          x={points[3].x - 6}
          y={points[3].y + 3}
          textAnchor="end"
          fill="#1a365d"
          fontSize={9}
          fontWeight={600}
          fontFamily="var(--font-sans, sans-serif)"
          paintOrder="stroke fill"
          stroke="#fcfcfb"
          strokeWidth={2.5}
          strokeLinejoin="round"
        >
          {q4Label}
        </text>
      )}
      <circle
        cx={points[3].x}
        cy={points[3].y}
        r={3.5}
        fill={strokeColor}
      />
    </svg>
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

const coreConcepts: ConceptShiftItem[] = [
  {
    index: "01",
    anchorId: "section-0.1-concept-1",
    name: "从盯拦截，改为看质效",
    problemTitle: "以拦截为核心或压缩人工时长，[[指标失真且偏离目标]]。",
    whyPoints: [
      {
        num: "01",
        label: "拦截额不能代表好坏",
        text: (
          <>
            <strong className="font-semibold text-[#141413]">
              拦截额 = (提款 + 红利) × <span className="text-[#52504c]">套利规模↓</span> ×{" "}
              <span className="text-[#1a365d]">风控质量↑</span>
            </strong>
            <br />
            前两项不可控，质量高时套利会减少，[[单看拦截额易失真]]。
          </>
        ),
      },
      {
        num: "02",
        label: "时效要看整体",
        text: "时效是全盘结果；复杂单[[不宜压缩人工时长]]，通过[[系统直出]]降低整体均长。",
      },
      {
        num: "03",
        label: "拦截容易带偏动作",
        text: "唯拦截额易导向先放后拦、[[指标虚高]]；[[质量高了，拦截是自然结果]]。",
      },
    ],
    nowTitle: "看单笔质量和整体时效",
    nowDesc:
      "不再只比拦截额和人工速度：以[[差错率]]为核心考核指标，以[[系统自动放行]]缩短整体时效。",
  },
  {
    index: "02",
    anchorId: "section-0.1-concept-2",
    name: "从靠人工，转为系统为主",
    problemTitle: "过度依赖人数和个人经验，[[标准不统一、风险大、成本高]]。",
    whyPoints: [
      {
        num: "01",
        label: "标准不稳、经验会走",
        text: "人工判断因人而异，[[经验易流失]]；规模越大，[[外泄风险越高]]。",
      },
      {
        num: "02",
        label: "环境变化，成本偏高",
        text: "遇环境或政策变化需调整办公时，大团队难快速迁移，[[易影响日常审核]]。",
      },
      {
        num: "03",
        label: "成本固定、无法复用",
        text: "人力属长期固定支出且伴随管理风险，[[难转为可复用规则]]。",
      },
    ],
    nowTitle: "低风险直接出，高风险给人复核",
    nowDesc:
      "系统按风险分级：[[低风险直出、高风险人审]]，并将经验[[转化为线上规则]]。",
  },
  {
    index: "03",
    anchorId: "section-0.1-concept-3",
    name: "从管审核，改为平台安全",
    problemTitle: "仅覆盖审核部门[[存在盲区]]，过往安全措施分散且偏重事后补救。",
    whyPoints: [
      {
        num: "01",
        label: "跨部门存在盲区",
        text: "原管理范围仅限审核部门，各系统各自维护，[[跨边界缺少统筹]]。",
      },
      {
        num: "02",
        label: "敏感信息分散漏管",
        text: "[[敏感信息分散]]在各模块和独立系统中，标准不一，容易遗漏。",
      },
      {
        num: "03",
        label: "缺少日常检查",
        text: "缺少[[独立日常巡检]]和越权拦截，通常[[事后才追责]]。",
      },
    ],
    nowTitle: "共建 L0–L3 四层安全防线",
    nowDesc:
      "按 L0 [[源头分权]]、L1 [[信息管理]]、L2 [[工单留痕]]、L3 [[独立巡检]]四层推进。",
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
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.74] font-normal">
            {highlightNumbers(
              "推进考核、系统与安全改造前，先明确评估口径与分工边界，[[避免方向偏差带来无效投入]]。"
            )}
          </p>
        </div>

        {/* 统一理念转型对照矩阵：Booktabs 纯水平三线结构，靠字号层级与列间留白分隔 */}
        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
          {/* 桌面端统一表头 */}
          <div className="hidden lg:grid lg:grid-cols-4 lg:divide-x lg:divide-[#ebe8e1] border-b border-b-[#141413] text-[13px] font-bold tracking-[0.04em]">
            <div className="py-2.5 pr-4 text-[#52504c] whitespace-nowrap">
              理念转型
            </div>
            <div className="py-2.5 px-4 text-[#141413]">
              原有问题
            </div>
            <div className="py-2.5 px-4 text-[#52504c]">
              为什么变
            </div>
            <div className="py-2.5 pl-4 text-[#1a365d]">
              现在做法
            </div>
          </div>

          {/* 三行转型对照 */}
          <div className="divide-y divide-[#d6d3cc]">
            {coreConcepts.map((concept) => (
              <article
                key={concept.index}
                id={concept.anchorId}
                className="grid grid-cols-1 lg:grid-cols-4 lg:divide-x lg:divide-[#ebe8e1] items-stretch scroll-mt-18"
              >
                {/* 1. 理念转型标题 */}
                <div className="py-4 lg:py-5 lg:pr-4 flex flex-col justify-start gap-1.5 border-b border-[#eeebe4] lg:border-b-0">
                  <span className="text-[12.5px] font-bold tracking-[0.06em] text-[#1a365d] tabular-nums">
                    理念 {concept.index}
                  </span>
                  <h4 className="font-display text-[17.5px] sm:text-[18px] font-bold text-[#141413] leading-[1.42] lg:whitespace-nowrap">
                    {concept.name}
                  </h4>
                </div>

                {/* 2. 原有问题判断 */}
                <div className="py-3.5 lg:py-5 lg:px-4 flex flex-col justify-start gap-1 border-b border-[#eeebe4] lg:border-b-0">
                  <span className="lg:hidden text-[12px] font-bold tracking-[0.04em] text-[#141413]">
                    原有问题
                  </span>
                  <div className="text-[14.5px] text-[#262523] leading-[1.7]">
                    {highlightNumbers(concept.problemTitle)}
                  </div>
                </div>

                {/* 3. 三条核心依据 */}
                <div className="py-3.5 lg:py-5 lg:px-4 flex flex-col justify-start gap-2.5 border-b border-[#eeebe4] lg:border-b-0">
                  <span className="lg:hidden text-[12px] font-bold tracking-[0.04em] text-[#52504c]">
                    为什么变
                  </span>
                  <ol className="space-y-3 text-[14px] lg:text-[13.5px] leading-[1.66] tabular-nums">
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

                {/* 4. 现在做法（单一普鲁士蓝重点色与极弱竖线区分层级） */}
                <div className="py-4 lg:py-5 lg:pl-4 flex flex-col justify-start gap-1.5">
                  <span className="lg:hidden text-[12px] font-bold tracking-[0.04em] text-[#1a365d]">
                    现在做法
                  </span>
                  <div className="text-[15.5px] font-bold text-[#1a365d] leading-[1.4]">
                    {concept.nowTitle}
                  </div>
                  <p className="text-[14px] lg:text-[13.5px] text-[#262523] leading-[1.68]">
                    {highlightNumbers(concept.nowDesc)}
                  </p>
                </div>
              </article>
            ))}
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
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
            {highlightNumbers("年度人效、时效与质量均较年初有明显改善，同时形成[[规则、特征与线上流程]]等可复用云盾资产；[[云盾Q4上线并扩大直出范围]]后，指标大幅度改善。")}
          </p>
          <p className="text-[14.5px] sm:text-[15.5px] text-[#52504c] leading-[1.7] font-normal">
            {highlightNumbers("待改进项：[[人工审核差错率]]仍具优化空间。")}
          </p>
        </div>

        {/* 图版 A：年度核心指标总览账本（Q1–Q4 与变化幅度合一，附独立缩放走势线与季度环比箭头） */}
        <div className="report-exhibit-band space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="report-exhibit-title">
              表 0.2-A · 年度核心指标总览
            </h5>
            <span className="text-[12.5px] text-[#66635e]">
              走势线按各指标 Q1–Q4 区间独立缩放，虚线为 Q1 基准
            </span>
          </div>

          <div className="overflow-x-auto border-t border-t-[#141413] border-b border-b-[#141413]">
            <table className="w-full min-w-[900px] border-collapse tabular-nums bg-[#fcfcfb] text-[15px]">
              <thead>
                <tr className="border-b border-[#141413] text-[13px] tracking-wide">
                  <th className="py-2.5 pl-0 pr-3 text-left align-bottom font-bold text-[#52504c] w-[10%]">
                    维度
                  </th>
                  <th className="py-2.5 px-3 text-left align-bottom font-bold text-[#52504c] w-[14%]">
                    指标名称
                  </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-center align-bottom font-bold text-[#1a365d] w-[14%]">
                    <span>走势</span>
                    <span className="block text-[11px] font-medium text-[#66635e] leading-tight mt-0.5">
                      Q1 → Q4
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-bold text-[#1a365d] text-[13.5px] w-[10%]">
                    <span>变化</span>
                    <span className="block text-[11px] font-medium text-[#66635e] leading-tight mt-0.5">
                      Q1 → Q4
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-bold text-[#1a365d] text-[13.5px] w-[11%]">
                    <span>幅度</span>
                    <span className="block text-[11px] font-medium text-[#66635e] leading-tight mt-0.5">
                      Q1 → Q4
                    </span>
                  </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-right align-bottom font-semibold text-[#52504c] w-[10%]">
                    Q1
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#52504c] w-[10%]">
                    Q2
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#52504c] w-[10%]">
                    Q3
                  </th>
                  <th className="py-2.5 pl-3 pr-0 text-right align-bottom font-semibold text-[#141413] w-[11%]">
                    Q4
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
                          ? "border-b border-[#eeebe4]"
                          : "";
                      const isAnnualUp = m.deltaValue.startsWith("+");
                      const isAnnualGood = m.goodWhen === "up" ? isAnnualUp : !isAnnualUp;
                      return (
                        <tr key={`${dim.index}-${m.metricName}`} className={rowBorder}>
                          {isFirstInDim && (
                            <td
                              rowSpan={dim.metrics.length}
                              className="py-3 pl-0 pr-3 align-top text-left font-bold text-[#141413] whitespace-nowrap"
                            >
                              <div className="grid grid-cols-[20px_auto] gap-x-1.5 items-baseline">
                                <span className="text-[#1a365d] text-[13px] font-bold tabular-nums">
                                  {dim.index}
                                </span>
                                <span>{dim.title}</span>
                                <span className="col-start-2 mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1a365d] leading-none">
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#1a365d] shrink-0" />
                                  {dim.statusLabel}
                                </span>
                              </div>
                            </td>
                          )}
                          <td className="py-3 px-3 text-left text-[#262523] font-medium whitespace-nowrap">
                            {m.metricName}
                          </td>
                          <td className="border-l border-l-[#ebe8e1] py-2 pl-4 pr-3 text-center whitespace-nowrap">
                            <TrendSparkline
                              values={m.values}
                              goodWhen={m.goodWhen}
                              metricName={m.metricName}
                              q3Label={m.q3SubLabel}
                              q3LabelPos={m.q3LabelPos}
                              q3LabelOffset={m.q3LabelOffset}
                              q4Label={m.q4SubLabel}
                            />
                          </td>
                          <td className="py-3 px-3 text-right text-[#141413] font-semibold text-[15.5px] whitespace-nowrap">
                            {m.deltaValue}
                          </td>
                          <td
                            className={`py-3 px-3 text-right font-bold text-[16px] whitespace-nowrap ${
                              isAnnualGood ? "text-[#1a365d]" : "text-[#52504c]"
                            }`}
                          >
                            {m.changeValue}
                          </td>
                          <td className="border-l border-l-[#ebe8e1] py-3 pl-4 pr-3 text-right text-[#52504c] whitespace-nowrap">
                            {m.q1Value}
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
                            <span className="relative inline-flex items-baseline justify-end">
                              <span className={m.q3SubLabel ? "text-[#141413] font-semibold" : undefined}>
                                {m.q3Value}
                              </span>
                              <QoqArrow
                                prev={m.values[1]}
                                curr={m.values[2]}
                                goodWhen={m.goodWhen}
                                prevLabel="Q2"
                              />
                              {m.q3SubLabel && (
                                <span className="absolute right-0 top-full mt-0.5 pr-[1.2em] text-[10.5px] font-medium leading-none text-[#52504c] whitespace-nowrap pointer-events-none">
                                  {m.q3SubLabel}
                                </span>
                              )}
                            </span>
                          </td>
                          <td className="py-3 pl-3 pr-0 text-right font-semibold text-[#141413] whitespace-nowrap">
                            <span className="relative inline-flex items-baseline justify-end">
                              <span>{m.q4Value}</span>
                              <QoqArrow
                                prev={m.values[2]}
                                curr={m.values[3]}
                                goodWhen={m.goodWhen}
                                prevLabel="Q3"
                              />
                              {m.q4SubLabel && (
                                <span className="absolute right-0 top-full mt-0.5 pr-[1.2em] text-[10.5px] font-semibold leading-none text-[#1a365d] whitespace-nowrap pointer-events-none">
                                  {m.q4SubLabel}
                                </span>
                              )}
                            </span>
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

        {/* 统计口径说明账本（100% 保留原文，直接落于档案纸面） */}
        <div className="report-exhibit-band space-y-2 bg-[#fcfcfb] tabular-nums">
          <div className="text-[13px] font-bold tracking-[0.04em] text-[#52504c]">
            统计口径说明（0.2 全盘指标基准）
          </div>
          <dl className="border-t border-b border-[#e7e4de] divide-y divide-[#f0ede6] text-[13.5px] leading-[1.68]">
            <div className="py-2 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-bold text-[#141413]">人数口径</dt>
              <dd className="text-[#52504c] report-no-underline">
                {highlightNumbers(
                  "单位：人。2026 年度对比；年初峰值 524 人净减至 356 人（净减 168 人）。Q1 → Q4 净减 159 人（515 → 356 人），其中清退外包 131 人、远程 19 人、低效 9 人（年度累计清退外包 133 人、远程 84 人）。"
                )}
              </dd>
            </div>
            <div className="py-2 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-bold text-[#141413]">人效口径</dt>
              <dd className="text-[#52504c]">
                单位：单。按 1–12 月月均 488.5 万总单 ÷ 总在职人数计算（全年 5,862.6 万单，12 月暂估待月底更新），包含系统分流拉动，反映整体人均承载。
              </dd>
            </div>
            <div className="py-2 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-bold text-[#141413]">时效口径</dt>
              <dd className="text-[#52504c]">
                单位：分。按系统 0.25 分、原人工 8.0 分加权计算（直出 50% → 65% 对应 4.13 分 → 2.96 分）；表中同时列示 2.4 人工初审实测均长（9.43 → 9.97 分），供与全盘加权时效对照。
              </dd>
            </div>
            <div className="py-2 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-bold text-[#141413]">质量口径</dt>
              <dd className="text-[#52504c]">
                单位：差错比例为 %、差错金额为百万。均为全盘整体口径（不拆分系统与人工，仅在 2.2 系统模块中单独列示系统指标）。差错比例为 26 Q1 0.644% → Q4 0.337%（12 月按较 11 月质量提升 10% 暂估）；差错金额涵盖系统与人工（含总部、外包、远程），12 月暂按较 11 月总单量 -10%、差错率 -10%（11 月 × 0.81）测算，待月底更新。
              </dd>
            </div>
            <div className="py-2 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-bold text-[#141413]">资产口径</dt>
              <dd className="text-[#52504c]">
                单位：项。指可复用的系统与管理能力，包括流程规则（21 → 52 项）、风控特征（40 → 108 项），以及线上审核流程、判定标准与信息安全机制。
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

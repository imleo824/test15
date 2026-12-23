import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
  ReferenceLine,
} from "recharts";
import { highlightNumbers, AUDIT_OVERVIEW_NODES } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
} from "./chartStyles";
import {
  ReportChartCard,
  ReportChartLegend,
  ReportSubmoduleHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";


const CATEGORY_STRUCTURE_23 = [
  { name: "额外拦截（佣金）", amount: "6,845.7 万", share: 38.59, tone: "blue" as const },
  { name: "基础拦截（佣金）", amount: "5,022.5 万", share: 28.31, tone: "blue" as const },
  { name: "首复存拦截", amount: "2,113.0 万", share: 11.91, tone: "stone" as const },
  { name: "新增冲刺拦截", amount: "1,772.8 万", share: 9.99, tone: "stone" as const },
  { name: "人头费拦截", amount: "1,104.9 万", share: 6.23, tone: "ink" as const },
  { name: "奖励活动1", amount: "862.5 万", share: 4.86, tone: "stone" as const },
  { name: "其他", amount: "17.8 万", share: 0.10, tone: "stone" as const },
];

export const AuditOverviewAgentInterception: React.FC = () => {
  const agentTableData = [
    {
      month: "1月",
      base_amt: "683.0",
      base_pct: "13.60%",
      extra_amt: "740.9",
      extra_pct: "10.82%",
      head_amt: "61.1",
      head_pct: "5.53%",
      first_dep_amt: "322.4",
      first_dep_pct: "15.26%",
      reward1_amt: "66.4",
      reward1_pct: "7.70%",
      sprint_amt: "146.6",
      sprint_pct: "8.27%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "2月",
      base_amt: "399.3",
      base_pct: "7.95%",
      extra_amt: "684.0",
      extra_pct: "9.99%",
      head_amt: "81.3",
      head_pct: "7.36%",
      first_dep_amt: "165.6",
      first_dep_pct: "7.84%",
      reward1_amt: "73.2",
      reward1_pct: "8.49%",
      sprint_amt: "202.0",
      sprint_pct: "11.39%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "3月",
      base_amt: "159.0",
      base_pct: "3.17%",
      extra_amt: "384.2",
      extra_pct: "5.61%",
      head_amt: "38.7",
      head_pct: "3.50%",
      first_dep_amt: "202.0",
      first_dep_pct: "9.56%",
      reward1_amt: "50.9",
      reward1_pct: "5.90%",
      sprint_amt: "124.8",
      sprint_pct: "7.04%",
      other_amt: "17.8",
      other_pct: "100.00%",
    },
    {
      month: "4月",
      base_amt: "304.2",
      base_pct: "6.06%",
      extra_amt: "540.8",
      extra_pct: "7.90%",
      head_amt: "62.2",
      head_pct: "5.63%",
      first_dep_amt: "276.1",
      first_dep_pct: "13.07%",
      reward1_amt: "64.5",
      reward1_pct: "7.48%",
      sprint_amt: "203.4",
      sprint_pct: "11.47%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "5月",
      base_amt: "298.4",
      base_pct: "5.94%",
      extra_amt: "588.9",
      extra_pct: "8.60%",
      head_amt: "66.9",
      head_pct: "6.05%",
      first_dep_amt: "233.2",
      first_dep_pct: "11.04%",
      reward1_amt: "66.8",
      reward1_pct: "7.74%",
      sprint_amt: "249.8",
      sprint_pct: "14.09%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "6月",
      base_amt: "244.7",
      base_pct: "4.87%",
      extra_amt: "495.8",
      extra_pct: "7.24%",
      head_amt: "63.9",
      head_pct: "5.78%",
      first_dep_amt: "284.9",
      first_dep_pct: "13.48%",
      reward1_amt: "63.4",
      reward1_pct: "7.35%",
      sprint_amt: "136.8",
      sprint_pct: "7.72%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "7月",
      base_amt: "272.5",
      base_pct: "5.43%",
      extra_amt: "258.1",
      extra_pct: "3.77%",
      head_amt: "530.5",
      head_pct: "48.01%",
      first_dep_amt: "229.0",
      first_dep_pct: "10.84%",
      reward1_amt: "80.5",
      reward1_pct: "9.33%",
      sprint_amt: "203.4",
      sprint_pct: "11.47%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "8月",
      base_amt: "1,216.4",
      base_pct: "24.22%",
      extra_amt: "1,267.4",
      extra_pct: "18.51%",
      head_amt: "53.8",
      head_pct: "4.87%",
      first_dep_amt: "73.0",
      first_dep_pct: "3.45%",
      reward1_amt: "100.7",
      reward1_pct: "11.68%",
      sprint_amt: "144.2",
      sprint_pct: "8.13%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "9月",
      base_amt: "395.0",
      base_pct: "7.86%",
      extra_amt: "512.6",
      extra_pct: "7.49%",
      head_amt: "41.5",
      head_pct: "3.76%",
      first_dep_amt: "89.8",
      first_dep_pct: "4.25%",
      reward1_amt: "80.1",
      reward1_pct: "9.29%",
      sprint_amt: "97.8",
      sprint_pct: "5.52%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "10月",
      base_amt: "372.0",
      base_pct: "7.41%",
      extra_amt: "485.0",
      extra_pct: "7.08%",
      head_amt: "38.0",
      head_pct: "3.44%",
      first_dep_amt: "84.0",
      first_dep_pct: "3.98%",
      reward1_amt: "76.0",
      reward1_pct: "8.81%",
      sprint_amt: "93.0",
      sprint_pct: "5.25%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "11月",
      base_amt: "350.0",
      base_pct: "6.97%",
      extra_amt: "458.0",
      extra_pct: "6.69%",
      head_amt: "35.0",
      head_pct: "3.17%",
      first_dep_amt: "79.0",
      first_dep_pct: "3.74%",
      reward1_amt: "72.0",
      reward1_pct: "8.35%",
      sprint_amt: "88.0",
      sprint_pct: "4.96%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "12月",
      base_amt: "328.0",
      base_pct: "6.53%",
      extra_amt: "430.0",
      extra_pct: "6.28%",
      head_amt: "32.0",
      head_pct: "2.90%",
      first_dep_amt: "74.0",
      first_dep_pct: "3.50%",
      reward1_amt: "68.0",
      reward1_pct: "7.88%",
      sprint_amt: "83.0",
      sprint_pct: "4.68%",
      other_amt: "-",
      other_pct: "0.00%",
    },
  ];

  const parseNum = (val: string) => {
    if (!val || val === "-") return 0;
    return parseFloat(val.replace(/,/g, "")) || 0;
  };

  const processedData = agentTableData.map((row) => {
    const commission = Number((parseNum(row.base_amt) + parseNum(row.extra_amt)).toFixed(1));
    const head = Number(parseNum(row.head_amt).toFixed(1));
    const activity = Number(
      (
        parseNum(row.first_dep_amt) +
        parseNum(row.reward1_amt) +
        parseNum(row.sprint_amt) +
        parseNum(row.other_amt)
      ).toFixed(1),
    );
    const sum = Number((commission + head + activity).toFixed(1));
    return {
      ...row,
      commission,
      head,
      activity,
      totalVal: sum,
      total_amt: sum > 0 ? sum.toFixed(1) : "-",
    };
  });

  const maxMonthTotal = Math.max(...processedData.map((item) => item.totalVal));

  return (
    <div id="section-audit-agent-interception" className="report-module-stack scroll-mt-18">
      <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 pb-1">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[14px] font-bold text-[#1b3b82] tabular-nums">04</span>
          <h4 className="text-[18px] sm:text-[19.5px] font-bold text-[#141413] tracking-tight">
            代理拦截分析
          </h4>
          <span className="text-[14px] font-medium text-[#423e3a]">
            1–12 月全口径 · 万元（口径差异见下方图注）
          </span>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={3} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(
            "[[佣金套利占比最高、Q4 已回落]]：全年代理累计拦截 [[17,739.2 万]]（[[基础与额外佣金占 66.90%]]）；7–8 月集中清查达峰后，Q4 逐月降至 [[1,015.0 万]]。"
          )}
        </p>
      </div>

      {/* 结构结论先行 + 三项核心指标（开放纸面顶线带，避免与下方构成区叠成双层重色块） */}
      <div className="border-t-2 border-t-[#141413] border-b border-[#d9d2c5] py-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-5 divide-y sm:divide-y-0 sm:divide-x divide-[#e5dfd4] tabular-nums">
          <div className="space-y-1.5 pt-1 sm:pt-0">
            <div className="text-[14px] font-medium text-[#423e3a]">
              全年代理累计拦截（Q3 5,646.3 万* · Q4 3,245.0 万）
            </div>
            <div className="text-3xl sm:text-[32px] font-bold text-[#141413] tracking-tight leading-none">
              17,739.2 万
            </div>
            <div className="text-[13.5px] text-[#423e3a] pt-0.5">
              月均 1,478.3 万 · 12 月回落至 1,015.0 万
            </div>
          </div>

          <div className="space-y-1.5 pt-4 sm:pt-0 sm:pl-7">
            <div className="text-[14px] font-medium text-[#423e3a]">核心拦截项（基础 + 额外佣金）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#1b3b82] leading-none">66.90%</strong>
              <span className="text-[14px] text-[#423e3a]">合计 11,868.2 万</span>
            </div>
            <div className="text-[13.5px] text-[#423e3a] pt-0.5">额外 38.59% · 基础 28.31%</div>
          </div>

          <div className="space-y-1.5 pt-4 sm:pt-0 sm:pl-7">
            <div className="text-[14px] font-medium text-[#423e3a]">年内异常峰值（8 月单月）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#9a3412] leading-none">2,855.5 万</strong>
              <span className="text-[14px] text-[#423e3a]">占全年 16.10%</span>
            </div>
            <div className="text-[13.5px] text-[#423e3a] pt-0.5">7 月人头费单月占全年 48.01%</div>
          </div>
        </div>

        <p className="text-[15px] text-[#292524] leading-[1.72] border-t border-dashed border-[#d9d2c5] pt-3.5">
          {highlightNumbers("波动原因：8 月集中清查 [[MK 真人代理佣金]]，单月拦截升至 2,855.5 万；7 月杯赛拉新期间，[[人头费拦截升至 530.5 万]]；Q4 代理云盾及对倒模型上线后，拦截额逐月降至 1,015.0 万。")}
        </p>
      </div>

      {/* 垂直信息流：全宽月度波动构成 + 七大类横向账本 */}
      <ReportChartCard
        title="1–12 月代理拦截月度构成趋势（万元）"
        bodyHeight="h-[285px]"
        footnote="注：02 结算口径 Q3 代理类为 5,854.86 万，本表月度子项口径 7–9 月合计 5,646.3 万（差异 208.56 万 / 3.6%，源自跨期结算与口径尾差）；Q4 合计 3,245.0 万，较 02 结算口径回落 44.6%（较本表子项口径回落 42.5%）。"
        legend={
          <ReportChartLegend
            items={[
              { label: "佣金（基础+额外）", color: chartColors.blue },
              { label: "人头费拦截", color: chartColors.ink },
              { label: "活动与存款类（首复存/冲刺/奖励/其他）", color: "#9c968c" },
            ]}
          />
        }
      >
        <div className="h-full w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={processedData}
              margin={{ top: 28, right: 16, left: 4, bottom: 8 }}
              barCategoryGap="24%"
            >
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ ...chartAxisTick, fontSize: 13.5 }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                tick={{ ...chartAxisTick, fontSize: 13 }}
                axisLine={false}
                tickLine={false}
                width={52}
                domain={[0, 3200]}
                tickFormatter={(v) => `${v}`}
              />
              <Tooltip
                cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                formatter={(val: any, name: any) => [`${Number(val).toFixed(1)} 万`, name]}
              />
              <ReferenceLine
                y={1478.3}
                stroke="#9a3412"
                strokeDasharray="4 3"
                strokeWidth={1.2}
                label={{
                  value: "月均 1,478.3",
                  position: "insideTopRight",
                  fill: "#9a3412",
                  fontSize: 12.5,
                  fontWeight: 600,
                }}
              />
              <Bar
                dataKey="commission"
                name="佣金（基础+额外）"
                stackId="agent"
                fill={chartColors.blue}
                isAnimationActive={false}
              />
              <Bar
                dataKey="head"
                name="人头费拦截"
                stackId="agent"
                fill={chartColors.ink}
                isAnimationActive={false}
              />
              <Bar
                dataKey="activity"
                name="活动与存款类（首复存/冲刺/奖励/其他）"
                stackId="agent"
                fill="#9c968c"
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="totalVal"
                  position="top"
                  content={({ x, y, width, value, index }: any) => {
                    const num = Number(value);
                    const isMax = num === maxMonthTotal;
                    const isQ4Tail = index === processedData.length - 1;
                    return (
                      <text
                        x={Number(x) + Number(width) / 2}
                        y={Number(y) - 7}
                        textAnchor="middle"
                        fill={isMax ? "#9a3412" : isQ4Tail ? "#0f766e" : chartColors.ink}
                        fontSize={13}
                        fontWeight={isMax || isQ4Tail ? 700 : 600}
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        {num.toFixed(1)}
                      </text>
                    );
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ReportChartCard>

      {/* 七大类作弊结构：按「佣金类 / 活动与存款类 / 人头费及其他」三群收束呈现 */}
      <div className="bg-[#efece4] border-t-2 border-t-[#1b3b82] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#d9d2c5]">
          <h5 className="text-[17.5px] sm:text-[18.5px] font-bold text-[#141413]">
            七大类金额结构分布（1–12 月 · 三域归类）
          </h5>
          <span className="text-[13.5px] text-[#423e3a] tabular-nums">
            佣金 66.90% · 活动拉新 26.86% · 人头费及其他 6.33%
          </span>
        </div>
        <div className="space-y-3 pt-1">
          {CATEGORY_STRUCTURE_23.map((cat) => {
            const barColor =
              cat.tone === "blue"
                ? "bg-[#1b3b82]"
                : cat.tone === "ink"
                  ? "bg-[#141413]"
                  : "bg-[#9c968c]";
            return (
              <div
                key={cat.name}
                className="grid grid-cols-[136px_minmax(0,1fr)_148px] sm:grid-cols-[164px_minmax(0,1fr)_172px] items-center gap-3 sm:gap-5 tabular-nums text-[14px]"
              >
                <span className="font-semibold text-[#141413] truncate">{cat.name}</span>
                <div className="h-2.5 w-full bg-[#d9d2c5]">
                  <div
                    className={`h-full ${barColor}`}
                    style={{ width: `${Math.max(cat.share, 1.5)}%` }}
                  />
                </div>
                <span className="text-right whitespace-nowrap">
                  <strong className="text-[#141413] font-semibold">{cat.amount}</strong>
                  <span
                    className={`ml-2 inline-block w-[58px] text-right font-semibold ${
                      cat.tone === "blue" ? "text-[#1b3b82]" : "text-[#423e3a]"
                    }`}
                  >
                    {cat.share.toFixed(2)}%
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="report-module-stack pt-4 border-t border-[#d9d2c5]">
        <ReportSubmoduleHeader
          title="附表 · 代理拦截月度明细（1–12 月 · 万元）"
          rightContent="明细核对 · 12 个月 / 17,739.2 万"
        />
        <div>
          <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
            <thead>
              <tr className="font-semibold text-[#141413]">
                <th rowSpan={2} className="py-2.5 px-3 text-left">时间</th>
                <th rowSpan={2} className="py-2.5 pl-2 pr-4 text-right text-[#141413]">合计</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">基础拦截</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">额外拦截金额</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">人头费拦截</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">首复存</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">奖励活动1</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">新增冲刺</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">其他</th>
              </tr>
              <tr className="text-[#423e3a] font-medium text-[13.5px]">
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-3 py-1.5 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {processedData.map((row, idx) => {
                const isAug = row.month === "8月";
                const isJul = row.month === "7月";
                return (
                  <tr key={idx}>
                    <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">{row.month}</td>
                    <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#141413]">{row.total_amt}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isAug ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.base_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isAug ? "text-[#141413] font-semibold" : "text-[#423e3a]"}`}>{row.base_pct}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isAug ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.extra_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isAug ? "text-[#141413] font-semibold" : "text-[#423e3a]"}`}>{row.extra_pct}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isJul ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.head_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isJul ? "text-[#141413] font-semibold" : "text-[#423e3a]"}`}>{row.head_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.first_dep_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">{row.first_dep_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.reward1_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">{row.reward1_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.sprint_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">{row.sprint_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.other_amt}</td>
                    <td className="pl-1.5 pr-3 py-2.5 text-right text-[#423e3a]">{row.other_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="tabular-nums text-[#141413] font-semibold">
              <tr className="bg-[#f3f0e8]">
                <td className="px-3 py-2.5 text-left font-semibold">合计</td>
                <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#141413]">17,739.2</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">5,022.5</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">6,845.7</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">1,104.9</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">2,113.0</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">862.5</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">1,772.8</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">17.8</td>
                <td className="pl-1.5 pr-3 py-2.5 text-right text-[#423e3a]">100.00%</td>
              </tr>
              <tr className="bg-[#efece4] font-semibold">
                <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">占总计比</td>
                <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#1b3b82]">17,739.2</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">28.31%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right font-bold text-[#1b3b82]">38.59%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">6.23%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">11.91%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">4.86%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">9.99%</td>
                <td colSpan={2} className="pl-1.5 pr-3 py-2.5 text-right text-[#423e3a]">0.10%</td>
              </tr>
            </tfoot>
          </table>
          </ReportTableFrame>
        </div>
      </div>
    </div>
  );
};

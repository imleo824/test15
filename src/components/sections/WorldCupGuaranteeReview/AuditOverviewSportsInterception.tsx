import React, { useState } from "react";
import { ResponsiveContainer, Bar, XAxis, YAxis, ComposedChart, Line, CartesianGrid, Tooltip } from "recharts";
import { SummaryBox, highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartBarRadius,
  chartBarSize,
  chartColors,
  getChartLabelStyle,
  chartMargins,
  chartSeriesColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
} from "./chartStyles";
import {
  ReportChartCard,
  ReportChartLegend,
  ReportKeyMetrics,
  ReportSectionHeader,
  ReportSubmoduleHeader,
  ReportTableFrame
} from "../../ReportSections";

const CORE_SPORTS_SITES = new Set(["4", "6+9", "8", "BD+XK", "综合"]);

export const AuditOverviewSportsInterception: React.FC = () => {
  const [focusCoreSites, setFocusCoreSites] = useState(false);

  const renderComboLabel =
    (data: { comboLabel: string }[]) =>
    ({ x, y, index }: any) => {
      const pointY = Number(y ?? 40);
      const labelY = 20;
      return (
        <g>
          {pointY > labelY + 12 && (
            <line
              x1={x}
              y1={labelY + 5}
              x2={x}
              y2={pointY - 5}
              stroke="#a8a29e"
              strokeWidth={1}
              strokeDasharray="2 2"
            />
          )}
          <text
            x={x}
            y={labelY}
            fill={chartColors.ink}
            fontSize={14}
            fontWeight={700}
            fontFamily="var(--font-sans, sans-serif)"
            stroke="#faf9f6"
            strokeWidth={4}
            paintOrder="stroke fill"
            strokeLinejoin="round"
            textAnchor="middle"
          >
            综合 {data[index].comboLabel}
          </text>
        </g>
      );
    };

  const siteSlData = [
    {
      quarter: "26年二季度",
      b_sys: 6.61,
      y_sys: 5.97,
      bw_sys: 5.89,
      comboVal: 6.50,
      comboLabel: "6.50%",
    },
    {
      quarter: "26年三季度",
      b_sys: 6.69,
      y_sys: 6.07,
      bw_sys: 6.01,
      comboVal: 6.60,
      comboLabel: "6.60%",
    },
  ];

  const venueSlData = [
    {
      quarter: "26年二季度",
      im_venue: 6.24,
      title_venue: 6.59,
      panda_venue: 5.68,
      comboVal: 6.50,
      comboLabel: "6.50%",
    },
    {
      quarter: "26年三季度",
      im_venue: 6.13,
      title_venue: 6.70,
      panda_venue: 5.81,
      comboVal: 6.60,
      comboLabel: "6.60%",
    },
  ];

  const renderRateBarLabel =
    (values: number[]) =>
    ({ x, y, width, value }: any) => {
      const numericValue = Number(value);
      return (
        <text
          x={x + width / 2}
          y={y - 8}
          textAnchor="middle"
          {...getChartLabelStyle(numericValue, values)}
        >
          {numericValue}%
        </text>
      );
    };

  const categoryDetailColumns = [
    { label: "批量打水" },
    { label: "打负、租卖号" },
    { label: "其他打水" },
    { label: "野鸡、协议球" },
    { label: "其他出货" },
    { label: "夹盘、卡进球" },
    { label: "其他" },
  ];

  const categoryDetailSubtotal = {
    total: "13,870.01",
    columns: ["11,573.25", "1,325.90", "139.29", "93.78", "0.49", "2.29", "735.01"],
  };

  const categoryDetailTotalPct = {
    total: "100%",
    columns: ["83.44%", "9.56%", "1.00%", "0.68%", "0.00%", "0.02%", "5.30%"],
  };

  const categoryDetailData = [
    {
      site: "1",
      col1_amt: "604.80", col1_pct: "5.23%",
      col2_amt: "71.80", col2_pct: "5.41%",
      col3_amt: "7.30", col3_pct: "5.24%",
      col4_amt: "48.00", col4_pct: "51.18%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.50", col6_pct: "21.83%",
      col7_amt: "31.52", col7_pct: "4.29%",
    },
    {
      site: "2",
      col1_amt: "464.62", col1_pct: "4.01%",
      col2_amt: "108.69", col2_pct: "8.20%",
      col3_amt: "35.00", col3_pct: "25.13%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "17.35", col7_pct: "2.36%",
    },
    {
      site: "3",
      col1_amt: "677.08", col1_pct: "5.85%",
      col2_amt: "45.55", col2_pct: "3.44%",
      col3_amt: "1.89", col3_pct: "1.35%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "21.60", col7_pct: "2.94%",
    },
    {
      site: "4",
      col1_amt: "4,279.86", col1_pct: "36.98%",
      col2_amt: "505.45", col2_pct: "38.12%",
      col3_amt: "42.62", col3_pct: "30.60%",
      col4_amt: "2.47", col4_pct: "2.63%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "431.27", col7_pct: "58.68%",
    },
    {
      site: "5",
      col1_amt: "138.52", col1_pct: "1.20%",
      col2_amt: "13.80", col2_pct: "1.04%",
      col3_amt: "0.89", col3_pct: "0.64%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "3.15", col7_pct: "0.43%",
    },
    {
      site: "7",
      col1_amt: "662.36", col1_pct: "5.72%",
      col2_amt: "106.04", col2_pct: "8.00%",
      col3_amt: "8.16", col3_pct: "5.86%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "29.10", col7_pct: "3.96%",
    },
    {
      site: "8",
      col1_amt: "1,331.86", col1_pct: "11.51%",
      col2_amt: "69.22", col2_pct: "5.22%",
      col3_amt: "0.81", col3_pct: "0.58%",
      col4_amt: "43.32", col4_pct: "46.19%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "10.81", col7_pct: "1.47%",
    },
    {
      site: "6+9",
      col1_amt: "1,355.55", col1_pct: "11.71%",
      col2_amt: "143.92", col2_pct: "10.85%",
      col3_amt: "4.45", col3_pct: "3.19%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.49", col5_pct: "100.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "84.74", col7_pct: "11.53%",
    },
    {
      site: "BD+XK",
      col1_amt: "1,022.87", col1_pct: "8.84%",
      col2_amt: "165.03", col2_pct: "12.45%",
      col3_amt: "28.59", col3_pct: "20.53%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "1.79", col6_pct: "78.17%",
      col7_amt: "71.20", col7_pct: "9.69%",
    },
    {
      site: "综合",
      col1_amt: "1,035.73", col1_pct: "8.95%",
      col2_amt: "96.41", col2_pct: "7.27%",
      col3_amt: "9.58", col3_pct: "6.88%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "34.27", col7_pct: "4.66%",
    },
  ];

  const getCategoryDetailRowTotal = (row: (typeof categoryDetailData)[number]) => {
    const sum = categoryDetailColumns.reduce((acc, _, columnIndex) => {
      const key = `col${columnIndex + 1}_amt` as keyof typeof row;
      const numStr = String(row[key]).replace(/,/g, "");
      return acc + (parseFloat(numStr) || 0);
    }, 0);
    return sum.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div id="section-audit-sports-interception" className="report-module-stack">
      <ReportSectionHeader title="2.4 体育拦截分析" />

      <SummaryBox
        lead="作弊主要利用[[盘口赔率差]]和小联赛打水套利；通过[[提款审核、团伙关联排查]]和预警反馈识别后，按风险轻重采取降水、延迟放款、警告、扣本金或封号处理。"
      />

      <ReportKeyMetrics
        columns={3}
        items={[
          {
            label: "体育批量打水占比（11,573.25 万）",
            value: "83.44%",
            note: "打负/租卖号 9.56%（1,325.90 万）· 其他 5.30%",
            emphasis: true,
          },
          {
            label: "Top 3 核心站占比（4 / 6+9 / 8 站）",
            value: "59.89%",
            note: "合计 8,306.82 万 · 仅 4 站占 37.94%（5,261.67 万）",
            emphasis: true,
          },
          {
            label: "Q3 综合体育拦截率（Q2 为 6.50%）",
            value: "6.60%",
            note: "环比 +0.10pp · 各系与场馆稳定在 5.81%–6.70%",
          },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch pt-1">
        <ReportChartCard
          title="各系别体育拦截率趋势"
          description={highlightNumbers("三季度整体体育拦截率 [[6.60%]]（较二季度 [[6.50%]] +0.10pp），B系（6.69%）、Y系（6.07%）与 BW（6.01%）表现平稳。")}
          legend={
            <ReportChartLegend
              items={[
                { label: "B系", color: chartSeriesColors.secondary, shape: "rect" },
                { label: "Y系", color: chartSeriesColors.tertiary, shape: "rect" },
                { label: "BW", color: chartSeriesColors.primary, shape: "rect" },
                { label: "综合趋势", color: chartColors.ink, shape: "line" },
              ]}
            />
          }
          footnote="注：纵轴局部放大至 4.5%–7.6% 区间以便辨识细微波动；虚线为综合体育拦截率走势（Q2→Q3 +0.10pp）。"
        >
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={siteSlData} margin={{ ...chartMargins.compact, top: 44 }} barSize={chartBarSize.grouped} barGap={20}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="quarter" tick={{ ...chartAxisTick, fontFamily: "var(--font-sans, sans-serif)" }} axisLine={{ stroke: chartColors.line }} tickLine={false} />
              <YAxis yAxisId="left" domain={[4.5, 7.6]} ticks={[4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5]} tickFormatter={(v) => `${v}%`} tick={{ ...chartAxisTick, fontFamily: "var(--font-sans, sans-serif)" }} axisLine={false} tickLine={false} width={52} />
              <Tooltip
                cursor={{ fill: "rgba(243, 241, 236, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => `${label}`}
                formatter={(val: any, name: string) => {
                  const labels: Record<string, string> = { b_sys: "B系", y_sys: "Y系", bw_sys: "BW", comboVal: "综合" };
                  return [`${Number(val).toFixed(2)}%`, labels[name] ?? name];
                }}
              />
              <Bar yAxisId="left" dataKey="b_sys" fill={chartSeriesColors.secondary} radius={chartBarRadius.standard} isAnimationActive={false} label={renderRateBarLabel(siteSlData.map((item) => item.b_sys))} />
              <Bar yAxisId="left" dataKey="y_sys" fill={chartSeriesColors.tertiary} radius={chartBarRadius.standard} isAnimationActive={false} label={renderRateBarLabel(siteSlData.map((item) => item.y_sys))} />
              <Bar yAxisId="left" dataKey="bw_sys" fill={chartSeriesColors.primary} radius={chartBarRadius.standard} isAnimationActive={false} label={renderRateBarLabel(siteSlData.map((item) => item.bw_sys))} />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="comboVal"
                stroke={chartColors.ink}
                strokeWidth={2}
                strokeDasharray="4 3"
                legendType="none"
                isAnimationActive={false}
                dot={{ r: 4, fill: "#faf9f6", stroke: chartColors.ink, strokeWidth: 2 }}
                activeDot={{ r: 5 }}
                label={renderComboLabel(siteSlData)}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </ReportChartCard>

        <ReportChartCard
          title="各场馆体育拦截率趋势"
          description={highlightNumbers("各场馆体育拦截率维持在 [[5.81%~6.70%]]，冠名场馆（6.70%，+0.11pp）与熊猫场馆（5.81%，+0.13pp）稳中有升。")}
          legend={
            <ReportChartLegend
              items={[
                { label: "IM", color: chartSeriesColors.secondary, shape: "rect" },
                { label: "冠名", color: chartSeriesColors.tertiary, shape: "rect" },
                { label: "熊猫", color: chartSeriesColors.primary, shape: "rect" },
                { label: "综合趋势", color: chartColors.ink, shape: "line" },
              ]}
            />
          }
          footnote="注：纵轴局部放大至 4.5%–7.6% 区间；IM 场馆 6.24%→6.13%（-0.11pp），冠名与熊猫均小幅上行。"
        >
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={venueSlData} margin={{ ...chartMargins.compact, top: 44 }} barSize={chartBarSize.grouped} barGap={20}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis dataKey="quarter" tick={{ ...chartAxisTick, fontFamily: "var(--font-sans, sans-serif)" }} axisLine={{ stroke: chartColors.line }} tickLine={false} />
              <YAxis yAxisId="left" domain={[4.5, 7.6]} ticks={[4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5]} tickFormatter={(v) => `${v}%`} tick={{ ...chartAxisTick, fontFamily: "var(--font-sans, sans-serif)" }} axisLine={false} tickLine={false} width={52} />
              <Tooltip
                cursor={{ fill: "rgba(243, 241, 236, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => `${label}`}
                formatter={(val: any, name: string) => {
                  const labels: Record<string, string> = { im_venue: "IM", title_venue: "冠名", panda_venue: "熊猫", comboVal: "综合" };
                  return [`${Number(val).toFixed(2)}%`, labels[name] ?? name];
                }}
              />
              <Bar yAxisId="left" dataKey="im_venue" fill={chartSeriesColors.secondary} radius={chartBarRadius.standard} isAnimationActive={false} label={renderRateBarLabel(venueSlData.map((item) => item.im_venue))} />
              <Bar yAxisId="left" dataKey="title_venue" fill={chartSeriesColors.tertiary} radius={chartBarRadius.standard} isAnimationActive={false} label={renderRateBarLabel(venueSlData.map((item) => item.title_venue))} />
              <Bar yAxisId="left" dataKey="panda_venue" fill={chartSeriesColors.primary} radius={chartBarRadius.standard} isAnimationActive={false} label={renderRateBarLabel(venueSlData.map((item) => item.panda_venue))} />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="comboVal"
                stroke={chartColors.ink}
                strokeWidth={2}
                strokeDasharray="4 3"
                legendType="none"
                isAnimationActive={false}
                dot={{ r: 4, fill: "#faf9f6", stroke: chartColors.ink, strokeWidth: 2 }}
                activeDot={{ r: 5 }}
                label={renderComboLabel(venueSlData)}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </ReportChartCard>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="体育拦截分类与站点明细（Q3）"
          rightContent={
            <div className="flex flex-wrap items-center gap-3">
              <span className="tabular-nums">单位：万元 / 占比（%）</span>
              <button
                type="button"
                onClick={() => setFocusCoreSites((prev) => !prev)}
                className="print:hidden border border-[#cfcbc2] bg-transparent px-2.5 py-1 text-sm font-medium text-[#141413] hover:border-[#141413] cursor-pointer"
              >
                {focusCoreSites ? "查看全部 10 站" : "只看 Top 5 重点站"}
              </button>
            </div>
          }
        />
        <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px] xl:text-[14.5px]">
            <thead>
              <tr className="border-b border-[#e5e2da] font-semibold text-[#141413]">
                <th rowSpan={3} className="text-left py-2.5 px-2.5 border-r border-[#e5e2da]">站点</th>
                <th rowSpan={3} className="text-right py-2.5 px-2.5 border-r border-[#e5e2da] text-[#141413]">合计</th>
                <th colSpan={6} className="text-center py-2 px-1.5 border-b border-r border-[#e5e2da]">体育打水</th>
                <th colSpan={4} className="text-center py-2 px-1.5 border-b border-r border-[#e5e2da]">出货</th>
                <th colSpan={2} className="text-center py-2 px-1.5 border-b border-r border-[#e5e2da]">快咨询</th>
                <th colSpan={2} className="text-center py-2 px-1.5 border-b border-[#e5e2da]">其他</th>
              </tr>
              <tr className="border-b border-[#e5e2da] font-semibold text-[#292524] text-[14px]">
                <th colSpan={2} className="text-center py-1.5 px-1 border-r border-[#e5e2da]">批量打水</th>
                <th colSpan={2} className="text-center py-1.5 px-1 border-r border-[#e5e2da]">打负、租卖号</th>
                <th colSpan={2} className="text-center py-1.5 px-1 border-r border-[#e5e2da]">其他打水</th>
                <th colSpan={2} className="text-center py-1.5 px-1 border-r border-[#e5e2da]">野鸡、协议球</th>
                <th colSpan={2} className="text-center py-1.5 px-1 border-r border-[#e5e2da]">其他出货</th>
                <th colSpan={2} className="text-center py-1.5 px-1 border-r border-[#e5e2da]">夹盘、卡进球</th>
                <th colSpan={2} className="text-center py-1.5 px-1">其他</th>
              </tr>
              <tr className="border-b border-[#cfcbc2] text-[#57534e] font-medium text-[14px]">
                {categoryDetailColumns.flatMap((_, index) => {
                  const isLastCol = index === categoryDetailColumns.length - 1;
                  return [
                    <th key={`${index}-amount`} className="text-right py-2 px-1">金额</th>,
                    <th key={`${index}-pct`} className={`text-right py-2 pl-1 ${!isLastCol ? "pr-2.5 border-r border-[#e5e2da]" : "pr-2"}`}>占比</th>,
                  ];
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edeae2] tabular-nums">
              {categoryDetailData.map((row, idx) => {
                const isMain = row.col1_pct && parseFloat(row.col1_pct) > 30;
                const isHiddenOnFocus = focusCoreSites && !CORE_SPORTS_SITES.has(row.site);
                return (
                  <tr
                    key={idx}
                    className={`${isHiddenOnFocus ? "hidden print:table-row" : ""}`}
                  >
                    <td className="text-left font-semibold text-[#141413] py-2 px-2.5 border-r border-[#e5e2da]">{row.site}</td>
                    <td className="text-right tabular-nums font-semibold text-[#141413] py-2 px-2.5 border-r border-[#e5e2da]">{getCategoryDetailRowTotal(row)}</td>
                    {categoryDetailColumns.flatMap((_, columnIndex) => {
                      const key = `col${columnIndex + 1}`;
                      const isCol1 = columnIndex === 0;
                      const isLastCol = columnIndex === categoryDetailColumns.length - 1;

                      return [
                        <td key={`${row.site}-${key}-amount`} className={`text-right tabular-nums py-2 px-1 ${isCol1 && isMain ? "font-semibold text-[#141413]" : "text-[#292524]"}`}>{row[`${key}_amt` as keyof typeof row]}</td>,
                        <td key={`${row.site}-${key}-pct`} className={`text-right tabular-nums py-2 pl-1 ${!isLastCol ? "pr-2.5 border-r border-[#e5e2da]" : "pr-2"} ${isCol1 && isMain ? "font-semibold text-[#141413]" : "text-[#57534e]"}`}>{row[`${key}_pct` as keyof typeof row]}</td>,
                      ];
                    })}
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="border-t border-[#cfcbc2] tabular-nums text-[#141413] font-semibold">
              <tr className="border-b border-[#e5e2da]">
                <td className="text-left font-semibold py-2.5 px-2.5 border-r border-[#e5e2da]">小计</td>
                <td className="text-right tabular-nums text-[#141413] font-semibold py-2.5 px-2.5 border-r border-[#e5e2da]">{categoryDetailSubtotal.total}</td>
                {categoryDetailSubtotal.columns.flatMap((amount, index) => {
                  const isLastCol = index === categoryDetailSubtotal.columns.length - 1;
                  return [
                    <td key={`subtotal-${index}-amount`} className="text-right tabular-nums text-[#292524] py-2.5 px-1">{amount}</td>,
                    <td key={`subtotal-${index}-pct`} className={`text-right tabular-nums text-[#57534e] py-2.5 pl-1 ${!isLastCol ? "pr-2.5 border-r border-[#e5e2da]" : "pr-2"}`}>100%</td>,
                  ];
                })}
              </tr>
              <tr className="font-semibold border-t-[1.5px] border-t-[#141413]">
                <td className="text-left font-semibold py-2.5 px-2.5 border-r border-[#e5e2da] text-[#141413]">总计</td>
                <td className="text-right tabular-nums font-semibold text-[#1b3b82] py-2.5 px-2.5 border-r border-[#e5e2da]">{categoryDetailTotalPct.total}</td>
                {categoryDetailTotalPct.columns.map((pct, index) => {
                  const isLastCol = index === categoryDetailTotalPct.columns.length - 1;
                  return (
                    <td key={`total-${index}`} colSpan={2} className={`text-center tabular-nums py-2.5 px-1 ${index === 0 ? "font-bold text-[#1b3b82]" : "text-[#292524]"} ${!isLastCol ? "border-r border-[#e5e2da]" : ""}`}>{pct}</td>
                  );
                })}
              </tr>
            </tfoot>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

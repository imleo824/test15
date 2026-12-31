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
} from "recharts";
import { AUDIT_QUARTERLY, SECURITY_METRICS } from "./reportMetrics";
import {
  chartAxisTick,
  chartBarRadius,
  chartColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
} from "./chartStyles";
import { ReportTableFrame } from "../../ReportSections";

const PRIMARY_AMOUNT_COLOR = "#1a365d";
const SEVERE_COLOR = "#1a365d";
const DISCIPLINE_COLOR = "#78736a";

const formatU = (val: number) => `${val.toLocaleString("en-US")} U`;
const formatPeople = (val: number) => `${val} 人`;

interface AmountPoint {
  label: string;
  total: number;
}

interface PeopleStackedPoint {
  label: string;
  severe: number;
  discipline: number;
  total: number;
}

const amountChartData: AmountPoint[] = AUDIT_QUARTERLY.map((d) => ({
  label: d.label,
  total: d.severeU + d.disciplineU,
}));

const peopleChartData: PeopleStackedPoint[] = AUDIT_QUARTERLY.map((d) => ({
  label: d.label,
  severe: d.severePeople,
  discipline: d.disciplinePeople,
  total: d.severePeople + d.disciplinePeople,
}));

const totals = AUDIT_QUARTERLY.reduce(
  (acc, d) => ({
    severePeople: acc.severePeople + d.severePeople,
    disciplinePeople: acc.disciplinePeople + d.disciplinePeople,
  }),
  { severePeople: 0, disciplinePeople: 0 },
);

const totalPeople = totals.severePeople + totals.disciplinePeople;
const severePeoplePct = ((totals.severePeople / totalPeople) * 100).toFixed(1);
const disciplinePeoplePct = ((totals.disciplinePeople / totalPeople) * 100).toFixed(1);

export const AuditOutcomeShowcase: React.FC = () => {
  return (
    <section
      id="section-4.0-outcomes-proof"
      className="scroll-mt-18 border-t-2 border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] px-0 pb-5 sm:pb-6 space-y-6 tabular-nums"
    >
      {/* 2 个核心关键数字：挽损罚没金额（不分拆类别） & 累计处分人数 */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#ebe8e1] divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
        {/* KPI 01：金额（统一口径，不分类别） */}
        <div className="py-5 md:pr-8 space-y-2.5 min-w-0 flex flex-col justify-center">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[13.5px] font-semibold text-[#52504c]">
              挽损罚没总金额
            </span>
            <span className="text-[12px] text-[#66635e]">2026 全年合计</span>
          </div>

          <div className="text-[36px] sm:text-[40px] font-bold text-[#1a365d] leading-none tracking-tight">
            {SECURITY_METRICS.totalRecoveryU}
          </div>

          <div className="text-[12.5px] text-[#66635e]">
            含资产挽损与依规罚没合并统计
          </div>
        </div>

        {/* KPI 02：人数 */}
        <div className="py-5 md:pl-8 space-y-3 min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[13.5px] font-semibold text-[#52504c]">
              累计处分人数
            </span>
            <span className="text-[12px] text-[#66635e]">2026 全年合计</span>
          </div>

          <div className="text-[36px] sm:text-[40px] font-bold text-[#141413] leading-none tracking-tight">
            {SECURITY_METRICS.totalPunishedPeople} 人
          </div>

          <div className="space-y-2">
            <div className="flex w-full h-2 overflow-hidden bg-[#eeebe4]">
              <div style={{ width: `${severePeoplePct}%` }} className="bg-[#1a365d]" />
              <div style={{ width: `${disciplinePeoplePct}%` }} className="bg-[#78736a]" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[12.5px]">
              <span className="inline-flex items-center gap-1.5 text-[#262523]">
                <span className="w-2 h-2 bg-[#1a365d] shrink-0" />
                严重违规
                <strong className="font-bold text-[#141413]">{SECURITY_METRICS.severePeople} 人</strong>
                <span className="text-[#66635e]">（{severePeoplePct}%）</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#262523]">
                <span className="w-2 h-2 bg-[#78736a] shrink-0" />
                纪律惩戒
                <strong className="font-bold text-[#141413]">{SECURITY_METRICS.disciplinePeople} 人</strong>
                <span className="text-[#66635e]">（{disciplinePeoplePct}%）</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 双季度图：分季挽损罚没金额（单柱） + 分季处分人数（堆叠） */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {/* 左图：金额不分拆类别 */}
        <div className="space-y-2.5 min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="text-[14px] font-bold text-[#141413]">分季挽损罚没金额（U）*</div>
            <span className="text-[11.5px] font-medium text-[#52504c] whitespace-nowrap">
              合计金额（U）
            </span>
          </div>

          <div className="h-[220px] sm:h-[236px] w-full tabular-nums">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={amountChartData} margin={{ top: 24, right: 12, left: 0, bottom: 4 }} barCategoryGap="30%">
                <CartesianGrid vertical={false} stroke={chartColors.grid} />
                <XAxis
                  dataKey="label"
                  axisLine={{ stroke: chartColors.line }}
                  tickLine={false}
                  tick={chartAxisTick}
                />
                <YAxis
                  domain={[0, 24000]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ ...chartAxisTick, fontSize: 11.5 }}
                  tickFormatter={(v) => (v === 0 ? "0" : `${(v / 1000).toFixed(0)}k`)}
                  width={42}
                />
                <Tooltip
                  cursor={{ fill: "#f5f3ef" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(value: number) => [formatU(value), "挽损罚没金额"]}
                />
                <Bar
                  dataKey="total"
                  fill={PRIMARY_AMOUNT_COLOR}
                  radius={chartBarRadius.standard}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="total"
                    position="top"
                    formatter={(v: number) => `${v.toLocaleString("en-US")} U`}
                    style={{
                      fill: "#141413",
                      fontWeight: 700,
                      fontSize: 11.5,
                      fontFamily: "var(--font-sans, sans-serif)",
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 右图：人数构成 */}
        <div className="space-y-2.5 min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="text-[14px] font-bold text-[#141413]">分季处分人数（人）*</div>
            <div className="flex items-center gap-3 text-[11.5px] font-medium text-[#52504c] whitespace-nowrap">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#1a365d] shrink-0" />
                严重违规
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#78736a] shrink-0" />
                纪律惩戒
              </span>
            </div>
          </div>

          <div className="h-[220px] sm:h-[236px] w-full tabular-nums">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peopleChartData} margin={{ top: 24, right: 12, left: 0, bottom: 4 }} barCategoryGap="30%">
                <CartesianGrid vertical={false} stroke={chartColors.grid} />
                <XAxis
                  dataKey="label"
                  axisLine={{ stroke: chartColors.line }}
                  tickLine={false}
                  tick={chartAxisTick}
                />
                <YAxis
                  domain={[0, 72]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ ...chartAxisTick, fontSize: 11.5 }}
                  width={42}
                />
                <Tooltip
                  cursor={{ fill: "#f5f3ef" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(value: number, name: string) => [
                    formatPeople(value),
                    name === "severe" ? "严重违规" : "纪律惩戒",
                  ]}
                  labelFormatter={(label: string, payload) => {
                    const pt = payload?.[0]?.payload as PeopleStackedPoint | undefined;
                    return pt ? `${label}（合计 ${formatPeople(pt.total)}）` : label;
                  }}
                />
                <Bar
                  dataKey="severe"
                  stackId="people"
                  fill={SEVERE_COLOR}
                  radius={chartBarRadius.standard}
                  isAnimationActive={false}
                />
                <Bar
                  dataKey="discipline"
                  stackId="people"
                  fill={DISCIPLINE_COLOR}
                  radius={chartBarRadius.standard}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="total"
                    position="top"
                    formatter={(v: number) => `${v} 人`}
                    style={{
                      fill: "#141413",
                      fontWeight: 700,
                      fontSize: 11.5,
                      fontFamily: "var(--font-sans, sans-serif)",
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Booktabs Q1–Q4 分季明细表：按金额 / 人数两个维度呈现，不拆分稽查类别 */}
      <div className="space-y-2.5">
        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr>
                <th className="w-[24%]">统计维度</th>
                <th className="w-[14.5%] text-right px-3">Q1*</th>
                <th className="w-[14.5%] text-right px-3">Q2*</th>
                <th className="w-[14.5%] text-right px-3">Q3*</th>
                <th className="w-[14.5%] text-right px-3 text-[#1a365d]">Q4*</th>
                <th className="w-[18%] text-right pl-3">全年合计</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#141413] whitespace-nowrap">
                  挽损罚没金额（U）
                </td>
                {AUDIT_QUARTERLY.map((q) => (
                  <td key={`amt-${q.quarter}`} className="text-right px-3 whitespace-nowrap text-[#262523]">
                    {formatU(q.severeU + q.disciplineU)}
                  </td>
                ))}
                <td className="text-right pl-3 whitespace-nowrap font-bold text-[#1a365d]">
                  {SECURITY_METRICS.totalRecoveryU}
                </td>
              </tr>

              <tr>
                <td className="font-semibold text-[#141413] whitespace-nowrap">
                  累计处分人数（人）
                </td>
                {AUDIT_QUARTERLY.map((q) => (
                  <td key={`ppl-${q.quarter}`} className="text-right px-3 whitespace-nowrap text-[#262523]">
                    {formatPeople(q.severePeople + q.disciplinePeople)}
                  </td>
                ))}
                <td className="text-right pl-3 whitespace-nowrap font-bold text-[#141413]">
                  {SECURITY_METRICS.totalPunishedPeople} 人
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>

        <p className="text-[12.5px] text-[#66635e] leading-[1.6]">
          * Q1–Q4 分季明细暂为示例拆分（合计严格对齐全年核定 {SECURITY_METRICS.totalPunishedPeople} 人 / {SECURITY_METRICS.totalRecoveryU}），待正式分季台账核定后替换。
        </p>
      </div>
    </section>
  );
};

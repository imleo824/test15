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
      className="scroll-mt-18 bg-[#fcfcfb] pb-5 sm:pb-6 space-y-8 tabular-nums"
    >
      {/* 2 个核心关键数字（开放式顶栏双列）：挽损罚没金额 & 累计处分人数 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9 items-stretch">
        {/* KPI 01：金额（统一口径，不分类别） */}
        <div className="bg-[#f4f7fa] border-t-[2px] border-t-[#1a365d] border-b border-b-[#d4dde8] px-5 py-6 sm:px-6 sm:py-7 space-y-3 min-w-0 flex flex-col justify-between">
          <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#d4dde8]">
            <span className="text-[17px] sm:text-[18px] font-bold text-[#1a365d]">
              挽损罚没总金额
            </span>
            <span className="text-[14px] font-medium text-[#45648e]">2026 全年合计</span>
          </div>

          <div className="text-[38px] sm:text-[44px] font-bold text-[#1a365d] leading-none tracking-[-0.025em] pt-1">
            {SECURITY_METRICS.totalRecoveryU}
          </div>

          <div className="text-[14px] text-[#52504c]">
            含资产挽损与依规罚没合并统计
          </div>
        </div>

        {/* KPI 02：人数 */}
        <div className="bg-[#faf9f6] border-t-[2px] border-t-[#141413] border-b border-b-[#e5e1d8] px-5 py-6 sm:px-6 sm:py-7 space-y-3 min-w-0 flex flex-col justify-between">
          <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#e5e1d8]">
            <span className="text-[17px] sm:text-[18px] font-bold text-[#141413]">
              累计处分人数
            </span>
            <span className="text-[14px] font-medium text-[#66635e]">2026 全年合计</span>
          </div>

          <div className="text-[38px] sm:text-[44px] font-bold text-[#141413] leading-none tracking-[-0.025em] pt-1">
            {SECURITY_METRICS.totalPunishedPeople} 人
          </div>

          <div className="space-y-2">
            <div className="flex w-full h-2 overflow-hidden bg-[#ebe8e1]">
              <div style={{ width: `${severePeoplePct}%` }} className="bg-[#1a365d]" />
              <div style={{ width: `${disciplinePeoplePct}%` }} className="bg-[#78736a]" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[14px]">
              <span className="inline-flex items-center gap-1.5 text-[#262523]">
                <span className="w-2 h-2 bg-[#1a365d] shrink-0" />
                严重违规
                <strong className="font-semibold text-[#141413]">{SECURITY_METRICS.severePeople} 人</strong>
                <span className="text-[#66635e]">（{severePeoplePct}%）</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#262523]">
                <span className="w-2 h-2 bg-[#78736a] shrink-0" />
                纪律惩戒
                <strong className="font-semibold text-[#141413]">{SECURITY_METRICS.disciplinePeople} 人</strong>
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
            <div className="text-[16px] sm:text-[17px] font-bold text-[#141413]">分季挽损罚没金额*</div>
            <span className="text-[14px] font-medium text-[#52504c] whitespace-nowrap">
              合计口径 · 单位：U
            </span>
          </div>

          <div className="h-[220px] sm:h-[236px] w-full tabular-nums">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={amountChartData} margin={{ top: 24, right: 12, left: 0, bottom: 4 }} barCategoryGap="18%">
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
                  tick={{ ...chartAxisTick, fontSize: 13 }}
                  tickFormatter={(v) => (v === 0 ? "0" : `${(v / 1000).toFixed(0)}k`)}
                  width={42}
                />
                <Tooltip
                  cursor={{ fill: "#f5f3ef" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(value) => [formatU(Number(value ?? 0)), "挽损罚没金额"]}
                />
                <Bar
                  dataKey="total"
                  fill={PRIMARY_AMOUNT_COLOR}
                  maxBarSize={92}
                  radius={chartBarRadius.standard}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="total"
                    position="top"
                    formatter={(v) => `${Number(v ?? 0).toLocaleString("en-US")} U`}
                    style={{
                      fill: "#141413",
                      fontWeight: 700,
                      fontSize: 13,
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
            <div className="text-[16px] sm:text-[17px] font-bold text-[#141413]">分季处分人数*</div>
            <div className="flex items-center gap-3 text-[14px] font-medium text-[#52504c] whitespace-nowrap">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#1a365d] shrink-0" />
                严重违规
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#78736a] shrink-0" />
                纪律惩戒
              </span>
              <span className="text-[#66635e]">· 单位：人</span>
            </div>
          </div>

          <div className="h-[220px] sm:h-[236px] w-full tabular-nums">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peopleChartData} margin={{ top: 24, right: 12, left: 0, bottom: 4 }} barCategoryGap="18%">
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
                  tick={{ ...chartAxisTick, fontSize: 13 }}
                  width={42}
                />
                <Tooltip
                  cursor={{ fill: "#f5f3ef" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(value, name) => [
                    formatPeople(Number(value ?? 0)),
                    name === "severe" ? "严重违规" : "纪律惩戒",
                  ]}
                  labelFormatter={(label, payload) => {
                    const pt = payload?.[0]?.payload as PeopleStackedPoint | undefined;
                    return pt ? `${String(label ?? "")}（合计 ${formatPeople(pt.total)}）` : String(label ?? "");
                  }}
                />
                <Bar
                  dataKey="severe"
                  stackId="people"
                  fill={SEVERE_COLOR}
                  maxBarSize={92}
                  radius={chartBarRadius.standard}
                  isAnimationActive={false}
                />
                <Bar
                  dataKey="discipline"
                  stackId="people"
                  fill={DISCIPLINE_COLOR}
                  maxBarSize={92}
                  radius={chartBarRadius.standard}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="total"
                    position="top"
                    formatter={(v) => `${Number(v ?? 0)} 人`}
                    style={{
                      fill: "#141413",
                      fontWeight: 700,
                      fontSize: 13,
                      fontFamily: "var(--font-sans, sans-serif)",
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <p className="text-[13px] text-[#66635e] leading-[1.68]">
        * Q1–Q4 分季柱状图为按全年核定总量（{SECURITY_METRICS.totalPunishedPeople} 人 / {SECURITY_METRICS.totalRecoveryU}）推算的参考口径，随分季台账核定同步更新；具体明细见 4.4 节「Q1–Q4 稽查处理明细」。
      </p>
    </section>
  );
};

import React, { useState } from "react";
import { SummaryBox } from "./utils";
import {
  ReportKeyMetrics,
  ReportSectionHeader,
  ReportSubmoduleHeader,
  ReportTableFrame,
} from "../../ReportSections";

const PEAK_MONTHS_23 = new Set(["1月", "7月", "8月", "9月"]);

export const AuditOverviewAgentInterception: React.FC = () => {
  const [focusPeakMonths, setFocusPeakMonths] = useState(false);
  const agentTableData = [
    {
      month: "1月",
      base_amt: "683.0",
      base_pct: "17.19%",
      extra_amt: "740.9",
      extra_pct: "13.54%",
      head_amt: "61.1",
      head_pct: "6.11%",
      first_dep_amt: "322.4",
      first_dep_pct: "17.19%",
      reward1_amt: "66.4",
      reward1_pct: "10.27%",
      sprint_amt: "146.6",
      sprint_pct: "9.72%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "2月",
      base_amt: "399.3",
      base_pct: "10.05%",
      extra_amt: "684.0",
      extra_pct: "12.50%",
      head_amt: "81.3",
      head_pct: "8.13%",
      first_dep_amt: "165.6",
      first_dep_pct: "8.83%",
      reward1_amt: "73.2",
      reward1_pct: "11.32%",
      sprint_amt: "202.0",
      sprint_pct: "13.39%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "3月",
      base_amt: "159.0",
      base_pct: "4.00%",
      extra_amt: "384.2",
      extra_pct: "7.02%",
      head_amt: "38.7",
      head_pct: "3.87%",
      first_dep_amt: "202.0",
      first_dep_pct: "10.77%",
      reward1_amt: "50.9",
      reward1_pct: "7.87%",
      sprint_amt: "124.8",
      sprint_pct: "8.27%",
      other_amt: "17.8",
      other_pct: "100.00%",
    },
    {
      month: "4月",
      base_amt: "304.2",
      base_pct: "7.66%",
      extra_amt: "540.8",
      extra_pct: "9.88%",
      head_amt: "62.2",
      head_pct: "6.22%",
      first_dep_amt: "276.1",
      first_dep_pct: "14.72%",
      reward1_amt: "64.5",
      reward1_pct: "9.98%",
      sprint_amt: "203.4",
      sprint_pct: "13.48%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "5月",
      base_amt: "298.4",
      base_pct: "7.51%",
      extra_amt: "588.9",
      extra_pct: "10.76%",
      head_amt: "66.9",
      head_pct: "6.69%",
      first_dep_amt: "233.2",
      first_dep_pct: "12.43%",
      reward1_amt: "66.8",
      reward1_pct: "10.33%",
      sprint_amt: "249.8",
      sprint_pct: "16.56%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "6月",
      base_amt: "244.7",
      base_pct: "6.16%",
      extra_amt: "495.8",
      extra_pct: "9.06%",
      head_amt: "63.9",
      head_pct: "6.39%",
      first_dep_amt: "284.9",
      first_dep_pct: "15.19%",
      reward1_amt: "63.4",
      reward1_pct: "9.81%",
      sprint_amt: "136.8",
      sprint_pct: "9.07%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "7月",
      base_amt: "272.5",
      base_pct: "6.86%",
      extra_amt: "258.1",
      extra_pct: "4.72%",
      head_amt: "530.5",
      head_pct: "53.06%",
      first_dep_amt: "229.0",
      first_dep_pct: "12.21%",
      reward1_amt: "80.5",
      reward1_pct: "12.45%",
      sprint_amt: "203.4",
      sprint_pct: "13.48%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "8月",
      base_amt: "1,216.4",
      base_pct: "30.62%",
      extra_amt: "1,267.4",
      extra_pct: "23.16%",
      head_amt: "53.8",
      head_pct: "5.38%",
      first_dep_amt: "73.0",
      first_dep_pct: "3.89%",
      reward1_amt: "100.7",
      reward1_pct: "15.58%",
      sprint_amt: "144.2",
      sprint_pct: "9.56%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "9月",
      base_amt: "395.0",
      base_pct: "9.94%",
      extra_amt: "512.6",
      extra_pct: "9.37%",
      head_amt: "41.5",
      head_pct: "4.15%",
      first_dep_amt: "89.8",
      first_dep_pct: "4.78%",
      reward1_amt: "80.1",
      reward1_pct: "12.39%",
      sprint_amt: "97.8",
      sprint_pct: "6.48%",
      other_amt: "-",
      other_pct: "0.00%",
    },
  ];

  const processedData = agentTableData.map((row) => {
    const parseNum = (val: string) => {
      if (!val || val === "-") return 0;
      return parseFloat(val.replace(/,/g, "")) || 0;
    };
    const sum =
      parseNum(row.base_amt) +
      parseNum(row.extra_amt) +
      parseNum(row.head_amt) +
      parseNum(row.first_dep_amt) +
      parseNum(row.reward1_amt) +
      parseNum(row.sprint_amt) +
      parseNum(row.other_amt);
    return {
      ...row,
      total_amt: sum > 0 ? sum.toFixed(1) : "-",
    };
  });

  return (
    <div id="section-audit-agent-interception" className="report-module-stack">
      <ReportSectionHeader title="2.3 代理拦截分析" />

      <SummaryBox
        lead="8 月受 MK 真人代理佣金拦截增加影响冲上年内峰值（2,855.5 万）；其余拦截中代理活动（[[首复存与新增冲刺]]）占 23%、会员首复存占 13%，人头费整体走低仅 7 月因杯赛偏高。"
      />

      <ReportKeyMetrics
        columns={3}
        items={[
          {
            label: "1–9 月代理累计拦截（Q3 占 5,854.86 万）",
            value: "14,494.1 万",
            note: "月均 1,610.5 万 · 9 月已回落至 1,216.8 万",
          },
          {
            label: "核心拦截项（基础 + 额外佣金）",
            value: "65.17%",
            note: "合计 9,445.2 万（额外 37.76% · 基础 27.41%）",
            emphasis: true,
          },
          {
            label: "年内异常峰值（8 月单月）",
            value: "2,855.5 万",
            note: "占 1–9 月累计 19.70% · 7 月人头费单月占 53.06%",
            emphasis: true,
          },
        ]}
      />

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="代理拦截月度明细（1 月 – 9 月）"
          rightContent={
            <div className="flex flex-wrap items-center gap-3">
              <span className="tabular-nums">单位：万元 / 占比（%）</span>
              <button
                type="button"
                onClick={() => setFocusPeakMonths((prev) => !prev)}
                className="print:hidden border border-[#cfcbc2] bg-transparent px-2.5 py-1 text-xs sm:text-sm font-medium text-[#141413] hover:border-[#141413] cursor-pointer"
              >
                {focusPeakMonths ? "查看全部 1–9 月" : "只看峰值与近期月份"}
              </button>
            </div>
          }
        />
        <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[13.5px]">
            <thead>
              <tr className="border-b border-[#e5e2da] font-semibold text-[#141413]">
                <th rowSpan={2} className="py-2 px-2.5 text-left border-r border-[#e5e2da]">时间</th>
                <th rowSpan={2} className="py-2 px-2.5 text-right border-r border-[#e5e2da] text-[#141413]">合计</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">基础拦截</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">额外拦截金额</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">人头费拦截</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">首复存</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">奖励活动1</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">新增冲刺</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">其他</th>
              </tr>
              <tr className="border-b border-[#cfcbc2] text-[#57534e] font-medium text-[13px]">
                <th className="px-1.5 py-2 text-right">金额</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da]">占比</th>
                <th className="px-1.5 py-2 text-right">金额</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da]">占比</th>
                <th className="px-1.5 py-2 text-right">金额</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da]">占比</th>
                <th className="px-1.5 py-2 text-right">金额</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da]">占比</th>
                <th className="px-1.5 py-2 text-right">金额</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da]">占比</th>
                <th className="px-1.5 py-2 text-right">金额</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da]">占比</th>
                <th className="px-1.5 py-2 text-right">金额</th>
                <th className="pl-1.5 pr-2 py-2 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edeae2] tabular-nums">
              {processedData.map((row, idx) => {
                const isAug = row.month === "8月";
                const isJul = row.month === "7月";
                const isHiddenOnFocus = focusPeakMonths && !PEAK_MONTHS_23.has(row.month);
                return (
                  <tr
                    key={idx}
                    className={`${isHiddenOnFocus ? "hidden print:table-row" : ""}`}
                  >
                    <td className="px-2.5 py-2 text-left font-semibold text-[#141413] border-r border-[#e5e2da]">{row.month}</td>
                    <td className="px-2.5 py-2 text-right font-semibold text-[#141413] border-r border-[#e5e2da]">{row.total_amt}</td>
                    <td className={`px-1.5 py-2 text-right ${isAug ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.base_amt}</td>
                    <td className={`pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] ${isAug ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.base_pct}</td>
                    <td className={`px-1.5 py-2 text-right ${isAug ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.extra_amt}</td>
                    <td className={`pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] ${isAug ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.extra_pct}</td>
                    <td className={`px-1.5 py-2 text-right ${isJul ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.head_amt}</td>
                    <td className={`pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] ${isJul ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.head_pct}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.first_dep_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#57534e]">{row.first_dep_pct}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.reward1_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#57534e]">{row.reward1_pct}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.sprint_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#57534e]">{row.sprint_pct}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.other_amt}</td>
                    <td className="pl-1.5 pr-2 py-2 text-right text-[#57534e]">{row.other_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="border-t border-[#cfcbc2] tabular-nums text-[#141413] font-semibold">
              <tr className="border-b border-[#e5e2da]">
                <td className="px-2.5 py-2.5 text-left font-semibold border-r border-[#e5e2da]">小计</td>
                <td className="px-2.5 py-2.5 text-right font-semibold text-[#141413] border-r border-[#e5e2da]">14,494.1</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">3,972.5</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right border-r border-[#e5e2da] text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">5,472.7</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right border-r border-[#e5e2da] text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">999.9</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right border-r border-[#e5e2da] text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">1,875.9</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right border-r border-[#e5e2da] text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">646.5</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right border-r border-[#e5e2da] text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">1,508.8</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right border-r border-[#e5e2da] text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">17.8</td>
                <td className="pl-1.5 pr-2 py-2.5 text-right text-[#57534e]">100.00%</td>
              </tr>
              <tr className="font-semibold border-t-[1.5px] border-t-[#141413]">
                <td className="px-2.5 py-2.5 text-left font-semibold border-r border-[#e5e2da] text-[#141413]">总计</td>
                <td className="px-2.5 py-2.5 text-right font-semibold text-[#1b3b82] border-r border-[#e5e2da]">14,494.1</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#141413] border-r border-[#e5e2da]">27.41%</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right font-bold text-[#1b3b82] border-r border-[#e5e2da]">37.76%</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#141413] border-r border-[#e5e2da]">6.90%</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#141413] border-r border-[#e5e2da]">12.94%</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#141413] border-r border-[#e5e2da]">4.46%</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#141413] border-r border-[#e5e2da]">10.41%</td>
                <td colSpan={2} className="pl-1.5 pr-2 py-2.5 text-right text-[#57534e]">0.12%</td>
              </tr>
            </tfoot>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

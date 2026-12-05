import React, { useState } from "react";
import { SummaryBox, highlightNumbers } from "./utils";
import {
  ReportKeyMetrics,
  ReportSectionHeader,
  ReportSubmoduleHeader,
  ReportTableFrame,
} from "../../ReportSections";

const CORE_SITES_22 = new Set(["4", "8", "6+9", "BD+XK", "综合"]);

export const AuditOverviewInterceptionType: React.FC = () => {
  const [focusCoreSites, setFocusCoreSites] = useState(false);

  const tableData = [
    {
      site: "1",
      q2_amt: "1,782.32",
      q2_pct: "6.54%",
      q3_amt: "1,722.59",
      q3_pct: "5.79%",
      agent_amt: "318.12",
      agent_pct: "5.43%",
      sports_amt: "763.91",
      sports_pct: "5.51%",
      bonus_amt: "276.17",
      bonus_pct: "7.43%",
      other_amt: "364.39",
      other_pct: "5.76%",
    },
    {
      site: "2",
      q2_amt: "1,679.40",
      q2_pct: "6.17%",
      q3_amt: "1,629.15",
      q3_pct: "5.47%",
      agent_amt: "348.46",
      agent_pct: "5.95%",
      sports_amt: "625.66",
      sports_pct: "4.51%",
      bonus_amt: "284.79",
      bonus_pct: "7.66%",
      other_amt: "370.23",
      other_pct: "5.85%",
    },
    {
      site: "3",
      q2_amt: "1,799.35",
      q2_pct: "6.61%",
      q3_amt: "1,827.58",
      q3_pct: "6.14%",
      agent_amt: "329.16",
      agent_pct: "5.62%",
      sports_amt: "746.11",
      sports_pct: "5.38%",
      bonus_amt: "294.88",
      bonus_pct: "7.93%",
      other_amt: "457.43",
      other_pct: "7.23%",
    },
    {
      site: "4",
      q2_amt: "8,990.38",
      q2_pct: "33.01%",
      q3_amt: "10,365.44",
      q3_pct: "34.82%",
      agent_amt: "1,047.37",
      agent_pct: "17.89%",
      sports_amt: "5,261.67",
      sports_pct: "37.94%",
      bonus_amt: "1,430.74",
      bonus_pct: "38.49%",
      other_amt: "2,625.66",
      other_pct: "41.52%",
    },
    {
      site: "5",
      q2_amt: "152.87",
      q2_pct: "0.56%",
      q3_amt: "238.87",
      q3_pct: "0.80%",
      agent_amt: "21.20",
      agent_pct: "0.36%",
      sports_amt: "156.36",
      sports_pct: "1.13%",
      bonus_amt: "28.01",
      bonus_pct: "0.75%",
      other_amt: "33.30",
      other_pct: "0.53%",
    },
    {
      site: "7",
      q2_amt: "2,361.69",
      q2_pct: "8.67%",
      q3_amt: "1,957.11",
      q3_pct: "6.58%",
      agent_amt: "384.31",
      agent_pct: "6.56%",
      sports_amt: "805.66",
      sports_pct: "5.81%",
      bonus_amt: "309.03",
      bonus_pct: "8.31%",
      other_amt: "458.11",
      other_pct: "7.24%",
    },
    {
      site: "8",
      q2_amt: "2,910.27",
      q2_pct: "10.69%",
      q3_amt: "3,979.42",
      q3_pct: "13.37%",
      agent_amt: "2,126.03",
      agent_pct: "36.31%",
      sports_amt: "1,456.00",
      sports_pct: "10.50%",
      bonus_amt: "108.34",
      bonus_pct: "2.91%",
      other_amt: "289.04",
      other_pct: "4.57%",
    },
    {
      site: "6+9",
      q2_amt: "2,577.88",
      q2_pct: "9.47%",
      q3_amt: "3,179.07",
      q3_pct: "10.68%",
      agent_amt: "469.05",
      agent_pct: "8.01%",
      sports_amt: "1,589.15",
      sports_pct: "11.46%",
      bonus_amt: "518.00",
      bonus_pct: "13.94%",
      other_amt: "602.87",
      other_pct: "9.53%",
    },
    {
      site: "BD+XK",
      q2_amt: "2,654.06",
      q2_pct: "9.75%",
      q3_amt: "2,590.76",
      q3_pct: "8.70%",
      agent_amt: "486.69",
      agent_pct: "8.31%",
      sports_amt: "1,289.49",
      sports_pct: "9.30%",
      bonus_amt: "268.38",
      bonus_pct: "7.22%",
      other_amt: "546.20",
      other_pct: "8.64%",
    },
    {
      site: "综合",
      q2_amt: "2,325.26",
      q2_pct: "8.54%",
      q3_amt: "2,275.93",
      q3_pct: "7.65%",
      agent_amt: "324.46",
      agent_pct: "5.54%",
      sports_amt: "1,175.99",
      sports_pct: "8.48%",
      bonus_amt: "198.92",
      bonus_pct: "5.35%",
      other_amt: "576.56",
      other_pct: "9.12%",
    },
  ];

  return (
    <div id="section-audit-interception-type" className="report-module-stack">
      {/* 模块标题 */}
      <ReportSectionHeader title="2.2 拦截类型与站点分布" />

      {/* 统一总结模块 */}
      <SummaryBox
        lead="三季度全平台累计拦截 [[29,765.92 万]]（环比 +9.30%），[[体育类为主导（46.60%）]]，前三大核心站点（4 / 8 / 6+9 站）合计贡献 58.87%。"
      >
        <p className="text-base sm:text-[17px] text-slate-800 font-normal leading-relaxed">
          {highlightNumbers(
            "细分结构中，其他类（21.25%）以[[电竞与彩票]]为主，代理类占 19.67%，红利类（12.49%）以[[场馆首存及投注豪礼]]为主（两者合计占红利分类 64%）。"
          )}
        </p>
      </SummaryBox>

      {/* 帕累托核心指标条 */}
      <ReportKeyMetrics
        columns={3}
        items={[
          {
            label: "Q3 全平台总拦截（较 Q2 27,233.47 万）",
            value: "29,765.92 万",
            note: "环比 +9.30%（+2,532.45 万）",
          },
          {
            label: "Top 3 核心站集中度（4 / 8 / 6+9 站）",
            value: "58.87%",
            note: "合计 17,523.93 万 · 仅 4 站占 34.82%",
            emphasis: true,
          },
          {
            label: "第一大风险类别（体育类）",
            value: "46.60%",
            note: "13,870.01 万 · 其他 21.25% · 代理 19.67%",
            emphasis: true,
          },
        ]}
      />

      {/* 表格数据展示 */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="各站点拦截类型分布明细（Q2 vs Q3）"
          rightContent={
            <div className="flex flex-wrap items-center gap-3">
              <span className="tabular-nums">单位：万元 / 占比（%）</span>
              <button
                type="button"
                onClick={() => setFocusCoreSites((prev) => !prev)}
                className="print:hidden border border-slate-300 bg-white px-2.5 py-1 text-sm font-medium text-slate-800 hover:border-slate-500 hover:text-slate-950 transition-colors cursor-pointer"
              >
                {focusCoreSites ? "展开全部 10 站明细" : "聚焦核心 Top 5 站点"}
              </button>
            </div>
          }
        />
        <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px] xl:text-[14.5px]">
          <thead>
            <tr className="border-b border-slate-200 text-slate-900 font-semibold bg-slate-50">
              <th rowSpan={2} className="py-2.5 px-2.5 text-left border-r border-slate-200">站点</th>
              <th colSpan={2} className="py-2 px-1.5 text-center border-r border-slate-200">2026第2季度总计</th>
              <th colSpan={2} className="py-2 px-1.5 text-center bg-slate-100/80 text-slate-950 border-r border-slate-200">2026第3季度总计</th>
              <th colSpan={2} className="py-2 px-1.5 text-center border-r border-slate-200">代理类</th>
              <th colSpan={2} className="py-2 px-1.5 text-center border-r border-slate-200">体育类</th>
              <th colSpan={2} className="py-2 px-1.5 text-center border-r border-slate-200">红利类</th>
              <th colSpan={2} className="py-2 px-1.5 text-center">其他</th>
            </tr>
            <tr className="border-b border-slate-300 text-slate-700 font-medium bg-slate-50/60 text-[14px]">
              <th className="py-2 px-1.5 text-right">金额</th>
              <th className="py-2 pl-1.5 pr-2.5 text-right border-r border-slate-200">占比</th>
              <th className="py-2 px-1.5 text-right bg-slate-100/60 text-slate-950">金额</th>
              <th className="py-2 pl-1.5 pr-2.5 text-right border-r border-slate-200 bg-slate-100/60 text-slate-950">占比</th>
              <th className="py-2 px-1.5 text-right">金额</th>
              <th className="py-2 pl-1.5 pr-2.5 text-right border-r border-slate-200">占比</th>
              <th className="py-2 px-1.5 text-right">金额</th>
              <th className="py-2 pl-1.5 pr-2.5 text-right border-r border-slate-200">占比</th>
              <th className="py-2 px-1.5 text-right">金额</th>
              <th className="py-2 pl-1.5 pr-2.5 text-right border-r border-slate-200">占比</th>
              <th className="py-2 px-1.5 text-right">金额</th>
              <th className="py-2 pl-1.5 pr-2 text-right">占比</th>
            </tr>
          </thead>
          <tbody className="tabular-nums divide-y divide-slate-100">
            {tableData.map((row, idx) => {
              const isMainSports = row.sports_pct && parseFloat(row.sports_pct) > 30;
              const isHiddenOnFocus = focusCoreSites && !CORE_SITES_22.has(row.site);
              return (
                <tr
                  key={idx}
                  className={`${idx % 2 === 0 ? "bg-white" : "bg-slate-50/40"} ${
                    isHiddenOnFocus ? "hidden print:table-row" : ""
                  }`}
                >
                  <td className="py-2 px-2.5 text-left font-semibold text-slate-900 border-r border-slate-200">{row.site}</td>
                  <td className="py-2 px-1.5 text-right text-slate-700">{row.q2_amt}</td>
                  <td className="py-2 pl-1.5 pr-2.5 text-right border-r border-slate-200 text-slate-600">{row.q2_pct}</td>
                  <td className="py-2 px-1.5 text-right font-semibold text-slate-950 bg-slate-50/70">{row.q3_amt}</td>
                  <td className="py-2 pl-1.5 pr-2.5 text-right font-semibold text-slate-900 border-r border-slate-200 bg-slate-50/70">{row.q3_pct}</td>
                  <td className="py-2 px-1.5 text-right text-slate-700">{row.agent_amt}</td>
                  <td className="py-2 pl-1.5 pr-2.5 text-right border-r border-slate-200 text-slate-600">{row.agent_pct}</td>
                  <td className={`py-2 px-1.5 text-right ${isMainSports ? "font-semibold text-slate-950" : "text-slate-700"}`}>{row.sports_amt}</td>
                  <td className={`py-2 pl-1.5 pr-2.5 text-right border-r border-slate-200 ${isMainSports ? "font-semibold text-slate-950" : "text-slate-600"}`}>{row.sports_pct}</td>
                  <td className="py-2 px-1.5 text-right text-slate-700">{row.bonus_amt}</td>
                  <td className="py-2 pl-1.5 pr-2.5 text-right border-r border-slate-200 text-slate-600">{row.bonus_pct}</td>
                  <td className="py-2 px-1.5 text-right text-slate-700">{row.other_amt}</td>
                  <td className="py-2 pl-1.5 pr-2 text-right text-slate-600">{row.other_pct}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="border-t border-slate-300 bg-slate-50 font-semibold tabular-nums">
            <tr className="border-b border-slate-200">
              <td className="py-2.5 px-2.5 text-left font-semibold border-r border-slate-200 text-slate-900">小计</td>
              <td className="py-2.5 px-1.5 text-right text-slate-800">27,233.47</td>
              <td className="py-2.5 pl-1.5 pr-2.5 text-right border-r border-slate-200 text-slate-600">100%</td>
              <td className="py-2.5 px-1.5 text-right font-semibold text-slate-950 bg-slate-100/70">29,765.92</td>
              <td className="py-2.5 pl-1.5 pr-2.5 text-right font-semibold text-slate-950 border-r border-slate-200 bg-slate-100/70">100%</td>
              <td className="py-2.5 px-1.5 text-right text-slate-800">5,854.86</td>
              <td className="py-2.5 pl-1.5 pr-2.5 text-right border-r border-slate-200 text-slate-600">100%</td>
              <td className="py-2.5 px-1.5 text-right text-slate-900">13,870.01</td>
              <td className="py-2.5 pl-1.5 pr-2.5 text-right border-r border-slate-200 text-slate-600">100%</td>
              <td className="py-2.5 px-1.5 text-right text-slate-800">3,717.27</td>
              <td className="py-2.5 pl-1.5 pr-2.5 text-right border-r border-slate-200 text-slate-600">100%</td>
              <td className="py-2.5 px-1.5 text-right text-slate-800">6,323.78</td>
              <td className="py-2.5 pl-1.5 pr-2 text-right text-slate-600">100%</td>
            </tr>
            <tr className="bg-slate-100/80 font-semibold border-t-[1.5px] border-t-slate-400">
              <td className="py-2.5 px-2.5 text-left font-semibold border-r border-slate-200 text-slate-950">总计</td>
              <td className="py-2.5 px-1.5 text-right text-slate-900">27,233.47</td>
              <td className="py-2.5 pl-1.5 pr-2.5 text-right border-r border-slate-200 text-slate-600">100%</td>
              <td className="py-2.5 px-1.5 text-right font-bold text-[#1e40af] bg-slate-200/55">29,765.92</td>
              <td className="py-2.5 pl-1.5 pr-2.5 text-right font-bold text-slate-950 border-r border-slate-200 bg-slate-200/55">100%</td>
              <td colSpan={2} className="py-2.5 px-1.5 text-center border-r border-slate-200 text-slate-800">19.67%</td>
              <td colSpan={2} className="py-2.5 px-1.5 text-center font-bold text-[#1e40af] border-r border-slate-200">46.60%</td>
              <td colSpan={2} className="py-2.5 px-1.5 text-center border-r border-slate-200 text-slate-800">12.49%</td>
              <td colSpan={2} className="py-2.5 px-1.5 text-center text-slate-800">21.25%</td>
            </tr>
          </tfoot>
        </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

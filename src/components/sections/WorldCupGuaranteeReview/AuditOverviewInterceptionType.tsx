import React, { useState } from "react";
import { highlightNumbers } from "./utils";
import {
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
      <ReportSectionHeader
        title="2.2 拦截类型与站点分布"
        rightContent={<span className="tabular-nums">Q3 合计 29,765.92 万 · 环比 +9.30%</span>}
      />

      <p className="text-[14.5px] sm:text-[15.5px] leading-[1.72] text-[#292524]">
        <strong className="font-semibold text-[#141413]">核心结论：</strong>
        {highlightNumbers("风险呈现极高头部集中度——[[体育类占 46.60%]] 为第一大作弊域，[[Top 3 站点（4 / 8 / 6+9 站）合计贡献 58.87%]]；Q1 及 Q4 分站点对比数据[[【待补充】]]。")}
      </p>

      {/* 上下排布：上部总量与集中度，下部四大拦截类别构成 */}
      <div className="bg-[#f3f1ec] px-6 sm:px-8 py-7 space-y-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5 items-baseline">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#57534e]">
              Q3 全平台总拦截（Q2 为 27,233.47 万）
            </div>
            <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
              <strong className="text-3xl sm:text-[34px] font-bold text-[#1b3b82] tracking-tight leading-none">
                29,765.92 万
              </strong>
              <span className="text-sm font-semibold text-[#141413]">环比 +9.30%</span>
              <span className="text-xs sm:text-sm text-[#57534e]">（净增 +2,532.45 万）</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#57534e]">
              Top 3 站点集中度（4 / 8 / 6+9 站）
            </div>
            <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
              <strong className="text-2xl sm:text-[26px] font-bold text-[#141413] leading-none">58.87%</strong>
              <span className="text-xs sm:text-sm text-[#57534e]">
                合计 17,523.93 万 · 仅 4 站占 34.82%
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t border-[#e5e2da] pt-5">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-xs font-semibold text-[#141413]">Q3 四大拦截类别结构</span>
            <span className="text-xs text-[#57534e] tabular-nums">体育类占 46.60%（13,870.01 万）</span>
          </div>

          <div className="flex w-full h-3 overflow-hidden bg-[#e5e2da]">
            <div style={{ width: "46.60%" }} className="bg-[#1b3b82]" title="体育类 46.60%" />
            <div style={{ width: "21.25%" }} className="bg-[#141413]" title="其他类 21.25%" />
            <div style={{ width: "19.67%" }} className="bg-[#78716c]" title="代理类 19.67%" />
            <div style={{ width: "12.49%" }} className="bg-[#cfcbc2]" title="红利类 12.49%" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-3 pt-1 tabular-nums">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#57534e]">
                <span className="w-2 h-2 bg-[#1b3b82] shrink-0" />
                <span>体育类</span>
              </div>
              <div className="text-base font-bold text-[#1b3b82] mt-0.5">46.60%</div>
              <div className="text-xs text-[#57534e]">13,870.01 万</div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#57534e]">
                <span className="w-2 h-2 bg-[#141413] shrink-0" />
                <span>其他类</span>
              </div>
              <div className="text-base font-bold text-[#141413] mt-0.5">21.25%</div>
              <div className="text-xs text-[#57534e]">6,323.78 万</div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#57534e]">
                <span className="w-2 h-2 bg-[#78716c] shrink-0" />
                <span>代理类</span>
              </div>
              <div className="text-base font-bold text-[#141413] mt-0.5">19.67%</div>
              <div className="text-xs text-[#57534e]">5,854.86 万</div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#57534e]">
                <span className="w-2 h-2 bg-[#cfcbc2] shrink-0" />
                <span>红利类</span>
              </div>
              <div className="text-base font-bold text-[#141413] mt-0.5">12.49%</div>
              <div className="text-xs text-[#57534e]">3,717.27 万</div>
            </div>
          </div>

          <p className="text-sm text-[#292524] leading-[1.72] pt-1">
            {highlightNumbers("结构上，「其他类」（21.25%）以[[电竞与彩票]]为主；红利类（12.49%）中[[场馆首存与投注豪礼]]合计占 64%，8 站代理类占该品类 36.31%。")}
          </p>
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="各站点拦截类型分布明细（Q2 vs Q3）"
          rightContent={
            <div className="flex flex-wrap items-center gap-3">
              <span className="tabular-nums">单位：万元 / 占比（%）</span>
              <button
                type="button"
                onClick={() => setFocusCoreSites((prev) => !prev)}
                className="print:hidden bg-[#f3f1ec] hover:bg-[#e7e4dc] px-3 py-1 text-xs sm:text-sm font-medium text-[#141413] cursor-pointer"
              >
                {focusCoreSites ? "查看全部 10 站" : "只看 Top 5 重点站"}
              </button>
            </div>
          }
        />
        <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[13.5px]">
            <thead>
              <tr className="text-[#141413] font-semibold">
                <th rowSpan={2} className="py-2.5 px-3 text-left">站点</th>
                <th colSpan={2} className="py-2 px-2 text-center">26 Q2 总计</th>
                <th colSpan={2} className="py-2 px-2 text-center text-[#141413]">26 Q3 总计</th>
                <th colSpan={2} className="py-2 px-2 text-center">代理类</th>
                <th colSpan={2} className="py-2 px-2 text-center">体育类</th>
                <th colSpan={2} className="py-2 px-2 text-center">红利类</th>
                <th colSpan={2} className="py-2 px-2 text-center">其他类</th>
              </tr>
              <tr className="text-[#57534e] font-medium text-[12.5px]">
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right text-[#141413]">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right text-[#141413]">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-3 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {tableData.map((row, idx) => {
                const isMainSports = row.sports_pct && parseFloat(row.sports_pct) > 30;
                const isHiddenOnFocus = focusCoreSites && !CORE_SITES_22.has(row.site);
                return (
                  <tr
                    key={idx}
                    className={`${isHiddenOnFocus ? "hidden print:table-row" : ""}`}
                  >
                    <td className="py-2.5 px-3 text-left font-semibold text-[#141413]">{row.site}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#292524]">{row.q2_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#57534e]">{row.q2_pct}</td>
                    <td className="py-2.5 px-1.5 text-right font-semibold text-[#141413]">{row.q3_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#141413]">{row.q3_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#292524]">{row.agent_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#57534e]">{row.agent_pct}</td>
                    <td className={`py-2.5 px-1.5 text-right ${isMainSports ? "font-semibold text-[#141413]" : "text-[#292524]"}`}>{row.sports_amt}</td>
                    <td className={`py-2.5 pl-1.5 pr-4 text-right ${isMainSports ? "font-semibold text-[#141413]" : "text-[#57534e]"}`}>{row.sports_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#292524]">{row.bonus_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#57534e]">{row.bonus_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#292524]">{row.other_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-3 text-right text-[#57534e]">{row.other_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="font-semibold tabular-nums">
              <tr className="bg-[#f3f1ec]/65">
                <td className="py-2.5 px-3 text-left font-semibold text-[#141413]">小计</td>
                <td className="py-2.5 px-1.5 text-right text-[#292524]">27,233.47</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#57534e]">100%</td>
                <td className="py-2.5 px-1.5 text-right font-semibold text-[#141413]">29,765.92</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#141413]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#292524]">5,854.86</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#57534e]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#141413]">13,870.01</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#57534e]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#292524]">3,717.27</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#57534e]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#292524]">6,323.78</td>
                <td className="py-2.5 pl-1.5 pr-3 text-right text-[#57534e]">100%</td>
              </tr>
              <tr className="bg-[#f3f1ec] font-semibold">
                <td className="py-2.5 px-3 text-left font-semibold text-[#141413]">总计</td>
                <td className="py-2.5 px-1.5 text-right text-[#141413]">27,233.47</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#57534e]">100%</td>
                <td className="py-2.5 px-1.5 text-right font-semibold text-[#1b3b82]">29,765.92</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#141413]">100%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#292524]">19.67%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right font-bold text-[#1b3b82]">46.60%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#292524]">12.49%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-3 text-right text-[#292524]">21.25%</td>
              </tr>
            </tfoot>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

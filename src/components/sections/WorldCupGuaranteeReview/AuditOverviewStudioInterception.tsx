import React, { useState } from "react";
import {
  ReportKeyMetrics,
  ReportSectionHeader,
  ReportSubmoduleHeader,
  ReportTableFrame,
} from "../../ReportSections";

const CORE_STUDIO_SITES = new Set(["Y4", "Y6+Y9", "BD+XK", "Y7", "综合"]);

export const AuditOverviewStudioInterception: React.FC = () => {
  const [focusCoreSites, setFocusCoreSites] = useState(false);
  const studioData = [
    {
      site: "Y1",
      total_amt: "305.48", total_pct: "6.78%",
      sports_amt: "95.95", sports_pct: "5.27%",
      lottery_amt: "52.26", lottery_pct: "7.58%",
      live_amt: "74.67", live_pct: "9.14%",
      slot_amt: "40.72", slot_pct: "8.85%",
      esports_amt: "12.07", esports_pct: "6.53%",
      other_amt: "29.80", other_pct: "5.58%",
    },
    {
      site: "Y2",
      total_amt: "331.75", total_pct: "7.37%",
      sports_amt: "136.70", sports_pct: "7.51%",
      lottery_amt: "56.13", lottery_pct: "8.15%",
      live_amt: "78.33", live_pct: "9.59%",
      slot_amt: "29.13", slot_pct: "6.33%",
      esports_amt: "7.99", esports_pct: "4.32%",
      other_amt: "23.48", other_pct: "4.40%",
    },
    {
      site: "Y3",
      total_amt: "308.90", total_pct: "6.86%",
      sports_amt: "97.67", sports_pct: "5.37%",
      lottery_amt: "62.05", lottery_pct: "9.01%",
      live_amt: "81.40", live_pct: "9.97%",
      slot_amt: "24.71", slot_pct: "5.37%",
      esports_amt: "5.64", esports_pct: "3.05%",
      other_amt: "37.42", other_pct: "7.00%",
    },
    {
      site: "Y4",
      total_amt: "1,618.01", total_pct: "35.92%",
      sports_amt: "694.06", sports_pct: "38.15%",
      lottery_amt: "233.56", lottery_pct: "33.90%",
      live_amt: "269.10", live_pct: "32.95%",
      slot_amt: "106.04", slot_pct: "23.04%",
      esports_amt: "47.79", esports_pct: "25.86%",
      other_amt: "267.45", other_pct: "50.06%",
    },
    {
      site: "Y5",
      total_amt: "24.31", total_pct: "0.54%",
      sports_amt: "15.35", sports_pct: "0.84%",
      lottery_amt: "1.54", lottery_pct: "0.22%",
      live_amt: "2.82", live_pct: "0.35%",
      slot_amt: "1.91", slot_pct: "0.42%",
      esports_amt: "0.52", esports_pct: "0.28%",
      other_amt: "2.17", other_pct: "0.41%",
    },
    {
      site: "Y7",
      total_amt: "440.51", total_pct: "9.78%",
      sports_amt: "155.42", sports_pct: "8.54%",
      lottery_amt: "57.23", lottery_pct: "8.30%",
      live_amt: "80.04", live_pct: "9.80%",
      slot_amt: "53.84", slot_pct: "11.70%",
      esports_amt: "30.29", esports_pct: "16.39%",
      other_amt: "63.69", other_pct: "11.92%",
    },
    {
      site: "Y8",
      total_amt: "209.16", total_pct: "4.64%",
      sports_amt: "103.29", sports_pct: "5.68%",
      lottery_amt: "25.68", lottery_pct: "3.73%",
      live_amt: "30.92", live_pct: "3.79%",
      slot_amt: "26.63", slot_pct: "5.79%",
      esports_amt: "14.01", esports_pct: "7.58%",
      other_amt: "8.63", other_pct: "1.62%",
    },
    {
      site: "Y6+Y9",
      total_amt: "478.59", total_pct: "10.63%",
      sports_amt: "210.97", sports_pct: "11.60%",
      lottery_amt: "63.74", lottery_pct: "9.25%",
      live_amt: "97.98", live_pct: "12.00%",
      slot_amt: "52.92", slot_pct: "11.50%",
      esports_amt: "15.09", esports_pct: "8.17%",
      other_amt: "37.89", other_pct: "7.09%",
    },
    {
      site: "BD+XK",
      total_amt: "452.96", total_pct: "10.06%",
      sports_amt: "192.26", sports_pct: "10.57%",
      lottery_amt: "67.58", lottery_pct: "9.81%",
      live_amt: "51.83", live_pct: "6.35%",
      slot_amt: "83.73", slot_pct: "18.19%",
      esports_amt: "18.44", esports_pct: "9.98%",
      other_amt: "39.12", other_pct: "7.32%",
    },
    {
      site: "综合",
      total_amt: "334.61", total_pct: "7.43%",
      sports_amt: "117.62", sports_pct: "6.47%",
      lottery_amt: "69.29", lottery_pct: "10.06%",
      live_amt: "49.49", live_pct: "6.06%",
      slot_amt: "40.67", slot_pct: "8.84%",
      esports_amt: "32.97", esports_pct: "17.84%",
      other_amt: "24.56", other_pct: "4.60%",
    },
  ];

  return (
    <div id="section-audit-studio-interception" className="report-module-stack">
      <ReportSectionHeader title="2.5 工作室拦截明细" />

      <ReportKeyMetrics
        columns={3}
        items={[
          {
            label: "7–9 月工作室拦截总额",
            value: "4,504.27 万",
            note: "体育（40.39%）、真人（18.13%）、彩票（15.30%）",
          },
          {
            label: "Top 3 站点集中度（Y4 / Y6+Y9 / BD+XK）",
            value: "56.60%",
            note: "合计 2,549.56 万 · 仅 Y4 站占 35.92%（1,618.01 万）",
            emphasis: true,
          },
          {
            label: "三大核心批量套利占比",
            value: "73.82%",
            note: "合计 3,324.92 万 · 其余电子/电竞/棋牌合计 26.18%",
            emphasis: true,
          },
        ]}
      />

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="工作室拦截站点与分类明细（7–9 月）"
          rightContent={
            <div className="flex flex-wrap items-center gap-3">
              <span className="tabular-nums">单位：万元 / 占比（%）</span>
              <button
                type="button"
                onClick={() => setFocusCoreSites((prev) => !prev)}
                className="print:hidden border border-[#cfcbc2] bg-transparent px-2.5 py-1 text-xs sm:text-sm font-medium text-[#141413] hover:border-[#141413] cursor-pointer"
              >
                {focusCoreSites ? "查看全部 10 站" : "只看 Top 5 重点站"}
              </button>
            </div>
          }
        />
        <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[13.5px]">
            <thead>
              <tr className="border-b border-[#e5e2da] font-semibold text-[#141413]">
                <th rowSpan={2} className="py-2 px-2.5 text-left border-r border-[#e5e2da]">站点</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da] text-[#141413]">7–9月总计</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">体育批量</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">彩票批量</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">真人批量</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">电子批量</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">电竞批量</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">其他（棋牌、娱乐）</th>
              </tr>
              <tr className="border-b border-[#cfcbc2] text-[#57534e] font-medium text-[13px]">
                <th className="px-1.5 py-2 text-right text-[#141413]">金额</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#141413]">占比</th>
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
              {studioData.map((row, idx) => {
                const isSiteY4 = row.site === "Y4";
                const isHiddenOnFocus = focusCoreSites && !CORE_STUDIO_SITES.has(row.site);
                return (
                  <tr
                    key={idx}
                    className={`${isHiddenOnFocus ? "hidden print:table-row" : ""}`}
                  >
                    <td className="px-2.5 py-2 text-left font-semibold border-r border-[#e5e2da] text-[#141413]">{row.site}</td>
                    <td className={`px-1.5 py-2 text-right font-semibold ${isSiteY4 ? "text-[#141413]" : "text-[#292524]"}`}>{row.total_amt}</td>
                    <td className={`pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] ${isSiteY4 ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.total_pct}</td>
                    <td className={`px-1.5 py-2 text-right ${isSiteY4 ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.sports_amt}</td>
                    <td className={`pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] ${isSiteY4 ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.sports_pct}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.lottery_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#57534e]">{row.lottery_pct}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.live_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#57534e]">{row.live_pct}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.slot_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#57534e]">{row.slot_pct}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.esports_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#57534e]">{row.esports_pct}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.other_amt}</td>
                    <td className="pl-1.5 pr-2 py-2 text-right text-[#57534e]">{row.other_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="border-t border-[#cfcbc2] tabular-nums text-[#141413] font-semibold">
              <tr className="border-b border-[#e5e2da]">
                <td className="px-2.5 py-2.5 text-left font-semibold border-r border-[#e5e2da]">小计</td>
                <td className="px-1.5 py-2.5 text-right font-semibold text-[#141413]">4,504.27</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right font-semibold text-[#141413] border-r border-[#e5e2da]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#141413] font-semibold">1,819.29</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-[#141413] font-semibold border-r border-[#e5e2da]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">689.06</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-[#57534e] border-r border-[#e5e2da]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">816.57</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-[#57534e] border-r border-[#e5e2da]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">460.31</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-[#57534e] border-r border-[#e5e2da]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">184.82</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-[#57534e] border-r border-[#e5e2da]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">534.22</td>
                <td className="pl-1.5 pr-2 py-2.5 text-right text-[#57534e]">100%</td>
              </tr>
              <tr className="font-semibold border-t-[1.5px] border-t-[#141413]">
                <td className="px-2.5 py-2.5 text-left font-semibold border-r border-[#e5e2da] text-[#141413]">总计</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#1b3b82] font-semibold border-r border-[#e5e2da]">
                  4,504.27
                </td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#1b3b82] font-bold border-r border-[#e5e2da]">40.39%</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#292524] border-r border-[#e5e2da]">15.30%</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#292524] border-r border-[#e5e2da]">18.13%</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#292524] border-r border-[#e5e2da]">10.22%</td>
                <td colSpan={2} className="pl-1.5 pr-2.5 py-2.5 text-right text-[#292524] border-r border-[#e5e2da]">4.10%</td>
                <td colSpan={2} className="pl-1.5 pr-2 py-2.5 text-right text-[#292524]">11.86%</td>
              </tr>
            </tfoot>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

import React from "react";
import { SummaryBox, highlightNumbers } from "./utils";
import { ReportSectionHeader, ReportSubmoduleHeader, ReportTableFrame } from "../../ReportSections";

export const AuditOverviewHighVipDetail: React.FC = () => {
  // 高等级会员明细数据（最新更新）
  const vipDetailData = [
    {
      vip_level: "VIP 6",
      total_people: 254,
      vip_people_pct: "51.84%",
      sports_people: 123, sports_amt: "742.40", sports_pct: "35.47%",
      esports_people: 34, esports_amt: "117.79", esports_pct: "18.05%",
      agent_people: 18, agent_amt: "146.05", agent_pct: "36.58%",
      bonus_people: 70, bonus_amt: "349.03", bonus_pct: "52.25%",
      software_people: 9, software_amt: "19.75", software_pct: "18.19%",
    },
    {
      vip_level: "VIP 7",
      total_people: 173,
      vip_people_pct: "35.31%",
      sports_people: 85, sports_amt: "959.31", sports_pct: "45.83%",
      esports_people: 33, esports_amt: "156.32", esports_pct: "23.96%",
      agent_people: 17, agent_amt: "125.24", agent_pct: "31.37%",
      bonus_people: 28, bonus_amt: "237.46", bonus_pct: "35.55%",
      software_people: 10, software_amt: "88.16", software_pct: "81.20%",
    },
    {
      vip_level: "VIP 8",
      total_people: 49,
      vip_people_pct: "10.00%",
      sports_people: 17, sports_amt: "266.83", sports_pct: "12.75%",
      esports_people: 13, esports_amt: "307.47", esports_pct: "47.13%",
      agent_people: 10, agent_amt: "113.40", agent_pct: "28.40%",
      bonus_people: 8, bonus_amt: "81.53", bonus_pct: "12.20%",
      software_people: 1, software_amt: "0.66", software_pct: "0.61%",
    },
    {
      vip_level: "VIP 9",
      total_people: 12,
      vip_people_pct: "2.45%",
      sports_people: 7, sports_amt: "122.57", sports_pct: "5.86%",
      esports_people: 5, esports_amt: "70.85", esports_pct: "10.86%",
      agent_people: 0, agent_amt: "0.00", agent_pct: "0.00%",
      bonus_people: 0, bonus_amt: "0.00", bonus_pct: "0.00%",
      software_people: 0, software_amt: "0.00", software_pct: "0.00%",
    },
    {
      vip_level: "VIP 10",
      total_people: 2,
      vip_people_pct: "0.41%",
      sports_people: 1, sports_amt: "2.00", sports_pct: "0.10%",
      esports_people: 0, esports_amt: "0.00", esports_pct: "0.00%",
      agent_people: 1, agent_amt: "14.57", agent_pct: "3.65%",
      bonus_people: 0, bonus_amt: "0.00", bonus_pct: "0.00%",
      software_people: 0, software_amt: "0.00", software_pct: "0.00%",
    },
  ];

  return (
    <div id="section-audit-high-vip-detail" className="report-module-stack">
      {/* 模块标题 */}
      <ReportSectionHeader title="2.6 高等级会员拦截" />

      {/* 统一总结模块 */}
      <SummaryBox
        lead="高V禁用总计 [[490 人]]（VIP6~VIP10），集中于 V6（254 人）与 V7（173 人）合计占比 87.14%，以[[体育打水与彩金套利]]为主（金额合计占 70%）。"
      >
        <p className="text-base sm:text-[17px] text-slate-800 font-normal leading-relaxed">
          {highlightNumbers(
            "针对高隐蔽性作弊手法持续强化研判排查；高V观察用户超过 [[7 天]]未见异常提交组长审核、超过 [[15 天]]升级主管审核并实行定期排查，一二审异常优先向组长反馈，目前高V禁用人数呈逐月下降趋势。"
          )}
        </p>
      </SummaryBox>

      {/* 明细表 */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="高等级会员禁用与拦截明细（VIP 6 – VIP 10）"
          rightContent={<span className="tabular-nums">单位：人 / 万元 / 占比（%）</span>}
        />
        <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px] xl:text-[14.5px]">
            <thead>
              {/* 一级表头 */}
              <tr className="border-b border-slate-200 font-semibold text-slate-900 bg-slate-50">
                <th rowSpan={2} className="py-2.5 px-2.5 text-left border-r border-slate-200">VIP等级</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-slate-200 bg-slate-100/80 text-slate-950">总人数</th>
                <th colSpan={3} className="py-2 px-1.5 text-center border-r border-slate-200">体育</th>
                <th colSpan={3} className="py-2 px-1.5 text-center border-r border-slate-200">电竞</th>
                <th colSpan={3} className="py-2 px-1.5 text-center border-r border-slate-200">代理刷子</th>
                <th colSpan={3} className="py-2 px-1.5 text-center border-r border-slate-200">彩金</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">软件</th>
              </tr>
              {/* 二级表头 */}
              <tr className="border-b border-slate-300 text-slate-700 font-medium bg-slate-50/60 text-[14px]">
                <th className="px-1.5 py-2 text-right bg-slate-100/60 text-slate-950">人数</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-slate-200 bg-slate-100/60 text-slate-950">占比</th>

                <th className="px-1.5 py-2 text-right">人数</th>
                <th className="px-1.5 py-2 text-right">金额(万)</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-slate-200">占比</th>

                <th className="px-1.5 py-2 text-right">人数</th>
                <th className="px-1.5 py-2 text-right">金额(万)</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-slate-200">占比</th>

                <th className="px-1.5 py-2 text-right">人数</th>
                <th className="px-1.5 py-2 text-right">金额(万)</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-slate-200">占比</th>

                <th className="px-1.5 py-2 text-right">人数</th>
                <th className="px-1.5 py-2 text-right">金额(万)</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-slate-200">占比</th>

                <th className="px-1.5 py-2 text-right">人数</th>
                <th className="px-1.5 py-2 text-right">金额(万)</th>
                <th className="pl-1.5 pr-2 py-2 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100 tabular-nums">
              {vipDetailData.map((row, idx) => {
                const isHighDensity = row.vip_level === "VIP 6" || row.vip_level === "VIP 7";
                return (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/40"}>
                    <td className={`px-2.5 py-2 text-left font-semibold border-r border-slate-200 ${isHighDensity ? "text-slate-950" : "text-slate-900"}`}>
                      {row.vip_level}
                    </td>
                    <td className={`px-1.5 py-2 text-right bg-slate-50/70 ${isHighDensity ? "text-slate-950 font-semibold" : "text-slate-700"}`}>{row.total_people}</td>
                    <td className={`pl-1.5 pr-2.5 py-2 text-right border-r border-slate-200 bg-slate-50/70 ${isHighDensity ? "text-slate-950 font-semibold" : "text-slate-600"}`}>{row.vip_people_pct}</td>

                    <td className="px-1.5 py-2 text-right text-slate-700">{row.sports_people}</td>
                    <td className={`px-1.5 py-2 text-right ${isHighDensity ? "text-slate-950 font-semibold" : "text-slate-700"}`}>{row.sports_amt}</td>
                    <td className={`pl-1.5 pr-2.5 py-2 text-right border-r border-slate-200 ${isHighDensity ? "text-slate-950 font-semibold" : "text-slate-600"}`}>{row.sports_pct}</td>

                    <td className="px-1.5 py-2 text-right text-slate-700">{row.esports_people}</td>
                    <td className="px-1.5 py-2 text-right text-slate-700">{row.esports_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-slate-200 text-slate-600">{row.esports_pct}</td>

                    <td className="px-1.5 py-2 text-right text-slate-700">{row.agent_people}</td>
                    <td className="px-1.5 py-2 text-right text-slate-700">{row.agent_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-slate-200 text-slate-600">{row.agent_pct}</td>

                    <td className="px-1.5 py-2 text-right text-slate-700">{row.bonus_people}</td>
                    <td className="px-1.5 py-2 text-right text-slate-700">{row.bonus_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-slate-200 text-slate-600">{row.bonus_pct}</td>

                    <td className="px-1.5 py-2 text-right text-slate-700">{row.software_people}</td>
                    <td className="px-1.5 py-2 text-right text-slate-700">{row.software_amt}</td>
                    <td className="pl-1.5 pr-2 py-2 text-right text-slate-600">{row.software_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="border-t-[1.5px] border-t-slate-400 bg-slate-100/80 font-semibold tabular-nums text-slate-900">
              <tr>
                <td className="px-2.5 py-2.5 text-left font-semibold border-r border-slate-200 text-slate-950">总计</td>
                <td className="px-1.5 py-2.5 text-right text-[#1e40af] font-bold bg-slate-200/55">490</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-slate-950 font-bold border-r border-slate-200 bg-slate-200/55">100.00%</td>

                <td className="px-1.5 py-2.5 text-right text-slate-900">233</td>
                <td className="px-1.5 py-2.5 text-right text-[#1e40af] font-bold">2,093.12</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-slate-950 font-bold border-r border-slate-200">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">85</td>
                <td className="px-1.5 py-2.5 text-right text-slate-800">652.43</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-slate-600 border-r border-slate-200">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">46</td>
                <td className="px-1.5 py-2.5 text-right text-slate-800">399.26</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-slate-600 border-r border-slate-200">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">106</td>
                <td className="px-1.5 py-2.5 text-right text-slate-800">668.02</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-slate-600 border-r border-slate-200">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">20</td>
                <td className="px-1.5 py-2.5 text-right text-slate-900">108.58</td>
                <td className="pl-1.5 pr-2 py-2.5 text-right text-slate-600">100.00%</td>
              </tr>
            </tfoot>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

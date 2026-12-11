import React from "react";
import { highlightNumbers } from "./utils";
import { ReportSectionHeader, ReportSubmoduleHeader, ReportTableFrame } from "../../ReportSections";

export const AuditOverviewHighVipDetail: React.FC = () => {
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
      <ReportSectionHeader title="2.6 高等级会员拦截" />

      {/* 非对称 12 列导读：左 7 列核心分布结论，右 5 列 7天/15天复核机制边注 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-5 lg:gap-x-12 items-start py-1">
        <div className="lg:col-span-7 text-base sm:text-[17.5px] font-medium text-[#141413] leading-relaxed max-w-[66ch]">
          {highlightNumbers(
            "高V禁用总计 [[490 人]]（VIP6~VIP10），集中于 V6（254 人）与 V7（173 人）合计占比 87.14%，以[[体育打水与彩金套利]]为主（金额合计占 70%）。"
          )}
        </div>
        <div className="lg:col-span-5 border-t border-[#141413] pt-2.5 space-y-1.5">
          <div className="text-sm font-semibold text-[#141413]">
            复核升级机制 · 观察期规则
          </div>
          <p className="text-sm sm:text-[15px] text-[#57534e] leading-relaxed">
            {highlightNumbers(
              "对隐蔽作弊手法加强人工排查：高V观察超过 [[7 天]]未见异常交组长审核、超过 [[15 天]]升级主管审核并定期复查，一二审发现异常优先报组长；目前高V禁用人数逐月减少。"
            )}
          </p>
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="高等级会员禁用与拦截明细（VIP 6 – VIP 10）"
          rightContent={<span className="tabular-nums">单位：人 / 万元 / 占比（%）</span>}
        />
        <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px] xl:text-[14.5px]">
            <thead>
              <tr className="border-b border-[#e5e2da] font-semibold text-[#141413]">
                <th rowSpan={2} className="py-2.5 px-2.5 text-left border-r border-[#e5e2da]">VIP等级</th>
                <th colSpan={2} className="py-2 px-1.5 text-center border-r border-[#e5e2da] text-[#141413]">总人数</th>
                <th colSpan={3} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">体育</th>
                <th colSpan={3} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">电竞</th>
                <th colSpan={3} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">代理刷子</th>
                <th colSpan={3} className="py-2 px-1.5 text-center border-r border-[#e5e2da]">彩金</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">软件</th>
              </tr>
              <tr className="border-b border-[#cfcbc2] text-[#57534e] font-medium text-[14px]">
                <th className="px-1.5 py-2 text-right text-[#141413]">人数</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#141413]">占比</th>

                <th className="px-1.5 py-2 text-right">人数</th>
                <th className="px-1.5 py-2 text-right">金额(万)</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da]">占比</th>

                <th className="px-1.5 py-2 text-right">人数</th>
                <th className="px-1.5 py-2 text-right">金额(万)</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da]">占比</th>

                <th className="px-1.5 py-2 text-right">人数</th>
                <th className="px-1.5 py-2 text-right">金额(万)</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da]">占比</th>

                <th className="px-1.5 py-2 text-right">人数</th>
                <th className="px-1.5 py-2 text-right">金额(万)</th>
                <th className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da]">占比</th>

                <th className="px-1.5 py-2 text-right">人数</th>
                <th className="px-1.5 py-2 text-right">金额(万)</th>
                <th className="pl-1.5 pr-2 py-2 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edeae2] tabular-nums">
              {vipDetailData.map((row, idx) => {
                const isHighDensity = row.vip_level === "VIP 6" || row.vip_level === "VIP 7";
                return (
                  <tr key={idx}>
                    <td className={`px-2.5 py-2 text-left font-semibold border-r border-[#e5e2da] text-[#141413]`}>
                      {row.vip_level}
                    </td>
                    <td className={`px-1.5 py-2 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.total_people}</td>
                    <td className={`pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.vip_people_pct}</td>

                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.sports_people}</td>
                    <td className={`px-1.5 py-2 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.sports_amt}</td>
                    <td className={`pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.sports_pct}</td>

                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.esports_people}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.esports_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#57534e]">{row.esports_pct}</td>

                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.agent_people}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.agent_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#57534e]">{row.agent_pct}</td>

                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.bonus_people}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.bonus_amt}</td>
                    <td className="pl-1.5 pr-2.5 py-2 text-right border-r border-[#e5e2da] text-[#57534e]">{row.bonus_pct}</td>

                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.software_people}</td>
                    <td className="px-1.5 py-2 text-right text-[#292524]">{row.software_amt}</td>
                    <td className="pl-1.5 pr-2 py-2 text-right text-[#57534e]">{row.software_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="border-t-[1.5px] border-t-[#141413] font-semibold tabular-nums text-[#141413]">
              <tr>
                <td className="px-2.5 py-2.5 text-left font-semibold border-r border-[#e5e2da] text-[#141413]">总计</td>
                <td className="px-1.5 py-2.5 text-right text-[#1b3b82] font-semibold">490</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-[#141413] font-semibold border-r border-[#e5e2da]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right text-[#141413]">233</td>
                <td className="px-1.5 py-2.5 text-right text-[#1b3b82] font-semibold">2,093.12</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-[#141413] font-semibold border-r border-[#e5e2da]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">85</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">652.43</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-[#57534e] border-r border-[#e5e2da]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">46</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">399.26</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-[#57534e] border-r border-[#e5e2da]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">106</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">668.02</td>
                <td className="pl-1.5 pr-2.5 py-2.5 text-right text-[#57534e] border-r border-[#e5e2da]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">20</td>
                <td className="px-1.5 py-2.5 text-right text-[#141413]">108.58</td>
                <td className="pl-1.5 pr-2 py-2.5 text-right text-[#57534e]">100.00%</td>
              </tr>
            </tfoot>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

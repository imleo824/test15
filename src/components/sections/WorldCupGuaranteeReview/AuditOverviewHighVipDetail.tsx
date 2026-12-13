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

      {/* 上下排布：核心分布在上，7天/15天复核机制说明在下 */}
      <div className="space-y-6 pt-2 pb-2">
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 tabular-nums">
            <strong className="text-3xl sm:text-[34px] font-bold text-[#1b3b82] tracking-tight leading-none">
              490 人
            </strong>
            <span className="text-sm font-semibold text-[#141413]">
              VIP6–VIP7 合计 427 人（占 87.14%）
            </span>
          </div>
          <p className="text-[15.5px] sm:text-[16px] font-normal text-[#292524] leading-[1.78] max-w-[74ch]">
            {highlightNumbers(
              "VIP6–VIP10 禁用 [[490 人]]，集中在 V6（254 人）与 V7（173 人），合计占 87.14%，以[[体育打水与彩金套利]]为主（金额占 70%）。"
            )}
          </p>
        </div>

        <div className="bg-[#f3f1ec] px-6 py-5 space-y-1.5">
          <div className="text-xs sm:text-sm font-semibold text-[#141413]">
            高 V 观察与复核升级机制
          </div>
          <p className="text-sm text-[#57534e] leading-[1.75] max-w-[74ch]">
            {highlightNumbers(
              "隐蔽作弊加密排查：观察超 [[7 天]]无异常交组长复核，超 [[15 天]]升级主管复查；高 V 禁用人数逐月走低。"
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
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[13.5px]">
            <thead>
              <tr className="font-semibold text-[#141413]">
                <th rowSpan={2} className="py-2.5 px-3 text-left">VIP等级</th>
                <th colSpan={2} className="py-2 px-1.5 text-center text-[#141413]">总人数</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">体育</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">电竞</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">代理刷子</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">彩金</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">软件</th>
              </tr>
              <tr className="text-[#57534e] font-medium text-[12.5px]">
                <th className="px-1.5 py-1.5 text-right text-[#141413]">人数</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right text-[#141413]">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额(万)</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额(万)</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额(万)</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额(万)</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额(万)</th>
                <th className="pl-1.5 pr-3 py-1.5 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {vipDetailData.map((row, idx) => {
                const isHighDensity = row.vip_level === "VIP 6" || row.vip_level === "VIP 7";
                return (
                  <tr key={idx}>
                    <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">
                      {row.vip_level}
                    </td>
                    <td className={`px-1.5 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.total_people}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.vip_people_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.sports_people}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.sports_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.sports_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.esports_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.esports_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">{row.esports_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.agent_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.agent_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">{row.agent_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.bonus_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.bonus_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">{row.bonus_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.software_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.software_amt}</td>
                    <td className="pl-1.5 pr-3 py-2.5 text-right text-[#57534e]">{row.software_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-[#f3f1ec] font-semibold tabular-nums text-[#141413]">
              <tr>
                <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">总计</td>
                <td className="px-1.5 py-2.5 text-right text-[#1b3b82] font-semibold">490</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#141413] font-semibold">100.00%</td>

                <td className="px-1.5 py-2.5 text-right text-[#141413]">233</td>
                <td className="px-1.5 py-2.5 text-right text-[#1b3b82] font-semibold">2,093.12</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#141413] font-semibold">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">85</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">652.43</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">46</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">399.26</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">106</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">668.02</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">20</td>
                <td className="px-1.5 py-2.5 text-right text-[#141413]">108.58</td>
                <td className="pl-1.5 pr-3 py-2.5 text-right text-[#57534e]">100.00%</td>
              </tr>
            </tfoot>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

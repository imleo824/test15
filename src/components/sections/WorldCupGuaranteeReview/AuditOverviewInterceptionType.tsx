import React from "react";
import { highlightNumbers, AUDIT_OVERVIEW_NODES } from "./utils";
import {
  ReportBubbleList,
  ReportSubmoduleHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";

const MAX_SITE_Q3 = 10365.44;

const DOMAIN_STRUCTURE = [
  { name: "体育类", amount: "13,870.01 w", share: 46.60, color: "bg-[#1a365d]", accent: true },
  { name: "其他类", amount: "6,323.78 w", share: 21.25, color: "bg-[#141413]", accent: false },
  { name: "代理类", amount: "5,854.86 w", share: 19.67, color: "bg-[#52504c]", accent: false },
  { name: "红利类", amount: "3,717.27 w", share: 12.49, color: "bg-[#c7c4bc]", accent: false },
] as const;


const SITE_PARETO_Q3 = [
  { site: "4 站", q3: 10365.44, pct: "34.82%", delta: "+1,375", top3: true },
  { site: "8 站", q3: 3979.42, pct: "13.37%", delta: "+1,069", top3: true },
  { site: "6+9 站", q3: 3179.07, pct: "10.68%", delta: "+601", top3: true },
  { site: "BD+XK", q3: 2590.76, pct: "8.70%", delta: "-63", top3: false },
  { site: "综合", q3: 2275.93, pct: "7.65%", delta: "-49", top3: false },
  { site: "7 站", q3: 1957.11, pct: "6.58%", delta: "-405", top3: false },
  { site: "3 站", q3: 1827.58, pct: "6.14%", delta: "+28", top3: false },
  { site: "1 站", q3: 1722.59, pct: "5.79%", delta: "-60", top3: false },
  { site: "2 站", q3: 1629.15, pct: "5.47%", delta: "-50", top3: false },
  { site: "5 站", q3: 238.87, pct: "0.80%", delta: "+86", top3: false },
];

export const AuditOverviewInterceptionType: React.FC = () => {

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
    <div id="section-audit-interception-type" className="report-module-stack scroll-mt-18">
      <div className="report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1.5 sm:gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">02</span>
          <h4>
            拦截类型与站点分布
          </h4>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={1} />
      </div>

      <div className="report-thesis-rule space-y-3">
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
          {highlightNumbers(
            "拦截风险集中在[[少数头部站点与核心业务]]，策略与人力应优先压向重点阵地，不要平均用力。"
          )}
        </p>
        <ReportBubbleList
          items={[
            {
              code: "01",
              label: "头部站点集中",
              tone: "accent",
              content: highlightNumbers("少数主力站点承担了[[全网过半拦截压力]]，骨干人力与专项防控优先向头部站点倾斜。"),
            },
            {
              code: "02",
              label: "重点类型突出",
              tone: "accent",
              content: highlightNumbers("[[体育与代理]]是两类最主要的风险来源，分别通过体育专审与代理云盾做针对性管控。"),
            },
          ]}
        />
      </div>

      {/* 等宽双栏：左全网 10 站拦截排行 + 右 26 年总额与四大作弊域结构（严格对齐列高、表头基线与右对齐数值列） */}
      <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 divide-[#ebe8e1] items-stretch tabular-nums">
        {/* 左栏：各站点拦截金额分布 */}
        <div className="min-w-0 py-5 lg:pr-8 lg:border-r lg:border-[#ebe8e1] flex flex-col gap-4">
          <div className="min-h-[30px] pb-2.5 border-b border-[#ebe8e1] flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="report-exhibit-title">各站点拦截金额分布</h5>
            <span className="text-[13px] text-[#52504c]">
              Q3 实绩 · 金额 / 占比 / 较 Q2 增量
            </span>
          </div>

          <div className="lg:h-[312px] flex flex-col justify-between gap-2.5 lg:gap-0 py-0.5">
            {SITE_PARETO_Q3.map((row) => {
              const barPct = Math.max((row.q3 / MAX_SITE_Q3) * 100, 1.5);
              const isPositiveDelta = row.delta.startsWith("+");
              return (
                <div
                  key={row.site}
                  className="grid grid-cols-[50px_minmax(0,1fr)_64px_54px_52px] sm:grid-cols-[52px_minmax(0,1fr)_72px_58px_56px] items-center gap-x-2 text-[13.5px] leading-none"
                >
                  <span
                    className={`truncate ${
                      row.top3 ? "font-bold text-[#1a365d]" : "font-semibold text-[#141413]"
                    }`}
                  >
                    {row.site}
                  </span>

                  <div className="h-[10px] w-full bg-[#f2efe9]">
                    <div
                      className={`h-full ${row.top3 ? "bg-[#1a365d]" : "bg-[#c7c4bc]"}`}
                      style={{ width: `${barPct.toFixed(2)}%` }}
                    />
                  </div>

                  <span
                    className={`text-right whitespace-nowrap ${
                      row.top3 ? "font-bold text-[#1a365d]" : "font-semibold text-[#141413]"
                    }`}
                  >
                    {row.q3.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })} w
                  </span>

                  <span className="text-right text-[#52504c] whitespace-nowrap">
                    {row.pct}
                  </span>

                  <span
                    className={`text-right whitespace-nowrap font-medium ${
                      row.top3 && isPositiveDelta
                        ? "text-[#1a365d] font-semibold"
                        : isPositiveDelta
                          ? "text-[#262523]"
                          : "text-[#66635e]"
                    }`}
                  >
                    {row.delta}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 右栏：26 年拦截总额与四大作弊域结构 */}
        <div className="min-w-0 py-5 lg:pl-8 flex flex-col gap-4">
          <div className="min-h-[30px] pb-2.5 border-b border-[#ebe8e1] flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="report-exhibit-title">26 年四大作弊域结构</h5>
            <span className="text-[13px] text-[#52504c]">
              Top 3 站点集中度 58.87%
            </span>
          </div>

          <div className="lg:h-[312px] flex flex-col justify-between py-0.5">
            {/* 总额横带 */}
            <div className="pb-4 border-b border-[#ebe8e1] flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
              <div>
                <div className="text-[13px] font-medium text-[#52504c]">26 年拦截总额（Q1–Q4）</div>
                <div className="text-[26px] sm:text-[28px] font-bold text-[#1a365d] leading-none tracking-tight mt-1.5">
                  10.59 e
                </div>
              </div>
              <div className="text-[13px] text-[#52504c] text-left sm:text-right">
                结构按 Q3 实绩 <span className="font-semibold text-[#141413]">29,765.92 w</span> 列示（较 Q2 +9.30%）
              </div>
            </div>

            {/* 比例堆叠条 */}
            <div className="space-y-3">
              <div className="flex w-full h-2.5 overflow-hidden bg-[#eeebe4]">
                {DOMAIN_STRUCTURE.map((dom) => (
                  <div
                    key={dom.name}
                    style={{ width: `${dom.share.toFixed(2)}%` }}
                    className={dom.color}
                    title={`${dom.name} ${dom.share.toFixed(2)}%`}
                  />
                ))}
              </div>

              {/* 四大类别对齐明细表 */}
              <div className="divide-y divide-[#ebe8e1] text-[14px]">
                {DOMAIN_STRUCTURE.map((dom) => (
                  <div
                    key={dom.name}
                    className="grid grid-cols-[minmax(0,1fr)_104px_62px] items-center gap-x-3 py-3 first:pt-2 last:pb-1"
                  >
                    <span className="inline-flex items-center gap-2.5 font-semibold text-[#141413] min-w-0">
                      <span className={`w-2.5 h-2.5 shrink-0 ${dom.color}`} />
                      <span className={dom.accent ? "text-[#1a365d]" : "text-[#141413]"}>{dom.name}</span>
                    </span>
                    <span
                      className={`text-right whitespace-nowrap ${
                        dom.accent ? "font-bold text-[#1a365d]" : "font-semibold text-[#141413]"
                      }`}
                    >
                      {dom.amount}
                    </span>
                    <span
                      className={`text-right whitespace-nowrap ${
                        dom.accent ? "font-bold text-[#1a365d]" : "font-medium text-[#52504c]"
                      }`}
                    >
                      {dom.share.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>        
          </div>
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="附表 · 各站点拦截类型分布明细"
          rightContent="单位：w（万元）"
        />
        <div className="space-y-2.5">
          <ReportTableFrame scrollHint wide>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
            <thead>
              <tr className="text-[#141413] font-semibold">
                <th rowSpan={2} className="report-sticky-col py-2.5 pl-0 pr-3 text-left">站点</th>
                <th colSpan={2} className="py-2 px-2 text-center text-[#66635e]">26 Q1 总计</th>
                <th colSpan={2} className="py-2 px-2 text-center">26 Q2 总计</th>
                <th colSpan={2} className="py-2 px-2 text-center text-[#141413]">26 Q3 总计</th>
                <th colSpan={2} className="py-2 px-2 text-center text-[#1a365d]">26 Q4 总计</th>
                <th colSpan={2} className="py-2 px-2 text-center">代理类</th>
                <th colSpan={2} className="py-2 px-2 text-center">体育类</th>
                <th colSpan={2} className="py-2 px-2 text-center">红利类</th>
                <th colSpan={2} className="py-2 px-2 text-center">其他类</th>
              </tr>
              <tr className="text-[#52504c] font-medium text-[13.5px]">
                <th className="py-1.5 px-1.5 text-right text-[#66635e]">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right text-[#66635e]">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right text-[#141413]">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right text-[#141413]">占比</th>
                <th className="py-1.5 px-1.5 text-right text-[#1a365d]">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right text-[#1a365d]">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-0 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {tableData.map((row) => {
                const isMainSports = row.sports_pct && parseFloat(row.sports_pct) > 30;
                const isMainAgent = row.agent_pct && parseFloat(row.agent_pct) > 30;
                return (
                  <tr key={row.site}>
                    <td className="report-sticky-col py-2.5 pl-0 pr-3 text-left font-semibold text-[#141413]">{row.site}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#78736a]">—</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#78736a]">—</td>
                    <td className="py-2.5 px-1.5 text-right text-[#262523]">{row.q2_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">{row.q2_pct}</td>
                    <td className="py-2.5 px-1.5 text-right font-semibold text-[#141413]">{row.q3_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#141413]">{row.q3_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#78736a]">—</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#78736a]">—</td>
                    <td className={`py-2.5 px-1.5 text-right ${isMainAgent ? "font-semibold text-[#1a365d]" : "text-[#262523]"}`}>{row.agent_amt}</td>
                    <td className={`py-2.5 pl-1.5 pr-4 text-right ${isMainAgent ? "font-semibold text-[#1a365d]" : "text-[#52504c]"}`}>{row.agent_pct}</td>
                    <td className={`py-2.5 px-1.5 text-right ${isMainSports ? "font-semibold text-[#141413]" : "text-[#262523]"}`}>{row.sports_amt}</td>
                    <td className={`py-2.5 pl-1.5 pr-4 text-right ${isMainSports ? "font-semibold text-[#141413]" : "text-[#52504c]"}`}>{row.sports_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#262523]">{row.bonus_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">{row.bonus_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#262523]">{row.other_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-0 text-right text-[#52504c]">{row.other_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="font-semibold tabular-nums">
              <tr className="bg-transparent">
                <td className="report-sticky-col py-2.5 pl-0 pr-3 text-left font-semibold text-[#141413]">合计</td>
                <td className="py-2.5 px-1.5 text-right text-[#78736a] font-normal">暂缺</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#78736a] font-normal">—</td>
                <td className="py-2.5 px-1.5 text-right text-[#262523]">27,233.47</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">100%</td>
                <td className="py-2.5 px-1.5 text-right font-semibold text-[#141413]">29,765.92</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#141413]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#1a365d] font-normal">暂缺</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#78736a] font-normal">—</td>
                <td className="py-2.5 px-1.5 text-right text-[#262523]">5,854.86</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#141413]">13,870.01</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#262523]">3,717.27</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#262523]">6,323.78</td>
                <td className="py-2.5 pl-1.5 pr-0 text-right text-[#52504c]">100%</td>
              </tr>
              <tr className="bg-transparent font-semibold">
                <td className="report-sticky-col py-2.5 pl-0 pr-3 text-left font-semibold text-[#141413]">占总计比</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#78736a] font-normal">—</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">100%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#1a365d]">100%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#78736a] font-normal">—</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#262523]">19.67%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right font-bold text-[#1a365d]">46.60%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#262523]">12.49%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-0 text-right text-[#262523]">21.25%</td>
              </tr>
            </tfoot>
          </table>
          </ReportTableFrame>
          <p className="text-[13px] text-[#66635e] leading-[1.6]">
            注：Q1、Q4 分站点明细暂未纳入本表（标注「暂缺 / —」）；各作弊类型拆分按 Q3 实绩口径列示，后续随 Q1–Q4 分季台账核定同步更新。各分项因四舍五入可能与合计存在 0.01 尾差。
          </p>
        </div>
      </div>
    </div>
  );
};

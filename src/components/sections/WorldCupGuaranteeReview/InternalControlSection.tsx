import React from "react";
import { highlightNumbers, L3_CONTROL_NODES } from "./utils";
import { SECURITY_METRICS } from "./reportMetrics";
import {
  ReportSubmoduleHeader,
  ReportSubsectionHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";

interface SensitiveMonitorRow {
  item: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  detail: string;
  tone: "good" | "alert" | "neutral";
}

const sensitiveMonitorRows: SensitiveMonitorRow[] = [
  {
    item: "全站点明文回显",
    q1: "待补录",
    q2: "待补录",
    q3: "9,020 次",
    q4: "待补录",
    detail: "Q3 起收紧高敏字段查看权，保留专岗操作并[[逐笔复核未见异常]]。",
    tone: "good",
  },
  {
    item: "红利类型错派",
    q1: "待补录",
    q2: SECURITY_METRICS.bonusTypeQ2,
    q3: "161 人 / 3.73 万元",
    q4: `118 人 / ${SECURITY_METRICS.bonusTypeQ4}`,
    detail: `[[日复核退回]]（Q2→Q4 ${SECURITY_METRICS.bonusTypeDeltaPct}）。`,
    tone: "good",
  },
  {
    item: "红利流水错派",
    q1: "待补录",
    q2: "6.79 万元",
    q3: `1,142 人 / ${SECURITY_METRICS.bonusFlowQ3}`,
    q4: `822 人 / ${SECURITY_METRICS.bonusFlowQ4}`,
    detail: `日复核已修正（Q3→Q4 ${SECURITY_METRICS.bonusFlowDeltaPct}），需优先增设[[发前二次校验]]。`,
    tone: "alert",
  },
  {
    item: "平台参数修改",
    q1: "待补录",
    q2: "待补录",
    q3: "52 条",
    q4: "待补录",
    detail: "覆盖返水比例、财务费率、代理分红与存提配置，核验未见异常。",
    tone: "neutral",
  },
  {
    item: "用户信息修改",
    q1: "待补录",
    q2: "错漏 248 条",
    q3: "15,135 条 / 错漏 192 条",
    q4: "待补录",
    detail: "[[核查漏记/错记条目]]（Q3 错漏较 Q2 -22.58%）。",
    tone: "neutral",
  },
  {
    item: "后台登录监测",
    q1: "待补录",
    q2: "待补录",
    q3: "742+ IP / 异常 179 条",
    q4: "待补录",
    detail: "含 8 月 29 日高频切 IP 110 条及 VPN 跳跃，[[异常 IP 均已拉黑]]。",
    tone: "neutral",
  },
  {
    item: "数据导出监测",
    q1: "待补录",
    q2: `${SECURITY_METRICS.exportQ2.toLocaleString("en-US")} 次`,
    q3: `${SECURITY_METRICS.exportQ3.toLocaleString("en-US")} 次`,
    q4: `${SECURITY_METRICS.exportQ4.toLocaleString("en-US")} 次`,
    detail: `[[人工与系统双向复核]]，监测范围内未发现泄露（Q2→Q4 ${SECURITY_METRICS.exportDeltaPct}）。`,
    tone: "good",
  },
];

const auditQuarterlyRows = [
  {
    item: "严重违规追责",
    dotClass: "bg-[#1a365d]",
    q1: "待补录",
    q2: "待补录",
    q3: "待补录",
    q4: "待补录",
    total: `${SECURITY_METRICS.severePeople} 人 · ${SECURITY_METRICS.severeU}`,
    share: "51.7%",
    isTotal: false,
  },
  {
    item: "纪律惩戒罚款",
    dotClass: "bg-[#141413]",
    q1: "待补录",
    q2: "待补录",
    q3: "待补录",
    q4: "待补录",
    total: `${SECURITY_METRICS.disciplinePeople} 人 · ${SECURITY_METRICS.disciplineU}`,
    share: "48.3%",
    isTotal: false,
  },
  {
    item: "合计处理与挽损罚没",
    dotClass: "",
    q1: "待补录",
    q2: "待补录",
    q3: "待补录",
    q4: "待补录",
    total: `${SECURITY_METRICS.totalPunishedPeople} 人 · ${SECURITY_METRICS.totalRecoveryU}`,
    share: "100.0%",
    isTotal: true,
  },
];

const renderQuarterCell = (val: string, tone: "good" | "alert" | "neutral", highlight = false) => {
  if (val === "待补录") {
    return (
      <td className="text-right px-3 align-top whitespace-nowrap text-[12.5px] font-normal text-[#66635e]">
        待补录
      </td>
    );
  }
  const colorClass = highlight
    ? tone === "good"
      ? "font-semibold text-[#1a365d]"
      : "font-bold text-[#141413]"
    : "font-medium text-[#262523]";
  return (
    <td className={`text-right px-3 align-top whitespace-nowrap text-[13.5px] ${colorClass}`}>
      {val}
    </td>
  );
};

const baselineAuditRows = [
  {
    title: "日常监控",
    content: "[[监控虚拟机办公操作]]，防范违规违纪。",
  },
  {
    title: "审核预警群",
    content: "[[抽查预警功能]]，排查审核关键节点风险。",
  },
  {
    title: "外部钓鱼",
    content: "经外部群接触工作室，排查勾结的[[内部风险人员]]。",
  },
];

const newAuditRows = [
  {
    title: "员工忠诚度测试",
    content: "[[模拟外部工作室]]钓鱼测试，防止数据泄露和外部诱导。",
  },
  {
    title: "IM 端监控预警",
    content: "实时监测虚拟机[[敏感词与外发文件]]，触发即告警抽查。",
  },
];

export const InternalControlSection: React.FC = () => {
  return (
    <div id="section-internal-control" className="report-subsection-stack scroll-mt-18">
      {/* L3.1 敏感信息监控 */}
      <div id="section-l3.1" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="L3.1 敏感信息监控"
          rightContent={<SectionTrail nodes={L3_CONTROL_NODES} currentIndex={0} />}
        />

        {/* 核心风控结论 */}
        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
            {highlightNumbers(
              `Q4 明文查看与导出均逐笔核查，[[监测范围内未发现泄露]]，异常 IP 全部封禁；Q4 红利流水错派回落至 ${SECURITY_METRICS.bonusFlowQ4}（较 Q3 ${SECURITY_METRICS.bonusFlowDeltaPct}），仍需优先增设[[发前二次校验]]。`
            )}
          </p>
        </div>

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr>
                <th className="w-[15%]">监控项目</th>
                <th className="w-[9%] text-right px-3">Q1</th>
                <th className="w-[12%] text-right px-3">Q2</th>
                <th className="w-[17%] text-right px-3">Q3</th>
                <th className="w-[15%] text-right px-3 text-[#1a365d]">Q4</th>
                <th className="w-[32%] pl-4">核查结论与处置</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {sensitiveMonitorRows.map((row) => (
                <tr key={row.item}>
                  <td
                    className={`align-top text-[#141413] whitespace-nowrap ${
                      row.tone === "alert" ? "font-bold" : "font-semibold"
                    }`}
                  >
                    {row.item}
                  </td>
                  {renderQuarterCell(row.q1, row.tone)}
                  {renderQuarterCell(row.q2, row.tone)}
                  {renderQuarterCell(row.q3, row.tone)}
                  {renderQuarterCell(row.q4, row.tone, true)}
                  <td className="pl-4 text-[#262523] leading-[1.64] align-top">
                    {highlightNumbers(row.detail)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
        <p className="text-[13px] text-[#52504c] leading-[1.6] tabular-nums">
          注：按 Q1–Q4 季度口径列示，暂无分季数据的条目暂标注「待补录」。
        </p>
      </div>

      {/* L3.2 稽查违规监控 */}
      <div id="section-l3.2" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="L3.2 稽查违规监控"
          rightContent={<SectionTrail nodes={L3_CONTROL_NODES} currentIndex={1} />}
        />

        {/* 挽损总计与构成比例 */}
        <div className="bg-transparent border-t border-t-[#141413] py-5 sm:py-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-3 tabular-nums">
            <div className="text-[14.5px] font-semibold text-[#52504c]">
              2026 全年稽查处理与挽损罚没
            </div>
            <strong className="text-[24px] sm:text-[28px] font-bold text-[#1a365d] tracking-tight leading-none">
              {SECURITY_METRICS.totalPunishedPeople} 人 · {SECURITY_METRICS.totalRecoveryU}
            </strong>
          </div>

          <div className="space-y-3.5">
            <div className="flex w-full h-2.5 overflow-hidden bg-[#eeebe4]">
              <div style={{ width: "51.7%" }} className="bg-[#1a365d]" title={`严重违规追责 ${SECURITY_METRICS.severeU}`} />
              <div style={{ width: "48.3%" }} className="bg-[#141413]" title={`纪律惩戒罚款 ${SECURITY_METRICS.disciplineU}`} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 tabular-nums">
              <div>
                <div className="flex items-center gap-1.5 text-[13.5px] text-[#52504c]">
                  <span className="w-2 h-2 bg-[#1a365d] shrink-0" />
                  <span>严重违规追责 · 资产挽损</span>
                </div>
                <div className="text-[20px] sm:text-[22px] font-bold text-[#141413] mt-1">
                  {SECURITY_METRICS.severePeople} 人 · {SECURITY_METRICS.severeU}
                </div>
                <div className="text-[13.5px] text-[#52504c] mt-0.5">占金额 51.7%</div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[13.5px] text-[#52504c]">
                  <span className="w-2 h-2 bg-[#141413] shrink-0" />
                  <span>纪律惩戒罚款 · 依规罚没</span>
                </div>
                <div className="text-[20px] sm:text-[22px] font-bold text-[#141413] mt-1">
                  {SECURITY_METRICS.disciplinePeople} 人 · {SECURITY_METRICS.disciplineU}
                </div>
                <div className="text-[13.5px] text-[#52504c] mt-0.5">占金额 48.3%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Q1–Q4 季度稽查明细 */}
        <div className="report-module-stack">
          <ReportSubmoduleHeader title="Q1–Q4 稽查处理明细" />

          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr>
                  <th className="w-[26%]">稽查类别</th>
                  <th className="w-[11%] text-right px-3">Q1</th>
                  <th className="w-[11%] text-right px-3">Q2</th>
                  <th className="w-[11%] text-right px-3">Q3</th>
                  <th className="w-[11%] text-right px-3 text-[#1a365d]">Q4</th>
                  <th className="w-[21%] text-right px-3">全年合计</th>
                  <th className="w-[9%] text-right pl-3">金额占比</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {auditQuarterlyRows.map((row) => (
                  <tr key={row.item} className={row.isTotal ? "border-t border-t-[#141413]" : ""}>
                    <td className={`whitespace-nowrap ${row.isTotal ? "font-bold text-[#141413]" : "font-semibold text-[#141413]"}`}>
                      <span className="inline-flex items-center gap-2">
                        {row.dotClass && <span className={`w-2 h-2 shrink-0 ${row.dotClass}`} />}
                        <span>{row.item}</span>
                      </span>
                    </td>
                    <td className="text-right px-3 whitespace-nowrap text-[12.5px] text-[#66635e]">{row.q1}</td>
                    <td className="text-right px-3 whitespace-nowrap text-[12.5px] text-[#66635e]">{row.q2}</td>
                    <td className="text-right px-3 whitespace-nowrap text-[12.5px] text-[#66635e]">{row.q3}</td>
                    <td className="text-right px-3 whitespace-nowrap text-[12.5px] text-[#66635e]">{row.q4}</td>
                    <td className={`text-right px-3 whitespace-nowrap ${row.isTotal ? "font-bold text-[#1a365d]" : "font-semibold text-[#141413]"}`}>
                      {row.total}
                    </td>
                    <td className={`text-right pl-3 whitespace-nowrap ${row.isTotal ? "font-bold text-[#141413]" : "text-[#52504c]"}`}>
                      {row.share}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ReportTableFrame>
          <p className="text-[13px] text-[#52504c] leading-[1.6] tabular-nums">
            注：全年合计按已核定口径列示，分季度拆分数据待补录。
          </p>
        </div>

        {/* 统一对照表：年内新增（2 项）与常规巡检（3 项）合并单表呈现 */}
        <div className="report-module-stack">
          <ReportSubmoduleHeader
            title="日常稽查项目对照"
          />

          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr>
                  <th className="w-[14%]">状态</th>
                  <th className="w-[24%]">稽查项目</th>
                  <th className="w-[62%]">监控范围与作用</th>
                </tr>
              </thead>
              <tbody>
                {newAuditRows.map((row) => (
                  <tr key={row.title}>
                    <td className="font-semibold text-[#1a365d] whitespace-nowrap">年内新增</td>
                    <td className="font-semibold text-[#141413]">{row.title}</td>
                    <td className="text-[#141413] leading-[1.64]">{highlightNumbers(row.content)}</td>
                  </tr>
                ))}
                {baselineAuditRows.map((row) => (
                  <tr key={row.title}>
                    <td className="font-medium text-[#52504c] whitespace-nowrap">常规巡检</td>
                    <td className="font-semibold text-[#141413]">{row.title}</td>
                    <td className="text-[#52504c] leading-[1.64]">{highlightNumbers(row.content)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ReportTableFrame>
        </div>
      </div>
    </div>
  );
};

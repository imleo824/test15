import React from "react";
import { highlightNumbers, L3_CONTROL_NODES } from "./utils";
import { AUDIT_QUARTERLY, SECURITY_METRICS } from "./reportMetrics";
import {
  ReportSubmoduleHeader,
  ReportSubsectionHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";

interface QuarterValue {
  primary: string;
  secondary?: string;
}

interface SensitiveMonitorRow {
  item: string;
  group: string;
  groupStart?: boolean;
  q1: QuarterValue | null;
  q2: QuarterValue | null;
  q3: QuarterValue | null;
  q4: QuarterValue | null;
  detail: string;
  tone: "good" | "alert" | "neutral";
}

const sensitiveMonitorRows: SensitiveMonitorRow[] = [
  // 信息暴露类
  {
    item: "全站点明文回显",
    group: "信息暴露",
    q1: null,
    q2: null,
    q3: { primary: "9,020 次" },
    q4: null,
    detail: "Q3 起收紧高敏字段查看权，仅留专岗并[[逐笔复核未见异常]]。",
    tone: "good",
  },
  {
    item: "数据导出监测",
    group: "信息暴露",
    q1: null,
    q2: { primary: `${SECURITY_METRICS.exportQ2.toLocaleString("en-US")} 次` },
    q3: { primary: `${SECURITY_METRICS.exportQ3.toLocaleString("en-US")} 次` },
    q4: { primary: `${SECURITY_METRICS.exportQ4.toLocaleString("en-US")} 次` },
    detail: `[[人工与系统双向复核]]，监测范围内未发现泄露（Q2→Q4 -16,617 次 / ${SECURITY_METRICS.exportDeltaPct}）。`,
    tone: "good",
  },
  // 资金与红利类
  {
    item: "红利类型错派",
    group: "红利操作",
    groupStart: true,
    q1: null,
    q2: { primary: SECURITY_METRICS.bonusTypeQ2 },
    q3: { primary: "3.73 w", secondary: "161 人" },
    q4: { primary: SECURITY_METRICS.bonusTypeQ4, secondary: "118 人" },
    detail: `工单统一字段叠加[[日复核退回]]（Q2→Q4 -34.04 w / ${SECURITY_METRICS.bonusTypeDeltaPct}）。`,
    tone: "good",
  },
  {
    item: "红利流水错派",
    group: "红利操作",
    q1: null,
    q2: { primary: "6.79 w" },
    q3: { primary: SECURITY_METRICS.bonusFlowQ3, secondary: "1,142 人" },
    q4: { primary: SECURITY_METRICS.bonusFlowQ4, secondary: "822 人" },
    detail: `日复核已修正（Q3→Q4 -4.83 w / ${SECURITY_METRICS.bonusFlowDeltaPct}），需优先增设[[发前二次校验]]。`,
    tone: "alert",
  },
  // 系统变更与登录类
  {
    item: "平台参数修改",
    group: "变更登录",
    groupStart: true,
    q1: null,
    q2: null,
    q3: { primary: "52 条" },
    q4: null,
    detail: "覆盖返水比例、财务费率、代理分红与存提配置，核验未见异常。",
    tone: "neutral",
  },
  {
    item: "用户信息修改",
    group: "变更登录",
    q1: null,
    q2: { primary: "错漏 248 条" },
    q3: { primary: "15,135 条", secondary: "错漏 192 条" },
    q4: null,
    detail: "[[逐条核查漏记/错记]]，Q3 错漏数较 Q2 下降 22.6%。",
    tone: "neutral",
  },
  {
    item: "后台登录监测",
    group: "变更登录",
    q1: null,
    q2: null,
    q3: { primary: "742+ IP", secondary: "异常 179 条" },
    q4: null,
    detail: "含 8 月 29 日高频切 IP 110 条及 VPN 跳跃，[[异常 IP 均已封禁拉黑]]。",
    tone: "neutral",
  },
];

const renderQuarterCell = (
  val: QuarterValue | null,
  _tone: "good" | "alert" | "neutral",
  highlight = false,
) => {
  if (!val) {
    return (
      <td className="text-right px-2.5 align-top whitespace-nowrap text-[12px] font-normal text-[#a39f97]">
        待补录
      </td>
    );
  }
  const primaryColor = highlight
    ? "font-semibold text-[#1a365d]"
    : "font-medium text-[#262523]";

  return (
    <td className="text-right px-2.5 align-top whitespace-nowrap">
      <div className={`text-[13.5px] leading-snug ${primaryColor}`}>{val.primary}</div>
      {val.secondary && (
        <div className="text-[11.5px] leading-snug text-[#66635e] mt-0.5">{val.secondary}</div>
      )}
    </td>
  );
};

const newAuditRows = [
  {
    title: "员工忠诚度测试",
    content: "[[模拟外部工作室]]钓鱼测试，识别潜在泄密与外部诱导风险。",
  },
  {
    title: "IM 端监控预警",
    content: "实时监测虚拟机[[敏感词与外发文件]]，触发即告警并介入抽查。",
  },
];

const baselineAuditRows = [
  {
    title: "日常监控",
    content: "[[监控虚拟机办公操作]]，防范违纪与异常越界行为。",
  },
  {
    title: "审核预警群",
    content: "[[抽查审核预警信号]]，排查关键审核节点操作风险。",
  },
  {
    title: "外部钓鱼",
    content: "经外部群主动接触工作室，反向排查勾结的[[内部风险人员]]。",
  },
];

const formatU = (v: number) => `${v.toLocaleString("en-US")} U`;
const formatPeople = (v: number) => `${v} 人`;

export const InternalControlSection: React.FC = () => {
  return (
    <div id="section-internal-control" className="report-subsection-stack scroll-mt-18">
      {/* L3.1 敏感信息监控（敏感组） */}
      <div id="section-l3.1" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="L3.1 敏感信息监控"
          rightContent={
            <div className="flex items-center gap-3 flex-wrap justify-end">
              <span className="text-[12px] font-medium text-[#66635e] whitespace-nowrap">
                敏感组 · 每日巡检
              </span>
              <SectionTrail nodes={L3_CONTROL_NODES} currentIndex={0} />
            </div>
          }
        />

        {/* 核心风控结论：聚焦定性态势与唯一待补强项 */}
        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal tabular-nums">
            {highlightNumbers(
              `监测范围内[[未发现数据泄露]]，导出频次连续两季回落、红利类型错派大幅压降；当前重点待补强项为[[红利流水错派]]（Q4 为 ${SECURITY_METRICS.bonusFlowQ4}），须优先增设发前二次校验。`
            )}
          </p>
        </div>

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr>
                <th className="w-[17%]">监控项目</th>
                <th className="w-[7.5%] text-right px-2.5">Q1</th>
                <th className="w-[11.5%] text-right px-2.5">Q2</th>
                <th className="w-[14.5%] text-right px-2.5">Q3</th>
                <th className="w-[11.5%] text-right px-2.5 text-[#1a365d]">Q4</th>
                <th className="w-[38%] pl-4">核查结论与处置</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {sensitiveMonitorRows.map((row) => (
                <tr
                  key={row.item}
                  className={row.groupStart ? "border-t border-t-[#d6d3cc]" : ""}
                >
                  <td className="align-top whitespace-nowrap font-semibold text-[#141413]">
                    <div>{row.item}</div>
                    <div className="text-[11px] font-normal text-[#78736a] mt-0.5">
                      {row.group}
                    </div>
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

        <p className="text-[12.5px] text-[#66635e] leading-[1.6] tabular-nums">
          注：按信息暴露、红利操作、变更登录三类分组列示；暂无分季数据的条目暂标注「待补录」。
        </p>
      </div>

      {/* L3.2 稽查违规监控（稽查组） */}
      <div id="section-l3.2" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="L3.2 稽查违规监控"
          rightContent={
            <div className="flex items-center gap-3 flex-wrap justify-end">
              <span className="text-[12px] font-medium text-[#66635e] whitespace-nowrap">
                稽查组 · 监控测试与追责
              </span>
              <SectionTrail nodes={L3_CONTROL_NODES} currentIndex={1} />
            </div>
          }
        />

        {/* 核心稽查结论 */}
        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal tabular-nums">
            {highlightNumbers(
              `全年处分 [[${SECURITY_METRICS.totalPunishedPeople} 人]]（严重违规 ${SECURITY_METRICS.severePeople} 人、纪律惩戒 ${SECURITY_METRICS.disciplinePeople} 人），合计挽损罚没 [[${SECURITY_METRICS.totalRecoveryU}]]；监督重心持续聚焦高敏岗位与重大违规。`
            )}
          </p>
        </div>

        {/* Q1–Q4 稽查处理明细：按金额 / 人数两个维度呈现，不拆分稽查类别 */}
        <div className="report-module-stack">
          <ReportSubmoduleHeader title="Q1–Q4 稽查处理明细" />

          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr>
                  <th className="w-[24%]">统计维度</th>
                  <th className="w-[14.5%] text-right px-3">Q1*</th>
                  <th className="w-[14.5%] text-right px-3">Q2*</th>
                  <th className="w-[14.5%] text-right px-3">Q3*</th>
                  <th className="w-[14.5%] text-right px-3 text-[#1a365d]">Q4*</th>
                  <th className="w-[18%] text-right pl-3">全年合计</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                <tr>
                  <td className="font-semibold text-[#141413] whitespace-nowrap">
                    挽损罚没金额（U）
                  </td>
                  {AUDIT_QUARTERLY.map((q) => (
                    <td key={`l32-amt-${q.quarter}`} className="text-right px-3 whitespace-nowrap text-[#262523]">
                      {formatU(q.severeU + q.disciplineU)}
                    </td>
                  ))}
                  <td className="text-right pl-3 whitespace-nowrap font-bold text-[#1a365d]">
                    {SECURITY_METRICS.totalRecoveryU}
                  </td>
                </tr>

                <tr>
                  <td className="font-semibold text-[#141413] whitespace-nowrap">
                    累计处分人数（人）
                  </td>
                  {AUDIT_QUARTERLY.map((q) => (
                    <td key={`l32-ppl-${q.quarter}`} className="text-right px-3 whitespace-nowrap text-[#262523]">
                      {formatPeople(q.severePeople + q.disciplinePeople)}
                    </td>
                  ))}
                  <td className="text-right pl-3 whitespace-nowrap font-bold text-[#141413]">
                    {SECURITY_METRICS.totalPunishedPeople} 人
                  </td>
                </tr>
              </tbody>
            </table>
          </ReportTableFrame>

          <p className="text-[12.5px] text-[#66635e] leading-[1.6] tabular-nums">
            * Q1–Q4 分季明细暂为示例拆分（合计严格对齐全年核定 {SECURITY_METRICS.totalPunishedPeople} 人 / {SECURITY_METRICS.totalRecoveryU}），待正式分季台账替换。
          </p>
        </div>

        {/* 日常稽查项目对照 */}
        <div className="report-module-stack">
          <ReportSubmoduleHeader
            title="日常稽查项目对照"
            rightContent={
              <span className="text-[12px] font-medium text-[#66635e] tabular-nums">
                共 {newAuditRows.length + baselineAuditRows.length} 项 · {newAuditRows.length} 项年内新增 · {baselineAuditRows.length} 项常规巡检
              </span>
            }
          />

          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr>
                  <th className="w-[12%]">状态</th>
                  <th className="w-[22%]">稽查项目</th>
                  <th className="w-[66%]">监控范围与作用</th>
                </tr>
              </thead>
              <tbody>
                {newAuditRows.map((row) => (
                  <tr key={row.title}>
                    <td className="font-semibold text-[#1a365d] whitespace-nowrap align-top">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-[#1a365d] shrink-0" aria-hidden="true" />
                        年内新增
                      </span>
                    </td>
                    <td className="font-semibold text-[#141413] whitespace-nowrap align-top">{row.title}</td>
                    <td className="text-[#262523] leading-[1.64] align-top">{highlightNumbers(row.content)}</td>
                  </tr>
                ))}
                {baselineAuditRows.map((row, idx) => (
                  <tr key={row.title} className={idx === 0 ? "border-t border-t-[#d6d3cc]" : ""}>
                    <td className="font-medium text-[#52504c] whitespace-nowrap align-top">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-[#78736a] shrink-0" aria-hidden="true" />
                        常规巡检
                      </span>
                    </td>
                    <td className="font-semibold text-[#141413] whitespace-nowrap align-top">{row.title}</td>
                    <td className="text-[#52504c] leading-[1.64] align-top">{highlightNumbers(row.content)}</td>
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

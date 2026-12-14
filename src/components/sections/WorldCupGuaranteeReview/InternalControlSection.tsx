import React from "react";
import { highlightNumbers } from "./utils";
import {
  ReportSubmoduleHeader,
  ReportSubsectionHeader,
  ReportTableFrame,
} from "../../ReportSections";

const sensitiveMonitorRows = [
  {
    item: "全站点明文回显",
    metric: "9,020 次",
    trend: "日均降至 0–4 条",
    detail: "已回收高敏姓名查看权，9 月 16 日起日均降至 [[0–4 条]]并逐笔复核无异常。",
    tone: "good" as const,
  },
  {
    item: "红利类型派错",
    metric: "161 人",
    trend: "涉及 3.73 万（环比 -89.83%）",
    detail: "日复核退回；涉资 3.73 万，较 Q2（36.69 万）下降 [[89.83%]]。",
    tone: "good" as const,
  },
  {
    item: "红利流水派错",
    metric: "1,142 人",
    trend: "涉及 17.13 万（环比 +152%）",
    detail: "日复核修正；涉资 17.13 万，较 Q2（6.79 万）上升 152%，需优先加固人工校验。",
    tone: "alert" as const,
  },
  {
    item: "平台参数修改",
    metric: "52 条",
    trend: "全量核验无异常",
    detail: "覆盖返水比例、财务费率、代理分红与存提配置变更。",
    tone: "neutral" as const,
  },
  {
    item: "用户信息修改",
    metric: "15,135 条",
    trend: "错漏 192 条（环比 -22.58%）",
    detail: "核查漏记/错记 192 条，较 Q2（248 条）下降 [[22.58%]]。",
    tone: "neutral" as const,
  },
  {
    item: "后台登录监测",
    metric: "742+ 常用IP",
    trend: "异常跳跃 179 条",
    detail: "含 8 月 29 日高频切 IP 110 条及 VPN 节点跳跃，异常 IP 均已拉黑。",
    tone: "neutral" as const,
  },
  {
    item: "数据导出监测",
    metric: "43,087 次",
    trend: "环比 -21.68% · 零泄露",
    detail: "人工与系统双向复核零泄露；较 Q2（55,017 次）下降 [[21.68%]]。",
    tone: "good" as const,
  },
];

const baselineAuditRows = [
  {
    title: "日常监控",
    content: "监控虚拟机办公操作，防范违规违纪。",
  },
  {
    title: "审核预警群",
    content: "抽查预警功能，排查审核关键节点风险。",
  },
  {
    title: "外部钓鱼",
    content: "经外部群接触工作室，排查勾结的[[内部风险人员]]。",
  },
];

const newAuditRows = [
  {
    title: "员工忠诚度测试",
    content: "[[模拟外部工作室]]钓鱼测试，防堵数据泄露与诱导。",
  },
  {
    title: "IM端监控预警",
    content: "实时抓取虚拟机敏感词与外发文件，触发即告警抽查。",
  },
];

export const InternalControlSection: React.FC = () => {
  return (
    <div id="section-internal-control" className="report-subsection-stack">
      {/* L3.1 敏感信息监控 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="L3.1 敏感信息监控"
          rightContent={<span className="tabular-nums">Q3 实盘监测 · Q4 复核数据【待补充】</span>}
        />

        <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#292524]">
          <strong className="font-semibold text-[#141413]">巡检结论：</strong>
          {highlightNumbers("明文查看压降至日均 [[0–4 条]]、数据导出下降 [[21.68%]] 且保持零泄露；唯「红利流水派错」涉资 17.13 万（环比 +152%）逆势走高，已列为每日必纠重点。")}
        </p>

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr>
                <th className="w-[20%]">监控项目</th>
                <th className="w-[16%] text-right pr-5">本季规模</th>
                <th className="w-[24%] pl-5">环比与近期变化</th>
                <th className="w-[40%]">核查结论与处置</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-sm">
              {sensitiveMonitorRows.map((row) => (
                <tr key={row.item} className={row.tone === "alert" ? "bg-[#f3f1ec]/65" : ""}>
                  <td className="align-top font-semibold text-[#141413]">
                    {row.item}
                  </td>
                  <td
                    className={`text-right pr-5 font-semibold align-top whitespace-nowrap ${
                      row.tone === "good"
                        ? "text-[#1b3b82]"
                        : row.tone === "alert"
                          ? "text-[#9a3412]"
                          : "text-[#141413]"
                    }`}
                  >
                    {row.metric}
                  </td>
                  <td
                    className={`pl-5 align-top ${
                      row.tone === "alert" ? "font-semibold text-[#9a3412]" : "text-[#292524]"
                    }`}
                  >
                    {row.trend}
                  </td>
                  <td className="text-[#292524] leading-relaxed align-top">
                    {highlightNumbers(row.detail)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* L3.2 稽查违规监控 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L3.2 稽查违规监控" />

        {/* 上下排布：挽损总计在上，构成比例条与明细在下 */}
        <div className="bg-[#f3f1ec] px-6 sm:px-8 py-7 space-y-6">
          <div className="space-y-1.5 tabular-nums">
            <div className="text-xs font-medium text-[#57534e]">稽查处理与挽回总计</div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <strong className="text-3xl sm:text-[34px] font-bold text-[#1b3b82] tracking-tight leading-none">
                192 人 · 63,423 U
              </strong>
              <span className="text-xs sm:text-sm text-[#57534e]">
                专项追责挽损与纪律罚没合计
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex w-full h-2.5 overflow-hidden bg-[#e5e2da]">
              <div style={{ width: "51.7%" }} className="bg-[#1b3b82]" title="严重违规追责 32,799 U" />
              <div style={{ width: "48.3%" }} className="bg-[#141413]" title="纪律惩戒罚款 30,624 U" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 tabular-nums">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#57534e]">
                  <span className="w-2 h-2 bg-[#1b3b82] shrink-0" />
                  <span>严重违规追责 · 资产挽损</span>
                </div>
                <div className="text-xl font-bold text-[#141413] mt-1">16 人 · 32,799 U</div>
                <div className="text-xs text-[#57534e] mt-0.5">严重违规清退并追缴挽损（占金额 51.7%）</div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#57534e]">
                  <span className="w-2 h-2 bg-[#141413] shrink-0" />
                  <span>纪律惩戒罚款 · 依规罚没</span>
                </div>
                <div className="text-xl font-bold text-[#141413] mt-1">176 人 · 30,624 U</div>
                <div className="text-xs text-[#57534e] mt-0.5">纪律处分与依规罚没执行（占金额 48.3%）</div>
              </div>
            </div>
          </div>
        </div>

        {/* 统一对照表：本季度新增（2 项）与上季度已有（3 项）合并单表呈现 */}
        <div className="report-module-stack pt-2">
          <ReportSubmoduleHeader
            title="日常稽查项目对照"
            rightContent={<span className="tabular-nums">新增 2 项 · 常规 3 项</span>}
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
                  <tr key={row.title} className="bg-[#f3f1ec]/45">
                    <td className="font-semibold text-[#1b3b82] whitespace-nowrap">本季度新增</td>
                    <td className="font-semibold text-[#141413]">{row.title}</td>
                    <td className="text-[#141413] leading-relaxed">{highlightNumbers(row.content)}</td>
                  </tr>
                ))}
                {baselineAuditRows.map((row) => (
                  <tr key={row.title}>
                    <td className="font-medium text-[#57534e] whitespace-nowrap">常规巡检</td>
                    <td className="font-semibold text-[#141413]">{row.title}</td>
                    <td className="text-[#57534e] leading-relaxed">{highlightNumbers(row.content)}</td>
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

import React from "react";
import { SummaryBox, highlightNumbers } from "./utils";
import {
  ReportKeyMetrics,
  ReportSubmoduleHeader,
  ReportSubsectionHeader,
  ReportTableFrame,
} from "../../ReportSections";

const sensitiveMonitorRows = [
  {
    item: "全站点明文回显",
    metric: "9,020 次",
    trend: "日均降至 0~4 条",
    detail: "已回收高敏姓名查看权限，9 月 16 日起日均降至 [[0~4 条]]并逐笔复核无异常。",
    highlight: true,
  },
  {
    item: "红利类型派错",
    metric: "161 人",
    trend: "涉及 3.73w（环比 -89.83%）",
    detail: "日复核退回；涉资 3.73w，较 Q2（36.69w）下降 [[89.83%]]。",
    highlight: false,
  },
  {
    item: "红利流水派错",
    metric: "1,142 人",
    trend: "涉及 17.13w（环比 +152%）",
    detail: "日复核修正；涉资 17.13w，环比 Q2（6.79w）上升 [[152%]]。",
    highlight: false,
  },
  {
    item: "平台参数修改",
    metric: "52 条",
    trend: "全量核验无异常",
    detail: "覆盖返水比例、财务费率、代理分红与存提配置变更。",
    highlight: false,
  },
  {
    item: "用户信息修改",
    metric: "15,135 条",
    trend: "错漏 192 条（环比 -22.58%）",
    detail: "核查漏记/错记 192 条，环比 Q2（248 条）下降 [[22.58%]]。",
    highlight: false,
  },
  {
    item: "后台登录监测",
    metric: "742+ 常用IP",
    trend: "异常跳跃 179 条",
    detail: "含 8 月 29 日高频切 IP 尝试 110 条及 VPN 节点跳跃，异常 IP 均已拉黑。",
    highlight: false,
  },
  {
    item: "数据导出监测",
    metric: "43,087 次",
    trend: "环比 -21.68% · 零泄露",
    detail: "人工与系统双向复核未见泄露；环比 Q2（55,017 次）下降 [[21.68%]]。",
    highlight: false,
  },
];

const baselineAuditRows = [
  {
    title: "日常监控",
    content: "监控虚拟机日常办公操作，防范违规与违纪行为。",
  },
  {
    title: "审核预警群",
    content: "抽查预警功能，排查审核关键节点风险。",
  },
  {
    title: "外部钓鱼",
    content: "通过外部群组接触工作室，排查勾结的[[内部风险人员]]。",
  },
];

const newAuditRows = [
  {
    title: "员工忠诚度测试",
    content: "[[模拟外部工作室]]钓鱼测试，提前防堵数据泄露与外部拉拢。",
  },
  {
    title: "IM端监控预警",
    content: "实时抓取虚拟机聊天敏感词与外发文件，触发即告警抽查。",
  },
];

export const InternalControlSection: React.FC = () => {
  return (
    <div id="section-internal-control" className="report-subsection-stack">
      {/* L3.1 敏感信息监控 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="L3.1 敏感信息监控"
          rightContent={<span>7 项高敏操作每日巡检</span>}
        />

        <SummaryBox
          variant="module"
          lead="每日巡检[[明文回显、红利、改参、登录与导出]]；9 月收口明文回显权限后，日查看量降至 [[0~4 条]]。"
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr>
                <th className="w-[20%]">监控项目</th>
                <th className="w-[16%] text-right">本季规模</th>
                <th className="w-[24%]">环比与近期变化</th>
                <th className="w-[40%]">核查结论与处置</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2da] tabular-nums text-sm">
              {sensitiveMonitorRows.map((row) => (
                <tr key={row.item}>
                  <td className="align-top font-semibold text-[#141413]">
                    {row.item}
                  </td>
                  <td className={`text-right font-bold align-top whitespace-nowrap ${row.highlight ? "text-[#1b3b82]" : "text-[#141413]"}`}>
                    {row.metric}
                  </td>
                  <td className="font-medium text-[#292524] align-top">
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

        <SummaryBox
          variant="module"
          lead="新增[[员工忠诚度测试]]与 [[IM 端实时预警]]，前置排查内部勾结与外发文件风险。"
        />

        <ReportKeyMetrics
          columns={3}
          items={[
            {
              label: "稽查处理与挽回总计",
              value: "192 人 · 63,423 U",
              note: "专项追责止损与纪律罚没合计",
              emphasis: true,
            },
            {
              label: "严重违规追责 · 资产止损",
              value: "16 人 · 32,799 U",
              note: "严重违规清退并追缴挽损",
            },
            {
              label: "纪律惩戒罚款 · 依规罚没",
              value: "176 人 · 30,624 U",
              note: "纪律处分与依规罚没执行",
            },
          ]}
        />

        {/* 非对称 5/7 对照：左 5 列安静基线，右 7 列强调本季新增防线 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader title="日常稽查项目对照（上季度已有 ➔ 本季度新增）" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-5 lg:gap-x-10 items-start pt-0.5">
            <div className="lg:col-span-5 border-t border-t-[#cfcbc2] pt-3 space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-[15px] font-semibold text-[#57534e]">上季度 · 已有</span>
                <span className="text-[13px] text-[#78716c] tabular-nums">3 项</span>
              </div>
              <div className="divide-y divide-[#edeae2]">
                {baselineAuditRows.map((row, idx) => (
                  <div key={row.title} className="py-2.5 first:pt-1 space-y-0.5">
                    <div className="font-semibold text-[#141413] text-[15px] tabular-nums">
                      <span className="text-[#78716c] mr-1.5">0{idx + 1}</span>
                      {row.title}
                    </div>
                    <p className="text-sm text-[#57534e] leading-relaxed">
                      {highlightNumbers(row.content)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 border-t-[2px] border-t-[#1b3b82] pt-3 space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-[15px] font-bold text-[#1b3b82]">本季度 · 新增</span>
                <span className="text-[13px] text-[#1b3b82] font-semibold tabular-nums">2 项</span>
              </div>
              <div className="divide-y divide-[#edeae2]">
                {newAuditRows.map((row, idx) => (
                  <div key={row.title} className="py-2.5 first:pt-1 space-y-0.5">
                    <div className="font-bold text-[#141413] text-[15px] tabular-nums">
                      <span className="text-[#1b3b82] mr-1.5">0{idx + 4}</span>
                      {row.title}
                    </div>
                    <p className="text-sm text-[#292524] leading-relaxed">
                      {highlightNumbers(row.content)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

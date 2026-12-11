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
    detail: "针对上半月查看姓名数据较多问题已回收高敏权限；9 月 16 日起日常查看降至 [[0~4 条/日]]并逐笔复核无异常。",
    highlight: true,
  },
  {
    item: "红利类型派错",
    metric: "161 人",
    trend: "涉及 3.73w（环比 -89.83%）",
    detail: "每日复核查出并退回；涉及金额 3.73w，较第二季度 36.69w 下降 [[89.83%]]。",
    highlight: false,
  },
  {
    item: "红利流水派错",
    metric: "1,142 人",
    trend: "涉及 17.13w（环比 +152%）",
    detail: "每日复核查出并修正；涉及金额 17.13w，环比第二季度 6.79w 上升 [[152%]]。",
    highlight: false,
  },
  {
    item: "平台参数修改",
    metric: "52 条",
    trend: "全量核验无异常",
    detail: "涵盖返水比例、财务费率、代理分红、财务存提等敏感配置变更。",
    highlight: false,
  },
  {
    item: "用户信息修改",
    metric: "15,135 条",
    trend: "错漏 192 条（环比 -22.58%）",
    detail: "核查修改漏记/错记 192 条，环比第二季度 248 条下降 [[22.58%]]。",
    highlight: false,
  },
  {
    item: "后台登录监测",
    metric: "742+ 常用IP",
    trend: "异常跳跃 179 条",
    detail: "含 8 月 29 日频繁切换 IP 随机尝试登录 110 条，其余为 VPN 节点跳跃登出或登录失败；异常 IP 均已拉黑阻断。",
    highlight: false,
  },
  {
    item: "数据导出监测",
    metric: "43,087 次",
    trend: "环比 -21.68% · 零泄露",
    detail: "经人工及系统双向复核未发现泄露行为；环比第二季度 55,017 次下降 [[21.68%]]。",
    highlight: false,
  },
];

const baselineAuditRows = [
  {
    title: "日常监控",
    content: "针对虚拟机员工日常办公操作实施监控，防范违规操作与违纪行为。",
  },
  {
    title: "审核预警群",
    content: "对预警功能进行抽查，排查审核流程里的关键风险与异常操作。",
  },
  {
    title: "外部钓鱼",
    content: "通过外部群组接触工作室，排查并与之勾结的[[内部风险人员]]。",
  },
];

const newAuditRows = [
  {
    title: "员工忠诚度测试",
    content: "[[模拟外部工作室]]对员工做忠诚度测试，提前预防数据泄露和被外部拉拢。",
  },
  {
    title: "IM端监控预警",
    content: "实时抓取虚拟机员工聊天里的敏感词和外发文件等高风险操作，触发即告警抽查。",
  },
];

export const InternalControlSection: React.FC = () => {
  return (
    <div id="section-internal-control" className="report-subsection-stack">
      {/* L3.1 敏感信息监控 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="L3.1 敏感信息监控"
          rightContent={<span>7 项高敏操作每天巡检</span>}
        />

        <SummaryBox
          variant="module"
          lead="每天检查[[明文回显、红利发放、敏感参数变动和数据导出]]等高风险操作；9 月新增明文回显监控后，每天查看量降到 [[0~4 条/日]]。"
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr>
                <th className="w-[20%]">监控项目</th>
                <th className="w-[16%] text-right">本季规模</th>
                <th className="w-[22%]">环比与近期变化</th>
                <th className="w-[42%]">核查结论与处置</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2da] tabular-nums text-sm sm:text-base">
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
          lead="本季度新增[[员工忠诚度测试]]与 [[IM 端实时预警]]，提前排查内部勾结与外发文件风险。"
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
              note: "预估挽回金额 32,799 U",
            },
            {
              label: "纪律惩戒罚款 · 依规罚没",
              value: "176 人 · 30,624 U",
              note: "罚款人数 176 人 · 罚没 30,624 U",
            },
          ]}
        />

        {/* 非对称 5/7 对照：左 5 列安静基线，右 7 列强调本季新增防线 */}
        <div className="report-module-stack pt-2">
          <ReportSubmoduleHeader title="日常稽查项目对照（上季度已有 ➔ 本季度新增）" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-start pt-1">
            <div className="lg:col-span-5 border-t border-t-[#cfcbc2] pt-3.5 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-base font-semibold text-[#57534e]">上季度 · 已有</span>
                <span className="text-sm text-[#78716c] tabular-nums">3 项</span>
              </div>
              <div className="divide-y divide-[#edeae2]">
                {baselineAuditRows.map((row, idx) => (
                  <div key={row.title} className="py-3 first:pt-1 space-y-1">
                    <div className="font-semibold text-[#141413] text-base tabular-nums">
                      <span className="text-[#78716c] mr-1.5">0{idx + 1}</span>
                      {row.title}
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#57534e] leading-relaxed">
                      {highlightNumbers(row.content)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 border-t-[2px] border-t-[#1b3b82] pt-3.5 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-base font-bold text-[#1b3b82]">本季度 · 新增</span>
                <span className="text-sm text-[#1b3b82] font-semibold tabular-nums">2 项</span>
              </div>
              <div className="divide-y divide-[#edeae2]">
                {newAuditRows.map((row, idx) => (
                  <div key={row.title} className="py-3.5 first:pt-1 space-y-1">
                    <div className="font-bold text-[#141413] text-base tabular-nums">
                      <span className="text-[#1b3b82] mr-1.5">0{idx + 4}</span>
                      {row.title}
                    </div>
                    <p className="text-sm sm:text-[15.5px] text-[#292524] leading-relaxed">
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

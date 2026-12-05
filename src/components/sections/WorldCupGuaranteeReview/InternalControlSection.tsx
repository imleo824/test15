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
    tag: "9月新增监测",
    metric: "9,020 次",
    trend: "日均降至 0~4 条",
    detail: "针对上半月查看姓名数据较多问题已回收高敏权限；9 月 16 日起日常查看降至 [[0~4 条/日]]并逐笔复核无异常。",
    highlight: true,
  },
  {
    item: "红利类型派错",
    tag: "每日复核",
    metric: "161 人",
    trend: "涉及 3.73w（环比 -89.83%）",
    detail: "通过每日复核机制查获并退回；涉及金额 3.73w，较第二季度 36.69w 下降 [[89.83%]]。",
    highlight: false,
  },
  {
    item: "红利流水派错",
    tag: "每日复核",
    metric: "1,142 人",
    trend: "涉及 17.13w（环比 +152%）",
    detail: "通过每日复核机制查获并修正；涉及金额 17.13w，环比第二季度 6.79w 上升 [[152%]]。",
    highlight: false,
  },
  {
    item: "平台参数修改",
    tag: "配置审计",
    metric: "52 条",
    trend: "全量核验无异常",
    detail: "涵盖返水比例、财务费率、代理分红、财务存提等敏感配置变更。",
    highlight: false,
  },
  {
    item: "用户信息修改",
    tag: "字段变更",
    metric: "15,135 条",
    trend: "错漏 192 条（环比 -22.58%）",
    detail: "核查修改漏记/错记 192 条，环比第二季度 248 条下降 [[22.58%]]。",
    highlight: false,
  },
  {
    item: "后台登录监测",
    tag: "异常 IP 拦截",
    metric: "742+ 常用IP",
    trend: "异常跳跃 179 条",
    detail: "含 8 月 29 日频繁切换 IP 随机尝试登录 110 条，其余为 VPN 节点跳跃登出或登录失败；异常 IP 均已拉黑阻断。",
    highlight: false,
  },
  {
    item: "数据导出监测",
    tag: "双向复核",
    metric: "43,087 次",
    trend: "环比 -21.68% · 零泄露",
    detail: "经人工及系统双向复核未发现泄露行为；环比第二季度 55,017 次下降 [[21.68%]]。",
    highlight: false,
  },
];

const dailyAuditRows = [
  {
    stage: "上季度（常态基线）",
    tag: "基础防线",
    title: "日常监控",
    scope: "办公合规",
    content: "针对虚拟机员工日常办公操作实施[[日常操作监控]]，防范各类违规行为及违反公司规章制度的情况，维护内部合规。",
  },
  {
    stage: "上季度（常态基线）",
    tag: "基础防线",
    title: "审核预警群",
    scope: "流程抽查",
    content: "针对“预警功能”专项抽查，对内部审核业务流程中的核心风险场景实施[[专项抽查监控]]，排查潜在违规操作与异常问题。",
  },
  {
    stage: "上季度（常态基线）",
    tag: "基础防线",
    title: "外部钓鱼",
    scope: "外部排查",
    content: "通过各类外部群组接触相关工作室，排查并识别与外部工作室勾结的[[内部风险人员]]，前置防控外部勾结风险。",
  },
  {
    stage: "本季度（新增拓展）",
    tag: "本季升级",
    title: "员工忠诚度测试",
    scope: "模拟外部钓鱼",
    content: "为排查内部潜在违规风险，稽查部将[[模拟外部工作室]]对员工开展忠诚度测试，评估人员岗位合规意识，提前预防数据泄露、被外部引诱等隐患。",
  },
  {
    stage: "本季度（新增拓展）",
    tag: "本季升级",
    title: "IM端监控预警",
    scope: "实时抓取报警",
    content: "实时抓取使用虚拟机员工聊天中的敏感字段、文件外发等高风险操作，触发后即时警报并安排抽查，实现[[风险预警与及时跟进]]。",
  },
];

export const InternalControlSection: React.FC = () => {
  return (
    <div id="section-internal-control" className="report-subsection-stack">
      {/* L3.1 敏感信息监控 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="L3.1 敏感信息监控"
          rightContent={<span>7 项高敏操作常态化巡检</span>}
        />

        <SummaryBox
          variant="module"
          lead="常态化监控[[明文回显、红利发放、敏感参数变动与数据导出]]等高风险操作，9 月新增明文回显监控已将日常查看量压降至 [[0~4 条/日]]低水位。"
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
                <th className="py-3 px-3.5 w-[20%]">监控项目</th>
                <th className="py-3 px-3.5 w-[16%] text-right">本季规模</th>
                <th className="py-3 px-3.5 w-[22%]">环比与水位变化</th>
                <th className="py-3 px-3.5 w-[42%]">核查结论与处置</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200 tabular-nums text-sm sm:text-base">
              {sensitiveMonitorRows.map((row) => (
                <tr key={row.item} className={row.highlight ? "bg-slate-50/70" : ""}>
                  <td className="py-3.5 px-3.5 align-top">
                    <div className="font-semibold text-slate-950">{row.item}</div>
                    <div className="text-sm text-slate-600 mt-0.5">{row.tag}</div>
                  </td>
                  <td className={`py-3.5 px-3.5 text-right font-bold align-top whitespace-nowrap ${row.highlight ? "text-[#1e40af]" : "text-slate-950"}`}>
                    {row.metric}
                  </td>
                  <td className="py-3.5 px-3.5 font-medium text-slate-800 align-top">
                    {row.trend}
                  </td>
                  <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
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
          lead="本季度专项查处违规与纪律惩戒共 [[192 人]]，累计挽回损失与依规罚没 [[63,423 U]]，并新增忠诚度测试与 IM 端实时预警。"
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

        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader title="日常稽查项目对照（上季度基线 ➔ 本季度新增）" />

          <ReportTableFrame>
            <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr>
                  <th className="w-[22%]">阶段与定位</th>
                  <th className="w-[22%]">稽查项目</th>
                  <th className="w-[56%]">监督范围与防控举措</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {dailyAuditRows.map((row, idx) => (
                  <tr
                    key={row.title}
                    className={row.tag === "本季升级" ? "bg-slate-50/55" : "bg-white"}
                  >
                    {idx === 0 && (
                      <td rowSpan={3} className="align-middle bg-slate-50/40 border-r border-slate-200">
                        <div className="font-semibold text-slate-950">上季度 · 常态基线</div>
                        <div className="text-sm text-slate-600 mt-0.5">基础防线（3 项）</div>
                      </td>
                    )}
                    {idx === 3 && (
                      <td rowSpan={2} className="align-middle bg-slate-50/70 border-r border-slate-200">
                        <div className="font-semibold text-[#1e40af]">本季度 · 新增拓展</div>
                        <div className="text-sm text-[#1e40af] font-medium mt-0.5">本季升级（2 项）</div>
                      </td>
                    )}
                    <td className="align-top">
                      <div className="font-semibold text-slate-950">{row.title}</div>
                      <div className="text-sm text-slate-600 mt-0.5">{row.scope}</div>
                    </td>
                    <td className="align-top text-slate-700 leading-relaxed">
                      {highlightNumbers(row.content)}
                    </td>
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

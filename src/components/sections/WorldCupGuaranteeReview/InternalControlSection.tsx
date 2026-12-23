import React from "react";
import { highlightNumbers, L3_CONTROL_NODES } from "./utils";
import {
  ReportSubmoduleHeader,
  ReportSubsectionHeader,
  ReportTableFrame,
  SectionTrail,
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
    item: "红利类型错派",
    metric: "161 人",
    trend: "涉及 3.73 万（环比 -89.83%）",
    detail: "日复核退回（Q2 基线 36.69 万）。",
    tone: "good" as const,
  },
  {
    item: "红利流水错派",
    metric: "1,142 人",
    trend: "涉及 17.13 万（环比 +152%）",
    detail: "日复核已修正（Q2 基线 6.79 万），需优先增设[[发前二次校验]]。",
    tone: "alert" as const,
  },
  {
    item: "平台参数修改",
    metric: "52 条",
    trend: "核验未见异常",
    detail: "覆盖返水比例、财务费率、代理分红与存提配置变更，[[核验未见异常]]。",
    tone: "neutral" as const,
  },
  {
    item: "用户信息修改",
    metric: "15,135 条",
    trend: "错漏 192 条（环比 -22.58%）",
    detail: "核查漏记/错记条目（Q2 基线 248 条）。",
    tone: "neutral" as const,
  },
  {
    item: "后台登录监测",
    metric: "742+ 常用IP",
    trend: "异常跳跃 179 条",
    detail: "含 8 月 29 日高频切 IP [[110 条]]及 VPN 节点跳跃，[[异常 IP 均已拉黑]]。",
    tone: "neutral" as const,
  },
  {
    item: "数据导出监测",
    metric: "43,087 次",
    trend: "环比 -21.68% · 监测内未发现泄露",
    detail: "人工与系统双向复核（Q2 基线 55,017 次）。",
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
    content: "[[模拟外部工作室]]钓鱼测试，防止数据泄露和外部诱导。",
  },
  {
    title: "IM端监控预警",
    content: "实时监测虚拟机敏感词与外发文件，触发即告警抽查。",
  },
];

export const InternalControlSection: React.FC = () => {
  return (
    <div id="section-internal-control" className="report-subsection-stack">
      {/* L3.1 敏感信息监控 */}
      <div id="section-l3.1" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="L3.1 敏感信息监控"
          rightContent={<SectionTrail nodes={L3_CONTROL_NODES} currentIndex={0} />}
        />

        {/* 核心风控结论 */}
        <div className="report-thesis-rule">
          <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "全站姓名明文查看 Q3 降至日均 0–4 条、Q4 续降至 [[0–2 条]]，数据导出在当前监测范围内未发现泄露，已识别异常 IP 均已封禁；[[红利流水错派]] Q3 曾反弹至 17.13 万，Q4 已回落至 [[12.30 万]]（-28.2%），仍需优先增设发前二次校验。"
            )}
          </p>
        </div>

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr>
                <th className="w-[20%]">监控项目</th>
                <th className="w-[16%] text-right pr-5">Q3 基准规模</th>
                <th className="w-[24%] pl-5">Q3 环比（较 Q2）</th>
                <th className="w-[40%]">核查结论与处置</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {sensitiveMonitorRows.map((row) => (
                <tr key={row.item} className={row.tone === "alert" ? "bg-[#f9f1ec]" : ""}>
                  <td
                    className={`align-top font-semibold text-[#141413] ${
                      row.tone === "alert" ? "border-l-[3px] border-l-[#9a3412]" : ""
                    }`}
                  >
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
        <p className="report-no-underline text-[14px] text-[#423e3a] leading-relaxed tabular-nums">
          {highlightNumbers(
            "注：以上为 Q3 基准监测数据；Q4 复核较 Q3 有所回落——全站明文回显降至日均 [[0–2 条]]、红利类型错派降至 118 人（[[2.65 万]]）、红利流水错派环比下降 [[28.2%]] 至 822 人（12.30 万），数据导出降至 [[38,400 次]]（[[监测内未发现泄露]]）。"
          )}
        </p>
      </div>

      {/* L3.2 稽查违规监控 */}
      <div id="section-l3.2" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="L3.2 稽查违规监控"
          rightContent={<SectionTrail nodes={L3_CONTROL_NODES} currentIndex={1} />}
        />

        {/* 挽损总计与构成比例 */}
        <div className="bg-[#efece4] px-6 sm:px-7 py-5.5 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-3 tabular-nums">
            <div className="text-[14.5px] font-semibold text-[#423e3a]">
              2026 全年稽查处理与挽回（U 计价）
            </div>
            <strong className="text-2xl sm:text-[28px] font-bold text-[#1b3b82] tracking-tight leading-none">
              192 人 · 63,423 U
            </strong>
          </div>

          <div className="space-y-3">
            <div className="flex w-full h-2 overflow-hidden bg-[#d9d2c5]">
              <div style={{ width: "51.7%" }} className="bg-[#1b3b82]" title="严重违规追责 32,799 U" />
              <div style={{ width: "48.3%" }} className="bg-[#141413]" title="纪律惩戒罚款 30,624 U" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 tabular-nums">
              <div>
                <div className="flex items-center gap-1.5 text-[13.5px] text-[#423e3a]">
                  <span className="w-2 h-2 bg-[#1b3b82] shrink-0" />
                  <span>严重违规追责 · 资产挽损</span>
                </div>
                <div className="text-xl font-bold text-[#141413] mt-1">16 人 · 32,799 U</div>
                <div className="text-[13.5px] text-[#423e3a] mt-0.5">严重违规清退并追回损失（占金额 51.7%）</div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[13.5px] text-[#423e3a]">
                  <span className="w-2 h-2 bg-[#141413] shrink-0" />
                  <span>纪律惩戒罚款 · 依规罚没</span>
                </div>
                <div className="text-xl font-bold text-[#141413] mt-1">176 人 · 30,624 U</div>
                <div className="text-[13.5px] text-[#423e3a] mt-0.5">纪律处分并按规罚款（占金额 48.3%）</div>
              </div>
            </div>
          </div>
        </div>

        {/* 统一对照表：年内新增（2 项）与常规巡检（3 项）合并单表呈现 */}
        <div className="report-module-stack pt-2">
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
                  <tr key={row.title} className="bg-[#eff2f7]">
                    <td className="font-semibold text-[#1b3b82] whitespace-nowrap">年内新增</td>
                    <td className="font-semibold text-[#141413]">{row.title}</td>
                    <td className="text-[#141413] leading-relaxed">{highlightNumbers(row.content)}</td>
                  </tr>
                ))}
                {baselineAuditRows.map((row) => (
                  <tr key={row.title}>
                    <td className="font-medium text-[#423e3a] whitespace-nowrap">常规巡检</td>
                    <td className="font-semibold text-[#141413]">{row.title}</td>
                    <td className="text-[#423e3a] leading-relaxed">{highlightNumbers(row.content)}</td>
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

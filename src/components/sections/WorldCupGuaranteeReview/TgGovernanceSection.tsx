import React from "react";
import { highlightNumbers } from "./utils";
import {
  ReportSubsectionHeader,
  ReportTableFrame,
} from "../../ReportSections";

interface GovernanceItem {
  id: string;
  name: string;
  riskLevel: "高风险" | "低风险";
  method: "系统替代" | "脱敏简化" | "已取消";
  actionDetails: string;
}

export const TgGovernanceSection: React.FC = () => {
  const governanceItems: GovernanceItem[] = [
    {
      id: "01",
      name: "到账核实流程",
      riskLevel: "低风险",
      method: "已取消",
      actionDetails: "入款由[[支付系统自动校验]]，取消风控找财务二次核实。",
    },
    {
      id: "02",
      name: "大额代存核实",
      riskLevel: "低风险",
      method: "已取消",
      actionDetails: "代存真伪改在[[入款前和代理端核验]]，取消线下核实。",
    },
    {
      id: "03",
      name: "代存性质核实",
      riskLevel: "低风险",
      method: "已取消",
      actionDetails: "统一代理与系统存款口径，[[取消拉群核实]]。",
    },
    {
      id: "04",
      name: "红利审核流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "关停线下红利核对，全量迁入[[后台工单]]校验。",
    },
    {
      id: "05",
      name: "审核扣款流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "扣款由[[系统接口自动触发]]，禁止群内报单。",
    },
    {
      id: "06",
      name: "审核复审流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "出款复审全量迁入[[后台复审流程]]，100% [[留痕可查]]。",
    },
    {
      id: "07",
      name: "上标下标流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "上下标转为[[后台工单审批]]，系统自动生效。",
    },
    {
      id: "08",
      name: "备注审核流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "自动识别高风险标签并[[高亮提示]]，防漏看漏判。",
    },
    {
      id: "09",
      name: "资料审核流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "多节点[[双人交叉核验]]，实名隐私资料需 2–3 人审批。",
    },
    {
      id: "10",
      name: "会员禁用流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "封号禁用接入[[后台多人审批流]]，防单人随意操作。",
    },
    {
      id: "11",
      name: "场馆解锁流程",
      riskLevel: "低风险",
      method: "系统替代",
      actionDetails: "内嵌输光上线[[系统自动解锁]]，减少约 15%–20% 无效咨询。",
    },
  ];

  const governanceCategories = [
    {
      id: "01",
      name: "非必要群聊排查",
      status: "100% 已清零",
      isDone: true,
      scope: "无业务支撑、已完结、职责重叠或系统可替代群。",
      measure: "[[关停多余线下对接群 20+]]，堵住无痕操作口子。",
    },
    {
      id: "02",
      name: "日常沟通讨论群",
      status: "100% 已收紧",
      isDone: true,
      scope: "仅留核心对接人并控进出，只沟通、不办业务。",
      measure: "收紧成员权限，[[禁止群内流转风控单据]]。",
    },
    {
      id: "03",
      name: "高风险审核业务",
      status: "100% 已转入工单",
      isDone: true,
      scope: "上标、备注、复审、扣款、禁用、红利、资料等敏感业务。",
      measure: "[[全量迁入后台工单与接口]]，留痕并双人复核。",
    },
    {
      id: "04",
      name: "低风险咨询业务",
      status: "待配合切换（节点【待补充】）",
      isDone: false,
      scope: "不含敏信息的常规问询、催单与状态核验。",
      measure: "[[对接部门工单上线后统一切换]]，切完注销原群。",
    },
  ];

  return (
    <div id="section-tg-governance" className="report-subsection-stack">
      {/* L2.1 治理准则：源头改法减单台账 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L2.1 治理准则：能从源头改掉的不硬凑工单" />

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr>
                <th className="w-[24%]">场景案例</th>
                <th className="w-[10%]">进展</th>
                <th className="w-[28%]">原有问题</th>
                <th className="w-[38%]">源头改法与减单效果</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              <tr>
                <td className="font-semibold text-[#141413] align-top">
                  <span className="text-[#78716c] font-medium text-xs mr-1.5">01</span>体育内嵌玩非体育输光解锁
                </td>
                <td className="align-top font-semibold text-[#1b3b82] whitespace-nowrap">
                  已解决
                </td>
                <td className="text-[#57534e] align-top">
                  内嵌游戏输光未自动解锁，引发大量人工解锁申请。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "[[未新建「场馆解锁工单」]]，改由底层识别输光即时解锁，减少约 15%–20% 无效流转。"
                  )}
                </td>
              </tr>
              <tr>
                <td className="font-semibold text-[#141413] align-top">
                  <span className="text-[#78716c] font-medium text-xs mr-1.5">02</span>提款流水咨询与校准
                </td>
                <td className="align-top font-medium text-[#9a3412] whitespace-nowrap">
                  待解决
                </td>
                <td className="text-[#57534e] align-top">
                  系统流水计算不准引发咨询，客服转提工单逐笔复核。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "[[未新建「流水查询工单」]]，直接校准底层算法并清晰展示，减少约 30% 无效流转（上线节点[[【待补充】]]）。"
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* L2.2 治理分类：结构化对比表 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L2.2 线下群分类治理" />

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr>
                <th className="w-[21%]">群聊分类</th>
                <th className="w-[15%]">当前进展</th>
                <th className="w-[32%]">适用范围</th>
                <th className="w-[32%]">处置措施</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {governanceCategories.map((cat) => (
                <tr key={cat.id}>
                  <td className="font-semibold text-[#141413] align-top whitespace-nowrap">
                    <span className="text-[#78716c] font-medium text-xs mr-1.5">{cat.id}</span>
                    {cat.name}
                  </td>
                  <td
                    className={`align-top whitespace-nowrap ${
                      cat.isDone ? "font-semibold text-[#1b3b82]" : "font-medium text-[#57534e]"
                    }`}
                  >
                    {cat.status}
                  </td>
                  <td className="text-[#57534e] align-top leading-relaxed">
                    {cat.scope}
                  </td>
                  <td className="text-[#141413] align-top leading-relaxed">
                    {highlightNumbers(cat.measure)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* L2.3 高风险审核业务 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="L2.3 线上工单改造清单（11 项全量落地）"
          rightContent={<span className="tabular-nums">源头取消 3 项 · 自动解锁 1 项 · 入单审批 7 项</span>}
        />

        {/* 三路处置结构总览：开放式发丝分割条 */}
        <div className="border-t border-b border-[#e5e2da] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da] tabular-nums">
          <div className="py-4 md:pr-6 space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#57534e]">源头直接取消</span>
              <strong className="text-lg font-bold text-[#141413]">3 项</strong>
            </div>
            <div className="text-[13px] text-[#292524] leading-relaxed">
              到账核实、大额代存、代存性质改由前端/支付校验，彻底取消人工拉群二次核对。
            </div>
          </div>

          <div className="py-4 md:px-6 space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#57534e]">底层系统自动替代</span>
              <strong className="text-lg font-bold text-[#141413]">1 项</strong>
            </div>
            <div className="text-[13px] text-[#292524] leading-relaxed">
              场馆输光触发底层自动解锁，源头压降约 15%–20% 无效解锁咨询单。
            </div>
          </div>

          <div className="py-4 md:pl-6 space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#1b3b82]">高风险全量入工单</span>
              <strong className="text-lg font-bold text-[#1b3b82]">7 项</strong>
            </div>
            <div className="text-[13px] text-[#141413] leading-relaxed">
              红利、扣款、复审、上下标、备注、资料、禁用 100% 迁入工单双人/多级审批，全程留痕。
            </div>
          </div>
        </div>

        <ReportTableFrame>
          <table className="w-full text-left border-collapse report-standard-table report-standard-table--compact">
            <thead>
              <tr>
                <th className="w-[10%]">序号</th>
                <th className="w-[20%]">流程</th>
                <th className="w-[12%]">等级</th>
                <th className="w-[14%]">处理方式</th>
                <th className="w-[44%]">具体做法</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {governanceItems.map((item) => {
                const isCancelled = item.method === "已取消";
                const isHighRisk = item.riskLevel === "高风险";
                return (
                  <tr key={item.id} className={isCancelled ? "bg-[#f3f1ec]/35" : ""}>
                    <td className="font-medium text-[#78716c]">{item.id}</td>
                    <td className="font-semibold text-[#141413] whitespace-nowrap">
                      {item.name}
                    </td>
                    <td className="whitespace-nowrap">
                      <span
                        className={
                          isHighRisk
                            ? "font-semibold text-[#141413]"
                            : "font-medium text-[#57534e]"
                        }
                      >
                        {item.riskLevel}
                      </span>
                    </td>
                    <td className="whitespace-nowrap">
                      <span
                        className={
                          isCancelled
                            ? "text-[#78716c] font-medium"
                            : isHighRisk
                              ? "text-[#1b3b82] font-semibold"
                              : "text-[#141413] font-medium"
                        }
                      >
                        {item.method}
                      </span>
                    </td>
                    <td className="text-[#292524] leading-relaxed font-normal">
                      {highlightNumbers(item.actionDetails)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* L2.4 典型案例 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L2.4 典型案例：线下群明文裸露对比（asd001 跨群命中 9 条）" />

        {/* 无框编辑引语摘录 */}
        <blockquote className="bg-[#f3f1ec] px-7 py-6 space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
            <span className="font-semibold text-[#1b3b82]">
              群内历史明文摘录（群1 · 6/26 · 464 位成员均可见）
            </span>
            <span className="text-[#57534e] tabular-nums">
              跨 2025.08–2026.09 在 3 个群累计可检索 9 条
            </span>
          </div>
          <p className="text-[15px] sm:text-[16px] text-[#141413] leading-[1.82] font-display">
            “平台：1 ｜ 等级：7 ｜ 帐号：asd001 ｜ 上级：leader_001 ｜ 上标/复审：复审……多次异常游戏被处理后继续同赛事下注多局，可疑继续电竞异常投注，麻烦复审。”
          </p>
        </blockquote>

        {/* 治理前后对比表 */}
        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr>
                <th className="w-[18%]">管控维度</th>
                <th className="w-[41%]">治理前（线下群聊明文）</th>
                <th className="w-[41%]">治理后（线上工单受控）</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#141413] align-top">检索与数据隔离</td>
                <td className="text-[#57534e] align-top leading-relaxed">
                  搜任一账号（如 asd001），可跨群搜出一年多 9 条报单，明文外泄。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "关停非受控群，11 项业务 100% [[迁入风控工单]]；禁跨群检索，仅授权加密调阅。"
                  )}
                </td>
              </tr>
              <tr>
                <td className="font-semibold text-[#141413] align-top">流转与审计留痕</td>
                <td className="text-[#57534e] align-top leading-relaxed">
                  群内私下催单，无标准化权限与留痕，易生人情单漏洞。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "催单、上标与复审嵌入工单，实行[[分级权限与不可篡改日志]]。"
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

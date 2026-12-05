import React from "react";
import { highlightNumbers, SummaryBox } from "./utils";
import {
  ReportStepPipeline,
  ReportSubsectionHeader,
  ReportTableFrame,
} from "../../ReportSections";

interface GovernanceItem {
  id: string;
  name: string;
  riskLevel: "高风险" | "低风险";
  status: "已处理" | "待排期" | "持续中";
  method: "系统替代" | "脱敏简化" | "已取消";
  actionDetails: string;
}

export const TgGovernanceSection: React.FC = () => {
  const governanceItems: GovernanceItem[] = [
    {
      id: "01",
      name: "到账核实流程",
      riskLevel: "低风险",
      status: "已处理",
      method: "已取消",
      actionDetails: "入款真实性与到账状态由[[支付系统自动校验]]，取消风控人工找财务二次核实。",
    },
    {
      id: "02",
      name: "大额代存核实",
      riskLevel: "低风险",
      status: "已处理",
      method: "已取消",
      actionDetails: "代理大额代存真实性在[[前置入款与代理端核验]]，取消风控线下人工核实。",
    },
    {
      id: "03",
      name: "代存性质核实",
      riskLevel: "低风险",
      status: "已处理",
      method: "已取消",
      actionDetails: "统一代理额度代存与系统存款判定标准，[[取消人工拉群核实]]冗余环节。",
    },
    {
      id: "04",
      name: "红利审核流程",
      riskLevel: "高风险",
      status: "已处理",
      method: "系统替代",
      actionDetails: "关停线下红利审核，全部迁移至[[后台工单]]，名单与额度采用系统+人工校验。",
    },
    {
      id: "05",
      name: "审核扣款流程",
      riskLevel: "高风险",
      status: "已处理",
      method: "系统替代",
      actionDetails: "风控判定与扣款动作由[[系统接口自动触发]]，禁止群内人工报单。",
    },
    {
      id: "06",
      name: "审核复审流程",
      riskLevel: "高风险",
      status: "已处理",
      method: "系统替代",
      actionDetails: "核心出款决策嵌入[[后台复审流]]，群内无敏感数据流转，100% [[审计留痕]]。",
    },
    {
      id: "07",
      name: "上标下标流程",
      riskLevel: "高风险",
      status: "已处理",
      method: "系统替代",
      actionDetails: "会员上下标对接转为[[后台工单审批]]，系统自动同步生效。",
    },
    {
      id: "08",
      name: "备注审核流程",
      riskLevel: "高风险",
      status: "已处理",
      method: "系统替代",
      actionDetails: "系统自动识别高风险标签并在界面[[高亮提示]]，减少人工漏看漏判。",
    },
    {
      id: "09",
      name: "资料审核流程",
      riskLevel: "高风险",
      status: "已处理",
      method: "系统替代",
      actionDetails: "实行多节点[[双人复核交叉核验]]，实名证件及隐私资料由 2~3 人协同审批。",
    },
    {
      id: "10",
      name: "会员禁用流程",
      riskLevel: "高风险",
      status: "已处理",
      method: "系统替代",
      actionDetails: "高风险账号封禁与限制接入[[后台多人审批流]]，防止单人随意封号。",
    },
    {
      id: "11",
      name: "场馆解锁流程",
      riskLevel: "低风险",
      status: "已处理",
      method: "系统替代",
      actionDetails: "场馆内嵌游戏输光上线[[系统自动解锁机制]]，减少风控约 15%~20% 无效咨询。",
    },
  ];

  const governanceCategories = [
    {
      id: "01",
      name: "非必要群聊排查",
      status: "100% 已清零",
      isDone: true,
      scope: "排查无实际业务支撑、项目已结束、职责重叠或系统可替代的对接群。",
      measure: "[[关闭冗余线下对接群 20+]]，消除无留痕操作渠道与风险敞口。",
    },
    {
      id: "02",
      name: "日常沟通讨论群",
      status: "100% 已收紧",
      isDone: true,
      scope: "仅保留核心业务对接人，管控名单与权限，仅限事务同步与日常讨论。",
      measure: "限制进出权限，[[禁止流转风控单据]]，避免无痕业务操作。",
    },
    {
      id: "03",
      name: "高风险审核业务",
      status: "100% 已收口",
      isDone: true,
      scope: "涉及上标、备注、复审、扣款、禁用、红利、资料等核心敏感审核操作。",
      measure: "[[迁移至后台系统工单与标准 API]]，全流程留痕且实行复核。",
    },
    {
      id: "04",
      name: "低风险咨询业务",
      status: "待协同切换",
      isDone: false,
      scope: "不含敏感数据的常规问询、催促与答疑等轻量状态核验。",
      measure: "[[协同对接部门工单就绪后统一切换]]，完成迁移后全部注销。",
    },
  ];

  const evidenceRows = [
    {
      groupDate: "群1（当前摘录） · 6/26",
      timestamp: "2026-06-26 14:02",
      senderScope: "发送人：A001 · 464 位成员可见",
      detail:
        "平台：1 ｜ 等级：7 ｜ 帐号：asd001 ｜ 上级：leader_001 ｜ 上标/复审：复审。问题描述：user_test 4 有记录异常游戏 同下注；该会员多次异常游戏被处理后 今天继续同赛事下注多局，可疑继续电竞异常投注，麻烦复审。",
      highlight: true,
    },
    {
      groupDate: "群2 · 9/6",
      timestamp: "历史报单记录",
      senderScope: "群内成员均可见",
      detail: "平台: 1 帐号: asd001 ...（跨群历史明文报单记录）",
      highlight: false,
    },
    {
      groupDate: "群1 · 8/24",
      timestamp: "历史报单记录",
      senderScope: "群内成员均可见",
      detail: "平台: 1 帐号: asd001 ...（跨群历史明文报单记录）",
      highlight: false,
    },
    {
      groupDate: "群3 · 4/13",
      timestamp: "历史报单记录",
      senderScope: "群内成员均可见",
      detail: "平台: 4 帐号: asd001 ...（跨群累计可检索 9 条历史明文记录）",
      highlight: false,
    },
  ];

  return (
    <div id="section-tg-governance" className="report-subsection-stack">
      {/* L2.1 治理准则 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L2.1 治理准则" />

        <SummaryBox
          variant="module"
          lead={highlightNumbers(
            "[[源头治理优先（避免为建单而建单）]]：凡业务前端或底层系统可直接解决的问题一律从源头消除，不额外包装无效工单。"
          )}
        >
          {highlightNumbers(
            "推进线下流程向系统工单收口过程中，防止无效建单；确需人工处理的诉求实行[[线上工单直连办理]]，减少中间转接环节。"
          )}
        </SummaryBox>

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
                <th className="py-3 px-3.5 w-[24%]">典型案例</th>
                <th className="py-3 px-3.5 w-[10%] text-center">状态</th>
                <th className="py-3 px-3.5 w-[31%]">原有痛点</th>
                <th className="py-3 px-3.5 w-[35%]">源头治理举措与减流成效</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-sm sm:text-base tabular-nums">
              <tr>
                <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                  案例 1：体育内嵌玩非体育输光解锁
                </td>
                <td className="py-3.5 px-3.5 text-center font-semibold text-[#1e40af] align-top">
                  已解决
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  内嵌游戏输光未自动解锁，导致频繁咨询与人工介入申请解锁。
                </td>
                <td className="py-3.5 px-3.5 text-slate-800 leading-relaxed align-top">
                  {highlightNumbers(
                    "[[并非为此新建「场馆解锁工单」]]，而是由底层系统自动识别输光状态并即时解锁，减少风控约 15%~20% 无效流转。"
                  )}
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                  案例 2：提款流水咨询与校准
                </td>
                <td className="py-3.5 px-3.5 text-center font-medium text-slate-600 align-top">
                  待解决
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  系统流水计算不准引发频繁咨询，客服转提工单交由人工逐笔复核。
                </td>
                <td className="py-3.5 px-3.5 text-slate-800 leading-relaxed align-top">
                  {highlightNumbers(
                    "[[并非为此新建「流水查询工单」]]，而是校准底层流水计算规则并清晰展示，减少风控约 30% 无效流转。"
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* L2.2 治理分类 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L2.2 治理分类" />

        <SummaryBox
          variant="module"
          lead={highlightNumbers(
            "对离线工作对接实施[[四级分类处置]]：非必要群聊 100% 清零、日常群收紧权限、高风险业务 100% 收口工单、低风险咨询待协同切换。"
          )}
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
                <th className="py-3 px-3.5 w-[22%]">治理分类</th>
                <th className="py-3 px-3.5 w-[14%] text-center">当前状态</th>
                <th className="py-3 px-3.5 w-[32%]">排查范围</th>
                <th className="py-3 px-3.5 w-[32%]">处置策略与成效</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-sm sm:text-base tabular-nums">
              {governanceCategories.map((cat) => (
                <tr key={cat.id}>
                  <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                    <span className="text-[#1e40af] mr-1.5">{cat.id}</span>
                    {cat.name}
                  </td>
                  <td
                    className={`py-3.5 px-3.5 text-center align-top whitespace-nowrap ${
                      cat.isDone ? "font-semibold text-[#1e40af]" : "font-medium text-slate-600"
                    }`}
                  >
                    {cat.status}
                  </td>
                  <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                    {cat.scope}
                  </td>
                  <td className="py-3.5 px-3.5 text-slate-800 leading-relaxed align-top">
                    {highlightNumbers(cat.measure)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* L2.3 典型案例 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="L2.3 典型案例"
          rightContent={<span>检索关键词：asd001（跨群命中 9 条）</span>}
        />

        <SummaryBox
          variant="module"
          lead={highlightNumbers(
            "线下群聊存在跨群明文裸露（同一账号跨 1 年命中 9 条）与无留痕流转隐患；迁入风控工单后实现[[脱敏隔离与 100% 审计存证]]。"
          )}
        />

        {/* 证据留样：跨群历史明文检索实录 */}
        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px] tabular-nums">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold">
                <th className="w-[22%]">群聊 / 日期</th>
                <th className="w-[24%]">发送人 / 成员可见范围</th>
                <th className="w-[54%]">明文检索摘录与报单详情（关键词：asd001）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {evidenceRows.map((row, idx) => (
                <tr key={idx} className={row.highlight ? "bg-slate-50/70" : ""}>
                  <td className="align-top">
                    <div className="font-semibold text-slate-950">{row.groupDate}</div>
                    <div className="text-sm text-slate-600 mt-0.5">{row.timestamp}</div>
                  </td>
                  <td className="text-slate-700 align-top">{row.senderScope}</td>
                  <td className="text-slate-800 leading-relaxed align-top">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>

        {/* 治理前后风险对比 */}
        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
                <th className="py-3 px-3.5 w-[18%]">对比维度</th>
                <th className="py-3 px-3.5 w-[41%]">线下群聊明文操作（治理前 · 隐患暴露）</th>
                <th className="py-3 px-3.5 w-[41%]">风控工单系统流转（治理后 · 线上受控）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-sm sm:text-base tabular-nums">
              <tr>
                <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                  检索与数据隔离
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  在通讯工具中全局搜索任一会员账号（如 asd001），直接搜出跨度从 2025 年 8 月到 2026 年 9 月长达一年多的 9 条历史报单记录，跨群暴露无任何隔离。
                </td>
                <td className="py-3.5 px-3.5 text-slate-800 leading-relaxed align-top">
                  {highlightNumbers(
                    "关闭线下非受控报单群，11 项业务 100% [[迁入风控工单流转]]；限制跨群检索，仅限授权在册角色按需加密调阅，数据不落本地。"
                  )}
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                  流转与审计留痕
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  群内口头私下催单报单，缺乏标准化系统工单流转与权限管控，易产生人情单与操作隐患。
                </td>
                <td className="py-3.5 px-3.5 text-slate-800 leading-relaxed align-top">
                  {highlightNumbers(
                    "催单、上标与复审流程嵌入工单流转，实行[[分级权限与不可篡改的系统日志审计]]，避免人情单与口头操作漏洞。"
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* L2.4 高风险审核业务 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L2.4 高风险审核业务" />

        <SummaryBox
          variant="module"
          lead="以提款为发起点，推动审核、复审、KYC、扣款、禁用 [[11 项高风险流转]]切换至风控工单，实现[[敏感数据隔离与 100% 审计留痕]]。"
        />

        <ReportStepPipeline
          columns={6}
          steps={[
            { index: 1, title: "提款", subtitle: "业务发起点", status: "触发源", statusType: "neutral" },
            { index: 2, title: "审核", subtitle: "工单", status: "改造完成", statusType: "success" },
            { index: 3, title: "复审", subtitle: "工单", status: "改造完成", statusType: "success" },
            { index: 4, title: "KYC", subtitle: "工单", status: "改造完成", statusType: "success" },
            { index: 5, title: "扣款", subtitle: "工单", status: "改造完成", statusType: "success" },
            { index: 6, title: "禁用", subtitle: "多级审批", status: "改造完成", statusType: "success" },
          ]}
        />

        <ReportTableFrame>
          <table className="w-full text-left border-collapse report-standard-table">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-[15px]">
                <th className="py-3 px-3.5 w-16 text-center">序号</th>
                <th className="py-3 px-3.5 w-40">流程</th>
                <th className="py-3 px-3.5 w-24 text-center">等级</th>
                <th className="py-3 px-3.5 w-28 text-center">治理模式</th>
                <th className="py-3 px-3.5">治理动作</th>
                <th className="py-3 px-3.5 w-24 text-right">当前状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 tabular-nums text-sm sm:text-base">
              {governanceItems.map((item) => {
                const isCompleted = item.status === "已处理";
                return (
                  <tr key={item.id}>
                    <td className="py-3.5 px-3.5 text-center text-sm font-semibold text-[#1e40af]">
                      {item.id}
                    </td>
                    <td className="py-3.5 px-3.5 font-semibold text-slate-950 whitespace-nowrap">
                      {item.name}
                    </td>
                    <td className="py-3.5 px-3.5 text-center whitespace-nowrap">
                      <span
                        className={`text-sm ${
                          item.riskLevel === "高风险"
                            ? "font-semibold text-slate-950"
                            : "font-medium text-slate-600"
                        }`}
                      >
                        {item.riskLevel}
                      </span>
                    </td>
                    <td className="py-3.5 px-3.5 text-center whitespace-nowrap">
                      <span className="text-sm text-slate-700 font-medium">
                        {item.method}
                      </span>
                    </td>
                    <td className="py-3.5 px-3.5 text-slate-800 leading-relaxed text-sm sm:text-base font-normal">
                      {highlightNumbers(item.actionDetails)}
                    </td>
                    <td className="py-3.5 px-3.5 text-right whitespace-nowrap">
                      <span
                        className={`text-sm ${
                          isCompleted
                            ? "font-semibold text-[#1e40af]"
                            : "font-medium text-slate-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

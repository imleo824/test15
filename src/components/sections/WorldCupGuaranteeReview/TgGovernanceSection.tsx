import React from "react";
import { highlightNumbers } from "./utils";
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
      actionDetails: "代理大额代存真伪改在[[入款前和代理端核验]]，取消风控线下人工核实。",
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
      actionDetails: "出款复审全部放进[[后台复审流程]]，群里不再传敏感数据，100% [[留痕可查]]。",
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
      actionDetails: "多个节点[[双人交叉核验]]，实名证件和隐私资料需 2~3 人共同审批。",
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
      actionDetails: "场馆内嵌游戏输光上线[[系统自动解锁]]，减少风控约 15%~20% 无效咨询。",
    },
  ];

  const governanceCategories = [
    {
      id: "01",
      name: "非必要群聊排查",
      status: "100% 已清零",
      isDone: true,
      scope: "排查无实际业务支撑、项目已结束、职责重叠或系统可替代的对接群。",
      measure: "[[关闭多余的线下对接群 20+]]，堵住无记录操作的口子。",
    },
    {
      id: "02",
      name: "日常沟通讨论群",
      status: "100% 已收紧",
      isDone: true,
      scope: "仅保留核心业务对接人，管好进出权限，只做日常沟通，不办风控业务。",
      measure: "限制进出权限，[[禁止在群里流转风控单据]]，避免无痕操作。",
    },
    {
      id: "03",
      name: "高风险审核业务",
      status: "100% 已转入工单",
      isDone: true,
      scope: "涉及上标、备注、复审、扣款、禁用、红利、资料等高敏感审核操作。",
      measure: "[[全部迁进后台工单和标准接口]]，全程留痕并走双人复核。",
    },
    {
      id: "04",
      name: "低风险咨询业务",
      status: "待配合切换",
      isDone: false,
      scope: "不含敏感数据的常规问询、催促与答疑等简单状态核验。",
      measure: "[[等对接部门工单上线后统一切换]]，切完后把群全注销。",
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
                <th className="w-[10%] text-center">进展</th>
                <th className="w-[28%]">原有痛点</th>
                <th className="w-[38%]">源头改法与减单效果</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2da] tabular-nums">
              <tr>
                <td className="font-semibold text-[#141413] align-top">
                  <span className="text-[#1b3b82] mr-1.5">01</span>体育内嵌玩非体育输光解锁
                </td>
                <td className="text-center align-top font-semibold text-[#1b3b82] whitespace-nowrap">
                  已解决
                </td>
                <td className="text-[#57534e] align-top">
                  内嵌游戏输光未自动解锁，频繁引发咨询与人工解锁申请。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "[[未新建「场馆解锁工单」]]，由底层自动识别输光状态并即时解锁，减少约 15%~20% 无效流转。"
                  )}
                </td>
              </tr>
              <tr>
                <td className="font-semibold text-[#141413] align-top">
                  <span className="text-[#1b3b82] mr-1.5">02</span>提款流水咨询与校准
                </td>
                <td className="text-center align-top font-medium text-[#57534e] whitespace-nowrap">
                  待解决
                </td>
                <td className="text-[#57534e] align-top">
                  系统流水计算不准引发咨询，客服转提工单由人工逐笔复核。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "[[未新建「流水查询工单」]]，直接校准底层计算规则并清晰展示，减少约 30% 无效流转。"
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* L2.2 治理分类：4 行开放式编目清单 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L2.2 线下群分类治理" />

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#e5e2da]">
          {governanceCategories.map((cat) => (
            <div
              key={cat.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-y-2 lg:gap-x-8 py-4 items-baseline"
            >
              <div className="lg:col-span-3 flex items-baseline justify-between lg:block gap-3">
                <div className="text-base font-semibold text-[#141413] tabular-nums">
                  <span className="text-[#1b3b82] mr-2">{cat.id}</span>
                  {cat.name}
                </div>
                <div
                  className={`text-sm mt-0.5 ${
                    cat.isDone ? "font-semibold text-[#1b3b82]" : "font-medium text-[#57534e]"
                  }`}
                >
                  {cat.status}
                </div>
              </div>
              <p className="lg:col-span-4 text-sm text-[#57534e] leading-relaxed">
                {cat.scope}
              </p>
              <p className="lg:col-span-5 text-sm sm:text-base text-[#292524] leading-relaxed">
                {highlightNumbers(cat.measure)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* L2.3 典型案例 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L2.3 典型案例：线下群明文裸露对比（asd001 跨群命中 9 条）" />

        {/* 编辑式边线引语摘录 */}
        <blockquote className="border-l-2 border-[#1b3b82] pl-5 py-1 space-y-1.5 max-w-[82ch]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <span className="font-semibold text-[#141413]">
              群内历史明文摘录（群1 · 6/26 · 464 位成员均可见）
            </span>
            <span className="text-[#57534e] tabular-nums">
              跨 2025.08–2026.09 在 3 个群累计可检索 9 条
            </span>
          </div>
          <p className="text-sm sm:text-[15.5px] text-[#292524] leading-relaxed font-display">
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
            <tbody className="divide-y divide-[#e5e2da]">
              <tr>
                <td className="font-semibold text-[#141413] align-top">检索与数据隔离</td>
                <td className="text-[#57534e] align-top leading-relaxed">
                  通讯工具全局搜任一账号（如 asd001），直接搜出跨度一年多的 9 条历史报单记录，跨群暴露无隔离。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "关停非受控报单群，11 项业务 100% [[迁入风控工单流转]]；限制跨群检索，仅授权角色按需加密调阅。"
                  )}
                </td>
              </tr>
              <tr>
                <td className="font-semibold text-[#141413] align-top">流转与审计留痕</td>
                <td className="text-[#57534e] align-top leading-relaxed">
                  群内口头私下催单报单，缺乏标准化流转与权限管控，易产生人情单与操作隐患。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "催单、上标与复审嵌入工单流转，实行[[分级权限与不可篡改系统日志审计]]，消除人情单漏洞。"
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* L2.4 高风险审核业务 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L2.4 线上工单改造清单（11 项全量落地）" />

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
              <tr>
                <th className="py-3 px-3.5 w-16 text-center">序号</th>
                <th className="py-3 px-3.5 w-40">流程</th>
                <th className="py-3 px-3.5 w-24 text-center">等级</th>
                <th className="py-3 px-3.5 w-28 text-center">处理方式</th>
                <th className="py-3 px-3.5">具体做法</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2da] tabular-nums text-sm sm:text-base">
              {governanceItems.map((item) => (
                <tr key={item.id}>
                  <td className="py-3.5 px-3.5 text-center text-sm font-semibold text-[#1b3b82]">
                    {item.id}
                  </td>
                  <td className="py-3.5 px-3.5 font-semibold text-[#141413] whitespace-nowrap">
                    {item.name}
                  </td>
                  <td className="py-3.5 px-3.5 text-center whitespace-nowrap">
                    <span
                      className={`text-sm ${
                        item.riskLevel === "高风险"
                          ? "font-semibold text-[#141413]"
                          : "font-medium text-[#57534e]"
                      }`}
                    >
                      {item.riskLevel}
                    </span>
                  </td>
                  <td className="py-3.5 px-3.5 text-center whitespace-nowrap">
                    <span className="text-sm text-[#57534e] font-medium">
                      {item.method}
                    </span>
                  </td>
                  <td className="py-3.5 px-3.5 text-[#292524] leading-relaxed text-sm sm:text-base font-normal">
                    {highlightNumbers(item.actionDetails)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

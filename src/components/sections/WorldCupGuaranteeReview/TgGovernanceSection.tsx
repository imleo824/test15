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
      actionDetails: "入款由[[支付系统自动核对]]，取消风控找财务二次确认。",
    },
    {
      id: "02",
      name: "大额代存核实",
      riskLevel: "低风险",
      method: "已取消",
      actionDetails: "代存真伪改在[[入款前与代理端核对]]，取消拉群确认。",
    },
    {
      id: "03",
      name: "代存性质核实",
      riskLevel: "低风险",
      method: "已取消",
      actionDetails: "统一代理端与系统的存款口径，[[不再拉群核实]]。",
    },
    {
      id: "04",
      name: "红利审核流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "停掉线下群核对红利，全部转入[[后台工单]]处理。",
    },
    {
      id: "05",
      name: "审核扣款流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "扣款由[[系统接口自动执行]]，禁止在群里发单扣款。",
    },
    {
      id: "06",
      name: "审核复审流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "出款复审全部走[[后台复审工单]]，100% [[留档可查]]。",
    },
    {
      id: "07",
      name: "上标下标流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "上标、下标改走[[后台工单审批]]，通过后系统自动打标。",
    },
    {
      id: "08",
      name: "备注审核流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "自动识别高风险备注并[[标红提醒]]，防止漏看。",
    },
    {
      id: "09",
      name: "资料审核流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "关键节点[[双人交叉复核]]，涉及实名和隐私资料需 2–3 人审批。",
    },
    {
      id: "10",
      name: "会员禁用流程",
      riskLevel: "高风险",
      method: "系统替代",
      actionDetails: "封号禁用必须走[[后台多人审批]]，防止单人私下操作。",
    },
    {
      id: "11",
      name: "场馆解锁流程",
      riskLevel: "低风险",
      method: "系统替代",
      actionDetails: "内嵌游戏输光后[[系统自动解锁]]，减掉约 15%–20% 无效咨询。",
    },
  ];

  const governanceCategories = [
    {
      id: "01",
      name: "非必要群聊排查",
      status: "100% 已清零",
      isDone: true,
      scope: "没有业务支撑、已完结、职责重复或系统能替代的群。",
      measure: "[[关停多余对接群 20+ 个]]，堵住私下操作和无痕报单。",
    },
    {
      id: "02",
      name: "日常沟通讨论群",
      status: "100% 已收紧",
      isDone: true,
      scope: "只留核心对接人并严控进出，只做沟通、不办具体业务。",
      measure: "收紧进群与发言权限，[[严禁在群里发风控单据]]。",
    },
    {
      id: "03",
      name: "高风险审核业务",
      status: "100% 已转入工单",
      isDone: true,
      scope: "上标、备注、复审、扣款、禁用、红利、资料等高敏业务。",
      measure: "[[全部转入后台工单和系统接口]]，双人复核、全程留痕。",
    },
    {
      id: "04",
      name: "低风险咨询业务",
      status: "待配合切换（节点【待补充】）",
      isDone: false,
      scope: "不含敏感信息的常规问询、催单和进度核对。",
      measure: "[[等对接部门工单上线后统一切走]]，切完立刻注销原群。",
    },
  ];

  return (
    <div id="section-tg-governance" className="report-subsection-stack">
      {/* L2.1 治理准则：源头改法减单台账 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="L2.1 治理原则：能从源头修掉的就不建新工单" />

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
                  内嵌游戏输光后没自动解锁，导致大量人工申请解锁。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "[[没有新建「解锁工单」]]，直接让系统识别输光后自动解锁，减掉约 15%–20% 无效单。"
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
                  系统算错流水引来大量咨询，客服只能发工单让人逐笔核对。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "[[没有新建「查流水工单」]]，直接修准流水计算口径并在前端写清楚，预计减掉约 30% 无效单（上线时间[[【待补充】]]）。"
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
          title="L2.3 线上工单改造清单（11 项全部落地）"
        />

        <div className="report-thesis-rule">
          {highlightNumbers(
            "11 项线下流程全部清理完毕：[[3 项]]由支付核对替代并取消，[[1 项]]改为输光自动解锁（减咨询 15%–20%），其余 [[7 项高敏业务]] 100% 转入后台工单双人/多人审批。"
          )}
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
          <div className="text-[13px] font-semibold text-[#1b3b82]">
            群内历史明文摘录（群1 · 6/26 · 464 位成员均可见）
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
                <td className="font-semibold text-[#141413] align-top">检索与权限隔离</td>
                <td className="text-[#57534e] align-top leading-relaxed">
                  在群里搜一个账号（如 asd001），能跨群翻出一年多 9 条明文报单。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "关停多余群聊，11 项业务 100% [[转入风控工单]]；禁止跨群检索，只给有权限的人加密查看。"
                  )}
                </td>
              </tr>
              <tr>
                <td className="font-semibold text-[#141413] align-top">审批与操作日志</td>
                <td className="text-[#57534e] align-top leading-relaxed">
                  群里私下催单，没有权限限制也没有记录，容易出人情单。
                </td>
                <td className="text-[#292524] align-top leading-relaxed">
                  {highlightNumbers(
                    "催单、上标和复审全部走工单，[[按权限分级审批，操作日志不能修改]]。"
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

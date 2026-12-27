import React from "react";
import { highlightNumbers, L2_GOVERNANCE_NODES } from "./utils";
import { SECURITY_METRICS } from "./reportMetrics";
import {
  ReportSubsectionHeader,
  SectionTrail,
} from "../../ReportSections";

interface GovernedWorkflowItem {
  id: string;
  riskType: "高风险" | "低风险";
  name: string;
  method: "转后台工单留痕" | "核对替代并取消" | "系统自动解锁";
  action: string;
}

const governanceCategories = [
  {
    id: "01",
    name: "非必要群聊",
    status: "已关停",
    isDone: true,
    measure: `关闭无业务需求或系统可替代群聊 [[${SECURITY_METRICS.l2RedundantGroups}]]，减少私下无痕报单。`,
  },
  {
    id: "02",
    name: "日常讨论群",
    status: "已收紧",
    isDone: true,
    measure: "控制进群和发言权限，仅作日常沟通，[[禁止在群内发送风控单据]]。",
  },
  {
    id: "03",
    name: "高敏审核群",
    status: "已转工单",
    isDone: true,
    measure: "红利、扣款、复审、上标、备注、资料及禁用等高敏业务[[全部转入后台工单]]。",
  },
  {
    id: "04",
    name: "低敏咨询群",
    status: "待配合切换",
    isDone: false,
    measure: "不含敏感信息的催单核对，[[待对接方工单上线后迁出并关群]]（排期 [[27 Q1]]）。",
  },
];

const sourceFixes = [
  {
    id: "01",
    title: "体育内嵌玩非体育输光解锁",
    status: "已解决",
    isDone: true,
    problem: "[[输光后未自动解锁]]，产生大量人工解锁申请。",
    fix: "[[系统识别输光后自动解锁]]，压降约 [[15%–20%]] 无效单。",
  },
  {
    id: "02",
    title: "提款流水咨询与校准",
    status: "待解决",
    isDone: false,
    problem: "[[流水口径存在差异]]，引发大量客服咨询与核对。",
    fix: "[[校准口径并在前端展示]]，预计压降约 [[30%]] 无效单（27 Q1）。",
  },
];

const governedWorkflowItems: GovernedWorkflowItem[] = [
  { id: "01", riskType: "高风险", name: "红利审核", method: "转后台工单留痕", action: "关停线下核对红利，[[全部转入后台工单处理]]。" },
  { id: "02", riskType: "高风险", name: "审核扣款", method: "转后台工单留痕", action: "扣款由[[系统接口自动执行]]，禁止于群内下发扣款指令。" },
  { id: "03", riskType: "高风险", name: "审核复审", method: "转后台工单留痕", action: "出款复审全部走[[后台复审工单]]，100% 留档可查。" },
  { id: "04", riskType: "高风险", name: "上标下标", method: "转后台工单留痕", action: "上标、下标转入[[后台工单审批]]，通过后系统自动打标。" },
  { id: "05", riskType: "高风险", name: "备注审核", method: "转后台工单留痕", action: "转入后台工单并自动识别[[高风险备注标红]]提醒，防止漏看。" },
  { id: "06", riskType: "高风险", name: "资料审核", method: "转后台工单留痕", action: "实名及隐私资料转入[[后台工单分级审批]]，全程留痕。" },
  { id: "07", riskType: "高风险", name: "会员禁用", method: "转后台工单留痕", action: "封号禁用必须走[[后台工单审批]]，防止单人私下操作。" },
  { id: "08", riskType: "低风险", name: "到账核实", method: "核对替代并取消", action: "入款由[[支付系统自动核对]]，取消风控与财务跨岗二次确认。" },
  { id: "09", riskType: "低风险", name: "大额代存核实", method: "核对替代并取消", action: "代存真伪改在[[入款前与代理端核对]]，取消拉群确认。" },
  { id: "10", riskType: "低风险", name: "代存性质核实", method: "核对替代并取消", action: "[[统一代理端与系统的存款口径]]，不再拉群核实。" },
  { id: "11", riskType: "低风险", name: "场馆解锁", method: "系统自动解锁", action: "内嵌游戏输光后[[系统自动解锁]]，取消线下渠道申请解锁。" },
];

export const TgGovernanceSection: React.FC = () => {
  return (
    <div id="section-tg-governance" className="report-subsection-stack">
      {/* L2.1 群聊分类清理与源头减单 */}
      <div id="section-l2.1" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="L2.1 线下群分类清理与源头减单"
          rightContent={<SectionTrail nodes={L2_GOVERNANCE_NODES} currentIndex={0} />}
        />

        <div className="space-y-7">
          {/* 上：线下群分类处置（标题落于纸面，与下方源头减单视觉统一） */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[16px] font-bold text-[#141413]">
                线下群分类处置
              </span>
              <span className="text-[13.5px] text-[#52504c] tabular-nums">
                3 类已完成 · 1 类待配合切换
              </span>
            </div>
            <div className="bg-[#fcfcfb] border-t border-t-[#141413] border-b border-[#d6d3cc] divide-y divide-[#eeebe4]">
              {governanceCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-[148px_124px_minmax(0,1fr)] gap-1.5 sm:gap-4 items-baseline text-[14.5px]"
                >
                  <span className="font-semibold text-[#141413] whitespace-nowrap">
                    <span className="text-[#66635e] font-semibold text-[13px] mr-1.5 tabular-nums">
                      {cat.id}
                    </span>
                    {cat.name}
                  </span>
                  <span
                    className={`font-semibold whitespace-nowrap ${
                      cat.isDone ? "text-[#1a365d]" : "text-[#52504c]"
                    }`}
                  >
                    {cat.status}
                  </span>
                  <span className="text-[#262523] leading-[1.64]">
                    {highlightNumbers(cat.measure)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 下：从源头减少单量（等高双栏对照） */}
          <div className="space-y-3">
            <div className="text-[16px] font-bold text-[#141413]">
              从源头减少单量，避免新增冗余工单
            </div>
            <div className="bg-transparent border-t border-t-[#141413] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1] items-stretch">
              {sourceFixes.map((item) => (
                <div
                  key={item.id}
                  className="py-5 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col gap-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[15.5px] font-bold text-[#141413]">
                      <span className="text-[#66635e] font-semibold text-[13px] mr-1.5 tabular-nums">
                        {item.id}
                      </span>
                      {item.title}
                    </span>
                    <span
                      className={`text-[13.5px] font-semibold shrink-0 ${
                        item.isDone ? "text-[#1a365d]" : "text-[#52504c]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[14.5px] text-[#52504c] leading-[1.68]">
                    <strong className="text-[#141413] font-bold">问题：</strong>
                    {highlightNumbers(item.problem)}
                  </p>
                  <p className="text-[14.5px] text-[#141413] leading-[1.68] tabular-nums">
                    <strong className="text-[#1a365d] font-bold">方案：</strong>
                    {highlightNumbers(item.fix)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* L2.2 高频业务线上工单改造清单 */}
      <div id="section-l2.2" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="L2.2 线下流程改造清单"
          rightContent={<SectionTrail nodes={L2_GOVERNANCE_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
            {highlightNumbers(
              `原依赖外部群的 ${SECURITY_METRICS.l2TotalWorkflows} 项线下流程已全部治理到位：[[${SECURITY_METRICS.l2CancelCount} 项]]由系统或前置核对替代并取消，[[${SECURITY_METRICS.l2AutoUnlockCount} 项]]改为系统自动解锁，其余 [[${SECURITY_METRICS.l2TicketCount} 项高敏业务]]全部转入后台工单留痕审批。`
            )}
          </p>
        </div>

        {/* 11 项治理结构比例条 */}
        <div className="space-y-2 tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 text-[13.5px]">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <span className="inline-flex items-baseline gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#1a365d] inline-block shrink-0 translate-y-[1px]" aria-hidden="true" />
                <strong className="text-[#1a365d] font-bold">{SECURITY_METRICS.l2TicketCount} 项</strong>
                <span className="text-[#141413] font-medium">高风险转后台工单</span>
              </span>
              <span className="inline-flex items-baseline gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#8a857d] inline-block shrink-0 translate-y-[1px]" aria-hidden="true" />
                <strong className="text-[#141413] font-bold">{SECURITY_METRICS.l2CancelCount} 项</strong>
                <span className="text-[#52504c]">低风险核对后取消</span>
              </span>
              <span className="inline-flex items-baseline gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#52504c] inline-block shrink-0 translate-y-[1px]" aria-hidden="true" />
                <strong className="text-[#141413] font-bold">{SECURITY_METRICS.l2AutoUnlockCount} 项</strong>
                <span className="text-[#52504c]">低风险系统自动解锁</span>
              </span>
            </div>
            <span className="text-[12.5px] font-medium text-[#52504c]">
              共 {SECURITY_METRICS.l2TotalWorkflows} 项 · 已全部治理
            </span>
          </div>

          <div className="w-full h-2 flex overflow-hidden bg-[#eeebe4]" aria-hidden="true">
            <div className="bg-[#1a365d]" style={{ width: "63.64%" }} />
            <div className="bg-[#8a857d]" style={{ width: "27.27%" }} />
            <div className="bg-[#52504c]" style={{ width: "9.09%" }} />
          </div>
        </div>

        {/* 统一 11 项线下流程改造台账（单表结构，含高/低风险类型列） */}
        <div className="overflow-x-auto border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] tabular-nums">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#141413] bg-transparent text-[13px] font-semibold text-[#141413] tracking-[0.03em]">
                <th className="py-2.5 pl-0 pr-3 w-[52px] whitespace-nowrap">序号</th>
                <th className="py-2.5 px-3 w-[76px] whitespace-nowrap">类型</th>
                <th className="py-2.5 px-3 w-[124px] whitespace-nowrap">业务流程</th>
                <th className="py-2.5 px-3 w-[136px] whitespace-nowrap">治理方式</th>
                <th className="py-2.5 pl-3 pr-0">具体措施</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eeebe4]">
              {governedWorkflowItems.map((item, idx) => {
                const isHighRisk = item.riskType === "高风险";
                const isGroupBoundary = idx === 7;
                return (
                  <tr
                    key={item.id}
                    className={isGroupBoundary ? "border-t border-t-[#d6d3cc]" : undefined}
                  >
                    <td
                      className={`py-3 pl-0 pr-3 text-[12.5px] font-semibold align-baseline whitespace-nowrap ${
                        isHighRisk ? "text-[#1a365d]" : "text-[#66635e]"
                      }`}
                    >
                      {item.id}
                    </td>
                    <td
                      className={`py-3 px-3 text-[13px] align-baseline whitespace-nowrap ${
                        isHighRisk ? "font-bold text-[#1a365d]" : "font-medium text-[#52504c]"
                      }`}
                    >
                      {item.riskType}
                    </td>
                    <td className="py-3 px-3 text-[14.5px] font-semibold text-[#141413] align-baseline whitespace-nowrap">
                      {item.name}
                    </td>
                    <td
                      className={`py-3 px-3 text-[13.5px] align-baseline whitespace-nowrap ${
                        isHighRisk ? "font-semibold text-[#141413]" : "font-medium text-[#52504c]"
                      }`}
                    >
                      {item.method}
                    </td>
                    <td
                      className={`py-3 pl-3 pr-0 text-[14px] leading-[1.6] align-baseline ${
                        isHighRisk ? "text-[#262523]" : "text-[#52504c]"
                      }`}
                    >
                      {highlightNumbers(item.action)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { highlightNumbers, L2_GOVERNANCE_NODES } from "./utils";
import {
  ReportSubsectionHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";

interface GovernanceItem {
  id: string;
  name: string;
  riskLevel: "高风险" | "低风险";
  method: "系统替代" | "已取消";
  actionDetails: string;
}

const governanceCategories = [
  {
    id: "01",
    name: "非必要群聊",
    status: "100% 清零",
    isDone: true,
    measure: "关闭无业务需求或系统可替代群聊 [[20+ 个]]，减少私下无痕报单。",
  },
  {
    id: "02",
    name: "日常讨论群",
    status: "100% 收紧",
    isDone: true,
    measure: "控制进群和发言权限，仅作日常沟通，[[禁止在群内发送风控单据]]。",
  },
  {
    id: "03",
    name: "高敏审核群",
    status: "100% 转工单",
    isDone: true,
    measure: "红利、扣款、复审、上标、禁用等高敏业务[[全部转入后台工单]]。",
  },
  {
    id: "04",
    name: "低敏咨询群",
    status: "待配合切换",
    isDone: false,
    measure: "不含敏感信息的催单核对，待对接方工单上线后迁出并关群（排期 [[27 年 1 月]]）。",
  },
];

const sourceFixes = [
  {
    id: "01",
    title: "体育内嵌玩非体育输光解锁",
    status: "已解决",
    isDone: true,
    problem: "输光后未自动解锁，产生大量人工解锁申请。",
    fix: "不新增解锁工单，改为系统识别输光后自动解锁，压降约 [[15%–20%]] 无效单。",
  },
  {
    id: "02",
    title: "提款流水咨询与校准",
    status: "待解决",
    isDone: false,
    problem: "流水计算口径存在差异，引发大量客服咨询与人工核对。",
    fix: "不新增查流水工单，直接校准流水口径并在前端清晰展示，预计压降约 [[30%]] 无效单（排期 27 Q1）。",
  },
];

const governanceItems: GovernanceItem[] = [
  {
    id: "01",
    name: "到账核实流程",
    riskLevel: "低风险",
    method: "已取消",
    actionDetails: "入款由支付系统自动核对，取消风控与财务跨岗二次确认。",
  },
  {
    id: "02",
    name: "大额代存核实",
    riskLevel: "低风险",
    method: "已取消",
    actionDetails: "代存真伪改在入款前与代理端核对，取消拉群确认。",
  },
  {
    id: "03",
    name: "代存性质核实",
    riskLevel: "低风险",
    method: "已取消",
    actionDetails: "统一代理端与系统的存款口径，不再拉群核实。",
  },
  {
    id: "04",
    name: "场馆解锁流程",
    riskLevel: "低风险",
    method: "系统替代",
    actionDetails: "内嵌游戏输光后系统自动解锁，取消线下渠道申请解锁。",
  },
  {
    id: "05",
    name: "红利审核流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "关停线下核对红利，全部转入后台工单处理。",
  },
  {
    id: "06",
    name: "审核扣款流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "扣款由系统接口自动执行，严禁于群内下发扣款指令。",
  },
  {
    id: "07",
    name: "审核复审流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "出款复审全部走后台复审工单，100% 留档可查。",
  },
  {
    id: "08",
    name: "上标下标流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "上标、下标转入后台工单审批，通过后系统自动打标。",
  },
  {
    id: "09",
    name: "备注审核流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "自动识别高风险备注并标红提醒，防止漏看。",
  },
  {
    id: "10",
    name: "资料审核流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "实名及隐私资料转入后台工单分级审批，全程留痕。",
  },
  {
    id: "11",
    name: "会员禁用流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "封号禁用必须走后台工单审批，防止单人私下操作。",
  },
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

        <div className="space-y-5">
          {/* 上：线下群分类处置（开放纸面顶线账本，与下方暖石源头减单形成清晰明暗对比） */}
          <div className="bg-[#fcfcfb] border-t border-t-[#141413] border-b border-[#d6d3cc] py-4 space-y-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#e7e4de]">
              <span className="text-[16px] font-bold text-[#141413]">
                线下群分类处置
              </span>
              <span className="text-[13.5px] text-[#52504c] tabular-nums">
                3 类已完成 · 1 类待配合切换（27 年 1 月）
              </span>
            </div>
            <div className="divide-y divide-[#e7e4de]">
              {governanceCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="py-3 first:pt-1 last:pb-0 grid grid-cols-1 sm:grid-cols-[148px_124px_minmax(0,1fr)] gap-1.5 sm:gap-4 items-baseline text-[14.5px]"
                >
                  <span className="font-semibold text-[#141413] whitespace-nowrap">
                    <span className="text-[#52504c] font-medium text-[13.5px] mr-1.5 tabular-nums">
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
                  <span className="text-[#262523] leading-relaxed">
                    {highlightNumbers(cat.measure)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 下：从源头减少单量（等高双栏对照） */}
          <div className="space-y-3">
            <div className="text-[15.5px] font-bold text-[#141413]">
              从源头减少单量，避免新增冗余工单
            </div>
            <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1] items-stretch">
              {sourceFixes.map((item) => (
                <div
                  key={item.id}
                  className="py-5 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col gap-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-[#d6d3cc]">
                    <span className="text-[15.5px] font-bold text-[#141413]">
                      <span className="text-[#52504c] font-medium text-[13.5px] mr-1.5 tabular-nums">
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
                  <p className="text-[14.5px] text-[#52504c] leading-relaxed">
                    <strong className="text-[#141413] font-semibold">问题：</strong>
                    {item.problem}
                  </p>
                  <p className="text-[14.5px] text-[#141413] leading-relaxed tabular-nums">
                    <strong className="text-[#1a365d] font-semibold">方案：</strong>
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
          title="L2.2 线上工单改造清单（11 项已切换）"
          rightContent={<SectionTrail nodes={L2_GOVERNANCE_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "11 项线下流程已调整到位：[[3 项]]由支付核对替代并取消，[[1 项]]改为系统自动解锁，其余 [[7 项高敏业务]]转入后台工单留痕审批。"
            )}
          </p>
        </div>

        <ReportTableFrame>
          <table className="w-full text-left border-collapse report-standard-table report-standard-table--compact">
            <thead>
              <tr>
                <th className="w-[8%]">序号</th>
                <th className="w-[20%]">流程</th>
                <th className="w-[12%]">等级</th>
                <th className="w-[14%]">处理方式</th>
                <th className="w-[46%]">具体做法</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {governanceItems.map((item, idx) => {
                const isCancelled = item.method === "已取消";
                const isHighRisk = item.riskLevel === "高风险";
                let groupHeader: string | null = null;
                if (idx === 0) {
                  groupHeader = "一、支付核对替代并取消（3 项）";
                } else if (idx === 3) {
                  groupHeader = "二、系统自动替代（1 项）";
                } else if (idx === 4) {
                  groupHeader = "三、高敏业务转入后台工单留痕审批（7 项）";
                }
                return (
                  <React.Fragment key={item.id}>
                    {groupHeader && (
                      <tr className="bg-transparent border-t border-t-[#141413] border-b border-b-[#d6d3cc]">
                        <td
                          colSpan={5}
                          className="py-2 px-3 text-[13px] font-bold text-[#141413] tracking-wide"
                        >
                          {groupHeader}
                        </td>
                      </tr>
                    )}
                    <tr>
                      <td className="font-medium text-[#52504c]">{item.id}</td>
                      <td className="font-semibold text-[#141413] whitespace-nowrap">
                        {item.name}
                      </td>
                      <td className="whitespace-nowrap">
                        <span
                          className={
                            isHighRisk
                              ? "font-semibold text-[#141413]"
                              : "font-medium text-[#52504c]"
                          }
                        >
                          {item.riskLevel}
                        </span>
                      </td>
                      <td className="whitespace-nowrap">
                        <span
                          className={
                            isCancelled
                              ? "text-[#52504c] font-medium"
                              : isHighRisk
                                ? "text-[#1a365d] font-semibold"
                                : "text-[#141413] font-medium"
                          }
                        >
                          {item.method}
                        </span>
                      </td>
                      <td className="text-[#262523] leading-relaxed font-normal">
                        {highlightNumbers(item.actionDetails)}
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

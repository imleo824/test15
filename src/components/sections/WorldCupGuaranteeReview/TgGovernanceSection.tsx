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
    measure: "关停无业务支撑或可被系统替代的对接群 [[20+]] 个，减少无痕报单。",
  },
  {
    id: "02",
    name: "日常讨论群",
    status: "100% 收紧",
    isDone: true,
    measure: "严控进出并收紧发言权限，仅作沟通、[[严禁在群内发风控单据]]。",
  },
  {
    id: "03",
    name: "高敏审核群",
    status: "100% 转工单",
    isDone: true,
    measure: "红利、扣款、复审、上标、禁用等高敏业务[[全部迁入后台工单]]。",
  },
  {
    id: "04",
    name: "低敏咨询群",
    status: "待配合切换",
    isDone: false,
    measure: "不含敏感信息的催单核对，[[待对接方工单上线后迁出并关停]]（排期 27 年 1 月）。",
  },
];

const sourceFixes = [
  {
    id: "01",
    title: "体育内嵌玩非体育输光解锁",
    status: "已解决",
    isDone: true,
    problem: "输光后未自动解锁，引发大量人工解锁申请。",
    fix: "[[未新建解锁工单]]，改由系统识别输光后自动解锁，压降约 [[15%–20%]] 无效单。",
  },
  {
    id: "02",
    title: "提款流水咨询与校准",
    status: "待解决",
    isDone: false,
    problem: "流水计算口径偏差引发大量客服咨询与逐笔核对。",
    fix: "[[未新建查流水工单]]，直接修准流水口径并前端清晰透传，预计压降约 [[30%]] 无效单（排期 27 Q1）。",
  },
];

const governanceItems: GovernanceItem[] = [
  {
    id: "01",
    name: "到账核实流程",
    riskLevel: "低风险",
    method: "已取消",
    actionDetails: "入款由[[支付系统自动核对]]，取消风控与财务跨岗二次确认。",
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
    name: "场馆解锁流程",
    riskLevel: "低风险",
    method: "系统替代",
    actionDetails: "内嵌游戏输光后[[系统自动解锁]]，取消线下群申请解锁。",
  },
  {
    id: "05",
    name: "红利审核流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "停掉线下群核对红利，全部转入[[后台工单]]处理。",
  },
  {
    id: "06",
    name: "审核扣款流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "扣款由[[系统接口自动执行]]，禁止在群里发单扣款。",
  },
  {
    id: "07",
    name: "审核复审流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "出款复审全部走[[后台复审工单]]，[[100% 留档可查]]。",
  },
  {
    id: "08",
    name: "上标下标流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "上标、下标改走[[后台工单审批]]，通过后系统自动打标。",
  },
  {
    id: "09",
    name: "备注审核流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "自动识别高风险备注并[[标红提醒]]，防止漏看。",
  },
  {
    id: "10",
    name: "资料审核流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "实名及隐私资料转入[[后台工单分级审批]]，全程留痕。",
  },
  {
    id: "11",
    name: "会员禁用流程",
    riskLevel: "高风险",
    method: "系统替代",
    actionDetails: "封号禁用必须走[[后台工单审批]]，防止单人私下操作。",
  },
];

export const TgGovernanceSection: React.FC = () => {
  return (
    <div id="section-tg-governance" className="report-subsection-stack">
      {/* L2.1 群聊分类收口与源头减单 */}
      <div id="section-l2.1" className="report-module-stack scroll-mt-14">
        <ReportSubsectionHeader
          title="L2.1 线下群分类收口与源头减单"
          rightContent={<SectionTrail nodes={L2_GOVERNANCE_NODES} currentIndex={0} />}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* 左侧：四类群聊处置 */}
          <div className="lg:col-span-7 bg-[#faf9f6] border border-[#e5e2da] border-t-[2px] border-t-[#141413] p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div className="text-[13.5px] font-bold text-[#141413] pb-2 border-b border-[#e5e2da]">
              线下群分类处置
            </div>
            <div className="divide-y divide-[#e5e2da] flex-1">
              {governanceCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="py-2.5 first:pt-0 last:pb-0 grid grid-cols-[96px_84px_1fr] sm:grid-cols-[112px_92px_1fr] gap-3 items-baseline text-[13px]"
                >
                  <span className="font-semibold text-[#141413] whitespace-nowrap">
                    <span className="text-[#635e59] font-medium text-xs mr-1.5 tabular-nums">
                      {cat.id}
                    </span>
                    {cat.name}
                  </span>
                  <span
                    className={`font-semibold whitespace-nowrap ${
                      cat.isDone ? "text-[#1b3b82]" : "text-[#9a3412]"
                    }`}
                  >
                    {cat.status}
                  </span>
                  <span className="text-[#292524] leading-relaxed">
                    {highlightNumbers(cat.measure)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 右侧：源头改法减单原则 */}
          <div className="lg:col-span-5 bg-[#f3f1ec] border border-[#e5e2da] border-t-[2px] border-t-[#1b3b82] p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div className="text-[13.5px] font-bold text-[#141413] pb-2 border-b border-[#dcd8ce]">
              源头治本减单，杜绝盲目新增工单
            </div>
            <div className="divide-y divide-[#dcd8ce] flex-1 flex flex-col justify-between">
              {sourceFixes.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13.5px] font-bold text-[#141413]">
                      <span className="text-[#635e59] font-medium text-xs mr-1.5 tabular-nums">
                        {item.id}
                      </span>
                      {item.title}
                    </span>
                    <span
                      className={`text-xs font-semibold shrink-0 ${
                        item.isDone ? "text-[#1b3b82]" : "text-[#9a3412]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#57534e] leading-relaxed">
                    问题：{item.problem}
                  </p>
                  <p className="text-[13px] text-[#141413] leading-relaxed tabular-nums">
                    方案：{highlightNumbers(item.fix)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* L2.2 高频业务线上工单改造清单 */}
      <div id="section-l2.2" className="report-module-stack scroll-mt-14">
        <ReportSubsectionHeader
          title="L2.2 线上工单改造清单（11 项全部落地）"
          rightContent={<SectionTrail nodes={L2_GOVERNANCE_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          {highlightNumbers(
            "11 项线下流程已调整到位：[[3 项]]由支付核对替代并取消，[[1 项]]改为系统自动解锁，其余 [[7 项高敏业务]]转入后台工单留痕审批。"
          )}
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
              {governanceItems.map((item) => {
                const isCancelled = item.method === "已取消";
                const isHighRisk = item.riskLevel === "高风险";
                return (
                  <tr key={item.id} className={isCancelled ? "bg-[#f3f1ec]/35" : ""}>
                    <td className="font-medium text-[#635e59]">{item.id}</td>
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
                            ? "text-[#635e59] font-medium"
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
    </div>
  );
};

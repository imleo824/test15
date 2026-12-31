import React from "react";
import { highlightNumbers } from "./utils";
import { SECURITY_METRICS } from "./reportMetrics";
import { ReportSubsectionHeader } from "../../ReportSections";

type PriorityTier = "cancel" | "system" | "workflow";

type OutcomeTag = "降本增效" | "信息安全";

interface GovernedWorkflowItem {
  tier: PriorityTier;
  name: string;
  tags: OutcomeTag[];
  action: string;
}

const governedWorkflowItems: GovernedWorkflowItem[] = [
  // 第一 · 不应该存在（取消冗余确认与口径错配导致的核实）
  {
    tier: "cancel",
    name: "财务到账核实",
    tags: ["降本增效"],
    action: "原需风控跨部门找财务人工确认是否真实到账；现由支付系统自动对账覆盖，[[直接取消跨岗二次确认]]。",
  },
  {
    tier: "cancel",
    name: "大额代存核实",
    tags: ["降本增效"],
    action: "原需风控转运营、再向代理逐层拉群核实；现将核对责任前移至入款前完成，[[免除下游多环节往返核验]]。",
  },
  {
    tier: "cancel",
    name: "代存性质核实",
    tags: ["降本增效"],
    action: "原代理端与系统存款口径不一，引发反复拉群确认；现统一两端存款口径，[[从源头取消冗余核实流程]]。",
  },

  // 第二 · 系统直接解决（规则与接口自动完结）
  {
    tier: "system",
    name: "审核扣款",
    tags: ["降本增效"],
    action: "原需风控发群通知、等测算后再手工扣款；现由[[系统接口自动测算并扣款]]，替代人工传话与群内派单。",
  },
  {
    tier: "system",
    name: "场馆解锁",
    tags: ["降本增效"],
    action: "原体育内嵌玩非体育输光后未自动解锁，引发大量人工申请；现系统识别输光后[[自动解锁]]，压降约 [[15%–20%]] 无效单。",
  },
  {
    tier: "system",
    name: "流水不足拒绝",
    tags: ["降本增效"],
    action: "原提款审核顺序为「挂起 > 人工 > 流水不达标」，命中即拒订单仍流入人工；现将「流水不达标」[[前移至人工前]]（挂起不变），命中即自动拒绝。",
  },

  // 第三 · 系统工单解决 · 线上留痕审批
  {
    tier: "workflow",
    name: "审核复审",
    tags: ["降本增效", "信息安全"],
    action: "原出款复审需在外部群传图传递与人工盯办；现统一走[[后台复审工单]]流转审批，[[100%]] 留档可查。",
  },
  {
    tier: "workflow",
    name: "红利审核",
    tags: ["降本增效", "信息安全"],
    action: "原红利核对依赖外部群反复报单与口头确认；现关停线下核对渠道，全部转入[[后台工单]]标准化处理。",
  },
  {
    tier: "workflow",
    name: "资料审核",
    tags: ["降本增效", "信息安全"],
    action: "原实名及隐私资料经群聊传图流转，易引发外泄风险；现转入[[工单分级审批]]，严控外传并全程留痕。",
  },
  {
    tier: "workflow",
    name: "备注审核",
    tags: ["降本增效", "信息安全"],
    action: "原风险备注靠群内同步，容易遗漏关键提示；现转入后台工单并自动[[标红高危备注]]，确保直观识别。",
  },
  {
    tier: "workflow",
    name: "会员禁用",
    tags: ["降本增效", "信息安全"],
    action: "原账号封禁依赖群内口头沟通，存在单人私下操作风险；现禁用须经[[后台工单审批]]，明晰权责与留痕。",
  },
  {
    tier: "workflow",
    name: "上标下标",
    tags: ["降本增效", "信息安全"],
    action: "原标签调整靠群内报单与人工修改；现变更须经[[后台工单审批]]，通过后由系统自动执行。",
  },
];

export const TgGovernanceSection: React.FC = () => {
  const cancelItems = governedWorkflowItems.filter((i) => i.tier === "cancel");
  const systemItems = governedWorkflowItems.filter((i) => i.tier === "system");
  const workflowItems = governedWorkflowItems.filter((i) => i.tier === "workflow");

  return (
    <div id="section-tg-governance" className="report-module-stack scroll-mt-18">
      <ReportSubsectionHeader
        title={`流程分流与源头删减：关停 ${SECURITY_METRICS.l2RedundantGroups}冗余业务群`}
        rightContent={
          <span className="text-[12px] font-medium text-[#66635e]">
            依序评估 · 第一 &gt; 第二 &gt; 第三 &gt; 第四
          </span>
        }
      />

      <div className="report-thesis-rule">
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal tabular-nums">
          {highlightNumbers(
            `${SECURITY_METRICS.l2TotalWorkflows} 项核心业务流程已按优先级全部完成治理：[[${SECURITY_METRICS.l2CancelCount} 项取消、${SECURITY_METRICS.l2AutoSystemCount} 项系统直办、${SECURITY_METRICS.l2TicketCount} 项转工单]]（${SECURITY_METRICS.l2ManualFallbackCount} 项落入人工）。`
          )}
        </p>
      </div>

      {/* 横向层级台账：左侧固定优先级色带，右侧按对称网格铺开业务项，彻底消除列高失衡与混杂 */}
      <div className="border-t border-t-[#141413] border-b border-b-[#141413] tabular-nums">
        {/* 轻量表头 */}
        <div className="hidden lg:grid lg:grid-cols-[248px_minmax(0,1fr)] bg-[#f5f3ef] border-b border-[#d6d3cc] text-[12px] font-semibold text-[#52504c]">
          <div className="px-4 py-2">处理优先级</div>
          <div className="px-5 py-2 border-l border-[#ebe8e1] flex items-baseline justify-between gap-2">
            <span>对应业务与治理动作</span>
            <span className="font-medium text-[#52504c]">
              共 {SECURITY_METRICS.l2TotalWorkflows} 项：取消 {SECURITY_METRICS.l2CancelCount} · 直办 {SECURITY_METRICS.l2AutoSystemCount} · 工单 {SECURITY_METRICS.l2TicketCount} · 人工 {SECURITY_METRICS.l2ManualFallbackCount}
            </span>
          </div>
        </div>

        <div className="divide-y divide-[#d6d3cc]">
          {/* 第一 · 最优｜不应该存在（3 项） */}
          <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] border-l-[3px] border-l-[#141413] bg-[#fcfcfb]">
            <div className="px-4 py-4 flex lg:flex-col justify-between gap-2 border-b lg:border-b-0 lg:border-r border-[#ebe8e1] bg-[#f5f3ef]/60">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold tracking-wider px-1.5 py-0.5 bg-[#141413] text-[#fcfcfb] leading-none">
                    第一
                  </span>
                  <span className="text-[12px] font-semibold text-[#52504c]">最优 · 做减法</span>
                </div>
                <div className="text-[15.5px] font-bold text-[#141413] pt-0.5">不应该存在</div>
                <p className="text-[12.5px] text-[#66635e] leading-[1.5]">
                  直接取消无增益的冗余核实
                </p>
              </div>
              <div className="text-[13px] font-bold text-[#141413] self-end lg:self-start whitespace-nowrap">
                {SECURITY_METRICS.l2CancelCount} 项
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#eeebe4]">
              {cancelItems.map((item) => (
                <div key={item.name} className="px-5 py-4 space-y-2 flex flex-col justify-start">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="text-[14.5px] font-bold text-[#141413]">{item.name}</div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[12px] font-medium px-1.5 py-0.5 border border-[#d6d3cc] bg-[#f5f3ef] text-[#52504c] leading-none whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-[13px] text-[#52504c] leading-[1.6]">
                    {highlightNumbers(item.action)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 第二 · 次优｜系统直接解决（3 项） */}
          <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] border-l-[3px] border-l-[#1a365d] bg-[#f3f6fa]">
            <div className="px-4 py-4 flex lg:flex-col justify-between gap-2 border-b lg:border-b-0 lg:border-r border-[#d6dde8] bg-[#edf2f8]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold tracking-wider px-1.5 py-0.5 bg-[#1a365d] text-[#fcfcfb] leading-none">
                    第二
                  </span>
                  <span className="text-[12px] font-semibold text-[#1a365d]">次优 · 自动化</span>
                </div>
                <div className="text-[15.5px] font-bold text-[#1a365d] pt-0.5">系统直接解决</div>
                <p className="text-[12.5px] text-[#455a75] leading-[1.5]">
                  规则与接口自动判断并执行
                </p>
              </div>
              <div className="text-[13px] font-bold text-[#1a365d] self-end lg:self-start whitespace-nowrap">
                {SECURITY_METRICS.l2AutoSystemCount} 项
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#d6dde8]">
              {systemItems.map((item) => (
                <div key={item.name} className="px-5 py-4 space-y-2 flex flex-col justify-start">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="text-[14.5px] font-bold text-[#141413]">{item.name}</div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[12px] font-medium px-1.5 py-0.5 border border-[#c8d4e3] bg-[#fcfcfb] text-[#52504c] leading-none whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-[13px] text-[#455a75] leading-[1.6]">
                    {highlightNumbers(item.action)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 第三 · 过渡｜系统流程（工单）（6 项，3×2 均衡矩阵） */}
          <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] border-l-[3px] border-l-[#52504c] bg-[#fcfcfb]">
            <div className="px-4 py-4 flex lg:flex-col justify-between gap-2 border-b lg:border-b-0 lg:border-r border-[#ebe8e1] bg-[#f5f3ef]/60">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold tracking-wider px-1.5 py-0.5 bg-[#52504c] text-[#fcfcfb] leading-none">
                    第三
                  </span>
                  <span className="text-[12px] font-semibold text-[#52504c]">工单 · 线上留痕</span>
                </div>
                <div className="text-[15.5px] font-bold text-[#141413] pt-0.5">
                  系统工单解决
                </div>
                <p className="text-[12.5px] text-[#66635e] leading-[1.5]">
                  收敛至后台标准工单留档审批
                </p>
              </div>
              <div className="text-[13px] font-bold text-[#52504c] self-end lg:self-start whitespace-nowrap">
                {SECURITY_METRICS.l2TicketCount} 项
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-[#eeebe4] gap-px">
              {workflowItems.map((item) => (
                <div key={item.name} className="bg-[#fcfcfb] px-5 py-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="text-[14.5px] font-bold text-[#141413]">{item.name}</div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-[12px] font-medium px-1.5 py-0.5 border leading-none whitespace-nowrap ${
                            tag === "信息安全"
                              ? "border-[#1a365d]/30 bg-[#f6f8fb] text-[#1a365d]"
                              : "border-[#d6d3cc] bg-[#f5f3ef] text-[#52504c]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-[13px] text-[#52504c] leading-[1.6]">
                    {highlightNumbers(item.action)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 第四 · 最差｜依赖人工（0 项） */}
          <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] border-l-[3px] border-dashed border-l-[#b8b4ab] bg-[#f8f7f4]">
            <div className="px-4 py-4 flex lg:flex-col justify-between gap-2 border-b lg:border-b-0 lg:border-r border-[#e5e2da]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold tracking-wider px-1.5 py-0.5 border border-[#b8b4ab] text-[#66635e] bg-[#fcfcfb] leading-none shrink-0">
                    第四
                  </span>
                  <span className="text-[12px] font-semibold text-[#66635e]">
                    最差 · 依赖人工
                  </span>
                </div>
                <p className="text-[12.5px] text-[#66635e] leading-[1.5] pt-0.5">
                  仅作无法线上化的最后兜底
                </p>
              </div>
              <div className="text-[13px] font-bold text-[#66635e] self-end lg:self-start whitespace-nowrap">
                {SECURITY_METRICS.l2ManualFallbackCount} 项
              </div>
            </div>

            <div className="px-5 py-4 flex items-center">
              <p className="text-[13px] text-[#66635e] leading-[1.6]">
                {SECURITY_METRICS.l2TotalWorkflows} 项存量核心流程均已脱离群聊人工兜底：{SECURITY_METRICS.l2CancelCount} 项取消、{SECURITY_METRICS.l2AutoSystemCount} 项系统直办、{SECURITY_METRICS.l2TicketCount} 项转线上工单，无一落入人工。
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="text-[12px] text-[#66635e] leading-[1.6]">
        注：日常低敏咨询群已同步收紧入群与发言权限，仅作沟通、严禁传输风控单据（待运营工单完成后配合切换）；高敏审核群涉单业务已全量按上表分流。
      </p>
    </div>
  );
};

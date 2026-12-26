import React from "react";
import { highlightNumbers, L2_GOVERNANCE_NODES } from "./utils";
import {
  ReportSubsectionHeader,
  SectionTrail,
} from "../../ReportSections";

interface GroupedGovernanceItem {
  id: string;
  name: string;
  action: string;
}

const governanceCategories = [
  {
    id: "01",
    name: "非必要群聊",
    status: "已关停",
    isDone: true,
    measure: "关闭无业务需求或系统可替代群聊 [[20+ 个]]，减少私下无痕报单。",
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
    measure: "红利、扣款、复审、上标、禁用等高敏业务[[全部转入后台工单]]。",
  },
  {
    id: "04",
    name: "低敏咨询群",
    status: "待配合切换",
    isDone: false,
    measure: "不含敏感信息的催单核对，[[待对接方工单上线后迁出并关群]]（排期 [[27 年 1 月]]）。",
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

const highRiskTicketItems: GroupedGovernanceItem[] = [
  { id: "01", name: "红利审核", action: "关停线下核对红利，[[全部转入后台工单处理]]。" },
  { id: "02", name: "审核扣款", action: "扣款由[[系统接口自动执行]]，禁止于群内下发扣款指令。" },
  { id: "03", name: "审核复审", action: "出款复审全部走[[后台复审工单]]，100% 留档可查。" },
  { id: "04", name: "上标下标", action: "上标、下标转入[[后台工单审批]]，通过后系统自动打标。" },
  { id: "05", name: "备注审核", action: "自动识别[[高风险备注并标红]]提醒，防止漏看。" },
  { id: "06", name: "资料审核", action: "实名及隐私资料转入[[后台工单分级审批]]，全程留痕。" },
  { id: "07", name: "会员禁用", action: "封号禁用必须走[[后台工单审批]]，防止单人私下操作。" },
];

const cancelledItems: GroupedGovernanceItem[] = [
  { id: "01", name: "到账核实", action: "入款由[[支付系统自动核对]]，取消风控与财务跨岗二次确认。" },
  { id: "02", name: "大额代存核实", action: "代存真伪改在[[入款前与代理端核对]]，取消拉群确认。" },
  { id: "03", name: "代存性质核实", action: "[[统一代理端与系统的存款口径]]，不再拉群核实。" },
];

const autoUnlockItems: GroupedGovernanceItem[] = [
  { id: "01", name: "场馆解锁", action: "内嵌游戏输光后[[系统自动解锁]]，取消线下渠道申请解锁。" },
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
                3 类已完成 · 1 类待配合切换（27 年 1 月）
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
          title="L2.2 线下流程改造清单（11 项已治理）"
          rightContent={<SectionTrail nodes={L2_GOVERNANCE_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
            {highlightNumbers(
              "原依赖外部群的 11 项线下流程已全部治理到位：[[3 项]]由支付核对替代并取消，[[1 项]]改为系统自动解锁，其余 [[7 项高敏业务]]全部转入后台工单留痕审批。"
            )}
          </p>
        </div>

        {/* 11 项治理结构比例条 */}
        <div className="space-y-2 tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 text-[13.5px]">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <span className="inline-flex items-baseline gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#1a365d] inline-block shrink-0 translate-y-[1px]" aria-hidden="true" />
                <strong className="text-[#1a365d] font-bold">7 项</strong>
                <span className="text-[#141413] font-medium">高风险转后台工单</span>
              </span>
              <span className="inline-flex items-baseline gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#8a857d] inline-block shrink-0 translate-y-[1px]" aria-hidden="true" />
                <strong className="text-[#141413] font-bold">3 项</strong>
                <span className="text-[#52504c]">低风险核对后取消</span>
              </span>
              <span className="inline-flex items-baseline gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#52504c] inline-block shrink-0 translate-y-[1px]" aria-hidden="true" />
                <strong className="text-[#141413] font-bold">1 项</strong>
                <span className="text-[#52504c]">低风险系统自动解锁</span>
              </span>
            </div>
            <span className="text-[12.5px] font-medium text-[#52504c]">共 11 项 · 已全部治理</span>
          </div>

          <div className="w-full h-2 flex overflow-hidden bg-[#eeebe4]" aria-hidden="true">
            <div className="bg-[#1a365d]" style={{ width: "63.64%" }} />
            <div className="bg-[#8a857d]" style={{ width: "27.27%" }} />
            <div className="bg-[#52504c]" style={{ width: "9.09%" }} />
          </div>
        </div>

        {/* 双栏分组账本：左栏聚焦 7 项高风险核心工单，右栏收拢 4 项低风险减负 */}
        <div className="border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 lg:grid-cols-12 items-stretch tabular-nums">
          {/* 左栏：高风险 · 转后台工单留痕（7 项） */}
          <div className="lg:col-span-7 py-5 lg:pr-8 border-b lg:border-b-0 lg:border-r border-[#ebe8e1] flex flex-col">
            <div className="pb-2.5 mb-1 border-b border-[#1a365d]/25 flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-[12.5px] font-bold text-[#1a365d]">高风险</span>
                <h5 className="text-[15.5px] font-bold text-[#141413]">转后台工单留痕</h5>
              </div>
              <span className="text-[13px] font-bold text-[#1a365d]">7 项</span>
            </div>

            <div className="divide-y divide-[#eeebe4] flex-1">
              {highRiskTicketItems.map((item) => (
                <div
                  key={item.id}
                  className="py-3 grid grid-cols-[26px_98px_minmax(0,1fr)] gap-x-2.5 items-baseline"
                >
                  <span className="text-[12.5px] font-semibold text-[#1a365d]">{item.id}</span>
                  <span className="text-[14.5px] font-semibold text-[#141413] whitespace-nowrap">
                    {item.name}
                  </span>
                  <span className="text-[14px] text-[#262523] leading-[1.58]">
                    {highlightNumbers(item.action)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 右栏：低风险 · 核对取消（3 项）+ 系统自动解锁（1 项） */}
          <div className="lg:col-span-5 py-5 lg:pl-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* 低风险组 A：核对替代并取消 */}
              <div>
                <div className="pb-2.5 mb-1 border-b border-[#d6d3cc] flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[12.5px] font-semibold text-[#66635e]">低风险</span>
                    <h5 className="text-[15.5px] font-bold text-[#141413]">核对替代并取消</h5>
                  </div>
                  <span className="text-[13px] font-semibold text-[#52504c]">3 项</span>
                </div>

                <div className="divide-y divide-[#eeebe4]">
                  {cancelledItems.map((item) => (
                    <div
                      key={item.id}
                      className="py-3 grid grid-cols-[26px_98px_minmax(0,1fr)] gap-x-2.5 items-baseline"
                    >
                      <span className="text-[12.5px] font-semibold text-[#66635e]">{item.id}</span>
                      <span className="text-[14.5px] font-semibold text-[#141413] whitespace-nowrap">
                        {item.name}
                      </span>
                      <span className="text-[14px] text-[#52504c] leading-[1.58]">
                        {highlightNumbers(item.action)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 低风险组 B：系统自动解锁 */}
              <div>
                <div className="pb-2.5 mb-1 border-b border-[#d6d3cc] flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[12.5px] font-semibold text-[#66635e]">低风险</span>
                    <h5 className="text-[15.5px] font-bold text-[#141413]">系统自动解锁</h5>
                  </div>
                  <span className="text-[13px] font-semibold text-[#52504c]">1 项</span>
                </div>

                <div className="divide-y divide-[#eeebe4]">
                  {autoUnlockItems.map((item) => (
                    <div
                      key={item.id}
                      className="py-3 grid grid-cols-[26px_98px_minmax(0,1fr)] gap-x-2.5 items-baseline"
                    >
                      <span className="text-[12.5px] font-semibold text-[#66635e]">{item.id}</span>
                      <span className="text-[14.5px] font-semibold text-[#141413] whitespace-nowrap">
                        {item.name}
                      </span>
                      <span className="text-[14px] text-[#52504c] leading-[1.58]">
                        {highlightNumbers(item.action)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#eeebe4] text-[13px] text-[#52504c] leading-[1.6]">
              {highlightNumbers("治理结论：[[取消或自动消化低频核对单]]，[[高敏操作全部收口]]为可回查的后台工单。")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { ReportSectionHeader, ReportTableFrame, SectionTrail } from "../../ReportSections";
import { highlightNumbers, FUTURE_PLAN_NODES } from "./utils";
import { InterceptionScissorValidation } from "./InterceptionScissorValidation";

interface ActionPlanRow {
  track: string;
  task: string;
  status: string;
  statusTone: "active" | "pending";
  action: string;
  closureTarget: string;
  milestone: string;
}

const actionPlanRows: ActionPlanRow[] = [
  {
    track: "01 会员云盾调优",
    task: "校准规则并补盲区",
    status: "持续优化",
    statusTone: "active",
    action: "[[每周抽查 500+ 笔线上订单]]微调规则，减少强关联误拦，同时上线[[无关联跨平台对打]]和场馆多钱规则。",
    closureTarget: "近期将系统直出由 [[65.0%]] 提升至 [[75.0%]]（远期目标 [[80.0%]]），继续减少人工重复审单。",
    milestone: "每周固定校准",
  },
  {
    track: "02 代理云盾调优",
    task: "自动佣金审核准确率提升",
    status: "1.0 运行中",
    statusTone: "active",
    action: "已完成随机派单、线下数据全量上云及自动审核 1.0 上线；下阶段继续优化佣金审核策略并交叉比对人工审核。",
    closureTarget: "系统自动审核准确率[[稳定达到高精度标准]]，减少人力依赖并据此启用违规预警。",
    milestone: "待会员云盾稳定后接入结果",
  },
  {
    track: "03 流水与规则清理",
    task: "修准流水并清理线下规则",
    status: "待技术/规则清理",
    statusTone: "pending",
    action: "联合研发校准系统「已完成流水」计算偏差（历史遗留问题），同时清理[[口头/线下特殊规则]]（如代存算红利、额外流水等）。",
    closureTarget: "减少因流水口径偏差造成的无效人工核对与误判（11 月人工剔除流水差错率为 [[0.171%]]，含流水为 [[0.764%]]）。",
    milestone: "[[27 Q1]] 完成",
  },
  {
    track: "04 信息安全加固",
    task: "推广 L0 权限与统一 L1 字段",
    status: "试点已上线 · 待扩面",
    statusTone: "pending",
    action: "将 L0 [[「绑定关系权限」]]由维护部（WH）试点推广至全部沟通岗，上线[[「凭单查询」]]；联合财务中台等独立系统盘清敏感字段，[[统一管理标准]]。",
    closureTarget: "执行[[「按绑定、按单开权限、完结即收回」]]，减少跨系统漏管。",
    milestone: "WH 已上线 · [[27 Q1]] 扩面",
  },
  {
    track: "05 新型违规手段",
    task: "应对 AI 实时动态算率套利",
    status: "前瞻预警 · 待协同",
    statusTone: "pending",
    action: "重点关注 AI 新型手段：针对并非提前固定结果、存在操作空间的实时局（如[[轮盘、21 点]]等），AI 可基于实时数据与状态[[动态计算概率]]，比传统外挂更难发现；需联合 [[B 端游戏侧]]评估应对措施。",
    closureTarget: "补齐对[[实时动态策略型违规]]的识别能力，推动 B 端游戏本身建立风控前置与反制机制。",
    milestone: "待专题立项 · 协同 B 端",
  },
  {
    track: "05 新型违规手段",
    task: "防范 AI 直接接管电脑操作",
    status: "前瞻预警 · 待评估",
    statusTone: "pending",
    action: "类似 [[OpenAI Skydive]] 这类实时看屏并接管键鼠的 AI 能力，可直接操控电脑完成多步骤真实操作，[[行为更接近真人、传统脚本特征难识别]]，是后续需要重点防范的新场景。",
    closureTarget: "提前研究针对[[AI 接管式操作]]的行为识别与反制思路，降低传统脚本检测失效的风险。",
    milestone: "待专题立项 · 持续跟进",
  },
];

const roadmapTracks = [
  {
    index: "01",
    title: "会员云盾调优",
    status: "持续优化",
    active: true,
    target: "直出 65% → 75%（远期 80%）",
    timing: "每周固定校准",
  },
  {
    index: "02",
    title: "代理云盾调优",
    status: "1.0 运行中",
    active: true,
    target: "提升准确率 · 启用违规预警",
    timing: "待会员云盾稳定",
  },
  {
    index: "03",
    title: "流水与规则清理",
    status: "待技术/规则清理",
    active: false,
    target: "修准流水 · 清理线下规则",
    timing: "27 Q1 完成",
  },
  {
    index: "04",
    title: "信息安全加固",
    status: "试点已上线 · 待扩面",
    active: false,
    target: "L0 扩面 · 统一 L1 字段",
    timing: "WH 已上线 · 27 Q1",
  },
  {
    index: "05",
    title: "新型违规手段",
    status: "前瞻预警 · 2 项",
    active: false,
    target: "AI 实时算率 · 接管电脑操作",
    timing: "待专题立项",
  },
];

export const FuturePlansSection: React.FC = () => {
  return (
    <div id="section-future-plans" className="report-chapter-content">
      {/* 5.1 风控阶段演进目标 */}
      <div id="section-5.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.1 风控阶段演进目标"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={0} />}
        />
        <InterceptionScissorValidation />
      </div>

      {/* 5.2 近期重点：会员/代理云盾、底层短板与安全加固 */}
      <div id="section-5.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.2 近期重点：规则调优、短板清理与安全加固"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "云盾与信息安全主干框架已建立，[[后续重点是在既有框架下完善细节]]、补齐短板并跟踪新型风险。"
            )}
          </p>
        </div>

        {/* 五条推进主线一览（先看全局节奏与状态，再查执行明细） */}
        <div className="space-y-3 tabular-nums">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {roadmapTracks.map((track) => {
              const accent = track.active ? "text-[#1b3b82]" : "text-[#9a3412]";
              const border = track.active ? "border-[#1b3b82]/80" : "border-[#9a3412]/80";
              return (
                <div
                  key={track.index}
                  className={`bg-[#efece4] border-t-2 ${border} px-4.5 py-4.5 flex flex-col justify-between gap-3.5`}
                >
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-1.5 min-w-0">
                        <span className={`text-[13.5px] font-bold shrink-0 ${accent}`}>{track.index}</span>
                        <span className="text-[15px] xl:text-[15.5px] font-bold text-[#141413] leading-snug">
                          {track.title}
                        </span>
                      </div>
                    </div>
                    <div className={`text-[13.5px] font-semibold ${accent}`}>{track.status}</div>
                  </div>
                  <div className="space-y-1 text-[13.5px]">
                    <div className="text-[#141413] font-medium leading-snug">{track.target}</div>
                    <div className="text-[#4f4a45]">{track.timing}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#423e3a] px-0.5">
            <span>
              <span className="text-[#1b3b82] font-semibold">2 条在推进主线</span>
              <span className="mx-2 text-[#d9d2c5]">/</span>
              <span className="text-[#9a3412] font-semibold">4 项待推进与前瞻事项</span>
            </span>
            <span>时间窗聚焦 2027 年 1 月 – Q1</span>
          </div>
        </div>

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr>
                <th className="w-[15%]">主线方向</th>
                <th className="w-[17%]">核心动作</th>
                <th className="w-[11%]">当前状态</th>
                <th className="w-[26%]">主要措施</th>
                <th className="w-[18%]">阶段目标</th>
                <th className="w-[13%]">时间 / 缺口</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {actionPlanRows.map((row, idx) => {
                const isFirstInTrack = idx === 0 || actionPlanRows[idx - 1].track !== row.track;
                let trackSpan = 1;
                if (isFirstInTrack) {
                  for (let j = idx + 1; j < actionPlanRows.length && actionPlanRows[j].track === row.track; j++) {
                    trackSpan += 1;
                  }
                }
                const isPending = row.statusTone === "pending";
                const trackNum = row.track.slice(0, 2);
                const trackLabel = row.track.slice(3);
                return (
                  <tr key={row.task} className={isPending ? "bg-[#efece4]/45" : undefined}>
                    {isFirstInTrack && (
                      <td
                        rowSpan={trackSpan}
                        className="font-bold text-[#141413] align-top pr-3 whitespace-nowrap bg-[#faf9f6]"
                      >
                        <span
                          className={`text-[13.5px] font-bold mr-1.5 ${
                            isPending ? "text-[#9a3412]" : "text-[#1b3b82]"
                          }`}
                        >
                          {trackNum}
                        </span>
                        {trackLabel}
                      </td>
                    )}
                    <td className="font-semibold text-[#141413] align-top">
                      {row.task}
                    </td>
                    <td className="align-top whitespace-nowrap">
                      <span
                        className={`font-semibold ${
                          row.statusTone === "active" ? "text-[#1b3b82]" : "text-[#9a3412]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="text-[#292524] leading-relaxed align-top">
                      {highlightNumbers(row.action)}
                    </td>
                    <td className="text-[#141413] leading-relaxed align-top">
                      {highlightNumbers(row.closureTarget)}
                    </td>
                    <td className="text-[#423e3a] leading-relaxed align-top">
                      {highlightNumbers(row.milestone)}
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

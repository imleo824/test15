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

const deliveryPlanRows: ActionPlanRow[] = [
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
];

const aiRiskRows: ActionPlanRow[] = [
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

const roadmapTargets = [
  {
    index: "01",
    item: "会员云盾",
    q1: "75%",
    q1Sub: "系统直出",
    q2: "80%",
    q2Sub: "系统直出",
    q3: "—",
    q1Highlight: true,
    q2Highlight: true,
  },
  {
    index: "02",
    item: "代理云盾",
    q1: "系统审核和人工审标准拉齐",
    q1Sub: "",
    q2: "系统审核为主 + 人工复核模式 + 人工违规预警",
    q2Sub: "",
    q3: "识别打负模型成熟可用",
    q1Highlight: false,
    q2Highlight: false,
  },
  {
    index: "03",
    item: "信息安全",
    q1: "全部站点推全",
    q1Sub: "",
    q2: "—",
    q2Sub: "",
    q3: "—",
    q1Highlight: false,
    q2Highlight: false,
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

      {/* 5.2 近期重点：季度泳道路线图（去重整合原 5 栏卡片与总表） */}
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

        {/* 推进节奏（直接列示 27 Q1 / Q2 / Q3 目标） */}
        <div className="border-t-2 border-t-[#1b3b82] pt-4 space-y-3.5 tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[15.5px] font-bold text-[#141413]">
              推进节奏
            </span>
            <span className="text-[13.5px] text-[#423e3a]">
              27 Q1–Q3 分阶段明确达成目标
            </span>
          </div>

          <div className="overflow-x-auto border-y border-[#d9d2c5]">
            <table className="w-full min-w-[760px] border-collapse text-left bg-[#faf9f6]">
              <thead>
                <tr className="border-b border-[#d9d2c5] bg-[#efece4] text-[13.5px] font-bold text-[#423e3a]">
                  <th className="w-[19%] px-4 py-2.5">事项</th>
                  <th className="w-[27%] px-4 py-2.5 border-l border-[#d9d2c5]">27 Q1 目标</th>
                  <th className="w-[27%] px-4 py-2.5 border-l border-[#d9d2c5]">27 Q2 目标</th>
                  <th className="w-[27%] px-4 py-2.5 border-l border-[#d9d2c5]">27 Q3 目标</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5dfd4]">
                {roadmapTargets.map((row) => (
                  <tr key={row.item}>
                    <td className="px-4 py-3.5 text-[15px] font-bold text-[#141413] whitespace-nowrap">
                      <span className="text-[#1b3b82] text-[13.5px] font-semibold mr-2">
                        {row.index}
                      </span>
                      {row.item}
                    </td>
                    <td className="px-4 py-3.5 border-l border-[#e5dfd4]">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span
                          className={
                            row.q1Highlight
                              ? "text-[22px] font-bold text-[#1b3b82] leading-none"
                              : "text-[15px] font-semibold text-[#141413]"
                          }
                        >
                          {row.q1}
                        </span>
                        {row.q1Sub && (
                          <span className="text-[13px] text-[#423e3a]">{row.q1Sub}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 border-l border-[#e5dfd4]">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span
                          className={
                            row.q2Highlight
                              ? "text-[22px] font-bold text-[#0f766e] leading-none"
                              : row.q2 === "—"
                                ? "text-[15px] text-[#8a8275]"
                                : "text-[15px] font-semibold text-[#141413]"
                          }
                        >
                          {row.q2}
                        </span>
                        {row.q2Sub && (
                          <span className="text-[13px] text-[#423e3a]">{row.q2Sub}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 border-l border-[#e5dfd4]">
                      <span
                        className={
                          row.q3 === "—"
                            ? "text-[15px] text-[#8a8275]"
                            : "text-[15px] font-semibold text-[#141413]"
                        }
                      >
                        {row.q3}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 执行明细表（仅保留 01–04 既定落地主线，避免与前瞻风险混作确定排期） */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[15.5px] font-bold text-[#141413]">
              既定落地主线明细（01–04）
            </span>
            <span className="text-[13.5px] text-[#423e3a]">
              已有明确推进节点与阶段依赖
            </span>
          </div>
          <ReportTableFrame>
            <table className="report-standard-table w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr>
                  <th className="w-[15%]">主线方向</th>
                  <th className="w-[17%]">核心动作</th>
                  <th className="w-[12%]">当前状态</th>
                  <th className="w-[25%]">主要措施</th>
                  <th className="w-[18%]">阶段目标</th>
                  <th className="w-[13%]">推进节点 / 依赖</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {deliveryPlanRows.map((row) => {
                  const isPending = row.statusTone === "pending";
                  const trackNum = row.track.slice(0, 2);
                  const trackLabel = row.track.slice(3);
                  return (
                    <tr key={row.task} className={isPending ? "bg-[#f3f0e8]" : undefined}>
                      <td className="font-bold text-[#141413] align-top pr-3 whitespace-nowrap">
                        <span
                          className={`text-[13.5px] font-bold mr-1.5 ${
                            isPending ? "text-[#9a3412]" : "text-[#1b3b82]"
                          }`}
                        >
                          {trackNum}
                        </span>
                        {trackLabel}
                      </td>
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

        {/* 独立前瞻风险预警区（05 新型 AI 对抗手段，明确非既定排期交付项） */}
        <div className="space-y-3 pt-2 report-print-keep">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[14px] font-bold text-[#9a3412]">前瞻风险雷达 · 05</span>
              <h4 className="text-[17.5px] sm:text-[18.5px] font-bold text-[#141413]">
                新型 AI 对抗手段跟踪
              </h4>
            </div>
            <span className="text-[13.5px] font-medium text-[#9a3412]">
              待专题立项 · 非既定 Q1–Q3 交付排期
            </span>
          </div>

          <div className="bg-[#f9f1ec] border-t-2 border-t-[#9a3412] border-b border-[#e5d2c5] grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#e5d2c5]">
            {aiRiskRows.map((risk, idx) => (
              <div key={risk.task} className="p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#e5d2c5]">
                    <span className="text-[16.5px] font-bold text-[#141413]">
                      <span className="text-[#9a3412] text-[13.5px] font-bold mr-2 tabular-nums">
                        05.{idx + 1}
                      </span>
                      {risk.task}
                    </span>
                    <span className="text-[13px] font-semibold text-[#9a3412] whitespace-nowrap">
                      {risk.status}
                    </span>
                  </div>

                  <p className="text-[14.5px] text-[#292524] leading-[1.72]">
                    {highlightNumbers(risk.action)}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#e5d2c5] space-y-1.5 text-[14px] leading-[1.64]">
                  <div>
                    <span className="font-bold text-[#141413] mr-1.5">应对目标：</span>
                    <span className="text-[#292524]">{highlightNumbers(risk.closureTarget)}</span>
                  </div>
                  <div className="text-[#9a3412] font-semibold">
                    当前状态：{highlightNumbers(risk.milestone)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

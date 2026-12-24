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

const committedPlanRows: ActionPlanRow[] = [
  {
    track: "01 会员云盾调优",
    task: "校准规则并补盲区",
    status: "持续优化",
    statusTone: "active",
    action: "[[每周抽查 500+ 笔线上订单]]微调规则，减少强关联误拦，同时上线[[无关联跨平台对打]]和场馆多钱规则。",
    closureTarget: "按节奏将系统直出提升至 [[70% → 75% → 80%]]（27 Q1–Q3），Q4 实现差错率 [[降 50%]]，继续减少人工重复审单。",
    milestone: "每周固定校准",
  },
  {
    track: "02 代理云盾调优",
    task: "自动佣金审核准确率提升",
    status: "运行中",
    statusTone: "active",
    action: "已完成随机派单、线下数据全量上云及自动审核上线；下阶段继续优化佣金审核策略并交叉比对人工审核。",
    closureTarget: "系统自动审核准确率[[稳定达到高精度标准]]，减少人力依赖并据此启用违规预警。",
    milestone: "待会员云盾稳定后接入结果",
  },
  {
    track: "03 信息安全加固",
    task: "推广 L0 权限与统一 L1 字段",
    status: "试点已上线 · 待扩面",
    statusTone: "pending",
    action: "将 L0 [[「绑定关系权限」]]由维护部（WH）试点推广至全部沟通岗，上线[[「凭单查询」]]；联合财务中台等独立系统盘清敏感字段，[[统一管理标准]]。",
    closureTarget: "执行[[「按绑定、按单开权限、完结即收回」]]，减少跨系统漏管。",
    milestone: "WH 已上线 · [[27 Q1]] 扩面",
  },
];

interface EmergingRiskRow {
  code: string;
  title: string;
  status: string;
  mechanism: string;
  defenseGoal: string;
  coordination: string;
}

const emergingAiRisks: EmergingRiskRow[] = [
  {
    code: "04-A",
    title: "应对 AI 实时动态算率套利",
    status: "前瞻预警 · 待协同",
    mechanism:
      "重点关注 AI 新型手段：针对并非提前固定结果、存在操作空间的实时局（如[[轮盘、21 点]]等），AI 可基于实时数据与状态[[动态计算概率]]，比传统外挂更难发现；需联合 [[B 端游戏侧]]评估应对措施。",
    defenseGoal:
      "补齐对[[实时动态策略型违规]]的识别能力，推动 B 端游戏本身建立风控前置与反制机制。",
    coordination: "待专题立项 · 协同 B 端",
  },
  {
    code: "04-B",
    title: "防范 AI 直接接管电脑操作",
    status: "前瞻预警 · 待评估",
    mechanism:
      "类似 [[OpenAI Skydive]] 这类实时看屏并接管键鼠的 AI 能力，可直接操控电脑完成多步骤真实操作，[[行为更接近真人、传统脚本特征难识别]]，是后续需要重点防范的新场景。",
    defenseGoal:
      "提前研究针对[[AI 接管式操作]]的行为识别与反制思路，降低传统脚本检测失效的风险。",
    coordination: "待专题立项 · 持续跟进",
  },
];

interface RoadmapTargetRow {
  index: string;
  item: string;
  q1: string;
  q1Sub: string;
  q2: string;
  q2Sub: string;
  q3: string;
  q3Sub: string;
  q4: string;
  q4Prefix?: string;
  q1Highlight?: boolean;
  q2Highlight?: boolean;
  q3Highlight?: boolean;
  q4Highlight?: boolean;
}

const roadmapTargets: RoadmapTargetRow[] = [
  {
    index: "01",
    item: "会员云盾",
    q1: "70%",
    q1Sub: "系统直出",
    q2: "75%",
    q2Sub: "系统直出",
    q3: "80%",
    q3Sub: "系统直出",
    q4Prefix: "差错率",
    q4: "-50%",
    q1Highlight: true,
    q2Highlight: true,
    q3Highlight: true,
    q4Highlight: true,
  },
  {
    index: "02",
    item: "代理云盾",
    q1: "系统审核和人工审标准拉齐",
    q1Sub: "",
    q2: "系统审核为主 + 人工复核模式 + 人工违规预警",
    q2Sub: "",
    q3: "识别打负模型成熟可用",
    q3Sub: "",
    q4: "—",
  },
  {
    index: "03",
    item: "信息安全",
    q1: "全部站点推全",
    q1Sub: "",
    q2: "—",
    q2Sub: "",
    q3: "—",
    q3Sub: "",
    q4: "—",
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

      {/* 5.2 近期重点：双轨分离（既定落地排期 vs 新兴风险雷达） */}
      <div id="section-5.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.2 近期重点"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "云盾与信息安全主干框架已建立，[[后续重点是在既有框架下完善细节]]、补齐短板并跟踪新型风险。"
            )}
          </p>
        </div>

        {/* 1. 推进节奏（直接列示 27 Q1 / Q2 / Q3 / Q4 明确达成目标） */}
        <div className="report-exhibit-band space-y-3 tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-[#141413]">
            <span className="text-[16px] font-bold text-[#141413]">
              表 5.2-A · 推进节奏
            </span>
          </div>

          <div className="overflow-x-auto border-b border-[#141413]">
            <table className="w-full min-w-[840px] border-collapse text-left bg-[#fcfcfb]">
              <thead>
                <tr className="border-b border-[#c7c4bc] bg-transparent text-[13px] font-bold text-[#52504c]">
                  <th className="w-[16%] px-4 py-2.5">事项</th>
                  <th className="w-[21%] px-4 py-2.5 border-l border-[#e7e4de]">27 Q1 目标</th>
                  <th className="w-[21%] px-4 py-2.5 border-l border-[#e7e4de]">27 Q2 目标</th>
                  <th className="w-[21%] px-4 py-2.5 border-l border-[#e7e4de]">27 Q3 目标</th>
                  <th className="w-[21%] px-4 py-2.5 border-l border-[#e7e4de]">27 Q4 目标</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7e4de]">
                {roadmapTargets.map((row) => (
                  <tr key={row.item}>
                    <td className="px-4 py-3.5 text-[15px] font-bold text-[#141413] whitespace-nowrap">
                      <span className="text-[#1a365d] text-[13px] font-semibold mr-2">
                        {row.index}
                      </span>
                      {row.item}
                    </td>
                    <td className="px-4 py-3.5 border-l border-[#e7e4de]">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span
                          className={
                            row.q1Highlight
                              ? "text-[22px] font-bold text-[#1a365d] leading-none"
                              : "text-[14.5px] font-semibold text-[#141413]"
                          }
                        >
                          {row.q1}
                        </span>
                        {row.q1Sub && (
                          <span className="text-[12.5px] text-[#52504c]">{row.q1Sub}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 border-l border-[#e7e4de]">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span
                          className={
                            row.q2Highlight
                              ? "text-[22px] font-bold text-[#1a365d] leading-none"
                              : row.q2 === "—"
                                ? "text-[14.5px] text-[#787570]"
                                : "text-[14.5px] font-semibold text-[#141413]"
                          }
                        >
                          {row.q2}
                        </span>
                        {row.q2Sub && (
                          <span className="text-[12.5px] text-[#52504c]">{row.q2Sub}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 border-l border-[#e7e4de]">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span
                          className={
                            row.q3Highlight
                              ? "text-[22px] font-bold text-[#1a365d] leading-none"
                              : row.q3 === "—"
                                ? "text-[14.5px] text-[#787570]"
                                : "text-[14.5px] font-semibold text-[#141413]"
                          }
                        >
                          {row.q3}
                        </span>
                        {row.q3Sub && (
                          <span className="text-[12.5px] text-[#52504c]">{row.q3Sub}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 border-l border-[#e7e4de]">
                      <div className="flex flex-wrap items-baseline gap-2">
                        {row.q4Prefix && (
                          <span className="text-[13px] font-medium text-[#52504c]">
                            {row.q4Prefix}
                          </span>
                        )}
                        <span
                          className={
                            row.q4Highlight
                              ? "text-[22px] font-bold text-[#1a365d] leading-none"
                              : row.q4 === "—"
                                ? "text-[14.5px] text-[#787570]"
                                : "text-[14.5px] font-semibold text-[#141413]"
                          }
                        >
                          {row.q4}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. 轨道一：既定落地主线（01–03，已纳入排期推进） */}
        <div className="report-exhibit-band space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-[#141413]">
            <h4 className="text-[16px] font-bold text-[#141413]">
              表 5.2-B · 既定落地主线（01–03）
            </h4>
            <span className="text-[13px] text-[#1a365d] font-medium">
              在建与待收口事项 · 有明确交付节点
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
                {committedPlanRows.map((row) => {
                  const isPending = row.statusTone === "pending";
                  const trackNum = row.track.slice(0, 2);
                  const trackLabel = row.track.slice(3);
                  return (
                    <tr key={row.task}>
                      <td className="font-bold text-[#141413] align-top pr-3 whitespace-nowrap">
                        <span
                          className={`text-[13px] font-bold mr-1.5 ${
                            isPending ? "text-[#8c2d19]" : "text-[#1a365d]"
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
                            row.statusTone === "active" ? "text-[#1a365d]" : "text-[#8c2d19]"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="text-[#262523] leading-relaxed align-top">
                        {highlightNumbers(row.action)}
                      </td>
                      <td className="text-[#141413] leading-relaxed align-top">
                        {highlightNumbers(row.closureTarget)}
                      </td>
                      <td className="text-[#52504c] leading-relaxed align-top">
                        {highlightNumbers(row.milestone)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </ReportTableFrame>
        </div>

        {/* 3. 轨道二：前瞻风险雷达（IIA / Deloitte 独立观察池，与既定排期彻底隔离） */}
        <div className="report-exhibit-band pt-2 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-[#8c2d19]">
            <h4 className="text-[16px] font-bold text-[#8c2d19]">
              表 5.2-C · 前瞻风险雷达（04 新型 AI 对抗手段）
            </h4>
            <span className="text-[12.5px] font-bold text-[#8c2d19] bg-transparent border border-[#8c2d19] px-2 py-0.5 whitespace-nowrap">
              待专题立项 · 非既定排期
            </span>
          </div>

          <div className="overflow-x-auto border-b border-[#8c2d19]">
            <table className="w-full min-w-[740px] border-collapse text-left bg-[#fcfcfb] tabular-nums">
              <thead>
                <tr className="border-b border-[#8c2d19] bg-transparent text-[13px] font-bold text-[#8c2d19]">
                  <th className="w-[20%] px-4 py-2.5">风险类型</th>
                  <th className="w-[37%] px-4 py-2.5">威胁机制与研判</th>
                  <th className="w-[25%] px-4 py-2.5">防范目标</th>
                  <th className="w-[18%] px-4 py-2.5">协同与跟进状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8dcd5]">
                {emergingAiRisks.map((risk) => (
                  <tr key={risk.code}>
                    <td className="px-4 py-4 align-top">
                      <div className="text-[12px] font-bold text-[#8c2d19] mb-1">
                        {risk.code} · {risk.status}
                      </div>
                      <div className="text-[15px] font-bold text-[#141413] leading-snug">
                        {risk.title}
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top text-[14.5px] text-[#262523] leading-[1.68]">
                      {highlightNumbers(risk.mechanism)}
                    </td>
                    <td className="px-4 py-4 align-top text-[14.5px] text-[#141413] leading-[1.68]">
                      {highlightNumbers(risk.defenseGoal)}
                    </td>
                    <td className="px-4 py-4 align-top text-[14px] font-semibold text-[#8c2d19] leading-relaxed">
                      {risk.coordination}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

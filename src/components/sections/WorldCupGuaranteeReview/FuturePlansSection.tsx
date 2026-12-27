import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, FUTURE_PLAN_NODES } from "./utils";
import { InterceptionScissorValidation } from "./InterceptionScissorValidation";

interface TrackMilestone {
  quarter: string;
  text: string;
  metric?: string;
}

interface CommittedTrack {
  index: string;
  name: string;
  positioning: string;
  status: string;
  statusTone: "active" | "pending";
  actions: string[];
  goalHeadline: string;
  milestones: TrackMilestone[];
}

const committedTracks: CommittedTrack[] = [
  {
    index: "01",
    name: "会员云盾",
    positioning: "校准策略 · 补齐两类盲区",
    status: "持续优化",
    statusTone: "active",
    actions: [
      "落地[[人工审核标准流程云盾报告]]，稳固人工尺度并拓展为[[全平台玩家风险评估工具]]（甄别[[优质客户]]与[[风险客户]]）",
      "补齐[[无关联跨平台对打]]与[[场馆多钱]]盲区规则",
    ],
    goalHeadline: "系统直出 65% → 80% · 差错率 -50%",
    milestones: [
      { quarter: "27 Q1", metric: "70%", text: "系统直出" },
      { quarter: "27 Q2", metric: "75%", text: "系统直出" },
      { quarter: "27 Q3", metric: "80%", text: "系统直出" },
      { quarter: "27 Q4", metric: "-50%", text: "差错率" },
    ],
  },
  {
    index: "02",
    name: "代理云盾",
    positioning: "拉齐口径 · 转向系统主导",
    status: "持续优化",
    statusTone: "active",
    actions: [
      "调优[[佣金审核策略权重]]，并与人工交叉比对校准",
      "上线[[人工违规预警]]与[[打负识别]]机制",
    ],
    goalHeadline: "系统主导 + 人工复核 · 打负可用",
    milestones: [
      { quarter: "27 Q1", text: "[[系统审核与人工审核标准拉齐]]" },
      { quarter: "27 Q2", text: "[[系统主导]] + [[人工复核]] + [[违规预警]]" },
      { quarter: "27 Q3", text: "[[打负识别模型]]投入可用" },
    ],
  },
  {
    index: "03",
    name: "信息安全",
    positioning: "绑定关系扩面 · 按单开权",
    status: "试点上线 · 待推全",
    statusTone: "pending",
    actions: [
      "维护试点「[[绑定关系]]」推至全站沟通岗",
      "建设「[[按单开权]]」能力（接单临时开通、完结即收回）",
    ],
    goalHeadline: "按绑定查客户 · 按单开权、完结收回",
    milestones: [
      { quarter: "27 Q1", text: "[[全站点沟通岗绑定扩面]]；按单开权[[待工单全面运行后启用]]" },
    ],
  },
];

interface EmergingRiskRow {
  code: string;
  title: string;
  riskFeature: string;
  defenseGoal: string;
  coordination: string;
}

const emergingAiRisks: EmergingRiskRow[] = [
  {
    code: "04-A",
    title: "AI 实时动态算率套利",
    riskFeature: "针对轮盘、21 点等实时操作局[[动态计算概率]]，比传统外挂更隐蔽。",
    defenseGoal: "协同 B 端游戏侧推进[[风控前置与策略型反制]]。",
    coordination: "待立项 · 协同 B 端",
  },
  {
    code: "04-B",
    title: "AI 直接接管电脑操作",
    riskFeature: "如 [[OpenAI Skydive]] 实时看屏操控键鼠，[[行为近真人]]、传统脚本易失效。",
    defenseGoal: "研究针对[[接管式操作]]的行为序列识别与反制思路。",
    coordination: "待立项 · 持续跟进",
  },
];

interface CoreMetricTarget {
  dimension: string;
  metricName: string;
  q4Value: string;
  target27: string;
  vsQ4: string;
}

const coreTargets: CoreMetricTarget[] = [
  {
    dimension: "人效",
    metricName: "在职人数",
    q4Value: "356 人",
    target27: "≤ 325 人",
    vsQ4: "较 Q4 降 ≥8.7%",
  },
  {
    dimension: "时效",
    metricName: "单均时长",
    q4Value: "2.96 分",
    target27: "≤ 1.80 分",
    vsQ4: "较 Q4 -39.2%",
  },
  {
    dimension: "质量",
    metricName: "差错比例",
    q4Value: "0.337%",
    target27: "≤ 0.170%",
    vsQ4: "较 Q4 约 -50%",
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

      {/* 5.2 近期重点：承接 5.1 目标方向，拆解为 3 条核心主线 + 前瞻 AI 风险观察 */}
      <div id="section-5.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.2 近期重点"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule space-y-3">
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
            {highlightNumbers(
              "紧扣 5.1 由成熟期迈向[[稳定期]]的目标，拆解为[[三条推进主线]]，延续 Q4 [[人效]]、[[时效]]与[[质量]]改善趋势，并对[[新型 AI 风险]]保持跟进。"
            )}
          </p>

          {/* 延续 0.2 年度总结 Q4 口径：人效 · 时效 · 质量三项核心收口目标（直接置于 5.2 标题导语下） */}
          <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] bg-[#fcfcfb] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1] tabular-nums">
            {coreTargets.map((item) => (
              <div
                key={item.dimension}
                className="py-4 md:px-5 first:md:pl-0 last:md:pr-0 flex flex-col gap-1.5 min-w-0"
              >
                <div className="flex items-baseline justify-between gap-2 text-[13px]">
                  <span className="font-bold text-[#141413]">
                    {item.dimension}
                    <span className="mx-1.5 text-[#8a857d] font-normal">·</span>
                    <span className="font-semibold text-[#52504c]">{item.metricName}</span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">
                    {item.vsQ4}
                  </span>
                </div>
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <span className="text-[13.5px] text-[#52504c] whitespace-nowrap">
                    26 Q4 {item.q4Value}
                  </span>
                  <span className="text-[#8a857d] text-[13px]" aria-hidden="true">
                    →
                  </span>
                  <span className="text-[20px] font-bold text-[#1a365d] leading-none tracking-tight whitespace-nowrap">
                    {item.target27}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 一、三条落地主线（主线 · 关键动作 · 推进节奏与目标） */}
        <div className="report-exhibit-band space-y-3 tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">01</span>
              <h4>三条推进主线</h4>
            </div>         
          </div>

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
            {/* 桌面端三栏表头：主线 / 关键动作 / 推进节奏与目标 */}
            <div className="hidden lg:grid lg:grid-cols-[240px_minmax(0,1fr)_minmax(0,1.08fr)] lg:divide-x lg:divide-[#ebe8e1] border-b border-b-[#141413] text-[13px] font-semibold tracking-[0.04em]">
              <div className="py-2.5 pr-5 text-[#141413]">主线</div>
              <div className="py-2.5 px-6 text-[#52504c]">关键动作</div>
              <div className="py-2.5 pl-6 text-[#1a365d]">推进目标</div>
            </div>

            <div className="divide-y divide-[#d6d3cc]">
              {committedTracks.map((track) => {
                const isPending = track.statusTone === "pending";
                return (
                  <article
                    key={track.index}
                    className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)_minmax(0,1.08fr)] lg:divide-x lg:divide-[#ebe8e1] items-stretch"
                  >
                    {/* 1. 主线定位 */}
                    <div className="py-5 sm:py-6 lg:pr-5 flex flex-col justify-start gap-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="text-[16px] sm:text-[16.5px] font-bold text-[#141413]">
                          <span
                            className={`text-[13px] font-semibold mr-2 tabular-nums ${
                              isPending ? "text-[#52504c]" : "text-[#1a365d]"
                            }`}
                          >
                            {track.index}
                          </span>
                          {track.name}
                        </div>
                        <span
                          className={`text-[12.5px] font-semibold whitespace-nowrap ${
                            isPending ? "text-[#52504c]" : "text-[#1a365d]"
                          }`}
                        >
                          {track.status}
                        </span>
                      </div>

                      <div className="text-[13.5px] font-medium text-[#52504c] leading-snug">
                        {track.positioning}
                      </div>
                    </div>

                    {/* 2. 关键动作 */}
                    <div className="py-5 sm:py-6 lg:px-6 flex flex-col justify-center">
                      <div className="lg:hidden text-[12px] font-semibold tracking-[0.04em] text-[#52504c] mb-2">
                        关键动作
                      </div>
                      <ul className="space-y-2 text-[14.5px] text-[#262523] leading-[1.64]">
                        {track.actions.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              className={`mt-[9px] h-1.5 w-1.5 rounded-full shrink-0 ${
                                isPending ? "bg-[#52504c]" : "bg-[#1a365d]"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{highlightNumbers(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 3. 推进节奏与目标 */}
                    <div className="py-5 sm:py-6 lg:pl-6 flex flex-col justify-center gap-2.5">
                      <div className="lg:hidden text-[12px] font-semibold tracking-[0.04em] text-[#1a365d]">
                        推进目标
                      </div>

                      <div className="text-[14.5px] sm:text-[15px] font-bold text-[#1a365d] leading-snug">
                        <span className="text-[12px] font-semibold tracking-[0.04em] text-[#52504c] mr-2">目标</span>
                        {track.goalHeadline}
                      </div>

                      <ol className="space-y-1.5">
                        {track.milestones.map((m) => (
                          <li
                            key={m.quarter}
                            className="grid grid-cols-[54px_minmax(0,1fr)] gap-3 items-baseline text-[13.5px] sm:text-[14px] leading-[1.58]"
                          >
                            <span className="text-[12.5px] font-semibold text-[#1a365d] whitespace-nowrap">
                              {m.quarter}
                            </span>
                            <span className="flex items-baseline gap-2 text-[#141413]">
                              {m.metric && (
                                <span className="font-bold text-[#1a365d] tabular-nums">
                                  {m.metric}
                                </span>
                              )}
                              <span className="font-medium">{highlightNumbers(m.text)}</span>
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* 二、前瞻观察（新型 AI 对抗手段，独立于三条主线排期） */}
        <div className="report-exhibit-band space-y-3 pt-3 tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#52504c] tabular-nums">02</span>
              <h4>前瞻观察</h4>
            </div>
            <span className="text-[13px] sm:text-[14px] font-medium text-[#52504c]">
              独立于三条主线排期 · 保持风险跟进
            </span>
          </div>

          <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] bg-[#fcfcfb] divide-y divide-[#eeebe4]">
            {emergingAiRisks.map((risk) => (
              <article
                key={risk.code}
                className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)_160px] lg:divide-x lg:divide-[#ebe8e1] items-baseline"
              >
                <div className="py-4 sm:py-5 lg:pr-5">
                  <div className="text-[15px] sm:text-[15.5px] font-bold text-[#141413] leading-snug">
                    <span className="text-[13px] font-semibold mr-2 text-[#52504c] tabular-nums">
                      {risk.code}
                    </span>
                    {risk.title}
                  </div>
                </div>

                <div className="py-4 sm:py-5 lg:px-6 space-y-1 text-[14px] leading-[1.6]">
                  <p className="text-[#262523]">
                    <span className="font-semibold text-[#52504c] mr-1.5">机制</span>
                    {highlightNumbers(risk.riskFeature)}
                  </p>
                  <p className="text-[#141413] font-medium">
                    <span className="font-semibold text-[#1a365d] mr-1.5">应对</span>
                    {highlightNumbers(risk.defenseGoal)}
                  </p>
                </div>

                <div className="py-4 sm:py-5 lg:pl-6 text-[13.5px] font-semibold text-[#52504c] whitespace-nowrap">
                  {risk.coordination}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

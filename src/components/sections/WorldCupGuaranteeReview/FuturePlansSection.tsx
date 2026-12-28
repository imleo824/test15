import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, FUTURE_PLAN_NODES } from "./utils";
import { HEADCOUNT, TIMING_METRICS, QUALITY_METRICS } from "./reportMetrics";
import { InterceptionScissorValidation } from "./InterceptionScissorValidation";
import { StrategicPanoramaDiagram } from "./StrategicPanoramaDiagram";

interface TrackMilestone {
  quarter: string;
  text: string;
  metric?: string;
}

interface CommittedTrack {
  index: string;
  name: string;
  dimensions: string[];
  status: string;
  statusTone: "active" | "pending";
  actions: string[];
  goalHeadline: string;
  milestones: TrackMilestone[];
  goalNote?: string;
}

const committedTracks: CommittedTrack[] = [
  {
    index: "01",
    name: "会员云盾",
    dimensions: ["人效", "时效", "质量"],
    status: "持续优化",
    statusTone: "active",
    actions: [
      "[[云盾报告]]：落地[[会员云盾报告与标准化人工审单流程]]，稳固人工尺度和流程，并拓展为[[全平台玩家风险评估工具]]（甄别[[优质客户]]与[[风险客户]]）",
      "[[风险策略]]：[[策略持续迭代]]，不断[[提升策略识别精准度]]",
    ],
    goalHeadline: "系统直出 65% → 80%",
    milestones: [
      { quarter: "27 Q1", metric: "70%", text: "系统直出" },
      { quarter: "27 Q2", metric: "75%", text: "系统直出" },
      { quarter: "27 Q3", metric: "80%", text: "系统直出" },
    ],
    goalNote:
      "说明：直出比例越往后推进，每提升 [[1 个百分点]]，风险都会急剧上升、识别难度更大，对系统策略识别精度与稳定性要求极高。",
  },
  {
    index: "02",
    name: "代理云盾",
    dimensions: ["人效", "质量"],
    status: "持续优化",
    statusTone: "active",
    actions: [
      "[[佣金策略]]：提升[[系统审核精准度]]，调优[[佣金审核策略权重]]，并与人工交叉比对校准",
      "[[打负模型]]：建设并上线[[打负识别模型]]，提升异常代理识别能力",
      "[[违规预警]]：上线[[人工违规预警机制]]，实现审核异常实时监控",
    ],
    goalHeadline: "系统主导 + 人工复核 + 打负可用",
    milestones: [
      { quarter: "27 Q1", text: "[[系统审核与人工审核标准拉齐]]" },
      { quarter: "27 Q2", text: "[[系统主导]] + [[人工复核]] + [[违规预警]]" },
      { quarter: "27 Q3", text: "[[打负识别模型]]投入可用" },
    ],
  },
  {
    index: "03",
    name: "信息安全",
    dimensions: ["安全"],
    status: "试点上线",
    statusTone: "pending",
    actions: [
      "[[更多角色]]：将维护试点「[[绑定关系]]」推至全站，并逐一梳理其他部门适用同一模式的岗位角色",
      "[[按单开权]]：建设「[[按单开权]]」能力（接单临时开通、完结即收回）",
    ],
    goalHeadline: "按绑定查客户 · 按工单自动授权",
    milestones: [
      { quarter: "27 Q1", text: "[[全站点沟通岗绑定扩面]]" },
      { quarter: "27 Q2", text: "[[其他部门适用角色开启]]" },
      { quarter: "27 Q3", text: "按单开权[[待工单全面运行后推动开发]]" },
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
  index: string;
  dimension: string;
  directionLabel: string;
  metricName: string;
  q4Value: string;
  target27: string;
  deltaValue: string;
  changeValue: string;
}

const coreTargets: CoreMetricTarget[] = [
  {
    index: "01",
    dimension: "人效",
    directionLabel: "控规模",
    metricName: "在职人数",
    q4Value: `${HEADCOUNT.q4} 人`,
    target27: `${HEADCOUNT.target27} 人`,
    deltaValue: `${HEADCOUNT.target27Delta} 人`,
    changeValue: HEADCOUNT.target27Pct,
  },
  {
    index: "02",
    dimension: "时效",
    directionLabel: "提效率",
    metricName: "单均时长",
    q4Value: `${TIMING_METRICS.overallQ4.toFixed(2)} 分`,
    target27: TIMING_METRICS.target27,
    deltaValue: "-1.16 分",
    changeValue: "-39.2%",
  },
  {
    index: "03",
    dimension: "质量",
    directionLabel: "压差错",
    metricName: "差错比例",
    q4Value: `${QUALITY_METRICS.rateQ4.toFixed(3)}%`,
    target27: QUALITY_METRICS.target27Rate,
    deltaValue: "-0.167 pp",
    changeValue: "-49.6%",
  },
];

export const FuturePlansSection: React.FC = () => {
  return (
    <div id="section-future-plans" className="report-chapter-content">
      {/* 5.0 战略全链路总图 */}
      <StrategicPanoramaDiagram />

      {/* 5.1 长期目标 */}
      <div id="section-5.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.1 长期目标"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={0} />}
        />
        <InterceptionScissorValidation />
      </div>

      {/* 5.2 近期目标：承接 5.1 目标方向，拆解为 3 条核心主线 + 前瞻 AI 风险观察 */}
      <div id="section-5.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.2 近期目标"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
            {highlightNumbers(
              "拆解为[[三条推进主线]]，对照 26 Q4 延续[[人效]]、[[时效]]与[[质量]]改善趋势并持续[[沉淀风控策略、模型与安全资产]]，同时对[[新型 AI 风险]]保持跟进。"
            )}
          </p>
        </div>

        {/* 延续 0.2 年度总结表达形式：以 26 Q4 为唯一参照基线呈现人效 · 时效 · 质量三项核心目标 */}
        <div className="report-exhibit-band space-y-2.5">
          <div className="overflow-x-auto border-t border-t-[#141413] border-b border-b-[#141413]">
            <table className="w-full min-w-[660px] border-collapse tabular-nums bg-[#fcfcfb] text-[15px]">
              <thead>
                <tr className="border-b border-[#141413] text-[13px] tracking-wide">
                  <th className="py-2.5 pl-0 pr-3 text-left align-bottom font-semibold text-[#52504c] w-[16%]">
                    维度
                  </th>
                  <th className="py-2.5 px-3 text-left align-bottom font-semibold text-[#52504c] w-[16%]">
                    指标名称
                  </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-right align-bottom font-semibold text-[#141413] w-[17%]">
                    <span className="inline-flex items-center justify-end gap-1.5">
                      <span
                        className="inline-block w-2.5 h-2.5 bg-[#fcfcfb] border-[1.5px] border-dashed border-[#1a365d] shrink-0"
                        aria-hidden="true"
                      />
                      <span>27 目标</span>
                    </span>
                    <span className="block text-[12px] font-medium text-[#1a365d] leading-tight mt-0.5">
                      年度收口（规划）
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#52504c] w-[17%]">
                    <span>26 Q4</span>
                    <span className="block text-[12px] font-medium text-[#66635e] leading-tight mt-0.5">
                      基准参照
                    </span>
                  </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-right align-bottom font-semibold text-[#1a365d] w-[17%]">
                    <span>变化</span>
                    <span className="block text-[12px] font-medium text-[#66635e] leading-tight mt-0.5">
                      较 26 Q4
                    </span>
                  </th>
                  <th className="py-2.5 pl-3 pr-0 text-right align-bottom font-semibold text-[#1a365d] w-[17%]">
                    <span>幅度</span>
                    <span className="block text-[12px] font-medium text-[#66635e] leading-tight mt-0.5">
                      较 26 Q4
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {coreTargets.map((item, idx) => {
                  const rowBorder = idx < coreTargets.length - 1 ? "border-b border-[#d6d3cc]" : "";
                  return (
                    <tr key={item.index} className={rowBorder}>
                      <td className="py-3.5 pl-0 pr-3 text-left font-bold text-[#141413] whitespace-nowrap">
                        <div className="grid grid-cols-[20px_auto] gap-x-1.5 items-baseline">
                          <span className="text-[#1a365d] text-[13px] font-bold tabular-nums">
                            {item.index}
                          </span>
                          <span>{item.dimension}</span>
                          <span className="col-start-2 mt-1 text-[12px] font-semibold tracking-[0.04em] text-[#1a365d] leading-tight">
                            {item.directionLabel}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-left text-[#262523] font-medium whitespace-nowrap">
                        {item.metricName}
                      </td>
                      <td className="border-l border-l-[#ebe8e1] py-3.5 pl-4 pr-3 text-right font-bold text-[#141413] whitespace-nowrap">
                        <span>{item.target27}</span>
                        <span
                          className="ml-1 inline-block w-[0.9em] text-center text-[12.5px] font-bold leading-none text-[#1a365d]"
                          title={`较 26 Q4 下降（${item.changeValue}）`}
                          aria-label={`较 26 Q4 下降（${item.changeValue}）`}
                        >
                          ↓
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-right text-[#52504c] whitespace-nowrap">
                        {item.q4Value}
                      </td>
                      <td className="border-l border-l-[#ebe8e1] py-3.5 pl-4 pr-3 text-right text-[#141413] font-semibold text-[15.5px] whitespace-nowrap">
                        {item.deltaValue}
                      </td>
                      <td className="py-3.5 pl-3 pr-0 text-right font-bold text-[16px] text-[#1a365d] whitespace-nowrap">
                        {item.changeValue}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-[13px] text-[#52504c] leading-[1.6]">
            {highlightNumbers(
              `口径说明：以上三项均以 [[26 Q4]] 实绩为参照基准（同 [[0.2]] 全口径统计）；[[27 目标]]列为预期控制上限（即 [[≤ ${HEADCOUNT.target27} 人]]、[[≤ ${TIMING_METRICS.target27}]]、[[≤ ${QUALITY_METRICS.target27Rate}]]，差错比例压降约 [[50%]]），同期通过三条主线持续[[沉淀策略规则、识别模型与安全能力资产]]（对应 [[0.2]] 资产维度）。`
            )}
          </p>
        </div>

        {/* 一、三条落地主线（主线 · 关键动作 · 推进节奏与目标） */}
        <div className="report-module-stack tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">01</span>
              <h4>三条推进主线：会员直出冲 80%、代理系统主导、L0 全站扩面</h4>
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

                      <div className="pt-1 text-[12.5px] font-medium text-[#52504c] tracking-[0.02em]">
                        {track.dimensions.join(" · ")}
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
                              className={`mt-[9px] h-1.5 w-1.5 shrink-0 ${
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

                      {track.goalNote && (
                        <p className="pt-2.5 mt-0.5 border-t border-[#ebe8e1] text-[12.5px] text-[#52504c] leading-[1.6]">
                          {highlightNumbers(track.goalNote)}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* 二、前瞻观察（新型 AI 对抗手段，独立于三条主线排期） */}
        <div className="report-module-stack pt-2 tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#52504c] tabular-nums">02</span>
              <h4>前瞻观察：持续跟进 AI 动态算率与接管操作对抗</h4>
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

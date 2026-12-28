import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, FUTURE_PLAN_NODES } from "./utils";
import { HEADCOUNT, TIMING_METRICS, QUALITY_METRICS } from "./reportMetrics";
import { InterceptionScissorValidation } from "./InterceptionScissorValidation";

interface TrackMilestone {
  quarter: string;
  text: string;
  metric?: string;
}

interface CommittedTrack {
  index: string;
  name: string;
  dimensions: string[];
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
    statusTone: "active",
    actions: [
      "[[云盾报告]]：标准审单并拓展[[全平台风险评估]]",
      "[[风险策略]]：持续迭代策略，[[提升识别精准度]]",
    ],
    goalHeadline: "系统直出 67% → 80%",
    milestones: [
      { quarter: "27 Q1", metric: "70%", text: "系统直出" },
      { quarter: "27 Q2", metric: "75%", text: "系统直出" },
      { quarter: "27 Q3", metric: "80%", text: "系统直出" },
    ],
    goalNote:
      "说明：直出比例越往后推进，每提升 [[1 个百分点]]，识别难度更大、风险都会急剧上升，对系统策略识别精度与稳定性要求极高。",
  },
  {
    index: "02",
    name: "代理云盾",
    dimensions: ["人效", "质量"],
    statusTone: "active",
    actions: [
      "[[佣金策略]]：调优策略权重并与[[人工交叉校准]]",
      "[[打负模型]]：上线[[打负识别模型]]，识别异常代理",
      "[[违规预警]]：上线预警机制，[[实时监控审核异常]]",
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
    statusTone: "pending",
    actions: [
      "[[更多角色]]：「[[绑定关系]]」推至全站并扩面多部门",
      "[[按单开权]]：接单临时开权，[[完结自动收回]]",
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
  defenseGoal?: string;
}

const emergingAiRisks: EmergingRiskRow[] = [
  {
    code: "例 01",
    title: "AI 实时动态算率套利",
    riskFeature: "针对轮盘、21 点等实时操作局[[动态计算概率]]，比传统外挂更隐蔽。",
  },
  {
    code: "例 02",
    title: "AI 直接接管电脑操作",
    riskFeature: "如 [[OpenAI Skydive]] 实时看屏操控键鼠，[[行为近真人]]、传统脚本易失效。",
    defenseGoal: "研究针对[[接管式操作]]的行为序列识别与反制思路。",
  },
  {
    code: "例 03",
    title: "AI 自动化暴力破解与试探",
    riskFeature: "借助 AI [[识别验证码与人机校验]]，自动化开展[[撞库爆破]]、[[账号盗刷]]及[[高频规则边界试探]]。",
    defenseGoal: "强化[[动态人机对抗]]、[[异常频次熔断]]与[[登录/接口行为反制]]。",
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
      {/* 5.1 近期目标：拆解为 3 条核心主线与 27 年量化目标 */}
      <div id="section-5.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.1 近期目标"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={0} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
            {highlightNumbers(
              "拆解为[[三条推进主线]]，延续[[人效]]、[[时效]]与[[质量]]改善趋势并持续[[沉淀风控策略、模型与安全资产]]。"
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
        </div>

        {/* 三条落地主线：单一统一视图（首列整合主线定位、目标与关键动作，右侧对齐 27 Q1→Q3 季度里程碑） */}
        <div className="report-module-stack tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h4>三条推进主线：会员直出 80%、代理系统主导、L0 全站扩面与按单开权</h4>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] font-medium text-[#52504c]">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 bg-[#1a365d]" aria-hidden="true" />
                <span>明确排期节点</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block w-2.5 h-2.5 bg-[#fcfcfb] border-[1.5px] border-dashed border-[#52504c]"
                  aria-hidden="true"
                />
                <span>前置条件就绪后启动</span>
              </span>
            </div>
          </div>

          <div className="report-exhibit-band space-y-2">
            <div className="report-table-hint flex items-center justify-end text-[12px] text-[#66635e] lg:hidden print:hidden">
              ← 左右滑动查看完整季度路线 →
            </div>
            <div className="overflow-x-auto border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
              <table className="w-full min-w-[920px] border-collapse tabular-nums text-[14px]">
                <thead>
                  <tr className="border-b border-[#141413] text-[13px]">
                    <th className="py-3 pl-0 pr-5 text-left align-bottom font-semibold text-[#141413] w-[40%]">
                      <span>推进主线 · 27 年目标与关键动作</span>                   
                    </th>
                    <th className="border-l border-l-[#ebe8e1] py-3 px-4 text-left align-bottom font-bold text-[#141413] w-[20%]">
                      <div className="flex items-center justify-between gap-2">
                        <span>27 Q1</span>
                      </div>
                    </th>
                    <th className="border-l border-l-[#ebe8e1] py-3 px-4 text-left align-bottom font-bold text-[#141413] w-[20%]">
                      <div className="flex items-center justify-between gap-2">
                        <span>27 Q2</span>
                      </div>
                    </th>
                    <th className="border-l border-l-[#ebe8e1] py-3 pl-4 pr-0 text-left align-bottom font-bold text-[#1a365d] w-[20%]">
                      <div className="flex items-center justify-between gap-2">
                        <span>27 Q3</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d6d3cc]">
                  {committedTracks.map((track) => {
                    const isPending = track.statusTone === "pending";
                    return (
                      <tr key={`roadmap-${track.index}`} className="align-top">
                        {/* 首列：整合主线定位、覆盖维度、27 年推进目标与关键动作 */}
                        <td className="py-5 pl-0 pr-5 space-y-3">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <div className="text-[16px] font-bold text-[#141413]">
                              <span
                                className={`text-[13px] font-semibold mr-2 ${
                                  isPending ? "text-[#52504c]" : "text-[#1a365d]"
                                }`}
                              >
                                {track.index}
                              </span>
                              {track.name}
                            </div>
                            <span
                              className={`text-[12px] font-semibold whitespace-nowrap ${
                                isPending ? "text-[#52504c]" : "text-[#1a365d]"
                              }`}
                            >
                              {track.dimensions.join(" · ")}
                            </span>
                          </div>

                          <div className="py-2.5 border-t border-b border-[#ebe8e1]">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="text-[12px] font-semibold text-[#52504c]">27 年推进目标</span>
                              <span className="text-[14.5px] font-bold text-[#1a365d]">
                                {track.goalHeadline}
                              </span>
                            </div>
                          </div>

                          <ul className="space-y-1.5 text-[13.5px] text-[#262523] leading-[1.6]">
                            {track.actions.map((item, idx) => (
                              <li key={idx} className="flex items-center gap-2 whitespace-nowrap">
                                <span
                                  className={`h-1.5 w-1.5 shrink-0 ${
                                    isPending ? "bg-[#52504c]" : "bg-[#1a365d]"
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{highlightNumbers(item)}</span>
                              </li>
                            ))}
                          </ul>

                          {track.goalNote && (
                            <p className="pt-2 border-t border-[#ebe8e1] text-[12px] text-[#52504c] leading-[1.58]">
                              {highlightNumbers(track.goalNote)}
                            </p>
                          )}
                        </td>

                        {/* 右侧三列：27 Q1 / Q2 / Q3 季度里程碑 */}
                        {track.milestones.map((m, mIdx) => {
                          const isConditional = track.index === "03" && mIdx === 2;
                          const isLast = mIdx === track.milestones.length - 1;
                          return (
                            <td
                              key={`${track.index}-${m.quarter}`}
                              className={`border-l border-l-[#ebe8e1] py-5 ${
                                isLast ? "pl-4 pr-0" : "px-4"
                              }`}
                            >
                              <div
                                className={`pl-3 border-l-2 ${
                                  isConditional
                                    ? "border-dashed border-[#52504c]"
                                    : isLast
                                      ? "border-[#1a365d]"
                                      : "border-[#1a365d]/45"
                                } space-y-2`}
                              >
                                <div className="flex items-baseline justify-between gap-2">
                                  {m.metric ? (
                                    <span className="text-[20px] font-bold text-[#1a365d] leading-none">
                                      {m.metric}
                                    </span>
                                  ) : (
                                    <span
                                      className={`text-[12px] font-semibold tracking-[0.03em] ${
                                        isConditional
                                          ? "text-[#52504c]"
                                          : isLast
                                            ? "text-[#1a365d]"
                                            : "text-[#52504c]"
                                      }`}
                                    >
                                      {isConditional ? "条件启动" : isLast ? "达标可用" : "推进节点"}
                                    </span>
                                  )}
                                  {m.metric && (
                                    <span className="text-[11.5px] font-medium text-[#52504c]">
                                      {mIdx === 0 ? "+3.0pp" : "+5.0pp"}
                                    </span>
                                  )}
                                </div>

                                <div className="text-[14px] font-medium text-[#141413] leading-[1.58]">
                                  {highlightNumbers(m.text)}
                                </div>

                                {m.metric && (
                                  <div className="h-1.5 w-full bg-[#efede7]" aria-hidden="true">
                                    <div
                                      className="h-full bg-[#1a365d]"
                                      style={{ width: m.metric }}
                                    />
                                  </div>
                                )}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

      {/* 5.2 长期目标 */}
      <div id="section-5.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.2 长期目标"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={1} />}
        />
        <InterceptionScissorValidation />
      </div>

      {/* 5.3 持续更新：全篇清醒收尾——不盲目乐观，长期持续高速迭代 */}
      <div id="section-5.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title={
            <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span>5.3 持续更新</span>            
            </span>
          }
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={2} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
            {highlightNumbers(
              "阶段成效与体系初成[[不代表一劳永逸]]，切忌因此产生[[盲目乐观]]；面对全新套利手法与外部变量演化，防御天然慢半拍，唯一解法是保持[[长期、持续、一刻不能停的高速迭代]]。"
            )}
          </p>
        </div>

        {/* 一、为什么不能停：三项攻防现实（前提约束 → 外部冲击 → 常态铁律） */}
        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1] items-stretch tabular-nums">
          <div className="py-5 sm:py-6 md:pr-6 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12.5px] font-semibold text-[#52504c]">01 现实约束</span>
                <span className="text-[12px] font-medium text-[#66635e]">不存在一劳永逸</span>
              </div>
              <h4 className="text-[16px] font-bold text-[#141413] leading-snug">
                防御天然滞后，规则永远慢半拍
              </h4>
            </div>
            <p className="text-[14px] sm:text-[14.5px] text-[#262523] leading-[1.68]">
              {highlightNumbers("任何风控规则与模型均基于已知样本沉淀；面对全新作弊与套利手段，系统天然存在[[识别窗口期与响应滞后]]，无法指望一套策略[[一劳永逸]]。")}
            </p>
          </div>

          <div className="py-5 sm:py-6 md:px-6 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12.5px] font-semibold text-[#52504c]">02 外部冲击</span>
                <span className="text-[12px] font-medium text-[#66635e]">四类变量不停</span>
              </div>
              <h4 className="text-[16px] font-bold text-[#141413] leading-snug">
                攻击面随业务与环境持续漂移
              </h4>
            </div>
            <p className="text-[14px] sm:text-[14.5px] text-[#262523] leading-[1.68]">
              {highlightNumbers("外部的[[新游戏]]、[[新人员]]、[[新技术]]、[[新政策]]持续动态变化；今天有效的阈值与特征，会随对手工具升级而[[迅速钝化失效]]。")}
            </p>
          </div>

          <div className="py-5 sm:py-6 md:pl-6 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12.5px] font-semibold text-[#1a365d]">03 运行铁律</span>
                <span className="text-[12px] font-semibold text-[#1a365d]">停更即退化</span>
              </div>
              <h4 className="text-[16px] font-bold text-[#1a365d] leading-snug">
                把高速更新固化为不停歇的常态
              </h4>
            </div>
            <p className="text-[14px] sm:text-[14.5px] text-[#141413] leading-[1.68]">
              {highlightNumbers("时刻[[保持警觉、居安思危]]，将策略校准、样本回流与系统升级作为[[长期高频常态]]，持续拔高[[综合防御能力与响应速度]]。")}
            </p>
          </div>
        </div>

        {/* 二、无终点迭代闭环：打破“建好即结束”的线性预期 */}
        <div className="report-exhibit-band border border-[#d6d3cc] border-t-2 border-t-[#141413] bg-[#fcfcfb] tabular-nums">
          <div className="px-4 sm:px-5 py-2.5 border-b border-[#ebe8e1] flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[13px] font-bold text-[#141413] tracking-[0.02em]">
              风控攻防常态闭环（无终点循环 · 周期归零重来）
            </span>
            <span className="text-[12.5px] font-medium text-[#52504c]">
              体系建好只是起点，而非结束
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
            <div className="p-4 sm:p-5 flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12px] font-bold text-[#52504c]">01 外部异动</span>
                <span className="hidden md:inline text-[#9c968c] text-[13px]" aria-hidden="true">→</span>
              </div>
              <div className="text-[14.5px] font-bold text-[#141413]">新玩法 / 新工具出现</div>
              <p className="text-[13px] text-[#52504c] leading-[1.55]">
                新游戏上线、灰产更换手段或技术门槛下降，触发新型套利试探。
              </p>
            </div>

            <div className="p-4 sm:p-5 flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12px] font-bold text-[#52504c]">02 暴露滞后</span>
                <span className="hidden md:inline text-[#9c968c] text-[13px]" aria-hidden="true">→</span>
              </div>
              <div className="text-[14.5px] font-bold text-[#141413]">旧规则与阈值钝化</div>
              <p className="text-[13px] text-[#52504c] leading-[1.55]">
                既有策略出现识别盲区，必须第一时间承认滞后、不迷信历史经验。
              </p>
            </div>

            <div className="p-4 sm:p-5 flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12px] font-bold text-[#1a365d]">03 高速更新</span>
                <span className="hidden md:inline text-[#1a365d] text-[13px]" aria-hidden="true">→</span>
              </div>
              <div className="text-[14.5px] font-bold text-[#1a365d]">策略、模型与流程重配</div>
              <p className="text-[13px] text-[#262523] leading-[1.55]">
                快速抽样复盘并回流特征、调整规则参数或升级拦截机制。
              </p>
            </div>

            <div className="p-4 sm:p-5 flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12px] font-bold text-[#1a365d]">04 能力抬升</span>
                <span className="text-[12px] font-semibold text-[#1a365d]">↺ 归零重来</span>
              </div>
              <div className="text-[14.5px] font-bold text-[#141413]">重塑防线并待命下一轮</div>
              <p className="text-[13px] text-[#52504c] leading-[1.55]">
                暂时封堵当轮漏洞，同时预判下一波变异，进入下一轮迭代周期。
              </p>
            </div>
          </div>

          <div className="px-4 sm:px-5 py-2.5 border-t border-dashed border-[#1a365d]/45 flex items-center justify-between gap-3 text-[12.5px]">
            <span className="font-semibold text-[#1a365d]">
              ↺ 持续回环：一旦停止迭代，防御水位将迅速被外部新手段反超
            </span>
            <span className="hidden sm:inline text-[#52504c] whitespace-nowrap">
              长期 · 持续 · 不停歇
            </span>
          </div>
        </div>

        {/* 三、典型例证：前瞻观察（外部技术演进倒逼持续更新） */}
        <div className="report-module-stack pt-2 tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">例证</span>
              <h4>前瞻观察：跟进 AI 实时算率、接管操作与暴力破解三类新风险</h4>
            </div>
            <span className="text-[13px] sm:text-[14px] font-medium text-[#52504c]">
              以新技术演进为例 · 说明为何必须长期保持高速更新
            </span>
          </div>

          <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] bg-[#fcfcfb] divide-y divide-[#eeebe4]">
            {emergingAiRisks.map((risk) => (
              <article
                key={risk.code}
                className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] lg:divide-x lg:divide-[#ebe8e1] items-baseline"
              >
                <div className="py-4 sm:py-5 lg:pr-5">
                  <div className="text-[15px] sm:text-[15.5px] font-bold text-[#141413] leading-snug">
                    <span className="text-[13px] font-semibold mr-2 text-[#1a365d] tabular-nums">
                      {risk.code}
                    </span>
                    {risk.title}
                  </div>
                </div>

                <div className="py-4 sm:py-5 lg:pl-6 space-y-1 text-[14px] leading-[1.6]">
                  <p className="text-[#262523]">
                    <span className="font-semibold text-[#52504c] mr-1.5">机制</span>
                    {highlightNumbers(risk.riskFeature)}
                  </p>
                  {risk.defenseGoal && (
                    <p className="text-[#141413] font-medium">
                      <span className="font-semibold text-[#1a365d] mr-1.5">应对</span>
                      {highlightNumbers(risk.defenseGoal)}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

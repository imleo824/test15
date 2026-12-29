import React from "react";
import { ReportSectionHeader, ReportSubsectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, FUTURE_PLAN_NODES } from "./utils";
import { HEADCOUNT, TIMING_METRICS, QUALITY_METRICS } from "./reportMetrics";
import { InterceptionScissorValidation } from "./InterceptionScissorValidation";

interface TrackAction {
  label: string;
  detail: string;
}

interface TrackMilestone {
  quarter: string;
  stage?: string;
  text: string;
  metricPct?: number;
  deltaLabel?: string;
  conditional?: boolean;
}

interface CommittedTrack {
  index: string;
  name: string;
  dimensions: string[];
  actions: TrackAction[];
  goalHeadline: string;
  baselinePct?: number;
  milestones: TrackMilestone[];
  goalNote?: string;
}

const QUARTER_COLUMNS = ["27 Q1", "27 Q2", "27 Q3"] as const;

const committedTracks: CommittedTrack[] = [
  {
    index: "01",
    name: "会员云盾",
    dimensions: ["人效", "时长", "质量"],
    actions: [
      { label: "云盾报告", detail: "统一审单标准并拓展[[全平台风险评估]]" },
      { label: "风险策略", detail: "持续迭代策略，[[提升识别精准度]]" },
    ],
    goalHeadline: "系统直出 67% → 80%",
    baselinePct: 67,
    milestones: [
      { quarter: "27 Q1", metricPct: 70, deltaLabel: "较 Q4 +3pp", text: "系统直出占比" },
      { quarter: "27 Q2", metricPct: 75, deltaLabel: "环比 +5pp", text: "系统直出占比" },
      { quarter: "27 Q3", metricPct: 80, deltaLabel: "环比 +5pp", text: "系统直出占比" },
    ],
    goalNote: "注：直出基数越高，每再提 [[1 个百分点]]，识别难度与漏放风险同步攀升。",
  },
  {
    index: "02",
    name: "代理云盾",
    dimensions: ["人效", "质量"],
    actions: [
      { label: "佣金策略", detail: "调优策略权重并与[[人工交叉校准]]" },
      { label: "打负模型", detail: "上线[[打负识别模型]]，识别异常代理" },
      { label: "人工复审", detail: "上线比对与复审机制，[[实时拦截审核异常]]" },
    ],
    goalHeadline: "系统主导 + 人工复核 + 打负可用",
    milestones: [
      { quarter: "27 Q1", stage: "标准统一", text: "系统审核与人工初审口径对齐" },
      { quarter: "27 Q2", stage: "系统主导", text: "系统主导 + 人工复核 + 人工复审" },
      { quarter: "27 Q3", stage: "打负可用", text: "[[打负识别模型]]投入可用" },
    ],
  },
  {
    index: "03",
    name: "信息安全",
    dimensions: ["安全"],
    actions: [
      { label: "更多角色", detail: "「[[绑定关系]]」推至全站并扩面多部门" },
      { label: "凭单查询", detail: "接单临时开权，[[完结自动收回]]" },
    ],
    goalHeadline: "按绑定查客户 · 按工单临时授权",
    milestones: [
      { quarter: "27 Q1", stage: "绑定扩面", text: "全站点沟通岗推开绑定关系" },
      { quarter: "27 Q2", stage: "按需开启", text: "其他部门适用角色按需扩面" },
      { quarter: "27 Q3", stage: "凭单查询", text: "工单稳定后启动，[[完结自动收回]]", conditional: true },
    ],
  },
];

interface LoopStage {
  index: string;
  title: string;
  summary: string;
  detail: string;
  isFocus?: boolean;
}

const iterationStages: LoopStage[] = [
  {
    index: "01",
    title: "外部变化",
    summary: "新玩法与新工具出现",
    detail: "[[新游戏、新人员、新技术、新政策]]持续演进，触发新型套利试探。",
  },
  {
    index: "02",
    title: "规则滞后",
    summary: "防御天然慢半拍",
    detail: "规则依托已知样本构建，面对新手法必有[[识别窗口期]]，旧阈值逐步钝化。",
  },
  {
    index: "03",
    title: "高频更新",
    summary: "固化为日常校准节奏",
    detail: "按周[[抽样复盘、回流样本与升级参数]]，同步抬高识别能力与响应速度。",
    isFocus: true,
  },
  {
    index: "04",
    title: "防线重构",
    summary: "封堵当轮并预判变异",
    detail: "封堵当前漏洞后归零进入下一轮周期，避免策略长期固化。",
  },
];

interface EmergingRiskRow {
  code: string;
  title: string;
  riskFeature: string;
  defenseGoal: string;
}

const emergingAiRisks: EmergingRiskRow[] = [
  {
    code: "01",
    title: "AI 实时动态算率套利",
    riskFeature: "针对轮盘、21 点等实时操作局[[动态计算概率]]，比传统外挂更隐蔽。",
    defenseGoal: "围绕局内耗时、押注节奏与异常高胜率路径，建立[[行为时序识别]]与复核机制。",
  },
  {
    code: "02",
    title: "AI 直接接管电脑操作",
    riskFeature: "如 [[OpenAI Skydive]] 实时看屏操控键鼠，行为近真人、传统脚本检测易失效。",
    defenseGoal: "研究针对[[接管式操作]]的行为序列识别与反制思路。",
  },
  {
    code: "03",
    title: "AI 自动化暴力破解与试探",
    riskFeature: "借助 AI 识别验证码与人机校验，自动化开展[[撞库爆破、账号盗刷]]及高频试探。",
    defenseGoal: "强化[[动态人机对抗与异常频次熔断]]，收紧登录与接口防护。",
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
    dimension: "时长",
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
    deltaValue: "-0.167pp",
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
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
            {highlightNumbers(
              "拆解为三条推进主线，延续[[人效、时长与质量]]改善趋势，积累风控策略、模型与安全资产。"
            )}
          </p>
        </div>

        {/* 延续 0.2 年度总结表达形式：以 26 Q4 为唯一参照基线呈现人效 · 时长 · 质量三项核心目标 */}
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
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-right align-bottom font-semibold text-[#52504c] w-[17%]">
                    <span>26 Q4</span>
                    <span className="block text-[12px] font-medium text-[#66635e] leading-tight mt-0.5">
                      期末值（基线）
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#141413] w-[17%]">
                    <span className="inline-flex items-center justify-end gap-1.5">
                      <span
                        className="inline-block w-2.5 h-2.5 bg-[#fcfcfb] border-[1.5px] border-dashed border-[#1a365d] shrink-0"
                        aria-hidden="true"
                      />
                      <span>27 计划</span>
                    </span>
                    <span className="block text-[12px] font-medium text-[#1a365d] leading-tight mt-0.5">
                      目标值
                    </span>
                  </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-right align-bottom font-semibold text-[#1a365d] w-[17%]">
                    <span>绝对变化</span>
                    <span className="block text-[12px] font-medium text-[#66635e] leading-tight mt-0.5">
                      差值 / pp
                    </span>
                  </th>
                  <th className="py-2.5 pl-3 pr-0 text-right align-bottom font-semibold text-[#1a365d] w-[17%]">
                    <span>相对幅度</span>
                    <span className="block text-[12px] font-medium text-[#66635e] leading-tight mt-0.5">
                      %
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
                      <td className="border-l border-l-[#ebe8e1] py-3.5 pl-4 pr-3 text-right text-[#52504c] whitespace-nowrap">
                        {item.q4Value}
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-[#141413] whitespace-nowrap">
                        <span>{item.target27}</span>
                        <span
                          className="ml-1 inline-block w-[0.9em] text-center text-[12.5px] font-bold leading-none text-[#1a365d]"
                          title={`较 26 Q4 下降（${item.changeValue}）`}
                          aria-label={`较 26 Q4 下降（${item.changeValue}）`}
                        >
                          ↓
                        </span>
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

        {/* 三条推进主线：共享时间轴季度路线图矩阵（消除重复季度标签与双层嵌套） */}
        <div className="report-module-stack tabular-nums">
          <ReportSubsectionHeader
            title="三条推进主线"
            rightContent={
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] font-medium text-[#52504c]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block w-2 h-2 bg-[#1a365d]" aria-hidden="true" />
                  <span>明确排期</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block w-2 h-2 bg-[#fcfcfb] border-[1.5px] border-dashed border-[#52504c]"
                    aria-hidden="true"
                  />
                  <span>条件启动</span>
                </span>
              </div>
            }
          />

          <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
            {/* 桌面端共享表头（单次声明季度坐标） */}
            <div className="hidden lg:grid lg:grid-cols-[minmax(0,35%)_repeat(3,minmax(0,1fr))] border-b border-[#141413] text-[13px] tracking-[0.02em]">
              <div className="py-2.5 pr-6 font-semibold text-[#52504c]">
                主线与核心抓手
              </div>
              {QUARTER_COLUMNS.map((q, qIdx) => (
                <div
                  key={q}
                  className={`py-2.5 px-4 flex items-baseline justify-between border-l border-[#eeebe4] font-bold ${
                    qIdx === QUARTER_COLUMNS.length - 1 ? "text-[#1a365d] pr-0" : "text-[#141413]"
                  }`}
                >
                  <span>{q}</span>
                  {qIdx < QUARTER_COLUMNS.length - 1 && (
                    <span className="text-[11px] font-normal text-[#66635e]" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* 三条推进泳道 */}
            <div className="divide-y divide-[#d6d3cc]">
              {committedTracks.map((track) => {
                const isLastTrack = track.index === "03";
                return (
                  <article
                    key={`roadmap-${track.index}`}
                    className="grid grid-cols-1 lg:grid-cols-[minmax(0,35%)_repeat(3,minmax(0,1fr))] items-stretch"
                  >
                    {/* 首列：主线定位、目标与关键抓手 */}
                    <div className="py-6 lg:pr-6 flex flex-col justify-between gap-3">
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <div className="flex items-baseline justify-between gap-3">
                            <h5 className="text-[17px] font-bold text-[#141413] tracking-tight whitespace-nowrap">
                              <span
                                className={`text-[13px] font-bold mr-2 ${
                                  isLastTrack ? "text-[#52504c]" : "text-[#1a365d]"
                                }`}
                              >
                                {track.index}
                              </span>
                              {track.name}
                            </h5>
                            <span className="text-[12px] font-medium text-[#52504c] whitespace-nowrap">
                              {track.dimensions.join(" · ")}
                            </span>
                          </div>
                          <p className="text-[13.5px] font-semibold text-[#1a365d] leading-[1.45]">
                            {track.goalHeadline}
                          </p>
                        </div>

                        <dl className="space-y-1.5 text-[13.5px] leading-[1.55]">
                          {track.actions.map((action) => (
                            <div
                              key={action.label}
                              className="grid grid-cols-[60px_minmax(0,1fr)] gap-x-2 items-baseline"
                            >
                              <dt className="font-semibold text-[#141413] whitespace-nowrap">
                                {action.label}
                              </dt>
                              <dd className="text-[#262523]">
                                {highlightNumbers(action.detail)}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      {track.goalNote && (
                        <p className="text-[12px] text-[#66635e] leading-[1.55]">
                          {highlightNumbers(track.goalNote)}
                        </p>
                      )}
                    </div>

                    {/* 右侧 3 列：桌面端水平连续时间轨 + 移动端垂直节点 */}
                    {track.milestones.map((m, mIdx) => {
                      const isFinal = mIdx === track.milestones.length - 1;
                      const isConditional = Boolean(m.conditional);
                      const baseline = track.baselinePct ?? 0;
                      const target = m.metricPct ?? 0;
                      const gainPct = Math.max(0, target - baseline);

                      return (
                        <div
                          key={`${track.index}-${m.quarter}`}
                          className={`relative border-t lg:border-t-0 lg:border-l border-[#eeebe4] py-4 lg:py-6 lg:px-4 flex flex-col justify-start ${
                            isFinal ? "lg:pr-0" : ""
                          }`}
                        >
                          {/* 桌面端统一时间轨锚点 + 水平连接线 */}
                          <div className="hidden lg:flex items-center mb-4 h-3" aria-hidden="true">
                            <span
                              className={`w-2 h-2 shrink-0 ${
                                isConditional
                                  ? "bg-[#fcfcfb] border-[1.5px] border-dashed border-[#52504c]"
                                  : isFinal
                                    ? "bg-[#1a365d]"
                                    : "bg-[#1a365d]/80"
                              }`}
                            />
                            {!isFinal && (
                              <span
                                className={`flex-1 ml-1.5 h-0 ${
                                  track.milestones[mIdx + 1]?.conditional
                                    ? "border-t border-dashed border-[#52504c]/70"
                                    : "border-t border-[#1a365d]/35"
                                }`}
                              />
                            )}
                          </div>

                          {/* 移动端季度锚标 */}
                          <div className="flex lg:hidden items-center gap-2 mb-1.5">
                            <span
                              className={`w-2 h-2 shrink-0 ${
                                isConditional
                                  ? "bg-[#fcfcfb] border-[1.5px] border-dashed border-[#52504c]"
                                  : "bg-[#1a365d]"
                              }`}
                              aria-hidden="true"
                            />
                            <span className="text-[12.5px] font-bold text-[#141413]">
                              {m.quarter}
                            </span>
                            {isConditional && (
                              <span className="text-[12px] text-[#52504c]">· 条件启动</span>
                            )}
                          </div>

                          {/* 量化节点（Track 01：单一精准基线刻度条） */}
                          {m.metricPct !== undefined ? (
                            <div className="flex flex-col gap-2">
                              <div className="flex items-baseline justify-between gap-2">
                                <span
                                  className={`text-[26px] font-bold leading-none tracking-tight ${
                                    isFinal ? "text-[#1a365d]" : "text-[#141413]"
                                  }`}
                                >
                                  {m.metricPct}%
                                </span>
                                <span className="text-[12px] font-medium text-[#52504c] whitespace-nowrap">
                                  {m.deltaLabel}
                                </span>
                              </div>
                              <p className="text-[13px] text-[#52504c] leading-[1.45]">
                                {m.text}
                              </p>
                              <div
                                className="relative mt-1.5 h-[7px] w-full bg-[#eeebe4]"
                                role="img"
                                aria-label={`${m.quarter} 系统直出目标 ${m.metricPct}%（基线 ${baseline}%）`}
                              >
                                <div
                                  className="absolute inset-y-0 left-0 bg-[#cfcbc2]"
                                  style={{ width: `${baseline}%` }}
                                />
                                <div
                                  className="absolute inset-y-0 bg-[#1a365d]"
                                  style={{ left: `${baseline}%`, width: `${gainPct}%` }}
                                />
                                <span
                                  className="absolute -top-[3px] -bottom-[3px] w-[1px] bg-[#141413]"
                                  style={{ left: `${baseline}%` }}
                                />
                              </div>
                              <div className="flex items-center justify-between text-[11px] text-[#66635e] leading-none pt-0.5">
                                <span>基线 {baseline}%</span>
                                <span className="font-medium text-[#1a365d]">+{gainPct}pp</span>
                              </div>
                            </div>
                          ) : (
                            /* 定性阶段节点（Track 02 / 03） */
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                                <span
                                  className={`text-[15.5px] font-bold leading-snug ${
                                    isConditional
                                      ? "text-[#52504c]"
                                      : isFinal
                                        ? "text-[#1a365d]"
                                        : "text-[#141413]"
                                  }`}
                                >
                                  {m.stage}
                                </span>
                                {isConditional && (
                                  <span className="hidden lg:inline text-[11.5px] font-medium text-[#52504c]">
                                    条件启动
                                  </span>
                                )}
                              </div>
                              <p
                                className={`text-[13.5px] leading-[1.6] ${
                                  isConditional ? "text-[#52504c]" : "text-[#262523]"
                                }`}
                              >
                                {highlightNumbers(m.text)}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </article>
                );
              })}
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
          title="5.3 持续更新"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={2} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
            {highlightNumbers(
              "体系初成不代表一劳永逸，防御天然滞后于新手法，必须保持[[高频迭代]]。"
            )}
          </p>
        </div>

        {/* 一、攻防演进闭环：左侧 SVG 周期示意 + 右侧四步结构化清单 */}
        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] grid grid-cols-1 lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] items-stretch tabular-nums">
          {/* 左：极简出版级闭环示意图 */}
          <div className="py-6 sm:py-7 lg:pr-8 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-[#eeebe4]">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[13px] font-semibold text-[#52504c] tracking-[0.02em]">
                攻防演进闭环
              </span>
              <span className="text-[12px] text-[#66635e]">
                按周复盘 · 动态校准
              </span>
            </div>

            <div className="flex-1 flex items-center justify-center py-2">
              <svg
                viewBox="0 0 420 340"
                className="w-full max-w-[390px] h-auto select-none"
                role="img"
                aria-label="风控攻防演进闭环：01 外部变化引发 02 规则滞后，依靠 03 高频更新驱动 04 防线重构，并持续回环校准下一轮变化。"
              >
                <defs>
                  <marker
                    id="loop-arrow-muted"
                    viewBox="0 0 8 8"
                    refX="6"
                    refY="4"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M1 1.5 L6.5 4 L1 6.5" fill="none" stroke="#66635e" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
                  </marker>
                  <marker
                    id="loop-arrow-accent"
                    viewBox="0 0 8 8"
                    refX="6"
                    refY="4"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M1 1.5 L6.5 4 L1 6.5" fill="none" stroke="#1a365d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </marker>
                </defs>

                {/* 内参考环（极克制建筑刻度线） */}
                <circle
                  cx="210"
                  cy="170"
                  r="122"
                  fill="none"
                  stroke="#e5e2da"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />

                {/* 四段顺时针闭环箭头弧（严格落在 r=122 同心圆上，与节点框保持对称呼吸间距） */}
                {/* 01 -> 02 (-54° → -19°) */}
                <path
                  d="M 281.7 71.3 A 122 122 0 0 1 325.4 130.3"
                  fill="none"
                  stroke="#66635e"
                  strokeWidth="1.4"
                  markerEnd="url(#loop-arrow-muted)"
                />
                {/* 02 -> 03 (+19° → +52°) */}
                <path
                  d="M 325.4 209.7 A 122 122 0 0 1 285.1 266.1"
                  fill="none"
                  stroke="#66635e"
                  strokeWidth="1.4"
                  markerEnd="url(#loop-arrow-muted)"
                />
                {/* 03 -> 04 (+128° → +161°，普鲁士蓝主控力) */}
                <path
                  d="M 134.9 266.1 A 122 122 0 0 1 94.6 209.7"
                  fill="none"
                  stroke="#1a365d"
                  strokeWidth="1.8"
                  markerEnd="url(#loop-arrow-accent)"
                />
                {/* 04 -> 01 (-161° → -126°，持续回环校准) */}
                <path
                  d="M 94.6 130.3 A 122 122 0 0 1 138.3 71.3"
                  fill="none"
                  stroke="#1a365d"
                  strokeWidth="1.6"
                  strokeDasharray="5 3"
                  markerEnd="url(#loop-arrow-accent)"
                />

                {/* 中心锚点 */}
                <circle cx="210" cy="170" r="54" fill="#fcfcfb" />
                <text
                  x="210"
                  y="165"
                  textAnchor="middle"
                  fill="#141413"
                  fontSize="14.5"
                  fontWeight="700"
                  fontFamily="var(--font-display, serif)"
                >
                  常态迭代
                </text>
                <line x1="186" y1="175" x2="234" y2="175" stroke="#d6d3cc" strokeWidth="1" />
                <text
                  x="210"
                  y="192"
                  textAnchor="middle"
                  fill="#52504c"
                  fontSize="11.5"
                  fontWeight="500"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  按周校准
                </text>

                {/* 节点 01：外部变化（顶部，中心 r=122） */}
                <g transform="translate(210, 48)">
                  <rect x="-60" y="-22" width="120" height="44" fill="#fcfcfb" stroke="#141413" strokeWidth="1.2" />
                  <text x="0" y="-3" textAnchor="middle" fill="#66635e" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    01
                  </text>
                  <text x="0" y="13" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    外部变化
                  </text>
                </g>

                {/* 节点 02：规则滞后（右侧，中心 r=122） */}
                <g transform="translate(332, 170)">
                  <rect x="-56" y="-22" width="112" height="44" fill="#fcfcfb" stroke="#66635e" strokeWidth="1.2" />
                  <text x="0" y="-3" textAnchor="middle" fill="#66635e" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    02
                  </text>
                  <text x="0" y="13" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    规则滞后
                  </text>
                </g>

                {/* 节点 03：高频更新（底部核心可控点，唯一普鲁士蓝实底，中心 r=122） */}
                <g transform="translate(210, 292)">
                  <rect x="-64" y="-24" width="128" height="48" fill="#1a365d" stroke="#1a365d" strokeWidth="1.5" />
                  <text x="0" y="-4" textAnchor="middle" fill="#d8e2ee" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    03 · 核心可控
                  </text>
                  <text x="0" y="13" textAnchor="middle" fill="#fcfcfb" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    高频更新
                  </text>
                </g>

                {/* 节点 04：防线重构（左侧，中心 r=122） */}
                <g transform="translate(88, 170)">
                  <rect x="-56" y="-22" width="112" height="44" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.35" />
                  <text x="0" y="-3" textAnchor="middle" fill="#1a365d" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    04
                  </text>
                  <text x="0" y="13" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    防线重构
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* 右：四步结构化索引表 */}
          <div className="divide-y divide-[#eeebe4] flex flex-col justify-center lg:pl-8 py-2">
            {iterationStages.map((stage) => (
              <div
                key={stage.index}
                className="py-5 grid grid-cols-[36px_minmax(0,1fr)] gap-x-3 items-baseline"
              >
                <span
                  className={`text-[14px] font-bold tracking-tight ${
                    stage.isFocus ? "text-[#1a365d]" : "text-[#66635e]"
                  }`}
                >
                  {stage.index}
                </span>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h5
                      className={`text-[16px] font-bold leading-snug ${
                        stage.isFocus ? "text-[#1a365d]" : "text-[#141413]"
                      }`}
                    >
                      {stage.title}
                    </h5>
                    <span className="text-[13px] font-medium text-[#52504c]">
                      {stage.summary}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#262523] leading-[1.64]">
                    {highlightNumbers(stage.detail)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 二、典型例证：前瞻观察（标准 Booktabs 三线对照表：风险类型 / 攻击特征 / 应对方向） */}
        <div className="report-module-stack pt-2 tabular-nums">
          <ReportSubsectionHeader
            title="前瞻观察 · AI 新型风险类型"
            rightContent={
              <span className="text-[12.5px] font-medium text-[#52504c]">
                外部技术演进倒逼防御迭代
              </span>
            }
          />

          <div className="report-exhibit-band overflow-x-auto border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
            <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#141413] text-[13px] font-semibold tracking-[0.03em] text-[#52504c]">
                  <th className="py-2.5 pl-0 pr-4 w-[28%]">风险类型</th>
                  <th className="py-2.5 px-4 w-[36%]">攻击特征与演进机制</th>
                  <th className="py-2.5 pl-4 pr-0 w-[36%]">应对方向</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eeebe4]">
                {emergingAiRisks.map((risk) => (
                  <tr key={risk.code}>
                    <td className="py-4 pl-0 pr-4 align-top">
                      <div className="grid grid-cols-[26px_minmax(0,1fr)] gap-x-1.5 items-baseline">
                        <span className="text-[13px] font-bold text-[#1a365d]">
                          {risk.code}
                        </span>
                        <span className="text-[15px] font-bold text-[#141413] leading-snug">
                          {risk.title}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 align-top text-[#262523] leading-[1.64]">
                      {highlightNumbers(risk.riskFeature)}
                    </td>
                    <td className="py-4 pl-4 pr-0 align-top text-[#141413] leading-[1.64]">
                      {highlightNumbers(risk.defenseGoal)}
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

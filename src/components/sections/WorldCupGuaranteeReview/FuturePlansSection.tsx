import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, FUTURE_PLAN_NODES } from "./utils";
import { InterceptionScissorValidation } from "./InterceptionScissorValidation";

interface QuarterMetric {
  quarter: string;
  value: string;
  sub?: string;
  accent?: boolean;
}

interface CommittedTrack {
  index: string;
  name: string;
  status: string;
  statusTone: "active" | "pending";
  headlineMetric: string;
  headlineSub: string;
  focusLabel: string;
  actions: string[];
  target: string;
  quarters?: QuarterMetric[];
  milestones?: Array<{ quarter: string; text: string }>;
  cadenceSummary: string;
}

const committedTracks: CommittedTrack[] = [
  {
    index: "01",
    name: "会员云盾",
    status: "持续优化",
    statusTone: "active",
    headlineMetric: "67% → 80%",
    headlineSub: "Q1–Q3 系统直出 · Q4 差错率 -50%",
    focusLabel: "校准规则并补齐两类盲区",
    actions: [
      "重点建设[[人工审核标准流程云盾报告]]来提升人工审核稳定性",
      "完善：[[无关联跨平台对打]]与[[场馆多钱]]规则",
    ],
    target:
      "按季稳步提升系统直出占比，同步压缩全盘质检差错率，继续减少人工重复审单。",
    quarters: [
      { quarter: "27 Q1", value: "70%", sub: "系统直出", accent: true },
      { quarter: "27 Q2", value: "75%", sub: "系统直出", accent: true },
      { quarter: "27 Q3", value: "80%", sub: "系统直出", accent: true },
      { quarter: "27 Q4", value: "-50%", sub: "差错率", accent: true },
    ],
    cadenceSummary: "每周固定校准 · 四季连续交付",
  },
  {
    index: "02",
    name: "代理云盾",
    status: "持续优化",
    statusTone: "active",
    headlineMetric: "拉齐 → 预警 → 打负",
    headlineSub: "27 Q1–Q3 逐步替代常规机审外耗",
    focusLabel: "提升自动佣金审核准确率",
    actions: [
      "在已完成随机派单与线上留痕基础上，持续调优[[佣金审核策略]]权重并与人工审核交叉比对",
      "上线[[人工违规预警]]机制",
    ],
    target:
      "系统审核与人工口径对齐后转为「系统主导 + 人工复核」，解锁违规预警并落地打负识别。",
    milestones: [
      { quarter: "27 Q1", text: "系统审核和人工审核标准拉齐" },
      { quarter: "27 Q2", text: "系统审核为主 + 人工复核模式 + 人工违规预警" },
      { quarter: "27 Q3", text: "打负识别模型投入可用" },
    ],
    cadenceSummary: "Q1 对齐口径 · Q2–Q3 预警与打负上线",
  },
  {
    index: "03",
    name: "信息安全",
    status: "试点已上线 · 待扩面",
    statusTone: "pending",
    headlineMetric: "27 Q1 全站推全",
    headlineSub: "L0 扩面 + L1 敏感字段统一",
    focusLabel: "全站点推广 L0 权限并盘清 L1 字段",
    actions: [
      "将 L0「[[绑定关系权限]]」由维护部（WH）试点推至全部沟通岗，上线「[[凭单查询]]」",
      "联合财务中台盘清敏感字段",
    ],
    target:
      "全面执行「[[按绑定、按单开权、完结即收回]]」及统一字段标准，消除跨系统漏管。",
    milestones: [
      { quarter: "27 Q1", text: "全部站点推全（接 WH 试点扩面并统一字段标准）" },
    ],
    cadenceSummary: "WH 已上线 · 27 Q1 集中收口",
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
    status: "风险观察 · 待协同 B 端",
    mechanism:
      "针对并非提前固定结果、存在操作空间的实时局（如轮盘、21 点等），AI 可基于实时数据与状态[[动态计算概率]]，比传统外挂更难发现；需联合 B 端游戏侧评估应对措施。",
    defenseGoal:
      "补齐对[[实时动态策略型违规]]的识别能力，推动 B 端游戏本身建立风控前置与反制机制。",
    coordination: "待专题立项 · 协同 B 端",
  },
  {
    code: "04-B",
    title: "防范 AI 直接接管电脑操作",
    status: "风险观察 · 持续跟进",
    mechanism:
      "类似 [[OpenAI Skydive]] 这类实时看屏并接管键鼠的 AI 能力，可直接操控电脑完成多步骤真实操作，[[行为更接近真人]]、传统脚本难识别，是后续需重点防范的新场景。",
    defenseGoal:
      "提前研究针对[[AI 接管式操作]]的行为识别与反制思路，降低传统脚本检测失效的风险。",
    coordination: "待专题立项 · 待评估",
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

      {/* 5.2 近期重点：01 既定落地主线（目标+措施+节奏合一） vs 02 新型 AI 风险观察 */}
      <div id="section-5.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.2 近期重点"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
            {highlightNumbers(
              "云盾与信息安全主干框架已建立，后续分两线推进：[[01–03 聚焦既定短板按 2027 年季度节点收口]]，[[04 跟踪新型 AI 对抗风险]]。"
            )}
          </p>
        </div>

        {/* 一、既定落地主线（01–03：核心目标 · 关键动作 · 推进节奏合一） */}
        <div className="report-exhibit-band space-y-3 tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13.5px] sm:text-[14px] font-bold text-[#1a365d]">01</span>
              <h4>既定落地主线（会员云盾 · 代理云盾 · 信息安全）</h4>
            </div>
            <span className="text-[13px] sm:text-[14px] font-medium text-[#1a365d]">
              已纳入排期 · 按 2027 年季度节点收口
            </span>
          </div>

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
            {/* 桌面端统一表头 */}
            <div className="hidden lg:grid lg:grid-cols-[270px_minmax(0,1.05fr)_minmax(0,1fr)] lg:divide-x lg:divide-[#ebe8e1] border-b border-b-[#141413] text-[13px] font-bold tracking-[0.04em]">
              <div className="py-2.5 pr-5 text-[#141413]">主线与核心目标</div>
              <div className="py-2.5 px-6 text-[#52504c]">重点动作与收口要求</div>
              <div className="py-2.5 pl-6 text-[#1a365d]">2027 推进节奏</div>
            </div>

            <div className="divide-y divide-[#d6d3cc]">
              {committedTracks.map((track) => {
                const isPending = track.statusTone === "pending";
                return (
                  <article
                    key={track.index}
                    className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1.05fr)_minmax(0,1fr)] lg:divide-x lg:divide-[#ebe8e1] items-stretch"
                  >
                    {/* 1. 左栏：主线识别 + 视觉锚点目标 */}
                    <div className="py-4 sm:py-5 lg:pr-5 flex flex-col justify-between gap-3 border-b border-[#eeebe4] lg:border-b-0">
                      <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="text-[15.5px] sm:text-[16px] font-bold text-[#141413]">
                            <span
                              className={`text-[13px] font-bold mr-2 ${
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

                        <div className="text-[20px] sm:text-[22px] font-bold text-[#1a365d] leading-tight tracking-tight pt-1">
                          {track.headlineMetric}
                        </div>
                        <div className="text-[13px] text-[#52504c] leading-snug">
                          {track.headlineSub}
                        </div>
                      </div>

                      <div className="text-[12.5px] text-[#66635e] pt-1 lg:pt-2 border-t border-[#f0ede6] lg:border-t-0">
                        {track.cadenceSummary}
                      </div>
                    </div>

                    {/* 2. 中栏：重点动作与收口要求 */}
                    <div className="py-4 sm:py-5 lg:px-6 flex flex-col justify-start gap-2.5 border-b border-[#eeebe4] lg:border-b-0">
                      <div className="text-[15px] sm:text-[15.5px] font-bold text-[#141413] leading-snug">
                        {track.focusLabel}
                      </div>
                      <ul className="space-y-2 text-[14.5px] text-[#262523] leading-[1.68]">
                        {track.actions.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              className={`mt-[10px] h-1.5 w-1.5 rounded-full shrink-0 ${
                                isPending ? "bg-[#52504c]" : "bg-[#1a365d]"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{highlightNumbers(item)}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[13.5px] text-[#52504c] leading-[1.66] pt-1 border-t border-[#f0ede6]">
                        <span className="font-semibold text-[#141413] mr-1.5">收口要求</span>
                        {highlightNumbers(track.target)}
                      </p>
                    </div>

                    {/* 3. 右栏：2027 季度推进节奏（统一一行一季度列表） */}
                    <div className="py-4 sm:py-5 lg:pl-6 flex flex-col justify-center">
                      <div className="lg:hidden text-[12px] font-bold tracking-[0.04em] text-[#1a365d] mb-2.5">
                        2027 推进节奏
                      </div>

                      {track.quarters ? (
                        <ol className="divide-y divide-[#eeebe4] border-t border-b border-[#eeebe4]">
                          {track.quarters.map((q) => (
                            <li
                              key={q.quarter}
                              className="py-2.5 grid grid-cols-[54px_minmax(0,1fr)] gap-3 items-baseline text-[14px] leading-[1.58]"
                            >
                              <span className="text-[12.5px] font-bold text-[#1a365d] whitespace-nowrap">
                                {q.quarter}
                              </span>
                              <span className="flex items-baseline gap-2">
                                <span
                                  className={`font-bold tabular-nums ${
                                    q.accent ? "text-[#1a365d]" : "text-[#141413]"
                                  }`}
                                >
                                  {q.value}
                                </span>
                                {q.sub && (
                                  <span className="font-medium text-[#141413]">
                                    {q.sub}
                                  </span>
                                )}
                              </span>
                            </li>
                          ))}
                        </ol>
                      ) : track.milestones ? (
                        <ol className="divide-y divide-[#eeebe4] border-t border-b border-[#eeebe4]">
                          {track.milestones.map((m) => (
                            <li
                              key={m.quarter}
                              className="py-2.5 grid grid-cols-[54px_minmax(0,1fr)] gap-3 items-baseline text-[14px] leading-[1.58]"
                            >
                              <span className="text-[12.5px] font-bold text-[#1a365d] whitespace-nowrap">
                                {m.quarter}
                              </span>
                              <span className="font-medium text-[#141413]">
                                {m.text}
                              </span>
                            </li>
                          ))}
                        </ol>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* 二、前瞻风险观察（04 新型 AI 对抗手段，与既定排期明确隔离） */}
        <div className="report-exhibit-band space-y-3 pt-2 tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13.5px] sm:text-[14px] font-bold text-[#52504c]">02</span>
              <h4>前瞻风险观察（04 新型 AI 对抗手段）</h4>
            </div>
            <span className="text-[13px] sm:text-[14px] font-medium text-[#52504c]">
              待专题立项 · 独立于既定排期
            </span>
          </div>

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
            {/* 桌面端统一表头（与 01 既定落地主线保持同栅格对齐） */}
            <div className="hidden lg:grid lg:grid-cols-[270px_minmax(0,1.05fr)_minmax(0,1fr)] lg:divide-x lg:divide-[#ebe8e1] border-b border-b-[#141413] text-[13px] font-bold tracking-[0.04em]">
              <div className="py-2.5 pr-5 text-[#141413]">风险方向与状态</div>
              <div className="py-2.5 px-6 text-[#52504c]">威胁机制与防范方向</div>
              <div className="py-2.5 pl-6 text-[#52504c]">协同与跟进状态</div>
            </div>

            <div className="divide-y divide-[#d6d3cc]">
              {emergingAiRisks.map((risk) => (
                <article
                  key={risk.code}
                  className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1.05fr)_minmax(0,1fr)] lg:divide-x lg:divide-[#ebe8e1] items-stretch"
                >
                  {/* 1. 左栏：风险编号、标题与当前状态 */}
                  <div className="py-4 sm:py-5 lg:pr-5 flex flex-col justify-between gap-2 border-b border-[#eeebe4] lg:border-b-0">
                    <div className="space-y-1.5">
                      <div className="text-[15.5px] sm:text-[16px] font-bold text-[#141413] leading-snug">
                        <span className="text-[13px] font-bold mr-2 text-[#52504c]">
                          {risk.code}
                        </span>
                        {risk.title}
                      </div>
                      <div className="text-[13px] font-medium text-[#52504c] leading-snug">
                        {risk.status}
                      </div>
                    </div>
                  </div>

                  {/* 2. 中栏：威胁机制与防范方向 */}
                  <div className="py-4 sm:py-5 lg:px-6 flex flex-col justify-start gap-2.5 border-b border-[#eeebe4] lg:border-b-0">
                    <p className="text-[14.5px] text-[#262523] leading-[1.7]">
                      <span className="font-semibold text-[#52504c] mr-1.5">威胁机制</span>
                      {highlightNumbers(risk.mechanism)}
                    </p>
                    <p className="text-[13.5px] text-[#141413] font-medium leading-[1.66] pt-2 border-t border-[#f0ede6]">
                      <span className="font-semibold text-[#1a365d] mr-1.5">防范方向</span>
                      {highlightNumbers(risk.defenseGoal)}
                    </p>
                  </div>

                  {/* 3. 右栏：协同与跟进状态 */}
                  <div className="py-4 sm:py-5 lg:pl-6 flex flex-col justify-center">
                    <div className="lg:hidden text-[12px] font-bold tracking-[0.04em] text-[#52504c] mb-2">
                      协同与跟进状态
                    </div>
                    <div className="border-t border-b border-[#eeebe4] py-3 text-[14px] font-semibold text-[#52504c]">
                      {risk.coordination}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

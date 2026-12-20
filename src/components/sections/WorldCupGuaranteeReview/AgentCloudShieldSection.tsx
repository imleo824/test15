import React from "react";
import {
  ReportSectionHeader,
  ReportSubmoduleHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";
import { highlightNumbers, AGENT_CLOUD_SHIELD_NODES } from "./utils";

type ProcessStatus = "已解决" | "需完善" | "未解决";

interface ProcessTableRow {
  step: string;
  stage: string;
  status: ProcessStatus;
  shortNote: string;
  problems: string[];
  actions: string[];
  currentAndNext: string;
}

const STATUS_STYLE: Record<
  ProcessStatus,
  { text: string; border: string; surface: string; dot: string }
> = {
  已解决: {
    text: "text-[#0f766e]",
    border: "border-[#0f766e]",
    surface: "bg-[#efece4]",
    dot: "bg-[#0f766e]",
  },
  需完善: {
    text: "text-[#1b3b82]",
    border: "border-[#1b3b82]",
    surface: "bg-[#efece4]",
    dot: "bg-[#1b3b82]",
  },
  未解决: {
    text: "text-[#9a3412]",
    border: "border-[#9a3412]",
    surface: "bg-[#efece4]",
    dot: "bg-[#9a3412]",
  },
};

const processRows: ProcessTableRow[] = [
  {
    step: "01",
    stage: "人工派单",
    status: "已解决",
    shortNote: "系统随机 · 不连审",
    problems: [
      "线下人工分配，容易变成固定人员长期对接固定代理线，产生熟人照顾与人情单风险。",
    ],
    actions: [
      "全部改为[[系统随机分配]]，并加入[[同代理不连审]]规则（同一代理不连续派给同一个人审核），打断固定对应关系。",
    ],
    currentAndNext: "人工派单隐患已解决，按现有规则常态化运行。",
  },
  {
    step: "02",
    stage: "人工审核",
    status: "已解决",
    shortNote: "线上留痕 · 补齐数据",
    problems: [
      "① 线下逐个记录每个代理下级的风控明细，月底靠人工汇总，耗时长且难回查；",
      "② 线上已有审核数据不全，需另用 Excel 补充更多核验用到的原始数据。",
    ],
    actions: [
      "① 下级风控明细改由线上系统直接记录与留痕，减少月底人工汇总；",
      "② 补齐审核所需原始数据并统一接入线上页面，不再依赖 Excel 导表补数。",
    ],
    currentAndNext: "明细记录与基础数据缺失两项问题已完成改造。",
  },
  {
    step: "03",
    stage: "系统审核",
    status: "需完善",
    shortNote: "1.0 上线 · 待对齐人工",
    problems: [
      "过去佣金审核全靠人工逐条核对，耗时且不同人把握尺度不一致，难以稳定把关。",
    ],
    actions: [
      "[[1.0 系统自动佣金审核已完成上线]]，具备基础机审能力；但目前还不能替代人工，也尚未完全对齐人的审核标准。",
    ],
    currentAndNext:
      "需继续完善规则，并待 [[2.0 会员云盾]] 可用后引入下级违规结果；直到准确率达到人工后再逐步替代常规人工。",
  },
  {
    step: "04",
    stage: "违规预警",
    status: "未解决",
    shortNote: "依赖 03 达标后启用",
    problems: [
      "人审核得不对（漏审、错放或人为违规放行），仅靠人工抽查难以及时发现。",
    ],
    actions: [
      "预留机审与人审比对机制：将系统判定结论与人工实际结果逐单比对，系统判高危而人工放行的立即标出并预警复核。",
    ],
    currentAndNext:
      "受限于 1.0 系统审核准确率暂未追平人工，目前还不能直接定性人工违规审核，需等「03 系统审核」达标后启用预警。",
  },
];

interface CommissionDim {
  step: string;
  title: string;
  desc: string;
}

const commissionLanes: {
  key: string;
  title: string;
  count: string;
  accent: string;
  border: string;
  subtitle: string;
  items: CommissionDim[];
  footnote?: string;
}[] = [
  {
    key: "supported",
    title: "已支持",
    count: "3 项",
    accent: "text-[#0f766e]",
    border: "border-[#0f766e]",
    subtitle: "已纳入 1.0 系统规则运行",
    items: [
      {
        step: "01",
        title: "成员风控",
        desc: "接入下级会员风控结果，自动识别套利、异常投注等违规成员带来的无效数据。",
      },
      {
        step: "02",
        title: "成员转代",
        desc: "排查老会员或异常账号转入代理线的情况，剔除异常转代产生的虚增业绩。",
      },
      {
        step: "03",
        title: "凑新增活跃",
        desc: "识别小额凑单、突击注册等凑活跃人数行为，自动剔除虚假新增与无效活跃。",
      },
    ],
  },
  {
    key: "pending",
    title: "待完善",
    count: "2 项",
    accent: "text-[#1b3b82]",
    border: "border-[#1b3b82]",
    subtitle: "规则持续补齐，逐步对齐人工",
    items: [
      {
        step: "04",
        title: "成员关联",
        desc: "识别下级会员之间的设备、IP、收款及行为关联，拦截团伙刷量与自充套佣。",
      },
      {
        step: "05",
        title: "代理关联",
        desc: "排查代理之间、代理与下级会员之间的隐性关联，防范多线套佣与利益输送。",
      },
    ],
    footnote: "待 2.0 会员云盾稳定后，进一步引入下级违规结果作为输入。",
  },
  {
    key: "hard",
    title: "难点专项",
    count: "1 项",
    accent: "text-[#9a3412]",
    border: "border-[#9a3412]",
    subtitle: "复杂度最高，单独建模攻关",
    items: [
      {
        step: "06",
        title: "代理打负",
        desc: "逻辑最复杂、识别难度较大，需单独研究打负识别模型。",
      },
    ],
    footnote: "相对前 5 项隐蔽性更强，下方单独拆解两类场景与 5 维识别模型。",
  },
];

const negativePlayScenarios = [
  {
    id: "场景一",
    title: "站外",
    tag: "跨平台隐蔽度高",
    accent: "text-[#9a3412]",
    border: "border-[#9a3412]",
    memberNode: "内部站点赢钱",
    agentNode: "外部站点拿佣金",
    agentTone: "text-[#9a3412]",
    arrowColor: "bg-[#9a3412]/55",
    desc: "会员在内部站点赢钱，代理在外部站点拿佣金。",
  },
  {
    id: "场景二",
    title: "站内（可控站点）",
    tag: "全链路可溯源",
    accent: "text-[#1b3b82]",
    border: "border-[#1b3b82]",
    memberNode: "内部站点赢钱",
    agentNode: "内部站点拿佣金",
    agentTone: "text-[#1b3b82]",
    arrowColor: "bg-[#1b3b82]/55",
    desc: "会员在内部站点赢钱，代理在内部站点拿佣金。",
  },
];

const negativePlayDimensions = [
  {
    step: "01",
    title: "历史佣金",
    desc: "对比代理过往佣金走势、负盈利波动与结转节奏，识别突增或长期反常特征。",
  },
  {
    step: "02",
    title: "成员结构",
    desc: "分析有效会员数、充值分布、大额占比及新老客结构，识别畸形代理线组成。",
  },
  {
    step: "03",
    title: "成员关联情况",
    desc: "排查下级会员及跨站账号的设备、IP、资金与行为重合度，定位同一团伙痕迹。",
  },
  {
    step: "04",
    title: "成员对打行为",
    desc: "结合下注时机、盘口与反向投注特征，识别同场或跨站对打制造负盈利的行为。",
  },
  {
    step: "05",
    title: "代理成员关联",
    desc: "排查代理本人及其关联账号与赢钱会员之间的设备、IP、资金或身份关联，识别自建号对打套佣。",
  },
];

export const AgentCloudShieldSection: React.FC = () => {
  return (
    <div id="section-agent-cloud-shield" className="report-chapter-content">
      {/* 3.1 代理审核流程：先看四步进展总览，再看逐环节对照表 */}
      <section id="section-3.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.1 代理审核流程"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={0} />}
        />

        {/* 四环节进展条（一屏看清已完成项、当前卡点与前置依赖） */}
        <div className="space-y-2.5 tabular-nums">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
            {processRows.map((row) => {
              const st = STATUS_STYLE[row.status];
              return (
                <div
                  key={`strip-${row.step}`}
                  className={`${st.surface} border-t-2 ${st.border} px-4 py-3.5 flex flex-col justify-between gap-2`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5 min-w-0">
                      <span className={`text-[13px] font-bold ${st.text}`}>
                        {row.step}
                      </span>
                      <span className="text-[16px] font-bold text-[#141413] truncate">
                        {row.stage}
                      </span>
                    </div>
                    <span className={`text-[13.5px] font-bold whitespace-nowrap shrink-0 ${st.text}`}>
                      {row.status}
                    </span>
                  </div>
                  <div className="text-[13.5px] text-[#423e3a] leading-snug">
                    {row.shortNote}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13.5px] text-[#423e3a] px-0.5">
            <span>
              <span className="text-[#0f766e] font-semibold">2 项已解决</span>
              <span className="mx-2 text-[#d9d2c5]">/</span>
              <span className="text-[#1b3b82] font-semibold">1 项需完善</span>
              <span className="mx-2 text-[#d9d2c5]">/</span>
              <span className="text-[#9a3412] font-semibold">1 项未解决</span>
            </span>
            <span>
              前置依赖：需先完成 <strong className="text-[#1b3b82] font-semibold">03 系统审核</strong> 对齐人工，方可启用 <strong className="text-[#9a3412] font-semibold">04 违规预警</strong>
            </span>
          </div>
        </div>

        {/* 逐环节对照总表 */}
        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[900px] tabular-nums">
            <thead>
              <tr>
                <th className="w-[14%]">环节</th>
                <th className="w-[25%]">原问题</th>
                <th className="w-[29%]">改造后</th>
                <th className="w-[9%]">状态</th>
                <th className="w-[23%]">当前进展与下一步</th>
              </tr>
            </thead>
            <tbody>
              {processRows.map((row) => {
                const st = STATUS_STYLE[row.status];
                const isOpen = row.status !== "已解决";
                return (
                  <tr
                    key={row.step}
                    className={isOpen ? "bg-[#efece4]/45" : undefined}
                  >
                    <td className="align-top whitespace-nowrap">
                      <span className={`text-[13.5px] font-bold mr-1.5 ${st.text}`}>
                        {row.step}
                      </span>
                      <span className="text-[16px] font-bold text-[#141413]">
                        {row.stage}
                      </span>
                    </td>

                    <td className="align-top text-[14.5px] text-[#423e3a] leading-[1.68] space-y-1.5">
                      {row.problems.map((p, i) => (
                        <p key={i}>{highlightNumbers(p)}</p>
                      ))}
                    </td>

                    <td className="align-top text-[14.5px] text-[#141413] leading-[1.68] space-y-1.5">
                      {row.actions.map((a, i) => (
                        <p key={i}>{highlightNumbers(a)}</p>
                      ))}
                    </td>

                    <td className="align-top whitespace-nowrap">
                      <span className={`text-[14.5px] font-bold ${st.text}`}>
                        {row.status}
                      </span>
                    </td>

                    <td className="align-top text-[14.5px] text-[#292524] leading-[1.68]">
                      {highlightNumbers(row.currentAndNext)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </section>

      {/* 3.2 后续重点：佣金系统审核（三阶成熟度看板 + 维度 06「代理打负」对称专项展开） */}
      <section id="section-3.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.2 后续重点：佣金系统审核"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[16px] sm:text-[16.5px] text-[#141413] font-medium leading-[1.7] tabular-nums">
            {highlightNumbers(
              "围绕下级会员数据，从 [[6 个核心维度]]自动识别无效数据，逐步对齐人工标准并预警违规审核（待 [[2.0 会员云盾]] 稳定后引入下级违规结果作输入）。"
            )}
          </p>
        </div>

        {/* 上半部分：6 大核心维度按成熟度三栏归类（已支持 3 / 待完善 2 / 难点专项 1） */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch tabular-nums">
          {commissionLanes.map((lane) => (
            <div
              key={lane.key}
              className={`bg-[#efece4] border-t-2 ${lane.border} p-5 flex flex-col justify-between gap-4`}
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#d9d2c5]">
                  <div>
                    <div className={`text-[17px] font-bold ${lane.accent}`}>
                      {lane.title}
                    </div>
                    <div className="text-[13px] text-[#423e3a] mt-0.5">
                      {lane.subtitle}
                    </div>
                  </div>
                  <span className={`text-[20px] font-bold leading-none whitespace-nowrap ${lane.accent}`}>
                    {lane.count}
                  </span>
                </div>

                <div className="space-y-4">
                  {lane.items.map((dim) => (
                    <div key={dim.step} className="space-y-1">
                      <div className="text-[15.5px] font-bold text-[#141413] leading-snug">
                        <span className={`${lane.accent} text-[13.5px] font-semibold mr-1.5`}>
                          {dim.step}
                        </span>
                        {dim.title}
                      </div>
                      <p className="text-[14px] text-[#292524] leading-[1.66]">
                        {dim.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {lane.footnote && (
                <div className="pt-3 border-t border-[#d9d2c5] text-[13.5px] text-[#423e3a] leading-[1.6]">
                  {lane.footnote}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 下半部分：维度 06「代理打负」专项展开（两类场景示意图 ➔ 五维交叉对称矩阵） */}
        <div className="report-module-stack pt-4">
          <ReportSubmoduleHeader
            title={
              <span className="inline-flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-[#9a3412] font-bold">维度 06 专项</span>
                <span>研究「代理打负」识别模型</span>
              </span>
            }
            rightContent={
              <span className="text-[13.5px] text-[#423e3a]">
                相对前 5 项逻辑更复杂 · 隐蔽性更强 · 需单独建模
              </span>
            }
          />

          {/* 第一层：两类重点研究场景（左右对等示意图） */}
          <div className="space-y-2.5">
            <div className="text-[14px] font-semibold text-[#423e3a]">
              两类重点研究场景
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {negativePlayScenarios.map((sc) => (
                <div
                  key={sc.id}
                  className={`bg-[#efece4] border-t-2 ${sc.border} p-5 flex flex-col gap-3.5`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-[13.5px] font-bold ${sc.accent}`}>
                        {sc.id}
                      </span>
                      <span className="text-[17px] font-bold text-[#141413]">
                        {sc.title}
                      </span>
                    </div>
                    <span className={`text-[13px] font-medium ${sc.accent}`}>
                      {sc.tag}
                    </span>
                  </div>

                  {/* 极简流向示意：会员赢钱 ➔ 代理拿佣金 */}
                  <div className="bg-[#faf9f6] px-4 py-3 flex items-center justify-between gap-3 text-[14px]">
                    <div className="min-w-0">
                      <div className="text-[12.5px] text-[#4f4a45]">会员端</div>
                      <div className="font-bold text-[#141413] mt-0.5 truncate">
                        {sc.memberNode}
                      </div>
                    </div>

                    <div className="flex-1 flex items-center gap-1 min-w-[36px] max-w-[92px]" aria-hidden="true">
                      <span className={`h-[1.5px] flex-1 ${sc.arrowColor}`} />
                      <span className={`text-[13px] leading-none font-bold ${sc.accent}`}>
                        ›
                      </span>
                    </div>

                    <div className="min-w-0 text-right">
                      <div className="text-[12.5px] text-[#4f4a45]">代理端</div>
                      <div className={`font-bold mt-0.5 truncate ${sc.agentTone}`}>
                        {sc.agentNode}
                      </div>
                    </div>
                  </div>

                  <p className="text-[14px] text-[#292524] leading-[1.64]">
                    {sc.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 第二层：五维交叉识别模型（等宽五栏对称排布，彻底消除孤立通栏卡） */}
          <div className="space-y-2.5 pt-1 tabular-nums">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14px] font-semibold text-[#423e3a]">
                打负识别模型的核心维度
              </span>
              <span className="text-[13.5px] text-[#4f4a45]">
                五维特征交叉判断 · 综合识别套佣异常
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-stretch">
              {negativePlayDimensions.map((dim) => (
                <div
                  key={dim.step}
                  className="bg-[#efece4] border-t-2 border-[#9a3412] p-4 flex flex-col gap-2"
                >
                  <div className="text-[15px] font-bold text-[#141413] leading-snug">
                    <span className="text-[#9a3412] font-semibold text-[13px] mr-1.5">
                      {dim.step}
                    </span>
                    {dim.title}
                  </div>
                  <p className="text-[13.5px] text-[#292524] leading-[1.66]">
                    {dim.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

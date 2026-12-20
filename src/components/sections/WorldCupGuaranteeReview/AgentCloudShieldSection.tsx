import React from "react";
import { ReportSectionHeader, ReportTableFrame, SectionTrail } from "../../ReportSections";
import { highlightNumbers, AGENT_CLOUD_SHIELD_NODES } from "./utils";

interface ProcessTableRow {
  step: string;
  stage: string;
  status: "已解决" | "需完善" | "未解决";
  problems: string[];
  actions: string[];
  currentAndNext: string;
}

const processRows: ProcessTableRow[] = [
  {
    step: "01",
    stage: "人工派单",
    status: "已解决",
    problems: [
      "线下人工分配，容易变成固定人员长期对接固定代理线，产生熟人照顾与人情单风险。",
    ],
    actions: [
      "全部改为[[系统随机分配]]，并加入[[同代理不联审]]规则（同一代理不连续派给同一个人审核），打断固定对应关系。",
    ],
    currentAndNext: "人工派单隐患已解决，按现有规则常态化运行。",
  },
  {
    step: "02",
    stage: "人工审核",
    status: "已解决",
    problems: [
      "① 线下逐个记录每个代理下级的风控明细，月底靠人工汇总，耗时长且难回查；",
      "② 线上已有审核数据不全，需另用 Excel 补充更多核验用到的原始数据。",
    ],
    actions: [
      "① 下级风控明细改由线上系统直接记录与留痕，告别月底人工汇总；",
      "② 补齐审核所需原始数据并统一接入线上页面，不再依赖 Excel 导表补数。",
    ],
    currentAndNext: "明细记录与数据缺失两个问题均已解决。",
  },
  {
    step: "03",
    stage: "系统审核",
    status: "需完善",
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
    problems: [
      "人审核得不对（漏审、错放或人为违规放行），仅靠人工抽查难以及时发现。",
    ],
    actions: [
      "预留机审与人审比对机制：将系统判定结论与人工实际结果逐单比对，系统判高危而人工放行的立即标出并预警复核。",
    ],
    currentAndNext:
      "受限于 1.0 系统审核准确率暂未追平人工，目前还不能直接定性人的违规审核，需等「03 系统审核」达标后启用预警。",
  },
];

const autoCommissionDimensions = [
  {
    step: "01",
    title: "成员风控",
    status: "已支持",
    supported: true,
    desc: "接入下级会员风控结果，自动识别套利、异常投注等违规成员带来的无效数据。",
  },
  {
    step: "02",
    title: "成员转代",
    status: "已支持",
    supported: true,
    desc: "排查老会员或异常账号转入代理线的情况，剔除异常转代产生的虚增业绩。",
  },
  {
    step: "03",
    title: "凑新增活跃",
    status: "已支持",
    supported: true,
    desc: "识别小额凑单、突击注册等凑活跃人数行为，自动剔除虚假新增与无效活跃。",
  },
  {
    step: "04",
    title: "成员关联",
    status: "待完善",
    supported: false,
    desc: "识别下级会员之间的设备、IP、收款及行为关联，拦截团伙刷量与自充套佣。",
  },
  {
    step: "05",
    title: "代理关联",
    status: "待完善",
    supported: false,
    hard: false,
    desc: "排查代理之间、代理与下级会员之间的隐性关联，防范多线套佣与利益输送。",
  },
  {
    step: "06",
    title: "代理打负",
    status: "难点专项",
    supported: false,
    hard: true,
    desc: "逻辑最复杂、识别难度较大，需单独研究打负识别模型（详见下方专项说明）。",
  },
];

const negativePlayScenarios = [
  {
    label: "场景一 · 站外",
    tone: "text-[#9a3412]",
    desc: "会员在内部站点赢钱，代理在外部站点拿佣金。",
  },
  {
    label: "场景二 · 站内（可控站点）",
    tone: "text-[#1b3b82]",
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
      {/* 3.1 代理审核流程架构总表（总览与明细合一） */}
      <section id="section-3.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.1 代理审核流程"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={0} />}
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[920px] tabular-nums">
            <thead>
              <tr>
                <th className="w-[14%]">环节</th>
                <th className="w-[24%]">原问题</th>
                <th className="w-[29%]">改造后</th>
                <th className="w-[9%] text-center">当前状态</th>
                <th className="w-[24%]">备注说明</th>
              </tr>
            </thead>
            <tbody>
              {processRows.map((row) => {
                const isResolved = row.status === "已解决";
                return (
                  <tr key={row.step}>
                    <td className="align-top">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[13px] font-semibold text-[#4f4a45]">
                          流程 {row.step}
                        </span>
                        <span className="text-[17px] font-bold text-[#141413] leading-snug">
                          {row.stage}
                        </span>
                      </div>
                    </td>

                    <td className="align-top text-[14.5px] text-[#292524] leading-[1.7] space-y-1.5">
                      {row.problems.map((p, i) => (
                        <p key={i}>{highlightNumbers(p)}</p>
                      ))}
                    </td>

                    <td className="align-top text-[14.5px] text-[#141413] leading-[1.7] space-y-1.5">
                      {row.actions.map((a, i) => (
                        <p key={i}>{highlightNumbers(a)}</p>
                      ))}
                    </td>

                    <td className="align-top text-center whitespace-nowrap">
                      <span
                        className={`text-[14.5px] font-bold ${
                          isResolved
                            ? "text-[#0f766e]"
                            : row.status === "需完善"
                              ? "text-[#b45309]"
                              : "text-[#9a3412]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>

                    <td className="align-top text-[14.5px] text-[#423e3a] leading-[1.7]">
                      {highlightNumbers(row.currentAndNext)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </section>

      {/* 3.2 后续重点：自动佣金审核（含「代理打负」难点维度专项说明） */}
      <section id="section-3.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.2 后续重点：佣金系统审核"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={1} />}
        />

        <div className="bg-[#efece4] p-5 sm:p-6 space-y-6 tabular-nums">
          {/* 上半部分：自动佣金审核 6 大核心维度总览（3 已支持 + 2 待完善 + 1 难点专项） */}
          <div className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2">
              <div className="space-y-1">
                <p className="text-[15.5px] sm:text-[16px] text-[#141413] font-medium leading-[1.68]">
                  {highlightNumbers(
                    "围绕下级会员数据，从 [[6 个核心维度]]自动识别无效数据，逐步对齐人工标准并预警违规审核（待 [[2.0 会员云盾]] 稳定后引入下级违规结果作输入）。"
                  )}
                </p>
              </div>
              <span className="text-[13.5px] font-medium text-[#423e3a] whitespace-nowrap shrink-0">
                3 项已支持 · 2 项待完善 · 1 项难点专项
              </span>
            </div>

            <ReportTableFrame>
              <table className="report-standard-table w-full text-left border-collapse min-w-[680px] tabular-nums">
                <thead>
                  <tr>
                    <th className="w-[22%]">维度</th>
                    <th className="w-[62%]">识别说明</th>
                    <th className="w-[16%] text-center">当前状态</th>
                  </tr>
                </thead>
                <tbody>
                  {autoCommissionDimensions.map((dim) => {
                    const isHard = "hard" in dim && dim.hard;
                    const indexColor = dim.supported
                      ? "text-[#0f766e]"
                      : isHard
                        ? "text-[#9a3412]"
                        : "text-[#1b3b82]";
                    const statusColor = dim.supported
                      ? "text-[#0f766e]"
                      : isHard
                        ? "text-[#9a3412]"
                        : "text-[#4f4a45]";

                    return (
                      <tr key={dim.step}>
                        <td className="align-middle whitespace-nowrap">
                          <span className={`${indexColor} font-semibold text-[13.5px] mr-2`}>
                            {dim.step}
                          </span>
                          <span className="text-[15.5px] font-bold text-[#141413]">
                            {dim.title}
                          </span>
                        </td>
                        <td className="align-middle text-[14.5px] text-[#292524] leading-[1.68]">
                          {dim.desc}
                        </td>
                        <td className="align-middle text-center whitespace-nowrap">
                          <span className={`text-[14.5px] font-bold ${statusColor}`}>
                            {dim.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </ReportTableFrame>
          </div>

          {/* 下半部分：维度 06「代理打负」单独展开专项说明 */}
          <div className="pt-5 border-t border-[#d9d2c5] grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            <div className="lg:col-span-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <div className="text-[13.5px] font-bold text-[#9a3412] tracking-wide">
                    维度 06 专项说明 · 难度最高
                  </div>
                  <h4 className="text-[18.5px] sm:text-[19.5px] font-bold text-[#141413] leading-snug">
                    研究「代理打负」识别模型
                  </h4>
                  <p className="text-[14.5px] text-[#292524] leading-[1.7]">
                    同属自动佣金审核维度，但相对其他 5 项逻辑更复杂、隐蔽性更强、识别难度较大，因此单独拿出来专项建模。
                  </p>
                </div>

                <div className="bg-[#faf9f6] p-4 space-y-2.5">
                  <div className="text-[13.5px] font-bold text-[#141413]">
                    重点研究的两类场景
                  </div>
                  {negativePlayScenarios.map((sc, idx) => (
                    <div
                      key={sc.label}
                      className={idx > 0 ? "pt-2.5 border-t border-[#e5dfd4] space-y-0.5" : "space-y-0.5"}
                    >
                      <div className={`text-[13.5px] font-bold ${sc.tone}`}>
                        {sc.label}
                      </div>
                      <p className="text-[14.5px] text-[#141413] font-medium leading-[1.6]">
                        {sc.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[14.5px] font-bold text-[#141413]">
                  打负识别模型的核心维度
                </span>
                <span className="text-[13.5px] text-[#423e3a]">
                  多维特征交叉判断
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1 items-stretch">
                {negativePlayDimensions.map((dim, idx) => (
                  <div
                    key={dim.step}
                    className={`bg-[#faf9f6] border-t-2 border-[#9a3412] p-4 flex flex-col gap-1.5 ${
                      idx === negativePlayDimensions.length - 1 && negativePlayDimensions.length % 2 === 1
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <div className="text-[16px] font-bold text-[#141413] leading-snug">
                      <span className="text-[#9a3412] font-semibold text-[13.5px] mr-1.5">
                        {dim.step}
                      </span>
                      {dim.title}
                    </div>
                    <p className="text-[14.5px] text-[#292524] leading-[1.68]">
                      {dim.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

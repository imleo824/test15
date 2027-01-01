import React from "react";
import {
  ReportSectionHeader,
  ReportSubsectionHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";
import {
  ChapterStructuredIntro,
  SubsectionBriefStrip,
} from "./ChapterStructuredIntro";
import { AgentCloudShieldArchitecture } from "./AgentCloudShieldArchitecture";
import {
  AgentDispatchExhibit,
  AgentManualAuditExhibit,
  AgentWarningGateExhibit,
} from "./AgentSubmoduleExhibits";
import { AuditOverviewAgentInterception } from "./AuditOverviewAgentInterception";
import { highlightNumbers, AGENT_CLOUD_SHIELD_NODES } from "./utils";
import {
  agentProblems,
  agentStrategies,
  agentOutcomes,
  STATUS_STYLE,
  processRows,
  agentProcessCols,
  agentIdentifiedOutcomes,
  negativePlayScenarios,
  negativePlayDimensions,
} from "./AgentCloudShieldData";
import {
  AgentHarveyBall,
  NegativePlayScenarioTopology,
  NegativePlayPentagonChart,
} from "./AgentNegativePlayVisuals";


export const AgentCloudShieldSection: React.FC = () => {
  return (
    <div id="section-agent-cloud-shield" className="report-chapter-content">
      {/* 3.0 章节开头结构：01 面临问题 → 02 解决策略（含三层架构图）→ 03 阶段成果 → 3.1–3.6 细项 */}
      <ChapterStructuredIntro
        sectionIdPrefix="3.0"
        problems={agentProblems}
        strategies={agentStrategies}
        strategyChildren={<AgentCloudShieldArchitecture />}
        outcomes={agentOutcomes}
        outcomeChildren={<AuditOverviewAgentInterception />}
      />

      {/* ==================== 3.1 代理审核流程（流程图 + 四环节对照表） ==================== */}
      <section id="section-3.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.1 审核流程"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={0} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "原来流程过于简单、线下依赖重，[[违规与信息泄露风险突出]]。",
            points: [],
          }}
          strategies={{
            summary:
              "建立[[纯线上多环节审核流程]]，以多道关卡替代线下单点操作。",
            points: [],
          }}
          outcomes={{
            summary:
              "机审、派单至初审已[[全链条线上留痕]]，替代人工指定审核与线下汇总审核数据表；[[04 人工复审]]已预留，待达标启用后联动稽查组。",
            points: [],
          }}
        />

        {/* 流程图画幅（参照 2.1 会员云盾流程图视觉语法） */}
        <div className="space-y-3">
          <div className="w-full flex flex-col justify-between min-h-0 bg-transparent border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] py-4 lg:py-5 gap-3">

          {/* 桌面端：1260x350 零交叉流程图 */}
          <div className="hidden lg:flex items-center justify-center min-h-0">
            <svg
              viewBox="0 0 1280 350"
              className="w-full h-full select-none block"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="代理审核流程图：01 系统审核基于五个识别维度自动识别风险，02 系统派单随机分配且同代理不连审，03 人工初审线上留痕并补齐原始数据，系统判高危而人工放行则待 01 机审准确度对齐人工后触发 04 人工复审，确认违规移交稽查组核实处置；下方比对偏差样本持续校准规则权重与特征维度"
            >
              {/* 01 系统审核 (x=16..204, cy=146) */}
              <g>
                <rect x="16" y="96" width="188" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                <text x="110" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  01 · 校准中
                </text>
                <text x="110" y="155" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  系统审核
                </text>
                <text x="110" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  5 项维度 · 已支持业绩刷子
                </text>
              </g>

              {/* 01 -> 02 */}
              <line x1="204" y1="146" x2="234" y2="146" stroke="#52504c" strokeWidth="1" />
              <polygon points="233.5,143 240,146 233.5,149" fill="#52504c" />

              {/* 02 系统派单 (x=240..416, cy=146) */}
              <g>
                <rect x="240" y="96" width="176" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                <text x="328" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  02 · 已上线
                </text>
                <text x="328" y="155" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  系统派单
                </text>
                <text x="328" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  随机 · 不连审 · 限权留痕
                </text>
              </g>

              {/* 01 远期高准确率后直出目标线（上轨虚线） */}
              <path d="M 110 96 V 36 H 870" fill="none" stroke="#1a365d" strokeWidth="1" strokeDasharray="5 4" />
              <polygon points="869.5,33 876,36 869.5,39" fill="#1a365d" />
              <rect x="295" y="24" width="290" height="22" fill="#fcfcfb" />
              <text x="440" y="40" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                远期目标：高精度达标后逐步替代常规人审
              </text>

              {/* 02 -> 03 */}
              <line x1="416" y1="146" x2="454" y2="146" stroke="#52504c" strokeWidth="1" />
              <polygon points="453.5,143 460,146 453.5,149" fill="#52504c" />
              <text x="438" y="135" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                复核
              </text>

              {/* 03 人工初审 (x=460..642, cy=146) */}
              <g>
                <rect x="460" y="96" width="182" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                <text x="551" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  03 · 已上线
                </text>
                <text x="551" y="155" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  人工初审
                </text>
                <text x="551" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  线上留痕 · 补齐原始数据
                </text>
              </g>

              {/* 03 -> 比对网关 */}
              <line x1="642" y1="146" x2="676" y2="146" stroke="#52504c" strokeWidth="1" />
              <polygon points="675.5,143 682,146 675.5,149" fill="#52504c" />

              {/* 比对网关钻石 (cx=748, cy=146) */}
              <g>
                <polygon
                  points="748,96 814,146 748,196 682,146"
                  fill="#fcfcfb"
                  stroke="#1a365d"
                  strokeWidth="1"
                />
                <text x="748" y="141" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  机审人审
                </text>
                <text x="748" y="159" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  逐单比对
                </text>
              </g>

              {/* 网关(结果一致) -> 正常归档 (上右 x=876, y=20..86) */}
              <path d="M 748 96 V 66 H 870" fill="none" stroke="#52504c" strokeWidth="1" />
              <polygon points="869.5,63 876,66 869.5,69" fill="#52504c" />
              <text x="812" y="80" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                判定一致
              </text>

              <g>
                <rect x="876" y="20" width="212" height="66" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
                <text x="982" y="48" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  佣金审核通过
                </text>
                <text x="982" y="70" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  线上明细留痕可回查
                </text>
              </g>

              {/* 网关(系统高危 / 人工放行) -> 04 人工复审 (虚线，待 01 机审准确度对齐人工后启用) */}
              <line x1="814" y1="146" x2="870" y2="146" stroke="#52504c" strokeWidth="1" strokeDasharray="5 3" />
              <polygon points="869.5,143 876,146 869.5,149" fill="#52504c" />
              <text x="845" y="135" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                偏差
              </text>

              <g>
                <rect x="876" y="96" width="212" height="100" fill="#fcfcfb" stroke="#52504c" strokeWidth="1" strokeDasharray="5 3" />
                <text x="982" y="128" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  04 · 待启动
                </text>
                <text x="982" y="155" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  人工复审
                </text>
                <text x="982" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  高危放行 → 独立复审
                </text>
              </g>

              {/* 04 人工复审 -> 稽查组 */}
              <line x1="1088" y1="146" x2="1146" y2="146" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
              <polygon points="1145.5,143 1152,146 1145.5,149" fill="#1a365d" />
              <text x="1120" y="135" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                确认违规
              </text>

              <g>
                <rect x="1152" y="96" width="112" height="100" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
                <text x="1208" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  违规追责
                </text>
                <text x="1208" y="155" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  稽查组
                </text>
                <text x="1208" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  核实 · 罚 / 除
                </text>
              </g>

              {/* 底部反馈闭环：校准 01 系统审核规则 */}
              <path d="M 982 196 V 230 H 110 V 202" fill="none" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 3" />
              <polygon points="107,203 110,196 113,203" fill="#78736a" />
              <g>
                <rect x="16" y="256" width="1248" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
                <text x="38" y="295" textAnchor="start" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  持续校准与策略迭代
                </text>
                <text x="224" y="295" textAnchor="start" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  比对偏差样本用于特征调优 → 持续校准 01 规则权重与特征维度
                </text>
                <text x="752" y="295" textAnchor="start" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  → 01 准确度对齐人工后启用 04 人工复审
                </text>
              </g>
            </svg>
          </div>

          {/* 移动端 / 平板端纵向流程图 */}
          <div className="lg:hidden bg-[#fcfcfb] divide-y divide-[#eeebe4] text-[14px]">
            {processRows.map((row) => {
              const st = STATUS_STYLE[row.status];
              return (
                <div key={`mobile-flow-${row.step}`} className="py-3.5 px-1 flex items-baseline justify-between gap-3">
                  <div>
                    <span className={`font-bold mr-2 tabular-nums ${st.text}`}>{row.step}</span>
                    <span className="font-bold text-[#141413]">{row.stage}</span>
                    <span className="block text-[13px] text-[#52504c] mt-0.5">{row.shortNote}</span>
                  </div>
                  <span className={`text-[13px] font-semibold whitespace-nowrap ${st.text}`}>
                    {row.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        </div>

        {/* 逐环节对照总表 */}
        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact report-standard-table--dense w-full text-left border-collapse min-w-[960px] text-[14.5px]">
            <thead>
              <tr>
                <th className="w-[11%] whitespace-nowrap">环节</th>
                <th className="w-[6%] whitespace-nowrap">状态</th>
                <th className="w-[7%] whitespace-nowrap">进度</th>
                <th className="w-[34%] whitespace-nowrap">原来做法</th>
                <th className="w-[42%] whitespace-nowrap">现在机制</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {processRows.map((row) => (
                <tr key={row.step}>
                  <td className="align-middle font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#1a365d] font-semibold text-[13.5px] mr-1.5">
                      {row.step}
                    </span>
                    {row.stage}
                  </td>
                  <td
                    className={`align-middle whitespace-nowrap ${
                      row.changeType === "新增"
                        ? "font-semibold text-[#1a365d]"
                        : "font-medium text-[#52504c]"
                    }`}
                  >
                    {row.changeType}
                  </td>
                  <td
                    className={`align-middle whitespace-nowrap ${
                      row.status === "已上线"
                        ? "font-semibold text-[#1a365d]"
                        : row.status === "优化中"
                          ? "font-semibold text-[#45648e]"
                          : "font-medium text-[#52504c]"
                    }`}
                  >
                    {row.status}
                  </td>
                  <td className="text-[#52504c] align-middle">
                    {highlightNumbers(row.before)}
                  </td>
                  <td className="text-[#141413] align-middle">
                    {highlightNumbers(row.now)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </section>

      {/* ==================== 3.2 系统审核 ==================== */}
      <section id="section-3.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.2 系统审核"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={1} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "过去[[完全没有系统审核]]，代理佣金全靠人工逐条核对，耗时且标准不统一。",
            points: [],
          }}
          strategies={{
            summary: "新建[[系统审核]]能力，按 01–05 五项维度自动识别风险，逐步替代人工核对。",
            points: [],
          }}
          outcomes={{
            summary: "[[系统审核已上线]]，可自动筛查「业绩刷子」并统一核对标准，仍在校准准确率；「[[代理打负]]」正在建模中。",
            pointsLayout: "rows",
            points: [
              {
                code: "01",
                label: "业绩刷子",
                status: "已支持",
                statusTone: "done",
                text: "自动识别虚增新增、活跃与有效投注，以及[[成员转代、小额凑单、跨站重复凑数]]等套佣骗奖行为，已纳入日常机审筛查。",
              },
              {
                code: "02",
                label: "代理打负",
                status: "建模中",
                statusTone: "pending",
                text: "跨站或跨线对冲制造负盈利场景暂不支持自动识别，正处[[专项建模与准确率校准阶段]]。",
              },
            ],
          }}
        />

        {/* 上半部分：01–05 识别过程能力矩阵 ──▶ 识别出两类定性结果 */}
        <div className="report-exhibit-band space-y-3 bg-[#fcfcfb] tabular-nums">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <h5 className="report-exhibit-title">
                代理风控识别能力矩阵
              </h5>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-[#262523]">
                <span className="inline-flex items-center gap-1.5 text-[#1a365d] font-semibold">
                  <span className="inline-flex h-[18px] w-[18px] items-center justify-center bg-[#1a365d] border border-[#1a365d] text-[#fcfcfb]">
                    <AgentHarveyBall status={2} size={13} />
                  </span>
                  <span>成熟</span>
                </span>
              </div>
            </div>
            <div className="report-thesis-rule">
              <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
                {highlightNumbers(
                  "[[五项基础维度已上线]]，可自动识别业绩刷子；与人工规则对齐及隐蔽打负建模仍在优化。"
                )}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_88px_minmax(0,1.08fr)] items-stretch">
              {/* 左栏：01–05 五项识别维度（共同作用于右侧两类场景） */}
              <div className="flex flex-col">
                <div className="py-2.5 lg:pr-6 border-b border-[#141413] flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#141413] tracking-[0.04em]">
                    识别维度
                  </span>
                </div>

                <div className="flex-1 flex flex-col divide-y divide-[#ebe8e1]">
                  {agentProcessCols.map((col) => {
                    const isSupported = col.status === 2;
                    return (
                      <div
                        key={col.key}
                        className="flex-1 py-4 lg:pr-6 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-baseline gap-2">
                            <span
                              className={`text-[13px] font-semibold ${
                                isSupported ? "text-[#1a365d]" : "text-[#52504c]"
                              }`}
                            >
                              {col.step}
                            </span>
                            <span className="text-[15.5px] font-bold text-[#141413]">
                              {col.title}
                            </span>
                          </div>
                          <p className="text-[13px] text-[#52504c] leading-[1.55]">
                            {highlightNumbers(col.desc)}
                          </p>
                        </div>

                        <div
                          title={isSupported ? "成熟" : "可优"}
                          aria-label={isSupported ? "成熟" : "可优"}
                          className={`w-[38px] h-[38px] shrink-0 flex items-center justify-center border ${
                            isSupported
                              ? "bg-[#1a365d] border-[#1a365d] text-[#fcfcfb]"
                              : "bg-[#f5f8fc] border-[#9cb0ca] text-[#45648e]"
                          }`}
                        >
                          <AgentHarveyBall status={col.status} size={18} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 中栏：桌面端 SVG 统一汇聚桥接（01–05 统一汇聚后支撑右侧 2 类场景） */}
              <div className="hidden lg:flex flex-col" aria-hidden="true">
                <div className="py-2.5 border-b border-[#141413] text-center">
                  <span className="text-[13px] font-semibold text-[#1a365d] whitespace-nowrap">
                    综合支撑
                  </span>
                </div>

                <div className="relative flex-1">
                  <svg
                    viewBox="0 0 88 360"
                    preserveAspectRatio="none"
                    className="w-full h-full block"
                    aria-hidden="true"
                  >
                    {/* 01–05 五项维度统一汇聚成主干，并连向已支持的 01 业绩刷子 */}
                    <path
                      d="M 0 36 H 26 M 0 108 H 26 M 0 180 H 26 M 0 252 H 26 M 0 324 H 26 M 26 36 V 324 M 26 180 H 56 M 56 180 V 90 H 83"
                      fill="none"
                      stroke="#1a365d"
                      strokeWidth="1.25"
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* 主干延伸至暂不支持的 02 代理打负（虚线标识当前还不行） */}
                    <path
                      d="M 56 180 V 270 H 83"
                      fill="none"
                      stroke="#66635e"
                      strokeWidth="1.15"
                      strokeDasharray="3.5 3"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  {/* 精准落点箭头（不随容器高度拉伸变形） */}
                  <span className="absolute right-0 top-[25%] -translate-y-1/2 text-[#1a365d] text-[13px] font-semibold leading-none">
                    ›
                  </span>
                  <span className="absolute right-0 top-[75%] -translate-y-1/2 text-[#66635e] text-[13px] font-semibold leading-none">
                    ›
                  </span>
                </div>
              </div>

              {/* 移动端过渡提示 */}
              <div className="lg:hidden border-t border-[#d6d3cc] bg-[#f5f3ef] px-3 py-2 flex items-center justify-center gap-2 text-[13px]">
                <span className="font-bold text-[#1a365d]">01–05 维度共同支撑</span>
                <span className="text-[#d6d3cc]" aria-hidden="true">→</span>
                <span className="font-semibold text-[#141413]">以下两类识别场景</span>
              </div>

              {/* 右栏：两类识别场景及当前支持情况 */}
              <div className="flex flex-col border-t lg:border-t-0 border-[#ebe8e1]">
                <div className="py-2.5 lg:pl-6 border-b border-[#141413] flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#1a365d] tracking-[0.04em]">
                    两类识别场景
                  </span>
                </div>

                <div className="flex-1 flex flex-col divide-y divide-[#ebe8e1]">
                  {agentIdentifiedOutcomes.map((item) => {
                    const isActive = item.statusTone === "active";
                    return (
                      <div
                        key={item.id}
                        className="flex-1 py-5 lg:pl-6 flex flex-col justify-center gap-2"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <div className="flex items-baseline gap-2.5">
                            <span
                              className={`text-[13px] font-semibold ${
                                isActive ? "text-[#1a365d]" : "text-[#52504c]"
                              }`}
                            >
                              {item.step}
                            </span>
                            <span className="text-[16px] font-bold text-[#141413]">
                              {item.label}
                            </span>
                          </div>
                          <span
                            className={`text-[13px] font-semibold whitespace-nowrap ${
                              isActive ? "text-[#1a365d]" : "text-[#52504c]"
                            }`}
                          >
                            {item.supportState}
                          </span>
                        </div>
                        <p className="text-[13.5px] text-[#52504c] leading-[1.64]">
                          {highlightNumbers(item.desc)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3.3 系统派单 ==================== */}
      <section id="section-3.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.3 系统派单"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={2} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "过去线下人工分单易形成固定人员对接同一代理线，且改派缺少权限约束与记录，存在[[熟人照顾与违规隐患]]。",
            points: [],
          }}
          strategies={{
            summary:
              "全部改为[[系统随机分配]]并强制[[同代理不连审]]，仅限授权管理改派且必填原因、全程线上留痕。",
            points: [],
          }}
          outcomes={{
            summary:
              "[[随机派单已全面上线]]，强制[[同代理不连审]]、改派限权审批并全程线上留痕，从机制上阻断固定对接与熟人照顾隐患。",
            points: [
              {
                code: "01",
                label: "连审隔离",
                status: "回避关联",
                detailLayout: "stack",
                details: [
                  {
                    label: "原来做法",
                    text: "无连审限制，存在[[熟人照顾]]隐患。",
                  },
                  {
                    label: "现在机制",
                    text: "强制[[同代理不连审]]，不连派同一人。",
                    accent: true,
                  },
                ],
              },
              {
                code: "02",
                label: "随机派单",
                status: "随机打散",
                detailLayout: "stack",
                details: [
                  {
                    label: "原来做法",
                    text: "人工分单，易[[固定对接]]同一代理。",
                  },
                  {
                    label: "现在机制",
                    text: "[[系统随机分配]]，取消人工指定。",
                    accent: true,
                  },
                ],
              },
              {
                code: "03",
                label: "修改留痕",
                status: "限权可溯",
                detailLayout: "stack",
                details: [
                  {
                    label: "原来做法",
                    text: "口头改派，缺权限记录[[难溯源]]。",
                  },
                  {
                    label: "现在机制",
                    text: "[[仅授权改派]]，全程留痕可追溯。",
                    accent: true,
                  },
                ],
              },
            ],
          }}
        />

        <AgentDispatchExhibit />
      </section>

      {/* ==================== 3.4 人工初审 ==================== */}
      <section id="section-3.4" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.4 人工初审"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={3} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "过去下级风控明细需线下手工记录、月底再人工汇总，[[耗时长且难回查]]；同时线上审单字段不全，还需导出 [[Excel 补数]]。",
            points: [],
          }}
          strategies={{
            summary:
              "将下级风控直录与核验原始数据嵌入线上审单工作台，实现[[调数、审单与留痕全线上完成]]。",
            points: [],
          }}
          outcomes={{
            summary:
              "[[线上台账直录与原始数据直查已投用]]，异常明细随审随存、随时可查，彻底取消月底手工汇总与导表补数。",
            points: [
              {
                code: "01",
                label: "下级风控明细线上直录",
                status: "结构化台账",
                detailLayout: "pair",
                details: [
                  {
                    label: "留痕要素",
                    text: "每笔佣金审单内直录并展示下级异常，[[自动沉淀明细]]。",
                  },
                  {
                    label: "回查方式",
                    text: "支持按代理账号、经办人及日期随时检索，[[彻底替代月底汇总表]]。",
                    accent: true,
                  },
                ],
              },
              {
                code: "02",
                label: "核验原始数据直查",
                status: "免导表补数",
                detailLayout: "pair",
                details: [
                  {
                    label: "接入范围",
                    text: "将会员账变、红利领取与下级异常明细[[统一接入审单工作台]]。",
                  },
                  {
                    label: "作业变化",
                    text: "单屏即可完成核验与定性，[[告别 Excel 导表与手工拼表]]。",
                    accent: true,
                  },
                ],
              },
            ],
          }}
        />

        <AgentManualAuditExhibit />
      </section>

      {/* ==================== 3.5 人工复审 ==================== */}
      <section id="section-3.5" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.5 人工复审"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={4} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "漏审、错放或人为违规放行等问题仅靠人工抽查[[难以及时发现]]，缺少机审与人审的[[独立比对复审机制]]。",
            points: [],
          }}
          strategies={{
            summary:
              "建立[[机审与人审逐单比对网关]]，系统判高危而人工放行的订单自动转入人工复审，确认违规移交稽查组核实处置，偏差样本同步回流校准规则。",
            points: [],
          }}
          outcomes={{
            summary:
              "[[偏差比对与复审已预留就绪]]，待系统审核准确率对齐人工后启用，拦截高危漏判单。",
            points: [],
          }}
        />

        <AgentWarningGateExhibit />
      </section>

      {/* ==================== 3.6 重点专项 ==================== */}
      <section id="section-3.6" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.6 重点专项"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={5} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "代理打负隐蔽性强、单点难识别，集中在[[站内站外、跨站、同站双线]]套佣场景；大量工作室靠此[[无风险套利]]。",
            points: [],
          }}
          strategies={{
            summary: "结合历史佣金、成员结构、成员关联、成员对打与代理成员关联[[五项指标交叉核对]]，建立异常识别模型。",
            points: [],
          }}
          outcomes={{
            summary: "[[代理打负建模已搭好研究框架]]：已完成三类场景拆解和五项交叉指标设计，正在推进样本验证。",
            points: [],
          }}
        />

        <div className="report-subsection-stack pt-2">
          <section id="section-3.6.1" className="scroll-mt-18 report-module-stack">
            <ReportSubsectionHeader
              title="3.6.1 打负专项"
            />

            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[14.5px] font-bold text-[#141413]">
                  三类重点研究场景
                </span>
                <span className="text-[13px] text-[#66635e]">
                  自上而下 · 内部数据可见性逐级提升 · 识别难度逐级降低
                </span>
              </div>
              <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] divide-y divide-[#ebe8e1] bg-[#fcfcfb]">
                <div className="hidden lg:grid lg:grid-cols-[200px_minmax(0,1.2fr)_minmax(0,1fr)] gap-x-8 py-2.5 text-[13px] font-semibold text-[#66635e] border-b border-[#141413]">
                  <div>场景与范围</div>
                  <div>对冲拓扑与系统边界</div>
                  <div>核心特征</div>
                </div>
                {negativePlayScenarios.map((sc) => {
                  const diffBadgeClass =
                    sc.difficultyLevel === "very_hard"
                      ? "border-[#141413] bg-[#f5f3ef] text-[#141413]"
                      : sc.difficultyLevel === "medium_hard"
                        ? "border-[#9cb0ca] bg-[#f6f8fb] text-[#1a365d]"
                        : "border-[#d6d3cc] bg-[#fcfcfb] text-[#52504c]";
                  return (
                    <div
                      key={sc.id}
                      className="py-5 grid grid-cols-1 lg:grid-cols-[200px_minmax(0,1.2fr)_minmax(0,1fr)] gap-x-8 gap-y-3 items-center"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-baseline gap-2">
                          <span className={`text-[13px] font-semibold ${sc.accent}`}>
                            {sc.id}
                          </span>
                          <span className="text-[13px] text-[#66635e]">
                            · {sc.scopeLabel}
                          </span>
                        </div>
                        <div className="text-[16px] font-bold text-[#141413]">
                          {sc.title}
                        </div>
                        <div className="pt-0.5">
                          <span
                            className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[13px] leading-tight whitespace-nowrap ${diffBadgeClass}`}
                          >
                            <span className="text-[#66635e] font-normal">难度</span>
                            <span className="text-[#d6d3cc]" aria-hidden="true">|</span>
                            <span className="font-semibold">{sc.difficultyLabel}</span>
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0">
                        <NegativePlayScenarioTopology scenarioKey={sc.key} />
                      </div>

                      <p className="text-[14px] text-[#262523] leading-[1.64]">
                        {highlightNumbers(sc.desc)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 tabular-nums">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[14.5px] font-bold text-[#141413]">
                    打负识别模型
                  </span>              
                </div>
                <p className="text-[13.5px] text-[#52504c] leading-[1.64]">
                  {highlightNumbers(
                    "隐蔽打负难凭单一指标定性，需联动历史佣金、成员结构、成员关联、成员对打与代理成员关联[[五项指标交叉核对]]，避免误伤正常代理；高度可疑代理[[转入人工专查]]，按核查结果校准权重与阈值，达标后纳入日常预警。"
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1.12fr)] items-stretch border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] bg-[#fcfcfb]">
                <div className="py-5 sm:py-6 lg:pr-6 flex flex-col justify-center gap-2 border-b lg:border-b-0 lg:border-r border-[#ebe8e1]">
                  <NegativePlayPentagonChart />
                  <p className="text-center text-[13px] text-[#66635e]">
                    五维联合判定结构示意 · 权重与阈值待建模阶段校准
                  </p>
                </div>

                <div className="flex flex-col justify-center lg:pl-7">
                  <div className="divide-y divide-[#eeebe4]">
                    {negativePlayDimensions.map((dim) => (
                      <div
                        key={dim.step}
                        className="py-3.5 space-y-1"
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="text-[#1a365d] font-semibold text-[13px]">
                            {dim.step}
                          </span>
                          <span className="text-[14.5px] font-bold text-[#141413]">
                            {dim.title}
                          </span>
                          <span className="text-[13px] text-[#66635e]">
                            · {dim.role}
                          </span>
                        </div>
                        <p className="text-[13.5px] text-[#52504c] leading-[1.6]">
                          {highlightNumbers(dim.desc)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};

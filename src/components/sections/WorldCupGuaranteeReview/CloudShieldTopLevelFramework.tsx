import React from "react";
import { ReportSectionHeader, ReportTableFrame, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { highlightNumbers, CLOUD_SHIELD_NODES } from "./utils";
import { ASSETS } from "./reportMetrics";

const coreProcessRows = [
  {
    id: "01",
    stage: "预警上标",
    status: "重构" as const,
    before: "提款到门槛才查，上下标靠群聊报备",
    now: "提款前超额、野鸡等[[自动打标]]，全部转[[后台工单]]审批留痕",
  },
  {
    id: "02",
    stage: "系统审核",
    status: "重构" as const,
    before: "仅按门槛转人工，跨多个后台逐笔核查",
    now: `${ASSETS.rulesQ4} 规则 ${ASSETS.paramsQ4} 参数直连场馆，[[低风险自动放行]]，其余转派单`,
  },
  {
    id: "03",
    stage: "人工初审",
    status: "重构" as const,
    before: "轮流分单混用外包，高低风险未隔离",
    now: "取消轮流与外包，按金额/风险/专长/负载/绩效派全职并[[防连审]]",
  },
  {
    id: "04",
    stage: "人工复审",
    status: "新增" as const,
    before: "无二次复审与抽查，初审通过即出款",
    now: "高危高盈利/红利及抽查强制[[初审≠复审]]，仅通过或[[挂起]]裁定",
  },
  {
    id: "05",
    stage: "违规预警",
    status: "新增" as const,
    before: "出款后无核查机制，处罚缺少留痕",
    now: "持续扫描出款单，疑似[[违规出款]]转稽查核实，确认[[罚款、开除]]",
  },
  {
    id: "06",
    stage: "复盘校准",
    status: "新增" as const,
    before: "规则长期固化，漏放与误拦发现滞后",
    now: "[[每周回溯 500+]] 通过/拒绝/预警样本，写回校准 01–05 规则",
  },
];

export const CloudShieldTopLevelFramework: React.FC = () => {
  return (
    <div id="section-2.1" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.1 审核流程"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={0} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "原来环节缺失、衔接依赖人工与群聊，[[违规与信息泄露风险突出]]。",
          points: [],
        }}
        strategies={{
          summary: "建立[[纯线上多环节审核流程]]，取消群聊交接并以多道关卡全程留痕。",
          points: [],
        }}
        outcomes={{
          summary: "提款审核 [[6 个环节已全部转入线上]]运行，每周复盘 500+ 样本校准规则，减少群聊与人工交接泄密隐患。",
          points: [],
        }}
      />

      {/* 流程图画幅（先看全局流转图，再对照下方重构明细表） */}
      <div className="space-y-3">
        <div className="space-y-1 shrink-0">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <span className="text-[16px] font-bold text-[#141413] tracking-tight">
              提款审核 6 个环节已转入线上运行，多道关卡全程线上留痕、环环校验，违规行为极难穿透全部环节。并按周复盘调整规则；
            </span>
            <span className="text-[13px] font-medium text-[#52504c] tabular-nums">
              01 预警上标 → 06 复盘校准
            </span>
          </div>       
        </div>

        <div className="w-full flex-1 flex flex-col justify-between min-h-0 bg-transparent border-t border-t-[#141413] border-b border-b-[#141413] py-4 lg:py-5">

        {/* 桌面端：1280x390 紧凑高可读全链路流程图（06 复盘通过虚线与 01–05 形成闭环校准） */}
        <div className="hidden lg:flex flex-1 items-center justify-center min-h-0">
          <svg
            viewBox="0 0 1280 390"
            className="w-full h-full select-none block"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="云盾审核流程图：01 预警上标前置打标，会员发起提款后进入 02 系统审核，经机审判定菱形分流（低风险自动放行，转人工进入派单策略后分派至 03 人工初审），初审通过经复审策略判定（无需复审通过，转复审至 04 人工复审），复审结果仅通过或挂起，挂起后再判定通过或拒绝；通过后衔接 05 违规策略，疑似违规出款转稽查组核实，确认违规执行罚款、开除；另衔接警告记档与会员侧风控处理；主流程下方 06 复盘校准节点每周回溯 500+ 样本并通过虚线回流至 01–05 规则持续更新"
          >
            {/* ==================== 第一步：01 预警上标 (x=14..108, cy=186) ==================== */}
            <g>
              <rect x="14" y="142" width="94" height="88" fill="#fcfcfb" stroke="#141413" strokeWidth="1.25" />
              <text x="61" y="168" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                01
              </text>
              <text x="61" y="191" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                预警上标
              </text>
              <text x="61" y="213" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                提款前打标
              </text>
            </g>

            {/* 01 -> 会员提款 */}
            <line x1="108" y1="186" x2="122" y2="186" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="121.5,183 128,186 121.5,189" fill="#52504c" />

            {/* 触发节点：会员提款 (cx=148, cy=186) */}
            <g>
              <circle cx="148" cy="186" r="20" fill="#fcfcfb" stroke="#141413" strokeWidth="1.25" />
              <circle cx="148" cy="180" r="5.5" fill="#fcfcfb" stroke="#141413" strokeWidth="1.1" />
              <path
                d="M 138 197 C 138 190, 158 190, 158 197"
                fill="none"
                stroke="#141413"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              <text
                x="148"
                y="224"
                textAnchor="middle"
                fill="#141413"
                fontSize="13"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                会员提款
              </text>
            </g>

            {/* 会员提款 -> 02 */}
            <line x1="168" y1="186" x2="180" y2="186" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="179.5,183 186,186 179.5,189" fill="#52504c" />

            {/* ==================== 第二步：02 系统审核 (x=186..304, cy=186) ==================== */}
            <g>
              <rect x="186" y="142" width="118" height="88" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.25" />
              <text x="245" y="168" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                02 系统审核
              </text>
              <text x="245" y="191" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                {ASSETS.rulesQ4} 条规则直连
              </text>
              <text x="245" y="213" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                算分 + 组合判定
              </text>
            </g>

            {/* 02 -> 机审判定菱形 */}
            <line x1="304" y1="186" x2="316" y2="186" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="315.5,183 322,186 315.5,189" fill="#52504c" />

            {/* ==================== 网关：机审判定菱形 (cx=366, cy=186, x=322..410) ==================== */}
            <g>
              <polygon
                points="366,144 410,186 366,228 322,186"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1.25"
              />
              <text x="366" y="186" textAnchor="middle" dominantBaseline="central" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                机审判定
              </text>
            </g>

            {/* 机审判定(通过) -> 通过 (上轨 y=42) */}
            <path d="M 366 144 V 42 H 974" fill="none" stroke="#1a365d" strokeWidth="1.15" />
            <polygon points="973.5,39 980,42 973.5,45" fill="#1a365d" />
            <rect x="378" y="28" width="114" height="22" fill="#fcfcfb" />
            <text x="382" y="44" textAnchor="start" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              低风险自动放行
            </text>

            {/* 机审判定(转人工) -> 派单策略 */}
            <line x1="410" y1="186" x2="440" y2="186" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="439.5,183 446,186 439.5,189" fill="#52504c" />
            <text x="428" y="174" textAnchor="middle" fill="#262523" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              转人工
            </text>

            {/* ==================== 节点：派单策略 (x=446..522, y=154..218) ==================== */}
            <g>
              <rect x="446" y="154" width="76" height="64" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.25" />
              <text x="484" y="180" textAnchor="middle" fill="#1a365d" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                派单策略
              </text>
              <text x="484" y="203" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                五维匹配
              </text>
            </g>

            {/* 派单策略 -> 03 人工初审 */}
            <line x1="522" y1="186" x2="534" y2="186" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="533.5,183 540,186 533.5,189" fill="#52504c" />

            {/* ==================== 第三步：03 人工初审 (x=540..644, cy=186) ==================== */}
            <g>
              <rect x="540" y="142" width="104" height="88" fill="#fcfcfb" stroke="#141413" strokeWidth="1.25" />
              <text x="592" y="168" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 人工初审
              </text>
              <circle cx="560" cy="190" r="5" fill="#fcfcfb" stroke="#141413" strokeWidth="1.1" />
              <path d="M 552 204 C 552 198, 568 198, 568 204" fill="none" stroke="#141413" strokeWidth="1.1" strokeLinecap="round" />
              <text x="602" y="196" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                风控初审
              </text>
            </g>

            {/* 03 初审拒绝 -> 拒绝 (下轨 y=290) */}
            <path d="M 592 230 V 290 H 974" fill="none" stroke="#141413" strokeWidth="1.15" />
            <polygon points="973.5,287 980,290 973.5,293" fill="#141413" />
            <text x="604" y="280" textAnchor="start" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              初审拒绝
            </text>

            {/* 03 初审通过 -> 复审策略 */}
            <line x1="644" y1="186" x2="668" y2="186" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="667.5,183 674,186 667.5,189" fill="#52504c" />
            <text x="659" y="174" textAnchor="middle" fill="#262523" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              通过
            </text>

            {/* ==================== 网关：复审策略菱形 (cx=718, cy=186, x=674..762) ==================== */}
            <g>
              <polygon
                points="718,144 762,186 718,228 674,186"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1.25"
              />
              <text x="718" y="186" textAnchor="middle" dominantBaseline="central" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审策略
              </text>
            </g>

            {/* 复审策略(无需复审) -> 通过 (上轨 y=60) */}
            <path d="M 718 144 V 60 H 974" fill="none" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="973.5,57 980,60 973.5,63" fill="#52504c" />
            <text x="728" y="53" textAnchor="start" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              无需复审
            </text>

            {/* 复审策略(转复审) -> 04 人工复审 */}
            <line x1="762" y1="186" x2="788" y2="186" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="787.5,183 794,186 787.5,189" fill="#52504c" />
            <text x="777" y="174" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              转复审
            </text>

            {/* ==================== 第四步：04 人工复审 (x=794..898, cy=186) ==================== */}
            <g>
              <rect x="794" y="142" width="104" height="88" fill="#fcfcfb" stroke="#141413" strokeWidth="1.25" />
              <text x="846" y="168" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                04 人工复审
              </text>
              <circle cx="814" cy="190" r="5" fill="#fcfcfb" stroke="#141413" strokeWidth="1.1" />
              <path d="M 806 204 C 806 198, 822 198, 822 204" fill="none" stroke="#141413" strokeWidth="1.1" strokeLinecap="round" />
              <text x="856" y="196" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                二次核验
              </text>
            </g>

            {/* 04 复审通过 -> 通过 (y=78) */}
            <path d="M 846 142 V 78 H 974" fill="none" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="973.5,75 980,78 973.5,81" fill="#52504c" />
            <text x="856" y="71" textAnchor="start" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              复审通过
            </text>

            {/* 04 -> 挂起 (与 04 水平对齐 cy=186) */}
            <line x1="898" y1="186" x2="922" y2="186" stroke="#141413" strokeWidth="1.15" />
            <polygon points="921.5,183 928,186 921.5,189" fill="#141413" />
            <text x="912" y="174" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              挂起
            </text>

            {/* ==================== 节点：挂起 (x=928..966? No, x=914..968 -> wait: 挂起 x=924..968? No, adjust 通过/拒绝 x=992!) ==================== */}
            {/* Re-align: line from 898 to 924 -> box x=924..968 -> 968? Let's place 挂起 at cx=940 (916..964)? No, arrow 898..914 would overlap label. Actually 898->920 with text at 909 works? Even cleaner: 挂起 center at x=940, 通过/拒绝 at x=986! */}
            <g>
              <rect x="920" y="158" width="48" height="56" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.25" />
              <text x="944" y="186" textAnchor="middle" dominantBaseline="central" fill="#1a365d" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                挂起
              </text>
            </g>

            {/* 挂起 -> 通过 (向上分支 y=94) */}
            <path d="M 944 158 V 94 H 974" fill="none" stroke="#1a365d" strokeWidth="1.15" />
            <polygon points="973.5,91 980,94 973.5,97" fill="#1a365d" />
            <text x="952" y="132" textAnchor="start" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              通过
            </text>

            {/* 挂起 -> 拒绝 (向下分支 y=266) */}
            <path d="M 944 214 V 266 H 974" fill="none" stroke="#141413" strokeWidth="1.15" />
            <polygon points="973.5,263 980,266 973.5,269" fill="#141413" />
            <text x="952" y="246" textAnchor="start" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              拒绝
            </text>

            {/* ==================== 终局节点：通过 & 拒绝 (x=982..1060) ==================== */}
            <g>
              <rect x="982" y="34" width="78" height="70" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.5" />
              <text x="1021" y="64" textAnchor="middle" fill="#1a365d" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>
              <text x="1021" y="86" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                出款放行
              </text>
            </g>

            <g>
              <rect x="982" y="250" width="78" height="58" fill="#fcfcfb" stroke="#141413" strokeWidth="1.75" />
              <text x="1021" y="276" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                拒绝
              </text>
              <text x="1021" y="296" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                拦截出款
              </text>
            </g>

            {/* ==================== 第五步：05 违规策略 -> 转稽查组 / 警告记档 / 风控处理 ==================== */}
            {/* 通过 -> 05 违规策略 */}
            <line x1="1060" y1="60" x2="1080" y2="60" stroke="#1a365d" strokeWidth="1.15" strokeDasharray="4 3" />
            <polygon points="1079.5,57 1086,60 1079.5,63" fill="#1a365d" />

            {/* 05 违规策略钻石 (cx=1130, cy=60, x=1086..1174) */}
            <g>
              <polygon
                points="1130,26 1174,60 1130,94 1086,60"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1.25"
              />
              <text x="1130" y="55" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                05
              </text>
              <text x="1130" y="72" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                违规策略
              </text>
            </g>

            {/* 违规策略 -> 转稽查组 */}
            <line x1="1174" y1="60" x2="1186" y2="60" stroke="#1a365d" strokeWidth="1.15" strokeDasharray="4 3" />
            <polygon points="1185.5,57 1192,60 1185.5,63" fill="#1a365d" />
            <text x="1183" y="48" textAnchor="middle" fill="#1a365d" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              命中
            </text>

            {/* 转稽查组 (x=1192..1268, y=34..88) */}
            <g>
              <rect x="1192" y="34" width="76" height="54" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.25" />
              <text x="1230" y="55" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                转稽查组
              </text>
              <text x="1230" y="74" textAnchor="middle" fill="#52504c" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                核实·罚/除
              </text>
            </g>

            {/* 通过/拒绝 -> 警告记档 (x=1074 分流) */}
            <path d="M 1060 88 H 1074 V 176 H 1186" fill="none" stroke="#66635e" strokeWidth="1.1" />
            <polygon points="1185.5,173.2 1192,176 1185.5,178.8" fill="#66635e" />
            <path d="M 1060 266 H 1074 V 192 H 1186" fill="none" stroke="#66635e" strokeWidth="1.1" />
            <polygon points="1185.5,189.2 1192,192 1185.5,194.8" fill="#66635e" />
            <text x="1130" y="168" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              不严重
            </text>

            {/* 警告记档 (x=1192..1268, y=156..210) */}
            <g>
              <rect x="1192" y="156" width="76" height="54" fill="#fcfcfb" stroke="#c7c4bc" strokeWidth="1.25" />
              <text x="1230" y="183" textAnchor="middle" dominantBaseline="central" fill="#262523" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                警告记档
              </text>
            </g>

            {/* 拒绝 -> 风控处理 (直连 y=288) */}
            <line x1="1060" y1="288" x2="1186" y2="288" stroke="#141413" strokeWidth="1.15" />
            <polygon points="1185.5,285 1192,288 1185.5,291" fill="#141413" />
            <text x="1126" y="278" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              确认违规
            </text>

            {/* 风控处理 (x=1192..1268, y=252..308, single 1.75px frame) */}
            <g>
              <rect x="1192" y="252" width="76" height="56" fill="#fcfcfb" stroke="#141413" strokeWidth="1.75" />
              <text x="1230" y="276" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                风控处理
              </text>
              <text x="1230" y="295" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                扣款 / 禁用
              </text>
            </g>

            {/* ==================== 第六步：06 复盘校准闭环连线（回溯样本流入，策略写回 01–02） ==================== */}
            {/* 下行虚线：终局样本进入 06 复盘 */}
            <line x1="1021" y1="308" x2="1021" y2="324" stroke="#66635e" strokeWidth="1.15" strokeDasharray="3.5 2.5" />
            <polygon points="1018.5,323.5 1023.5,323.5 1021,329.5" fill="#66635e" />
            <line x1="1230" y1="308" x2="1230" y2="324" stroke="#66635e" strokeWidth="1.15" strokeDasharray="3.5 2.5" />
            <polygon points="1227.5,323.5 1232.5,323.5 1230,329.5" fill="#66635e" />
            <text x="1126" y="321" textAnchor="middle" fill="#66635e" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              样本回溯
            </text>

            {/* 上行闭环虚线：06 写回校准 01 预警与 02 系统规则 */}
            <path d="M 186 356 H 61 V 236" fill="none" stroke="#1a365d" strokeWidth="1.25" strokeDasharray="4 3" />
            <polygon points="58,236.5 64,236.5 61,230" fill="#1a365d" />
            <line x1="245" y1="330" x2="245" y2="236" stroke="#1a365d" strokeWidth="1.25" strokeDasharray="4 3" />
            <polygon points="242,236.5 248,236.5 245,230" fill="#1a365d" />
            <text x="114" y="346" textAnchor="middle" fill="#1a365d" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              周度写回
            </text>

            {/* 06 复盘校准主体横条 (x=186..1268, y=330..382) */}
            <g>
              <rect x="186" y="330" width="1082" height="52" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.25" />
              <text x="206" y="361" textAnchor="start" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                06 复盘校准
              </text>
              <text x="318" y="361" textAnchor="start" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                每周 500+ 通过 / 拒绝 / 预警样本回溯归因
              </text>
              <text x="642" y="361" textAnchor="start" fill="#52504c" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                → 校准风险分阈值、派单权重与新特征
              </text>
              <text x="954" y="361" textAnchor="start" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                → 灰度验证并写回 01–05 规则
              </text>
            </g>
          </svg>
        </div>

        {/* 移动端 / 平板端：01–06 统一细线纵向流程清单（取消多块套叠） */}
        <div className="lg:hidden bg-[#fcfcfb] divide-y divide-[#ebe8e1]">
          <div className="p-4">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">01 预警上标</div>
            <div className="text-[15px] font-bold text-[#141413] mt-0.5">提款前自动打标</div>
          </div>

          <div className="p-4 flex items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#141413] bg-[#fcfcfb]" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="#141413" strokeWidth="1.4" strokeLinecap="round">
                <circle cx="12" cy="8.5" r="3.5" />
                <path d="M5.5 19c0-3.4 2.9-5.2 6.5-5.2s6.5 1.8 6.5 5.2" />
              </svg>
            </span>
            <div>
              <div className="text-[14.5px] font-bold text-[#141413]">会员提款</div>
              <div className="text-[13.5px] text-[#52504c]">发起提款申请，进入系统风险算分</div>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">
              02 系统审核（{ASSETS.rulesQ4} 条规则 / 场馆直连）→ 机审判定
            </div>
            <div className="grid grid-cols-2 gap-3 text-[14px]">
              <div>
                <span className="text-[#52504c]">通过</span>
                <div className="font-bold text-[#1a365d] mt-0.5">→ 自动放行</div>
              </div>
              <div>
                <span className="text-[#52504c]">转人工</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 派单策略 → 03 人工初审</div>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">派单策略 → 03 人工初审</div>
            <div className="grid grid-cols-2 gap-3 text-[14px]">
              <div>
                <span className="text-[#52504c]">初审拒绝</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 拒绝出款</div>
              </div>
              <div>
                <span className="text-[#52504c]">初审通过</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 复审策略判定</div>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">复审策略 → 04 人工复审</div>
            <div className="grid grid-cols-2 gap-3 text-[14px]">
              <div>
                <span className="text-[#52504c]">无需复审 / 复审通过</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 出款通过</div>
              </div>
              <div>
                <span className="text-[#52504c]">复审挂起</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 挂起后裁定通过 / 拒绝</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-x-6 divide-[#ebe8e1] text-[14px]">
            <div className="py-4 sm:pr-2 space-y-1">
              <div className="font-bold text-[#1a365d]">05 违规预警</div>
              <div className="text-[#141413] font-semibold">疑似违规出款 → 稽查组核实</div>
              <div className="text-[#52504c]">确认违规执行罚款、开除</div>
            </div>
            <div className="py-4 sm:pl-2 space-y-1">
              <div className="font-bold text-[#141413]">06 复盘校准</div>
              <div className="text-[#262523]">每周 500+ 样本回溯校准</div>
              <div className="text-[#1a365d] font-semibold">同步写回更新 01–05 规则</div>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* 六步流程改造明细对照表 */}
      <ReportTableFrame>
        <table className="report-standard-table report-standard-table--compact report-standard-table--dense w-full text-left border-collapse min-w-[920px] text-[14.5px]">
          <thead>
            <tr>
              <th className="w-[10%] whitespace-nowrap">核心流程</th>
              <th className="w-[6%] whitespace-nowrap">状态</th>
              <th className="w-[33%] whitespace-nowrap">原来做法</th>
              <th className="w-[51%] whitespace-nowrap">现在机制</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {coreProcessRows.map((row) => (
              <tr key={row.id}>
                <td className="align-middle font-bold text-[#141413] whitespace-nowrap">
                  <span className="text-[#1a365d] font-semibold text-[13.5px] mr-1.5">
                    {row.id}
                  </span>
                  {row.stage}
                </td>
                <td
                  className={`align-middle whitespace-nowrap ${
                    row.status === "新增"
                      ? "font-semibold text-[#1a365d]"
                      : "font-medium text-[#52504c]"
                  }`}
                >
                  {row.status}
                </td>
                <td className="text-[#52504c] align-middle whitespace-nowrap">
                  {highlightNumbers(row.before)}
                </td>
                <td className="text-[#141413] align-middle whitespace-nowrap">
                  {highlightNumbers(row.now)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ReportTableFrame>
    </div>
  );
};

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
    now: "提款前超额、野鸡、租卖等[[自动打标]]，全部转[[后台工单]]审批留痕",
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
    now: "命中高危、高盈利/红利等策略的单据触发[[复审抽查]]，[[初审与复审分离]]（即将试运营）",
  },
  {
    id: "05",
    stage: "违规预警",
    status: "新增" as const,
    before: "出款后无核查机制，缺失必要稽查手段",
    now: "持续扫描出款单，疑似[[违规出款]]转稽查核实，确认[[罚款、开除]]",
  },
  {
    id: "06",
    stage: "复盘校准",
    status: "新增" as const,
    before: "规则长期固化，没有对历史审核进行复盘迭代习惯",
    now: "[[每周回溯 500+]] 通过/拒绝/预警样本，迭代校准 01–05 策略及参数",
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
          summary: "提款审核 [[01–03、05–06 五大环节已线上运行]]，[[04 人工复审功能已开发就绪并即将分批试运营]]；彻底取消群聊传单与口头交接，定期复盘 [[500+]] 样本校准规则，兼具[[防泄密与防漏检]]双重成效。",
          points: [],
        }}
      />

      {/* 流程图画幅 */}
      <div className="space-y-3">
        <div className="space-y-1 shrink-0">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <span className="report-exhibit-title">
              提款审核六步全链路闭环已打通（04 人工复审即将分批试运营），多道关卡全程留痕、定期复盘校准
            </span>
            <span className="text-[14px] font-medium text-[#66635e] tabular-nums">
              01 预警上标 → 06 复盘校准
            </span>
          </div>       
        </div>

        <div className="w-full flex-1 flex flex-col justify-between min-h-0 bg-transparent border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] py-5 lg:py-6">

        {/* 桌面端：1420x430 宽裕零遮挡全链路流程图（06 复盘通过虚线与 01–05 形成闭环校准） */}
        <div className="hidden lg:block overflow-x-auto overscroll-x-contain min-h-0">
          <div className="min-w-[1160px] w-full">
            <svg
              viewBox="0 0 1420 430"
              className="w-full h-auto select-none block"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="云盾审核流程图：01 预警上标前置打标，会员发起提款后进入 02 系统审核，经机审判定菱形分流（低风险自动放行，转人工进入派单策略后分派至 03 人工初审），初审通过经复审策略判定（无需复审通过，转复审至 04 人工复审），复审结果仅通过或挂起，挂起后再判定通过或拒绝；通过后衔接 05 违规策略，疑似违规出款转稽查组核实，确认违规执行罚款、开除；另衔接警告记档与会员侧风控处理；主流程下方 06 复盘校准节点每周回溯 500+ 样本并通过虚线回流至 01–05 规则持续更新"
            >
            {/* ==================== 第一步：01 预警上标 (x=14..110, cy=200) ==================== */}
            <g>
              <rect x="14" y="154" width="96" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1.25" />
              <text x="62" y="181" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                01
              </text>
              <text x="62" y="206" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                预警上标
              </text>
              <text x="62" y="229" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                提款前打标
              </text>
            </g>

            {/* 01 -> 会员提款 */}
            <line x1="110" y1="200" x2="119" y2="200" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="118.5,197 125,200 118.5,203" fill="#52504c" />

            {/* 触发节点：会员提款 (cx=144, cy=200, r=19) */}
            <g>
              <circle cx="144" cy="200" r="19" fill="#fcfcfb" stroke="#141413" strokeWidth="1.25" />
              <circle cx="144" cy="194" r="5.2" fill="#fcfcfb" stroke="#141413" strokeWidth="1.1" />
              <path
                d="M 134.5 210.5 C 134.5 204, 153.5 204, 153.5 210.5"
                fill="none"
                stroke="#141413"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              <text
                x="144"
                y="238"
                textAnchor="middle"
                fill="#141413"
                fontSize="13"
                fontWeight="600"
                fontFamily="var(--font-sans, sans-serif)"
              >
                会员提款
              </text>
            </g>

            {/* 会员提款 -> 02 */}
            <line x1="163" y1="200" x2="172" y2="200" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="171.5,197 178,200 171.5,203" fill="#52504c" />

            {/* ==================== 第二步：02 系统审核 (x=178..302, cy=200) ==================== */}
            <g>
              <rect x="178" y="154" width="124" height="92" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.25" />
              <text x="240" y="181" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                02 系统审核
              </text>
              <text x="240" y="206" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                {ASSETS.rulesQ4} 条规则直连
              </text>
              <text x="240" y="229" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                算分 + 组合判定
              </text>
            </g>

            {/* 02 -> 机审判定菱形 */}
            <line x1="302" y1="200" x2="308" y2="200" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="307.5,197 314,200 307.5,203" fill="#52504c" />

            {/* ==================== 网关：机审判定菱形 (cx=362, cy=200, x=314..410) ==================== */}
            <g>
              <polygon
                points="362,156 410,200 362,244 314,200"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1.25"
              />
              <text x="362" y="200" textAnchor="middle" dominantBaseline="central" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                机审判定
              </text>
            </g>

            {/* 机审判定(通过) -> 通过 (上轨 y=44) */}
            <path d="M 362 156 V 44 H 1077" fill="none" stroke="#1a365d" strokeWidth="1.15" />
            <polygon points="1076.5,41 1083,44 1076.5,47" fill="#1a365d" />
            <rect x="374" y="28" width="122" height="22" fill="#fcfcfb" />
            <text x="378" y="44" textAnchor="start" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              低风险自动放行
            </text>

            {/* 机审判定(转人工) -> 派单策略 (gap 52px) */}
            <line x1="410" y1="200" x2="455" y2="200" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="454.5,197 461,200 454.5,203" fill="#52504c" />
            <text x="436" y="188" textAnchor="middle" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              转人工
            </text>

            {/* ==================== 节点：派单策略 (x=462..546, y=166..234) ==================== */}
            <g>
              <rect x="462" y="166" width="84" height="68" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.25" />
              <text x="504" y="194" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                派单策略
              </text>
              <text x="504" y="218" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                五维匹配
              </text>
            </g>

            {/* 派单策略 -> 03 人工初审 */}
            <line x1="546" y1="200" x2="553" y2="200" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="552.5,197 559,200 552.5,203" fill="#52504c" />

            {/* ==================== 第三步：03 人工初审 (x=560..670, cy=200) ==================== */}
            <g>
              <rect x="560" y="154" width="110" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1.25" />
              <text x="615" y="181" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                03 人工初审
              </text>
              <circle cx="579" cy="206" r="5" fill="#fcfcfb" stroke="#141413" strokeWidth="1.1" />
              <path d="M 571 220 C 571 214, 587 214, 587 220" fill="none" stroke="#141413" strokeWidth="1.1" strokeLinecap="round" />
              <text x="628" y="213" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                风控初审
              </text>
            </g>

            {/* 03 初审拒绝 -> 拒绝 (下轨 y=310) */}
            <path d="M 615 246 V 310 H 1077" fill="none" stroke="#141413" strokeWidth="1.15" />
            <polygon points="1076.5,307 1083,310 1076.5,313" fill="#141413" />
            <text x="628" y="300" textAnchor="start" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              初审拒绝
            </text>

            {/* 03 初审通过 -> 复审策略 (gap 40px) */}
            <line x1="670" y1="200" x2="703" y2="200" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="702.5,197 709,200 702.5,203" fill="#52504c" />
            <text x="690" y="188" textAnchor="middle" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              通过
            </text>

            {/* ==================== 网关：复审策略菱形 (cx=758, cy=200, x=710..806) ==================== */}
            <g>
              <polygon
                points="758,156 806,200 758,244 710,200"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1.25"
              />
              <text x="758" y="200" textAnchor="middle" dominantBaseline="central" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审策略
              </text>
            </g>

            {/* 复审策略(无需复审) -> 通过 (上轨 y=63) */}
            <path d="M 758 156 V 63 H 1077" fill="none" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="1076.5,60 1083,63 1076.5,66" fill="#52504c" />
            <text x="768" y="55" textAnchor="start" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              无需复审
            </text>

            {/* 复审策略(转复审) -> 04 人工复审 (gap 52px) */}
            <line x1="806" y1="200" x2="851" y2="200" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="850.5,197 857,200 850.5,203" fill="#52504c" />
            <text x="832" y="188" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              转复审
            </text>

            {/* ==================== 第四步：04 人工复审 (x=858..968, cy=200) ==================== */}
            <g>
              <rect x="858" y="154" width="110" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1.25" />
              <text x="913" y="181" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                04 人工复审
              </text>
              <circle cx="877" cy="206" r="5" fill="#fcfcfb" stroke="#141413" strokeWidth="1.1" />
              <path d="M 869 220 C 869 214, 885 214, 885 220" fill="none" stroke="#141413" strokeWidth="1.1" strokeLinecap="round" />
              <text x="926" y="213" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                二次核验
              </text>
            </g>

            {/* 04 复审通过 -> 通过 (y=82) */}
            <path d="M 913 154 V 82 H 1077" fill="none" stroke="#52504c" strokeWidth="1.15" />
            <polygon points="1076.5,79 1083,82 1076.5,85" fill="#52504c" />
            <text x="924" y="74" textAnchor="start" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              复审通过
            </text>

            {/* 04 -> 挂起 (gap 44px, arrow ends cleanly outside 挂起 box at 1011) */}
            <line x1="968" y1="200" x2="1005" y2="200" stroke="#141413" strokeWidth="1.15" />
            <polygon points="1004.5,197 1011,200 1004.5,203" fill="#141413" />
            <text x="990" y="188" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              挂起
            </text>

            {/* ==================== 节点：挂起 (x=1012..1068, y=172..228) ==================== */}
            <g>
              <rect x="1012" y="172" width="56" height="56" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.25" />
              <text x="1040" y="200" textAnchor="middle" dominantBaseline="central" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                挂起
              </text>
            </g>

            {/* 挂起 -> 通过 (向上分支 y=101) */}
            <path d="M 1040 172 V 101 H 1077" fill="none" stroke="#1a365d" strokeWidth="1.15" />
            <polygon points="1076.5,98 1083,101 1076.5,104" fill="#1a365d" />
            <text x="1048" y="142" textAnchor="start" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              通过
            </text>

            {/* 挂起 -> 拒绝 (向下分支 y=286) */}
            <path d="M 1040 228 V 286 H 1077" fill="none" stroke="#141413" strokeWidth="1.15" />
            <polygon points="1076.5,283 1083,286 1076.5,289" fill="#141413" />
            <text x="1048" y="262" textAnchor="start" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              拒绝
            </text>

            {/* ==================== 终局节点：通过 & 拒绝 (x=1084..1166) ==================== */}
            <g>
              <rect x="1084" y="34" width="82" height="78" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.5" />
              <text x="1125" y="68" textAnchor="middle" fill="#1a365d" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>
              <text x="1125" y="92" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                出款放行
              </text>
            </g>

            <g>
              <rect x="1084" y="270" width="82" height="60" fill="#fcfcfb" stroke="#141413" strokeWidth="1.75" />
              <text x="1125" y="296" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                拒绝
              </text>
              <text x="1125" y="317" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                拦截出款
              </text>
            </g>

            {/* ==================== 第五步：05 违规策略 -> 转稽查组 / 警告记档 / 风控处理 ==================== */}
            {/* 通过 -> 05 违规策略 */}
            <line x1="1166" y1="62" x2="1181" y2="62" stroke="#1a365d" strokeWidth="1.15" strokeDasharray="4 3" />
            <polygon points="1180.5,59 1187,62 1180.5,65" fill="#1a365d" />

            {/* 05 违规策略钻石 (cx=1238, cy=62, rx=50, ry=42 -> x=1188..1288, y=20..104) */}
            <g>
              <polygon
                points="1238,20 1288,62 1238,104 1188,62"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1.25"
              />
              <text x="1238" y="54" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                05
              </text>
              <text x="1238" y="72" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                违规策略
              </text>
            </g>

            {/* 违规策略 -> 转稽查组 (gap 38px) */}
            <line x1="1288" y1="62" x2="1319" y2="62" stroke="#1a365d" strokeWidth="1.15" strokeDasharray="4 3" />
            <polygon points="1318.5,59 1325,62 1318.5,65" fill="#1a365d" />
            <text x="1307" y="50" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              命中
            </text>

            {/* 转稽查组 (x=1326..1410, y=34..90) */}
            <g>
              <rect x="1326" y="34" width="84" height="56" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.25" />
              <text x="1368" y="56" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                转稽查组
              </text>
              <text x="1368" y="76" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                核实 · 罚/除
              </text>
            </g>

            {/* 通过/拒绝 -> 警告记档 (x=1178 分流) */}
            <path d="M 1166 98 H 1178 V 192 H 1319" fill="none" stroke="#66635e" strokeWidth="1.1" />
            <polygon points="1318.5,189.2 1325,192 1318.5,194.8" fill="#66635e" />
            <path d="M 1166 286 H 1178 V 208 H 1319" fill="none" stroke="#66635e" strokeWidth="1.1" />
            <polygon points="1318.5,205.2 1325,208 1318.5,210.8" fill="#66635e" />
            <text x="1248" y="184" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              不严重
            </text>

            {/* 警告记档 (x=1326..1410, y=172..228) */}
            <g>
              <rect x="1326" y="172" width="84" height="56" fill="#fcfcfb" stroke="#c7c4bc" strokeWidth="1.25" />
              <text x="1368" y="200" textAnchor="middle" dominantBaseline="central" fill="#262523" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                警告记档
              </text>
            </g>

            {/* 拒绝 -> 风控处理 (直连 y=308) */}
            <line x1="1166" y1="308" x2="1319" y2="308" stroke="#141413" strokeWidth="1.15" />
            <polygon points="1318.5,305 1325,308 1318.5,311" fill="#141413" />
            <text x="1246" y="298" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              确认违规
            </text>

            {/* 风控处理 (x=1326..1410, y=270..330, single 1.75px frame) */}
            <g>
              <rect x="1326" y="270" width="84" height="60" fill="#fcfcfb" stroke="#141413" strokeWidth="1.75" />
              <text x="1368" y="296" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                风控处理
              </text>
              <text x="1368" y="317" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                扣款 / 禁用
              </text>
            </g>

            {/* ==================== 第六步：06 复盘校准闭环连线（回溯样本流入，策略写回 01–02） ==================== */}
            {/* 下行虚线：终局样本进入 06 复盘 */}
            <line x1="1125" y1="330" x2="1125" y2="353" stroke="#66635e" strokeWidth="1.15" strokeDasharray="3.5 2.5" />
            <polygon points="1122.5,352.5 1127.5,352.5 1125,359" fill="#66635e" />
            <line x1="1368" y1="330" x2="1368" y2="353" stroke="#66635e" strokeWidth="1.15" strokeDasharray="3.5 2.5" />
            <polygon points="1365.5,352.5 1370.5,352.5 1368,359" fill="#66635e" />
            <text x="1246" y="349" textAnchor="middle" fill="#66635e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              样本回溯
            </text>

            {/* 上行闭环虚线：06 写回校准 01 预警与 02 系统规则 */}
            <path d="M 178 387 H 62 V 253" fill="none" stroke="#1a365d" strokeWidth="1.25" strokeDasharray="4 3" />
            <polygon points="59,253.5 65,253.5 62,247" fill="#1a365d" />
            <line x1="240" y1="360" x2="240" y2="253" stroke="#1a365d" strokeWidth="1.25" strokeDasharray="4 3" />
            <polygon points="237,253.5 243,253.5 240,247" fill="#1a365d" />
            <text x="120" y="377" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              迭代
            </text>

            {/* 06 复盘校准主体横条 (x=178..1410, y=360..414) */}
            <g>
              <rect x="178" y="360" width="1232" height="54" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.25" />
              <text x="204" y="392" textAnchor="start" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                06 复盘校准
              </text>
              <text x="330" y="392" textAnchor="start" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                每周 500+ 通过 / 拒绝 / 预警样本回溯归因
              </text>
              <text x="690" y="392" textAnchor="start" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                → 校准风险分阈值、派单权重与新特征
              </text>
              <text x="1040" y="392" textAnchor="start" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                → 灰度验证并迭代 01–05 规则
              </text>
            </g>
            </svg>
          </div>
        </div>

        {/* 移动端 / 平板端：01–06 统一细线纵向流程清单（取消多块套叠） */}
        <div className="lg:hidden bg-[#fcfcfb] divide-y divide-[#ebe8e1]">
          <div className="p-4">
            <div className="text-[14px] font-semibold text-[#1a365d] tabular-nums">01 预警上标</div>
            <div className="text-[15px] font-bold text-[#141413] mt-0.5">提款前自动打标</div>
          </div>

          <div className="p-4 flex items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#141413] bg-[#fcfcfb]" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="#141413" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="8.5" r="3.5" />
                <path d="M5.5 19c0-3.4 2.9-5.2 6.5-5.2s6.5 1.8 6.5 5.2" />
              </svg>
            </span>
            <div>
              <div className="text-[15px] font-bold text-[#141413]">会员提款</div>
              <div className="text-[14px] text-[#52504c]">发起提款申请，进入系统风险算分</div>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div className="text-[14px] font-semibold text-[#1a365d] tabular-nums">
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
            <div className="text-[14px] font-semibold text-[#1a365d] tabular-nums">派单策略 → 03 人工初审</div>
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
            <div className="text-[14px] font-semibold text-[#1a365d] tabular-nums">复审策略 → 04 人工复审</div>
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
              <div className="text-[#1a365d] font-semibold">同步迭代更新 01–05 规则</div>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* 六步流程改造明细对照表 */}
      <ReportTableFrame scrollHint wide ariaLabel="提款审核六步流程改造对照表">
        <table className="report-standard-table report-standard-table--compact report-standard-table--dense w-full text-left border-collapse min-w-[920px]">
          <thead>
            <tr>
              <th className="report-sticky-col w-[10%] whitespace-nowrap">核心流程</th>
              <th className="w-[6%] whitespace-nowrap">状态</th>
              <th className="w-[33%] whitespace-nowrap">原来做法</th>
              <th className="w-[51%] whitespace-nowrap">现在机制</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {coreProcessRows.map((row) => (
              <tr key={row.id}>
                <td className="report-sticky-col align-middle font-bold text-[#141413] whitespace-nowrap">
                  <span className="text-[#1a365d] font-semibold text-[14px] mr-1.5">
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
    </div>
  );
};

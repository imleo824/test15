import React from "react";
import { ReportSectionHeader, ReportTableFrame, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { highlightNumbers, CLOUD_SHIELD_NODES } from "./utils";

const coreProcessRows = [
  {
    id: "01",
    stage: "上标",
    status: "重构" as const,
    before: "提款到门槛才查，不跨站比对，群里手动报备上下标",
    now: "提款前[[自动打标]]并标出[[跨站同伙]]，全部转入[[后台工单]]审批",
  },
  {
    id: "02",
    stage: "审核",
    status: "重构" as const,
    before: "仅按金额门槛转人工、无风险评分，人工跨多个三方后台逐笔核查",
    now: "52 条规则和 108 项特征[[自动算分]]并直连场馆，[[低风险自动放行]]，超线或高危转人审（10 分钟内完结）",
  },
  {
    id: "03",
    stage: "派单",
    status: "重构" as const,
    before: "机械轮流分单，外包混审且高低风险权限未隔离",
    now: "取消轮流分单与远程及外包混审，按[[金额、风险、专长、负载与绩效]]动态匹配",
  },
  {
    id: "04",
    stage: "复审",
    status: "新增" as const,
    before: "无复审环节，初审通过即进入财务出款",
    now: "新增复审：初审通过后将「高风险且盈利多/红利高」或抽查单转入复审列表，[[通过方可出款]]，异常挂起交二审处理",
  },
  {
    id: "05",
    stage: "违规",
    status: "新增" as const,
    before: "出款后无持续监测，群内口头报单、处罚缺少记录",
    now: "放行后持续扫描，发现违规按等级[[警告记档]]或调接口[[自动扣款]]",
  },
  {
    id: "06",
    stage: "复盘",
    status: "新增" as const,
    before: "规则配置后长期固化，漏放与误拦发现滞后",
    now: "[[每周抽查 500+ 订单]]复盘原因，按结果调整 01–05 的规则和阈值",
  },
];

const confidentialityNotes = [
  {
    id: "01",
    title: "最小范围知晓",
    desc: "规则与权重严控知晓范围，[[禁止外传]]并离线备份。",
  },
  {
    id: "02",
    title: "四段权限隔离",
    desc: "特征、规则、算分、派单隔离，[[无人掌握全部规则]]。",
  },
  {
    id: "03",
    title: "特征每周微调",
    desc: "对照每周线上复盘结果，对 108 项特征[[定期微调]]。",
  },
  {
    id: "04",
    title: "规则动态更新",
    desc: "持续跟踪新型套利手法，按周抽查结果[[动态更新]]。",
  },
];

export const CloudShieldTopLevelFramework: React.FC = () => {
  return (
    <div id="section-2.1" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.1 云盾体系：审核流程"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={0} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "过去流程不完整、[[衔接靠人工]]，关键动作分散于[[群聊与线下]]，整体难追溯。",
          points: [
            { label: "流程断在线下", text: "上标、复审、违规等[[依赖群聊报单]]，跨后台处理效率低且易漏。" },
            { label: "环节缺前缺后", text: "流程停在单一审核出款，缺少[[前置预警、复审与复盘]]，难及时调整。" },
          ],
        }}
        strategies={{
          summary: "补齐缺失环节，将「01 上标 → 06 复盘」六步流程[[全部转入线上]]并衔接。",
          points: [
            { label: "全流程线上化", text: "取消群聊报备与手工交接，六步流转[[全部纳入系统与后台工单]]留痕。" },
            { label: "前后环节衔接", text: "补齐[[复审、违规监测与复盘]]，按固定周期迭代前序规则。" },
          ],
        }}
        outcomes={{
          summary: "衔接提款前到放行后的六步线上流程，[[全程留痕可查]]，按[[周复盘调整]]。",
          points: [
            { label: "流程完整可查", text: "主要线下断点已收归线上，[[01–06 已衔接]]，处理轨迹可回溯。" },
            { label: "偏差及时修正", text: "依托 06 复盘回连 01–05，发现问题[[及时调整]]流程与阈值。" },
          ],
        }}
      />

      <div className="report-module-stack">
      {/* 流程图画幅（先看全局流转图，再对照下方重构明细表） */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-[16px] font-bold text-[#141413] tracking-tight">
            云盾审核流程图（01 上标 → 06 复盘）
          </span>
          <div className="hidden lg:flex items-center gap-5 text-[14px] text-[#52504c] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-[1px] bg-[#52504c] inline-block" />
              <span>业务主流程</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
              <span className="w-3 h-3 border border-[#1a365d] bg-[#fcfcfb] rotate-45 inline-block scale-75" />
              <span>策略判定网关</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
              <span className="w-4 border-t border-dashed border-[#1a365d] inline-block" />
              <span>违规策略扫描</span>
            </span>
          </div>
        </div>

        <div className="w-full flex-1 flex flex-col justify-between min-h-0 bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-4 lg:py-5">

        {/* 桌面端：1472x426 零交叉全链路流程图（06 复盘独立置于主流程下方） */}
        <div className="hidden lg:flex flex-1 items-center justify-center min-h-0">
          <svg
            viewBox="0 0 1472 426"
            className="w-full h-full select-none block"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="云盾审核流程图：01上标前置打标，会员发起提款后进入02审核风险算分（未超线低风险自动放行，转人工至03派单与初审），初审通过经复审策略判定（无需复审通过，转复审至04复审），通过或拒绝后衔接05违规策略扫描、预警、警告记档与接口扣款；主流程下方独立设置06复盘校准节点，每周回溯500+样本校准并同步更新策略"
          >
            {/* ==================== 第一步：01 上标 (x=24..152, cy=194) ==================== */}
            <g>
              <rect x="24" y="148" width="128" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="88" y="182" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                01
              </text>
              <text x="88" y="205" textAnchor="middle" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                预警上标
              </text>
              <text x="88" y="226" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                提款前预警打标
              </text>
            </g>

            {/* 01 -> 会员提款 */}
            <line x1="152" y1="194" x2="196" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="195.5,191 202,194 195.5,197" fill="#52504c" />

            {/* 触发节点：会员提款（人形图标示意，cx=224, cy=194） */}
            <g>
              <circle cx="224" cy="194" r="22" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <circle cx="224" cy="187" r="6" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <path
                d="M 213 205 C 213 197, 235 197, 235 205"
                fill="none"
                stroke="#141413"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <text
                x="224"
                y="236"
                textAnchor="middle"
                fill="#141413"
                fontSize="13.5"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                会员提款
              </text>
            </g>

            {/* 会员提款 -> 02 */}
            <line x1="246" y1="194" x2="290" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="289.5,191 296,194 289.5,197" fill="#52504c" />

            <g transform="translate(112, 0)">
            {/* ==================== 第二步：02 审核（算分与直连网关, x=184..356, cy=194） ==================== */}
            <g>
              <rect x="184" y="148" width="172" height="92" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="270" y="178" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                02 审核 · 风险算分
              </text>
              <text x="270" y="202" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                52 条规则 / 场馆直连
              </text>
              <text x="270" y="224" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                分值累加 + 高危组合判定
              </text>
            </g>

            {/* 02 审核(未超线) -> 通过 (上轨 y=50) */}
            <path d="M 270 148 V 50 H 958" fill="none" stroke="#1a365d" strokeWidth="1" />
            <polygon points="957.5,47 964,50 957.5,53" fill="#1a365d" />
            <rect x="284" y="38" width="188" height="22" fill="#fcfcfb" />
            <text x="290" y="54" textAnchor="start" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              未超线（低风险自动放行）
            </text>

            {/* 02 审核(转人工) -> 03 派单 */}
            <line x1="356" y1="194" x2="394" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="393.5,191 400,194 393.5,197" fill="#52504c" />
            <text x="378" y="182" textAnchor="middle" fill="#262523" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              转人
            </text>

            {/* ==================== 第三步：03 派单 + 初审 (x=400..556, cy=194) ==================== */}
            <g>
              <rect x="400" y="148" width="156" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="478" y="176" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 派单 → 初审
              </text>
              {/* 极简人像图标 */}
              <circle cx="432" cy="196" r="6" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <path d="M 423 211 C 423 205, 441 205, 441 211" fill="none" stroke="#141413" strokeWidth="1" strokeLinecap="round" />
              <text x="492" y="203" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                五维动态派审
              </text>
              <text x="478" y="226" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                随机隔离 · 10 分内核验
              </text>
            </g>

            {/* 03 初审拒绝 -> 拒绝 (下轨 y=310) */}
            <path d="M 478 240 V 310 H 958" fill="none" stroke="#141413" strokeWidth="1" />
            <polygon points="957.5,307 964,310 957.5,313" fill="#141413" />
            <text x="492" y="300" textAnchor="start" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              初审拒绝
            </text>

            {/* 03 初审通过 -> 复审策略 */}
            <line x1="556" y1="194" x2="592" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="591.5,191 598,194 591.5,197" fill="#52504c" />
            <text x="577" y="182" textAnchor="middle" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              通过
            </text>

            {/* ==================== 网关：复审策略 (cx=660, cy=194, x=598..722) ==================== */}
            <g>
              <polygon
                points="660,150 722,194 660,238 598,194"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="660" y="199" textAnchor="middle" fill="#1a365d" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审策略
              </text>
            </g>

            {/* 复审策略(无需复审) -> 通过 (上轨 y=70) */}
            <path d="M 660 150 V 70 H 958" fill="none" stroke="#52504c" strokeWidth="1" />
            <polygon points="957.5,67 964,70 957.5,73" fill="#52504c" />
            <text x="672" y="88" textAnchor="start" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              无需复审
            </text>

            {/* 复审策略(转复审) -> 04 复审 */}
            <line x1="722" y1="194" x2="760" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="759.5,191 766,194 759.5,197" fill="#52504c" />
            <text x="744" y="182" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              转复审
            </text>

            {/* ==================== 第四步：04 复审 (x=766..908, cy=194) ==================== */}
            <g>
              <rect x="766" y="148" width="142" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="837" y="176" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                04 复审
              </text>
              <circle cx="792" cy="196" r="6" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <path d="M 783 211 C 783 205, 801 205, 801 211" fill="none" stroke="#141413" strokeWidth="1" strokeLinecap="round" />
              <text x="849" y="203" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                二次核验
              </text>
              <text x="837" y="226" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                100% 后台工单留痕
              </text>
            </g>

            {/* 04 复审通过 -> 通过 (y=90) */}
            <path d="M 837 148 V 90 H 958" fill="none" stroke="#52504c" strokeWidth="1" />
            <polygon points="957.5,87 964,90 957.5,93" fill="#52504c" />
            <text x="849" y="110" textAnchor="start" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              复审通过
            </text>

            {/* 04 复审拒绝 -> 拒绝 (y=286) */}
            <path d="M 837 240 V 286 H 958" fill="none" stroke="#141413" strokeWidth="1" />
            <polygon points="957.5,283 964,286 957.5,289" fill="#141413" />
            <text x="849" y="276" textAnchor="start" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              复审拒绝
            </text>

            {/* ==================== 终局节点：通过 & 拒绝 (x=966..1058) ==================== */}
            <g>
              <rect x="966" y="38" width="92" height="64" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="1012" y="66" textAnchor="middle" fill="#1a365d" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>
              <text x="1012" y="88" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                出款放行
              </text>
            </g>

            <g>
              <rect x="966" y="266" width="92" height="64" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <rect x="970" y="270" width="84" height="56" fill="none" stroke="#141413" strokeWidth="1" />
              <text x="1012" y="294" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                拒绝
              </text>
              <text x="1012" y="316" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                拦截出款
              </text>
            </g>

            {/* ==================== 第五步：05 违规监测与分级追责 (x=1080..1336) ==================== */}
            {/* 通过 -> 05 违规策略 */}
            <line x1="1058" y1="62" x2="1098" y2="62" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="1097.5,59 1104,62 1097.5,65" fill="#1a365d" />

            {/* 05 违规策略钻石 (cx=1158, cy=62) */}
            <g>
              <polygon
                points="1158,28 1212,62 1158,96 1104,62"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="1158" y="58" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                05
              </text>
              <text x="1158" y="74" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                违规策略
              </text>
            </g>

            {/* 违规策略 -> 违规预警 */}
            <line x1="1212" y1="62" x2="1238" y2="62" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="1237.5,59 1244,62 1237.5,65" fill="#1a365d" />
            <text x="1228" y="50" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              命中
            </text>

            {/* 违规预警 (x=1244..1336, y=34..92) */}
            <g>
              <rect x="1244" y="34" width="92" height="58" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="1290" y="61" textAnchor="middle" fill="#1a365d" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                违规预警
              </text>
              <text x="1290" y="80" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                挽损与倒查
              </text>
            </g>

            {/* 通过/拒绝 -> 警告记档 (在 x=1078 分流，完全不跨 05 违规策略) */}
            <path d="M 1058 88 H 1078 V 184 H 1238" fill="none" stroke="#66635e" strokeWidth="1" />
            <polygon points="1237.5,181.2 1244,184 1237.5,186.8" fill="#66635e" />
            <path d="M 1058 282 H 1078 V 202 H 1238" fill="none" stroke="#66635e" strokeWidth="1" />
            <polygon points="1237.5,199.2 1244,202 1237.5,204.8" fill="#66635e" />
            <text x="1158" y="176" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              一般操作偏差
            </text>

            {/* 警告记档 (x=1244..1336, y=164..222) */}
            <g>
              <rect x="1244" y="164" width="92" height="58" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
              <text x="1290" y="191" textAnchor="middle" fill="#262523" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                警告记档
              </text>
              <text x="1290" y="210" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                纳入质检考核
              </text>
            </g>

            {/* 拒绝 -> 接口扣款 (直连 y=306) */}
            <line x1="1058" y1="306" x2="1238" y2="306" stroke="#141413" strokeWidth="1" />
            <polygon points="1237.5,303 1244,306 1237.5,309" fill="#141413" />
            <text x="1158" y="296" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              确认套利 / 违规放行
            </text>

            {/* 接口扣款 (x=1244..1336, y=268..324) */}
            <g>
              <rect x="1244" y="268" width="92" height="56" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <rect x="1248" y="272" width="84" height="48" fill="none" stroke="#141413" strokeWidth="1" />
              <text x="1290" y="294" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                接口扣款
              </text>
              <text x="1290" y="313" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                扣盈利 / 禁用
              </text>
            </g>
            </g>

            {/* ==================== 第六步：06 复盘校准节点 (主流程下方独立节点，无连线穿插) ==================== */}
            <g>
              <rect x="24" y="352" width="1424" height="62" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="46" y="388" textAnchor="start" fill="#1a365d" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                06 复盘校准
              </text>
              <text x="170" y="388" textAnchor="start" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                每周 500+ 通过 / 拒绝 / 预警样本回溯归因
              </text>
              <text x="530" y="388" textAnchor="start" fill="#52504c" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                → 动态校准风险分阈值、派单权重与新套利特征
              </text>
              <text x="960" y="388" textAnchor="start" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                → 灰度验证并同步更新 01–05 规则
              </text>
            </g>
          </svg>
        </div>

        {/* 移动端 / 平板端：01–06 统一细线纵向流程清单（取消多块套叠） */}
        <div className="lg:hidden bg-[#fcfcfb] divide-y divide-[#ebe8e1]">
          <div className="p-4">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">01 前置上标</div>
            <div className="text-[15px] font-bold text-[#141413] mt-0.5">提款前自动扫描打标 · 跨站标出同伙</div>
          </div>

          <div className="p-4 flex items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#141413] bg-[#fcfcfb]" aria-hidden="true">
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
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">02 审核 · 风险算分（52 条规则 / 场馆直连）</div>
            <div className="grid grid-cols-2 gap-3 text-[14px]">
              <div>
                <span className="text-[#52504c]">未超线</span>
                <div className="font-bold text-[#1a365d] mt-0.5">→ 自动通过放行</div>
              </div>
              <div>
                <span className="text-[#52504c]">超线 / 组合</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 转 03 动态派审</div>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">03 派单 → 初审（五维匹配 · 随机隔离）</div>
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
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">复审策略 → 04 复审（100% 工单留痕）</div>
            <div className="grid grid-cols-2 gap-3 text-[14px]">
              <div>
                <span className="text-[#52504c]">无需复审 / 复审通过</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 出款通过</div>
              </div>
              <div>
                <span className="text-[#52504c]">复审拒绝</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 拦截拒绝</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-x-6 divide-[#e7e4de] text-[14px]">
            <div className="py-4 sm:pr-2 space-y-1">
              <div className="font-bold text-[#1a365d]">05 违规监测（放行后）</div>
              <div className="text-[#141413] font-semibold">违规策略 → 违规预警 / 警告记档</div>
              <div className="text-[#52504c]">确认套利或违规放行：接口扣款</div>
            </div>
            <div className="py-4 sm:pl-2 space-y-1">
              <div className="font-bold text-[#141413]">06 每周复盘更新</div>
              <div className="text-[#262523]">每周 500+ 线上样本回溯校准</div>
              <div className="text-[#1a365d] font-semibold">同步写回更新 01–05 规则</div>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* 体系规则保密与动态校准机制：标题落于纸面，四列无竖线齐头排版 */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[15.5px] font-bold text-[#141413] tracking-tight">
            体系运行保障 · 规则保密与动态微调
          </span>
          <span className="text-[13.5px] text-[#52504c]">
            四段隔离 · 定期校准
          </span>
        </div>

        <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#ebe8e1]">
          {confidentialityNotes.map((item) => (
            <div
              key={item.id}
              className="py-2 sm:py-1 lg:px-5 first:lg:pl-0 last:lg:pr-0 space-y-1 text-[14px] leading-[1.68]"
            >
              <div className="font-bold text-[#141413] tabular-nums">
                <span className="text-[#1a365d] font-semibold mr-1.5">{item.id}</span>
                {item.title}
              </div>
              <p className="text-[#52504c]">
                {highlightNumbers(item.desc)}
              </p>
            </div>
          ))}
        </div>
      </div>

        {/* 六步流程改造明细对照表 */}
        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact report-standard-table--dense w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr>
                <th className="w-[13%]">核心流程</th>
                <th className="w-[9%]">状态</th>
                <th className="w-[31%]">原来做法</th>
                <th className="w-[47%]">现在机制</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {coreProcessRows.map((row) => (
                <tr key={row.id}>
                  <td className="align-top font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#1a365d] font-semibold text-[14px] mr-1.5">
                      {row.id}
                    </span>
                    {row.stage}
                  </td>
                  <td
                    className={`align-top whitespace-nowrap ${
                      row.status === "新增"
                        ? "font-semibold text-[#1a365d]"
                        : "font-medium text-[#52504c]"
                    }`}
                  >
                    {row.status}
                  </td>
                  <td className="text-[#52504c] align-top leading-snug">
                    {row.before}
                  </td>
                  <td className="text-[#141413] align-top leading-snug">
                    {highlightNumbers(row.now)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
    </div>
    </div>
  );
};

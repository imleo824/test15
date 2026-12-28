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
    before: "提款到门槛才查，不跨站比对，群内手动报备上下标",
    now: "提款前[[自动打标]]并标出跨站同伙，全部转入[[后台工单]]审批",
  },
  {
    id: "02",
    stage: "系统审核",
    status: "重构" as const,
    before: "仅按金额门槛转人工、无风险评分，人工跨多个三方后台逐笔核查",
    now: `[[${ASSETS.rulesQ4} 条规则、${ASSETS.paramsQ4} 项参数]]自动算分并直连场馆，[[低风险自动放行]]，超线或高危转人工（10 分钟内完结）`,
  },
  {
    id: "03",
    stage: "派单与初审",
    status: "重构" as const,
    before: "机械轮流分单，外包混审且高低风险权限未隔离",
    now: "取消轮流分单与外包远程混审，按[[金额、风险、专长、负载与绩效]]动态派单给场地全职初审",
  },
  {
    id: "04",
    stage: "人工复审",
    status: "新增" as const,
    before: "无复审环节，初审通过即进入财务出款",
    now: "高风险且高盈利/高红利及抽查单转入复审，[[通过方可出款]]；驳回单先进入[[挂起]]，复核后再裁定放行或拒绝",
  },
  {
    id: "05",
    stage: "违规预警",
    status: "新增" as const,
    before: "出款后无持续监测，群内口头报单、处罚缺少记录",
    now: "放行后持续扫描，命中违规策略后转[[稽查组]]核查处置，或按等级[[警告记档 / 风控处理]]",
  },
  {
    id: "06",
    stage: "复盘校准",
    status: "新增" as const,
    before: "规则配置后长期固化，漏放与误拦发现滞后",
    now: "[[每周抽查 500+ 订单]]复盘，按结果校准 01–05 规则与阈值",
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
          summary: "原来环节缺失、衔接依赖人工与群聊，[[违规与信息泄露风险突出]]。",
          points: [],
        }}
        strategies={{
          summary: "建立[[纯线上多环节审核流程]]，取消群聊交接并以多道关卡全程留痕。",
          points: [],
        }}
        outcomes={{
          summary: "已建成纯线上多环节流程，明显降低[[违规与信息泄露风险]]。",
          points: [],
        }}
      />

      {/* 流程图画幅（先看全局流转图，再对照下方重构明细表） */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-3 shrink-0">
          <span className="text-[16px] font-bold text-[#141413] tracking-tight">
            提款审核 6 个环节已转入线上运行，并按周复盘调整规则
          </span>
          <span className="text-[13px] font-medium text-[#52504c] tabular-nums">
            01 预警上标 → 06 复盘校准
          </span>
        </div>

        <div className="w-full flex-1 flex flex-col justify-between min-h-0 bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-4 lg:py-5">

        {/* 桌面端：1732x426 零交叉全链路流程图（06 复盘独立置于主流程下方） */}
        <div className="hidden lg:flex flex-1 items-center justify-center min-h-0">
          <svg
            viewBox="0 0 1732 426"
            className="w-full h-full select-none block"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="云盾审核流程图：01预警上标前置打标，会员发起提款后进入02系统审核，经机审判定菱形分流（低风险自动放行，转人工进入派单策略后分派至03人工初审），初审通过经复审策略判定（无需复审通过，转复审至04人工复审），复审拒绝进入挂起后再判定通过或拒绝；通过或拒绝后衔接05违规策略转稽查组，以及警告记档与风控处理；主流程下方独立设置06复盘校准节点，每周回溯500+样本校准并同步更新策略"
          >
            {/* ==================== 第一步：01 预警上标 (x=24..140, cy=194) ==================== */}
            <g>
              <rect x="24" y="148" width="116" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="82" y="182" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                01
              </text>
              <text x="82" y="205" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                预警上标
              </text>
              <text x="82" y="226" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                提款前预警打标
              </text>
            </g>

            {/* 01 -> 会员提款 */}
            <line x1="140" y1="194" x2="162" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="161.5,191 168,194 161.5,197" fill="#52504c" />

            {/* 触发节点：会员提款（cx=190, cy=194） */}
            <g>
              <circle cx="190" cy="194" r="22" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <circle cx="190" cy="187" r="6" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <path
                d="M 179 205 C 179 197, 201 197, 201 205"
                fill="none"
                stroke="#141413"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <text
                x="190"
                y="236"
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
            <line x1="212" y1="194" x2="234" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="233.5,191 240,194 233.5,197" fill="#52504c" />

            {/* ==================== 第二步：02 系统审核 (x=240..396, cy=194) ==================== */}
            <g>
              <rect x="240" y="148" width="156" height="92" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="318" y="178" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                02 系统审核
              </text>
              <text x="318" y="202" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                {ASSETS.rulesQ4} 条规则 / 场馆直连
              </text>
              <text x="318" y="224" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                分值累加 + 组合判定
              </text>
            </g>

            {/* 02 -> 机审判定菱形 */}
            <line x1="396" y1="194" x2="414" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="413.5,191 420,194 413.5,197" fill="#52504c" />

            {/* ==================== 网关：机审判定菱形 (cx=476, cy=194, x=420..532) ==================== */}
            <g>
              <polygon
                points="476,150 532,194 476,238 420,194"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="476" y="194" textAnchor="middle" dominantBaseline="central" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                机审判定
              </text>
            </g>

            {/* 机审判定(通过) -> 通过 (上轨 y=48) */}
            <path d="M 476 150 V 48 H 1336" fill="none" stroke="#1a365d" strokeWidth="1" />
            <polygon points="1335.5,45 1342,48 1335.5,51" fill="#1a365d" />
            <rect x="488" y="36" width="128" height="22" fill="#fcfcfb" />
            <text x="492" y="52" textAnchor="start" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              低风险自动放行
            </text>

            {/* 机审判定(转人工) -> 派单策略 */}
            <line x1="532" y1="194" x2="572" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="571.5,191 578,194 571.5,197" fill="#52504c" />
            <text x="555" y="182" textAnchor="middle" fill="#262523" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              转人工
            </text>

            {/* ==================== 节点：派单策略 (x=578..670, y=160..228, cy=194) ==================== */}
            <g>
              <rect x="578" y="160" width="92" height="68" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="624" y="187" textAnchor="middle" fill="#1a365d" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                派单策略
              </text>
              <text x="624" y="210" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                五维动态匹配
              </text>
            </g>

            {/* 派单策略 -> 03 人工初审 */}
            <line x1="670" y1="194" x2="690" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="689.5,191 696,194 689.5,197" fill="#52504c" />

            {/* ==================== 第三步：03 人工初审 (x=696..828, cy=194) ==================== */}
            <g>
              <rect x="696" y="148" width="132" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="762" y="176" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 人工初审
              </text>
              {/* 极简人像图标 */}
              <circle cx="722" cy="196" r="6" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <path d="M 713 211 C 713 205, 731 205, 731 211" fill="none" stroke="#141413" strokeWidth="1" strokeLinecap="round" />
              <text x="774" y="203" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                风控初审
              </text>  
            </g>

            {/* 03 初审拒绝 -> 拒绝 (下轨 y=310) */}
            <path d="M 762 240 V 310 H 1336" fill="none" stroke="#141413" strokeWidth="1" />
            <polygon points="1335.5,307 1342,310 1335.5,313" fill="#141413" />
            <text x="774" y="300" textAnchor="start" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              初审拒绝
            </text>

            {/* 03 初审通过 -> 复审策略 */}
            <line x1="828" y1="194" x2="858" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="857.5,191 864,194 857.5,197" fill="#52504c" />
            <text x="846" y="182" textAnchor="middle" fill="#262523" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              通过
            </text>

            {/* ==================== 网关：复审策略菱形 (cx=920, cy=194, x=864..976) ==================== */}
            <g>
              <polygon
                points="920,150 976,194 920,238 864,194"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="920" y="194" textAnchor="middle" dominantBaseline="central" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审策略
              </text>
            </g>

            {/* 复审策略(无需复审) -> 通过 (上轨 y=66) */}
            <path d="M 920 150 V 66 H 1336" fill="none" stroke="#52504c" strokeWidth="1" />
            <polygon points="1335.5,63 1342,66 1335.5,69" fill="#52504c" />
            <text x="932" y="84" textAnchor="start" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              无需复审
            </text>

            {/* 复审策略(转复审) -> 04 人工复审 */}
            <line x1="976" y1="194" x2="1014" y2="194" stroke="#52504c" strokeWidth="1" />
            <polygon points="1013.5,191 1020,194 1013.5,197" fill="#52504c" />
            <text x="998" y="182" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              转复审
            </text>

            {/* ==================== 第四步：04 人工复审 (x=1020..1156, cy=194) ==================== */}
            <g>
              <rect x="1020" y="148" width="136" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="1088" y="176" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                04 人工复审
              </text>
              <circle cx="1044" cy="196" r="6" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <path d="M 1035 211 C 1035 205, 1053 205, 1053 211" fill="none" stroke="#141413" strokeWidth="1" strokeLinecap="round" />
              <text x="1099" y="203" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                二次核验
              </text>        
            </g>

            {/* 04 复审通过 -> 通过 (y=84) */}
            <path d="M 1088 148 V 84 H 1336" fill="none" stroke="#52504c" strokeWidth="1" />
            <polygon points="1335.5,81 1342,84 1335.5,87" fill="#52504c" />
            <text x="1100" y="106" textAnchor="start" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              复审通过
            </text>

            {/* 04 复审拒绝 -> 挂起 (与 04 水平对齐 cy=194) */}
            <line x1="1156" y1="194" x2="1210" y2="194" stroke="#141413" strokeWidth="1" />
            <polygon points="1209.5,191 1216,194 1209.5,197" fill="#141413" />
            <text x="1186" y="182" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              复审拒绝
            </text>

            {/* ==================== 节点：挂起 (与 04 人工复审同轴 cy=194，居于通过与拒绝之间) ==================== */}
            <g>
              <rect x="1216" y="166" width="80" height="56" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="1256" y="194" textAnchor="middle" dominantBaseline="central" fill="#1a365d" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                挂起
              </text>
            </g>

            {/* 挂起 -> 通过 (向上分支 y=98) */}
            <path d="M 1256 166 V 98 H 1336" fill="none" stroke="#1a365d" strokeWidth="1" />
            <polygon points="1335.5,95 1342,98 1335.5,101" fill="#1a365d" />
            <text x="1266" y="138" textAnchor="start" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              通过
            </text>

            {/* 挂起 -> 拒绝 (向下分支 y=276) */}
            <path d="M 1256 222 V 276 H 1336" fill="none" stroke="#141413" strokeWidth="1" />
            <polygon points="1335.5,273 1342,276 1335.5,279" fill="#141413" />
            <text x="1266" y="253" textAnchor="start" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              拒绝
            </text>

            {/* ==================== 终局节点：通过 & 拒绝 (x=1344..1432) ==================== */}
            <g>
              <rect x="1344" y="36" width="88" height="70" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="1388" y="66" textAnchor="middle" fill="#1a365d" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>
              <text x="1388" y="88" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                出款放行
              </text>
            </g>

            <g>
              <rect x="1344" y="260" width="88" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <rect x="1348" y="264" width="80" height="60" fill="none" stroke="#141413" strokeWidth="1" />
              <text x="1388" y="290" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                拒绝
              </text>
              <text x="1388" y="312" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                拦截出款
              </text>
            </g>

            {/* ==================== 第五步：05 违规策略 -> 转稽查组 / 警告记档 / 风控处理 ==================== */}
            {/* 通过 -> 05 违规策略 */}
            <line x1="1432" y1="62" x2="1468" y2="62" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="1467.5,59 1474,62 1467.5,65" fill="#1a365d" />

            {/* 05 违规策略钻石 (cx=1528, cy=62, x=1474..1582) */}
            <g>
              <polygon
                points="1528,28 1582,62 1528,96 1474,62"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="1528" y="58" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                05
              </text>
              <text x="1528" y="74" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                违规策略
              </text>
            </g>

            {/* 违规策略 -> 转稽查组 */}
            <line x1="1582" y1="62" x2="1610" y2="62" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="1609.5,59 1616,62 1609.5,65" fill="#1a365d" />
            <text x="1599" y="50" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              命中
            </text>

            {/* 转稽查组 (x=1616..1708, y=34..92) */}
            <g>
              <rect x="1616" y="34" width="92" height="58" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="1662" y="63" textAnchor="middle" dominantBaseline="central" fill="#1a365d" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                转稽查组
              </text>
            </g>

            {/* 通过/拒绝 -> 警告记档 (在 x=1452 分流) */}
            <path d="M 1432 88 H 1452 V 184 H 1610" fill="none" stroke="#66635e" strokeWidth="1" />
            <polygon points="1609.5,181.2 1616,184 1609.5,186.8" fill="#66635e" />
            <path d="M 1432 282 H 1452 V 202 H 1610" fill="none" stroke="#66635e" strokeWidth="1" />
            <polygon points="1609.5,199.2 1616,202 1609.5,204.8" fill="#66635e" />
            <text x="1528" y="176" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              不严重
            </text>

            {/* 警告记档 (x=1616..1708, y=164..222) */}
            <g>
              <rect x="1616" y="164" width="92" height="58" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
              <text x="1662" y="193" textAnchor="middle" dominantBaseline="central" fill="#262523" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                警告记档
              </text>
            </g>

            {/* 拒绝 -> 风控处理 (直连 y=306) */}
            <line x1="1432" y1="306" x2="1610" y2="306" stroke="#141413" strokeWidth="1" />
            <polygon points="1609.5,303 1616,306 1609.5,309" fill="#141413" />
            <text x="1528" y="296" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              确认违规
            </text>

            {/* 风控处理 (x=1616..1708, y=268..324) */}
            <g>
              <rect x="1616" y="268" width="92" height="56" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <rect x="1620" y="272" width="84" height="48" fill="none" stroke="#141413" strokeWidth="1" />
              <text x="1662" y="292" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                风控处理
              </text>
              <text x="1662" y="311" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                扣款 / 禁用
              </text>
            </g>

            {/* ==================== 第六步：06 复盘校准节点 (主流程下方独立节点，无连线穿插) ==================== */}
            <g>
              <rect x="24" y="352" width="1684" height="62" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="48" y="388" textAnchor="start" fill="#1a365d" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                06 复盘校准
              </text>
              <text x="192" y="388" textAnchor="start" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                每周 500+ 通过 / 拒绝 / 预警样本回溯归因
              </text>
              <text x="630" y="388" textAnchor="start" fill="#52504c" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                → 动态校准风险分阈值、派单权重与新套利特征
              </text>
              <text x="1158" y="388" textAnchor="start" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                → 灰度验证并同步更新 01–05 规则
              </text>
            </g>
          </svg>
        </div>

        {/* 移动端 / 平板端：01–06 统一细线纵向流程清单（取消多块套叠） */}
        <div className="lg:hidden bg-[#fcfcfb] divide-y divide-[#ebe8e1]">
          <div className="p-4">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">01 预警上标</div>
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
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">
              02 系统审核（{ASSETS.rulesQ4} 条规则 / 场馆直连）→ 机审判定
            </div>
            <div className="grid grid-cols-2 gap-3 text-[14px]">
              <div>
                <span className="text-[#52504c]">通过（低风险）</span>
                <div className="font-bold text-[#1a365d] mt-0.5">→ 自动通过放行</div>
              </div>
              <div>
                <span className="text-[#52504c]">转人工</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 派单策略 → 03 人工初审</div>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">派单策略（五维动态匹配）→ 03 人工初审</div>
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
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">复审策略 → 04 人工复审（100% 工单留痕）</div>
            <div className="grid grid-cols-2 gap-3 text-[14px]">
              <div>
                <span className="text-[#52504c]">无需复审 / 复审通过</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 出款通过</div>
              </div>
              <div>
                <span className="text-[#52504c]">复审拒绝</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 挂起（判定通过 / 拒绝）</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-x-6 divide-[#ebe8e1] text-[14px]">
            <div className="py-4 sm:pr-2 space-y-1">
              <div className="font-bold text-[#1a365d]">05 违规预警（放行后）</div>
              <div className="text-[#141413] font-semibold">违规策略 → 稽查组</div>
              <div className="text-[#52504c]">一般操作偏差：警告记档；确认违规：风控处理（扣款 / 禁用）</div>
            </div>
            <div className="py-4 sm:pl-2 space-y-1">
              <div className="font-bold text-[#141413]">06 复盘校准（每周更新）</div>
              <div className="text-[#262523]">每周 500+ 线上样本回溯校准</div>
              <div className="text-[#1a365d] font-semibold">同步写回更新 01–05 规则</div>
            </div>
          </div>
        </div>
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
                  <td className="text-[#52504c] align-top leading-[1.6]">
                    {highlightNumbers(row.before)}
                  </td>
                  <td className="text-[#141413] align-top leading-[1.6]">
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

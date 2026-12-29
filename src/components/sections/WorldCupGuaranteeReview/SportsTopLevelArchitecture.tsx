import React from "react";
import { ReportSubsectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { highlightNumbers, SPECIAL_PROJECT_NODES } from "./utils";

const sportsProcessRows = [
  {
    id: "01",
    stage: "预警上标",
    before: "缺少赛前预警与自动打标，依赖人工在群内零散报备",
    now: "早盘/滚球抽水 8/10、限额提前分级；赛前 [[5/3/1h]] 盘口预警，提款前针对超额、野鸡等自动打标",
  },
  {
    id: "02",
    stage: "C 端策略",
    before: "体育规则未细分，缺少跨站同场关联下注排查工具",
    now: "拆出 13 项体育规则并上线「[[同局关联下注工具]]」：按同设备/IP/币址/手机/银行卡批量查跨站同场同玩法下注，识别跨站对冲（如同设备 2 秒对投 10 万）与多号拆单集注",
  },
  {
    id: "03",
    stage: "B 端策略",
    before: "缺实时百家赔比对与危险球延迟工具，赔率差和信号抢投难以捕获",
    now: "直连 B 端接口加双工具核验：「[[优势赔率]]」每 3–5 秒比对百家赔识别赔率差套利（如 IM 1.98 vs B 体育 1.95）；「[[卡危险球]]」按 5–10 秒延迟识别进球、红牌、点球及危险任意球抢投（进球危险球占 79.06%）",
  },
  {
    id: "04",
    stage: "体育专审",
    before: "体育单随机分派给普通审核员，误判与返工偏高",
    now: "C+B 合并算分后定向派给体育专审组（TY 一审 20 / 二审 10 人），体育单由[[体育小组专审]]，压降跨组转单与误判返工",
  },
  {
    id: "05",
    stage: "分级处置",
    before: "仅做通过或拒绝二元处置，未区分正常体验与赔率/限额分级",
    now: "低风险正常单[[直接放行]]并定期查赔率；疑难与套利单按轻重降水、延迟放款或扣盈利封号",
  },
  {
    id: "06",
    stage: "操盘复盘",
    before: "操盘调限额与审核脱节，误拦漏拦发现滞后、规则调整周期长",
    now: "每日对照操盘复查误拦与漏拦，[[当日将新特征回写]]至 01–03 预警及 C/B 端规则",
  },
];

export const SportsTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack print:min-h-0">
      <ReportSubsectionHeader
        title="2.6.1 体育专项"
        rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={0} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "体育占 Q3 全网拦截额 [[46.60%]]（批量打水占体育拦截 83.44%），但缺赛前预警、跨站排查与实时赔率/危险球工具，随机派单误判返工高。",
          points: [],
        }}
        strategies={{
          summary: "建立「01 预警上标 → 02 C 端策略 → 03 B 端策略 → 04 体育专审 → 05 分级处置 → 06 操盘复盘」流程，[[当日写回规则]]。",
          points: [],
        }}
        outcomes={{
          summary: "",
          pointsLayout: "rows",
          points: [
            {
              code: "01",
              label: "流程完善",
              text: "打通「01 预警上标 → 06 操盘复盘」全流程，形成预警、核验、分级处置与当日写回闭环。",
            },
            {
              code: "02",
              label: "场景覆盖",
              text: "全面覆盖[[打水、协议、出货对打]]等体育主流套利场景。",
            },
            {
              code: "03",
              label: "数据时效",
              text: "C+B 联动运行，[[识别与处置及时性大幅提升]]，支撑盘口赔率实时比对与危险球识别。",
            },
            {
              code: "04",
              label: "数据维度",
              text: "接入[[百家赔数据源]]，补齐体育风控核心比对依据，支撑赔率差与异常套利识别。",
            },
              {
              code: "05",
              label: "体育专审",
              text: "落地[[体育小组专审]]（TY 一审 20 / 二审 10 人），压降跨组转单与误判返工。",
            },
          ],
        }}
      />

      {/* 流程图画幅（先看流程架构，再查下方对照表） */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-3 shrink-0">
          <span className="text-[16px] font-bold text-[#141413] tracking-tight">
            流程完善 · 体育小组专审 · 覆盖打水、协议、出货对打等体育主流场景
          </span>
          <span className="text-[13px] font-medium text-[#52504c] tabular-nums">
            01 预警上标 → 06 操盘复盘
          </span>
        </div>

        <div className="w-full flex-1 flex flex-col justify-between min-h-0 bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-4 lg:py-5">

        {/* 桌面端：1360x426 零交叉体育流程图（06 操盘复盘独立置于主流程下方） */}
        <div className="hidden lg:flex flex-1 items-center justify-center min-h-0">
          <svg
            viewBox="0 0 1360 426"
            className="w-full h-full select-none block"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="体育C+B审核流程图：01预警上标前置打标，提款后进入02 C端本地策略与03 B端风控策略联合校验，经综合判断与派单策略优先分派至04体育专审组，输出通过（正常放行）或拒绝及05分级处置（降水延迟放款、扣盈利封号）；主流程下方独立设置06操盘复盘节点，每日复查误漏单并当天写回策略"
          >
            {/* ==================== 第一步：01 预警上标 (x=24..148, cy=188) ==================== */}
            <g>
              <rect x="24" y="142" width="124" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="86" y="174" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                01
              </text>
              <text x="86" y="198" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                预警上标
              </text>
              <text x="86" y="219" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                赛前预警 · 提款打标
              </text>
            </g>

            {/* 01 -> 02 */}
            <line x1="148" y1="188" x2="174" y2="188" stroke="#52504c" strokeWidth="1" />
            <polygon points="173.5,185 180,188 173.5,191" fill="#52504c" />

            {/* ==================== 第二步：02 C 端本地策略 (x=180..338, cy=188) ==================== */}
            <g>
              <rect x="180" y="142" width="158" height="92" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="259" y="172" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                02 C 端本地策略
              </text>
              <text x="259" y="196" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                13 条规则 · 同局关联
              </text>
              <text x="259" y="218" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                跨站对冲与关联集注
              </text>
            </g>

            {/* C+B 联动：02 -> 03 */}
            <line x1="338" y1="188" x2="368" y2="188" stroke="#1a365d" strokeWidth="1" />
            <polygon points="367.5,185 374,188 367.5,191" fill="#1a365d" />
            <text x="356" y="177" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              联动
            </text>

            {/* ==================== 第三步：03 B 端 API 直连策略 (x=374..542, cy=188) ==================== */}
            <g>
              <rect x="374" y="142" width="168" height="92" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="458" y="172" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 B 端风控策略
              </text>
              <text x="458" y="196" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                百家赔 · 卡危险球
              </text>
              <text x="458" y="218" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                3–5s 赔率差 · 延迟窗口
              </text>
            </g>

            {/* 03 -> 综合判断 */}
            <line x1="542" y1="188" x2="566" y2="188" stroke="#52504c" strokeWidth="1" />
            <polygon points="565.5,185 572,188 565.5,191" fill="#52504c" />

            {/* ==================== 网关 1：综合判断 (cx=630, cy=188, x=572..688) ==================== */}
            <g>
              <polygon
                points="630,142 688,188 630,234 572,188"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="630" y="185" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                综合判断
              </text>
              <text x="630" y="203" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                C+B 融合
              </text>
            </g>

            {/* 综合判断(未触发) -> 通过 (上轨 y=56) */}
            <path d="M 630 142 V 56 H 1044" fill="none" stroke="#1a365d" strokeWidth="1" />
            <polygon points="1043.5,53 1050,56 1043.5,59" fill="#1a365d" />
            <rect x="644" y="44" width="224" height="22" fill="#fcfcfb" />
            <text x="650" y="60" textAnchor="start" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              未触发（低风险订单直出放行）
            </text>

            {/* 综合判断(给人核查) -> 派单策略 */}
            <line x1="688" y1="188" x2="722" y2="188" stroke="#1a365d" strokeWidth="1" />
            <polygon points="721.5,185 728,188 721.5,191" fill="#1a365d" />
            <text x="706" y="177" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              核查
            </text>

            {/* ==================== 网关 2：派单策略 (cx=782, cy=188, x=728..836) ==================== */}
            <g>
              <polygon
                points="782,146 836,188 782,230 728,188"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="782" y="193" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                派单策略
              </text>
            </g>

            {/* 派单策略(非体育单) -> 常规风控组 (下支路) */}
            <line x1="782" y1="230" x2="782" y2="270" stroke="#52504c" strokeWidth="1" />
            <polygon points="779.5,269.5 784.5,269.5 782,275" fill="#52504c" />
            <text x="790" y="257" textAnchor="start" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              非体育分流
            </text>
            <g>
              <rect x="726" y="275" width="112" height="42" fill="#fcfcfb" stroke="#c7c4bc" strokeWidth="1" />
              <text x="782" y="301" textAnchor="middle" fill="#52504c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                常规风控组
              </text>
            </g>
            {/* 常规风控组 -> 拒绝 (水平下轨 y=306 汇入拒绝) */}
            <path d="M 838 296 H 1044" fill="none" stroke="#52504c" strokeWidth="1" strokeDasharray="4 2.5" />
            <polygon points="1043.5,293.2 1050,296 1043.5,298.8" fill="#52504c" />

            {/* 派单策略(优先给体育组) -> 04 体育专审组 */}
            <line x1="836" y1="188" x2="872" y2="188" stroke="#1a365d" strokeWidth="1" />
            <polygon points="871.5,185 878,188 871.5,191" fill="#1a365d" />
            <text x="857" y="177" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              优先
            </text>

            {/* ==================== 第四步：04 体育专审组 (x=878..1014, cy=188) ==================== */}
            <g>
              <rect x="878" y="142" width="136" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="946" y="170" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                04 体育专审
              </text>
              <circle cx="904" cy="190" r="5.5" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <path d="M 896 204 C 896 198, 912 198, 912 204" fill="none" stroke="#141413" strokeWidth="1" strokeLinecap="round" />
              <text x="958" y="197" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                TY 专审组
              </text>
              <text x="946" y="219" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                TY 20+10 · 3 项工具
              </text>
            </g>

            {/* 04 审定通过 -> 通过 (上轨 y=84) */}
            <path d="M 946 142 V 84 H 1044" fill="none" stroke="#52504c" strokeWidth="1" />
            <polygon points="1043.5,81 1050,84 1043.5,87" fill="#52504c" />
            <text x="956" y="104" textAnchor="start" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              审定通过
            </text>

            {/* 04 认定套利 -> 拒绝 (下轨 y=276) */}
            <path d="M 946 234 V 276 H 1044" fill="none" stroke="#141413" strokeWidth="1" />
            <polygon points="1043.5,273 1050,276 1043.5,279" fill="#141413" />
            <text x="956" y="266" textAnchor="start" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              认定套利
            </text>

            {/* ==================== 终局节点：通过 & 拒绝 (x=1052..1142) ==================== */}
            <g>
              <rect x="1052" y="38" width="90" height="62" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="1097" y="65" textAnchor="middle" fill="#1a365d" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>
              <text x="1097" y="86" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                正常放行
              </text>
            </g>

            <g>
              <rect x="1052" y="256" width="90" height="62" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <rect x="1056" y="260" width="82" height="54" fill="none" stroke="#141413" strokeWidth="1" />
              <text x="1097" y="283" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                拒绝
              </text>
              <text x="1097" y="304" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                拦截套利
              </text>
            </g>

            {/* ==================== 第五步：05 分级处置 (x=1208..1336) ==================== */}
            {/* 拒绝 -> 降水·延迟放款 */}
            <path d="M 1142 268 H 1172 V 188 H 1202" fill="none" stroke="#52504c" strokeWidth="1" />
            <polygon points="1201.5,185 1208,188 1201.5,191" fill="#52504c" />
            <g>
              <rect x="1208" y="158" width="128" height="58" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
              <text x="1272" y="184" textAnchor="middle" fill="#262523" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                降水 · 延迟放款
              </text>
              <text x="1272" y="203" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                限额分级调节
              </text>
            </g>

            {/* 拒绝 -> 扣盈利·封号 */}
            <line x1="1142" y1="296" x2="1202" y2="296" stroke="#141413" strokeWidth="1" />
            <polygon points="1201.5,293 1208,296 1201.5,299" fill="#141413" />
            <text x="1175" y="286" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              确认
            </text>
            <g>
              <rect x="1208" y="264" width="128" height="58" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <rect x="1212" y="268" width="120" height="50" fill="none" stroke="#141413" strokeWidth="1" />
              <text x="1272" y="290" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                扣盈利 · 封号
              </text>
              <text x="1272" y="309" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                高危套利截断
              </text>
            </g>

            {/* ==================== 第六步：06 操盘复盘独立节点 (主流程下方独立节点，无连线穿插) ==================== */}
            <g>
              <rect x="24" y="352" width="1312" height="62" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="46" y="388" textAnchor="start" fill="#1a365d" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                06 操盘复盘
              </text>
              <text x="156" y="388" textAnchor="start" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                早盘/滚球抽水 8/10 对接 · 每日复查误拦与漏拦体育单
              </text>
              <text x="556" y="388" textAnchor="start" fill="#52504c" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                → 核验百家赔差与危险球延迟窗口
              </text>
              <text x="828" y="388" textAnchor="start" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                → 当日写回 01–03 预警及 C/B 端策略（兼顾体验与风险拦截）
              </text>
            </g>
          </svg>
        </div>

        {/* 移动端 / 平板端：01–06 体育 C+B 纵向细线流程清单 */}
        <div className="lg:hidden divide-y divide-[#ebe8e1]">
          <div className="py-3.5">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">01 预警上标</div>
            <div className="text-[15.5px] font-bold text-[#141413] mt-1">赛前 5/3/1h 盘口预警 · 提款前自动打标（超额、野鸡等）</div>
          </div>

          <div className="py-3.5">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">02 C 端本地策略</div>
            <div className="text-[15.5px] font-bold text-[#141413] mt-1">13 项体育异常规则 · 跨站同局关联排查</div>
          </div>

          <div className="py-3.5">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">03 B 端风控策略</div>
            <div className="text-[15.5px] font-bold text-[#141413] mt-1">B 端直连 + 百家赔 (3–5s) · 卡危险球延迟匹配</div>
          </div>

          <div className="py-3.5 space-y-2">
            <div className="text-[13.5px] font-semibold text-[#1a365d] tabular-nums">综合判断 → 派单策略 → 04 体育专审</div>
            <div className="grid grid-cols-2 gap-3 text-[14.5px]">
              <div>
                <span className="text-[#52504c]">未触发</span>
                <div className="font-bold text-[#1a365d] mt-0.5">→ 低风险体验直放</div>
              </div>
              <div>
                <span className="text-[#52504c]">转人工核查</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 优先体育专审组 (TY 20+10)</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-x-8 divide-[#ebe8e1] text-[14.5px]">
            <div className="py-3.5 space-y-1">
              <div className="font-bold text-[#1a365d]">05 分级处置</div>
              <div className="text-[#141413] font-semibold">通过：正常放行</div>
              <div className="text-[#52504c]">拒绝：降水延迟放款 / 扣盈利封号</div>
            </div>
            <div className="py-3.5 space-y-1">
              <div className="font-bold text-[#141413]">06 操盘复盘（当日写回）</div>
              <div className="text-[#262523]">早盘抽水 8/10 · 每日复查误漏单</div>
              <div className="text-[#1a365d] font-semibold">当日写回 01–03 规则</div>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* 体育 C+B 六步流程改造明细对照表 */}
      <div className="space-y-2.5">
        <div className="overflow-x-auto border-t border-t-[#141413] border-b border-b-[#141413]">
          <table className="w-full min-w-[720px] text-left border-collapse text-[14px]">
            <thead>
              <tr className="border-b border-b-[#141413] text-[13px] font-semibold tracking-[0.04em] text-[#52504c]">
                <th className="py-2.5 pl-0 pr-3 w-[15%] whitespace-nowrap">核心流程</th>
                <th className="py-2.5 px-3 w-[30%]">原来做法</th>
                <th className="py-2.5 pl-3 pr-0 w-[55%]">现在机制（含已上线规则与工具）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebe8e1] tabular-nums">
              {sportsProcessRows.map((row) => (
                <tr key={row.id}>
                  <td className="py-3.5 pl-0 pr-3 align-top font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#1a365d] font-semibold text-[13px] mr-1.5">
                      {row.id}
                    </span>
                    {row.stage}
                  </td>
                  <td className="py-3.5 px-3 text-[#52504c] align-top leading-[1.64]">
                    {highlightNumbers(row.before)}
                  </td>
                  <td className="py-3.5 pl-3 pr-0 text-[#141413] align-top leading-[1.64]">
                    {highlightNumbers(row.now)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>      
      </div>
    </div>
  );
};

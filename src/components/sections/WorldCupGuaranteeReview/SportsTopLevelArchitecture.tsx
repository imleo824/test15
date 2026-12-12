import React from "react";
import { ReportSubsectionHeader } from "../../ReportSections";
import { SummaryBox } from "./utils";

const supportCards = [
  {
    id: "01",
    name: "预警和上标策略",
    label: "前置防控",
    value: "赛前预警 · 提款前打标",
  },
  {
    id: "02",
    name: "C端本地策略",
    label: "规则引擎",
    value: "13 项体育异常 · 跨站",
  },
  {
    id: "03",
    name: "B端 API 策略",
    label: "实时+外源",
    value: "B 端直连 + 百家赔(3–5s)",
  },
  {
    id: "04",
    name: "综合封控与派单",
    label: "双源融合",
    value: "C+B 定分 · 优先派体育组",
  },
  {
    id: "05",
    name: "体育专审与工具",
    label: "专审配置",
    value: "TY 一审20/二审10 · 3工具",
  },
  {
    id: "06",
    name: "处置与限额调整",
    label: "精准处置",
    value: "降水 / 延迟放款 / 扣盈利",
  },
];

const calibrationSteps = [
  {
    id: "01",
    title: "操盘与早盘对接",
    line1: "早盘滚球抽水 8/10 · 单场极限 4,000 万",
    line2: "赛前 5/3/1h 盯盘触发预警并前置打标",
  },
  {
    id: "02",
    title: "每日误漏复查",
    line1: "每日抽取误拦、漏拦体育单定位根因",
    line2: "交叉核验 B 端百家赔差与危险球延迟窗口",
  },
  {
    id: "03",
    title: "当天修正策略",
    line1: "当天将错漏特征写回预警上标与 C 端 13 项规则",
    line2: "同步调优 B 端校验参数与派单权重",
  },
];

export const SportsTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack">
      <ReportSubsectionHeader title="顶层架构：C/B 端联动体育审核流" />

      <SummaryBox
        lead="提款前由[[预警和上标策略]]前置打标；C 端提款后先跑[[C 端本地策略]]、再走[[B 端 API 策略（含百家赔）]]，双结果综合判断后优先派体育组，并由每日复查当天修正。"
      />

      <div className="w-full">
        {/* 桌面端 2 列 3 行架构流图：1320x790 大画幅铺满投屏视野，极简开放排版消除多余边框与交叉线干扰 */}
        <div className="hidden lg:block w-full border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2]">
          <svg
            viewBox="0 0 1320 790"
            className="w-full h-auto select-none block"
            role="img"
            aria-label="体育专项全链路审核架构流：第一层业务审核流（赛前预警上标，提款后串联 C 端本地与 B 端 API 直连策略，综合判断后优先派体育专审组并输出通过或降水扣款）；第二层六项支撑模块；第三层操盘对接与每日复查调优"
          >
            {/* ==================== 三层纯粹纸面色带（去掉多余多层暗块与重格线） ==================== */}
            <rect x="0" y="0" width="1320" height="330" fill="#faf9f6" />
            <rect x="0" y="330" width="1320" height="230" fill="#f3f1ec" />
            <rect x="0" y="560" width="1320" height="230" fill="#faf9f6" />

            {/* 极简结构发丝线：1 条左侧边栏线 + 2 条水平分层线 */}
            <line x1="92" y1="0" x2="92" y2="790" stroke="#e5e2da" strokeWidth="1" />
            <line x1="0" y1="330" x2="1320" y2="330" stroke="#cfcbc2" strokeWidth="1" />
            <line x1="0" y1="560" x2="1320" y2="560" stroke="#cfcbc2" strokeWidth="1" />

            {/* 左列层级标题（无封闭框线，纯排版留白居中） */}
            <g>
              <text x="46" y="151" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" letterSpacing="0.08em" fontFamily="var(--font-sans, sans-serif)">
                第一层
              </text>
              <text x="46" y="183" textAnchor="middle" fill="#141413" fontSize="21.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                审核流
              </text>
            </g>

            <g>
              <text x="46" y="431" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" letterSpacing="0.08em" fontFamily="var(--font-sans, sans-serif)">
                第二层
              </text>
              <text x="46" y="463" textAnchor="middle" fill="#141413" fontSize="21.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                支撑层
              </text>
            </g>

            <g>
              <text x="46" y="661" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" letterSpacing="0.08em" fontFamily="var(--font-sans, sans-serif)">
                第三层
              </text>
              <text x="46" y="693" textAnchor="middle" fill="#141413" fontSize="21.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复盘
              </text>
            </g>

            {/* ==================== 右侧主体内容 (x: 92..1320, 宽 1228) ==================== */}
            <g transform="translate(92, 0)">
              {/* ---------- 先绘制层间安静引导线（置于业务主线底层，保证主线顺畅不断裂） ---------- */}
              <g>
                <line x1="52" y1="376" x2="52" y2="196" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="49.6,196.5 54.4,196.5 52,190" fill="#1b3b82" fillOpacity="0.6" />

                <line x1="274" y1="376" x2="274" y2="202" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="271.6,202.5 276.4,202.5 274,196" fill="#1b3b82" fillOpacity="0.6" />

                <line x1="443" y1="376" x2="443" y2="202" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="440.6,202.5 445.4,202.5 443,196" fill="#1b3b82" fillOpacity="0.6" />

                <line x1="598" y1="376" x2="598" y2="214" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="595.6,214.5 600.4,214.5 598,208" fill="#1b3b82" fillOpacity="0.6" />

                <line x1="896" y1="376" x2="896" y2="218" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="893.6,218.5 898.4,218.5 896,212" fill="#1b3b82" fillOpacity="0.6" />

                <line x1="1156" y1="376" x2="1156" y2="294" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="1153.6,294.5 1158.4,294.5 1156,288" fill="#1b3b82" fillOpacity="0.6" />
              </g>

              {/* 第三层 ➔ 第二层：统一单主干汇总轨（替代 6 条杂乱长虚线） */}
              <g>
                <line x1="614" y1="592" x2="614" y2="540" stroke="#78716c" strokeWidth="1.15" strokeDasharray="3 2.5" />
                <line x1="101" y1="540" x2="1112" y2="540" stroke="#cfcbc2" strokeWidth="1" />
                {[101, 286, 472, 671, 888, 1112].map((cx) => (
                  <g key={cx}>
                    <line x1={cx} y1="540" x2={cx} y2="520" stroke="#78716c" strokeOpacity="0.7" strokeWidth="1" />
                    <polygon points={`${cx - 2.5},520.5 ${cx + 2.5},520.5 ${cx},514`} fill="#78716c" fillOpacity="0.85" />
                  </g>
                ))}
                <text x="626" y="582" textAnchor="start" fill="#57534e" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  赛后误漏当天写回 · 驱动 01–06 调优
                </text>
              </g>

              {/* ---------- 第一层：上标 -> C端提款 -> 先 C 后 B 串联业务审核流 (y: 0..330, 主轴 cy=162) ---------- */}
              {/* 00 前置上标 (x: 14..90, cx=52, y=136..188) */}
              <g>
                <rect x="14" y="136" width="76" height="52" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
                <text x="52" y="158" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  上标
                </text>
                <text x="52" y="177" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  预警 · 打标
                </text>
              </g>

              {/* 上标 -> C端提款 */}
              <line x1="90" y1="162" x2="101" y2="162" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="100.5,159.4 106,162 100.5,164.6" fill="#57534e" />

              {/* 01 C 端提款 (x: 108..182, cx=145, y=136..188) */}
              <g>
                <rect x="108" y="136" width="74" height="52" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
                <text x="145" y="158" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  C端提款
                </text>
                <text x="145" y="177" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                  发起出款
                </text>
              </g>

              {/* C端提款 -> C端本地策略 */}
              <line x1="182" y1="162" x2="193" y2="162" stroke="#1b3b82" strokeWidth="1.15" />
              <polygon points="192.5,159.4 198,162 192.5,164.6" fill="#1b3b82" />

              {/* 第一步：C 端本地策略（暖石纸底 + 2.25px 钴蓝顶线） */}
              <g>
                <rect x="200" y="130" width="148" height="64" fill="#f3f1ec" />
                <line x1="200" y1="130" x2="348" y2="130" stroke="#1b3b82" strokeWidth="2.25" />
                <text x="274" y="156" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  C端本地策略
                </text>
                <text x="274" y="178" textAnchor="middle" fill="#292524" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  13 项体育异常 · 跨站
                </text>
              </g>

              {/* 先 C 后 B -> B端 API 直连策略 */}
              <line x1="348" y1="162" x2="356" y2="162" stroke="#1b3b82" strokeWidth="1.15" />
              <polygon points="355.5,159.4 361,162 355.5,164.6" fill="#1b3b82" />

              {/* 第二步：B 端 API 直连策略（暖石纸底 + 2.25px 钴蓝顶线） */}
              <g>
                <rect x="362" y="130" width="162" height="64" fill="#f3f1ec" />
                <line x1="362" y1="130" x2="524" y2="130" stroke="#1b3b82" strokeWidth="2.25" />
                <text x="443" y="156" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  B端 API 直连策略
                </text>
                <text x="443" y="178" textAnchor="middle" fill="#292524" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  B 端策略 + 百家赔(3–5s)
                </text>
              </g>

              {/* 双结果进入综合判断 */}
              <line x1="524" y1="162" x2="534" y2="162" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="533.5,159.4 539,162 533.5,164.6" fill="#57534e" />

              {/* 策略网关 1：综合判断 (cx=598, cy=162) */}
              <g>
                <polygon
                  points="598,114 656,162 598,210 540,162"
                  fill="#faf9f6"
                  stroke="#1b3b82"
                  strokeWidth="1.4"
                />
                <text x="598" y="156" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  综合判断
                </text>
                <text x="598" y="174" textAnchor="middle" fill="#292524" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  C+B 融合封控
                </text>
              </g>

              {/* 分支 1：未触发 -> 通过 */}
              <path d="M 598 114 V 44 H 970" fill="none" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="969.5,41.4 975,44 969.5,46.6" fill="#57534e" />
              <text x="612" y="34" textAnchor="start" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                未触发（低风险常规单直通放行）
              </text>

              {/* 分支 2：给人核查 -> 派单策略 */}
              <line x1="656" y1="162" x2="692" y2="162" stroke="#1b3b82" strokeWidth="1.25" />
              <polygon points="691.5,159.4 697,162 691.5,164.6" fill="#1b3b82" />
              <text x="675" y="149" textAnchor="middle" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                给人核查
              </text>

              {/* 策略网关 2：派单策略 (cx=750, cy=162) */}
              <g>
                <polygon
                  points="750,120 802,162 750,204 698,162"
                  fill="#faf9f6"
                  stroke="#1b3b82"
                  strokeWidth="1.4"
                />
                <text x="750" y="167.5" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  派单策略
                </text>
              </g>

              {/* 优先给体育组 -> 体育专审组 */}
              <line x1="802" y1="162" x2="862" y2="162" stroke="#1b3b82" strokeWidth="1.45" />
              <polygon points="861.5,159.3 868,162 861.5,164.7" fill="#1b3b82" />
              <text x="835" y="149" textAnchor="middle" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                优先给体育组
              </text>

              {/* 非体育单分流 -> 常规风控组 */}
              <line x1="750" y1="204" x2="750" y2="258" stroke="#78716c" strokeWidth="1.05" />
              <polygon points="747.5,257.5 752.5,257.5 750,263" fill="#78716c" />
              <text x="760" y="236" textAnchor="start" fill="#57534e" fontSize="12" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                非体育单分流
              </text>
              <g>
                <rect x="699" y="264" width="102" height="36" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
                <text x="750" y="286.5" textAnchor="middle" fill="#57534e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  常规风控组
                </text>
              </g>

              {/* 常规风控组 -> 拒绝（纸面底衬直线跨越 x=896，无凸起桥洞） */}
              <path d="M 801 282 H 958 V 172 H 970" fill="none" stroke="#faf9f6" strokeWidth="6" />
              <path d="M 801 282 H 958 V 172 H 970" fill="none" stroke="#78716c" strokeWidth="1" strokeDasharray="3.5 2.5" />
              <polygon points="969.5,169.6 975,172 969.5,174.4" fill="#78716c" />

              {/* 人工角色 UML 图标：体育专审组 (cx=896, cy=162) */}
              <g>
                <circle cx="896" cy="126" r="9.5" fill="#f3f1ec" stroke="#141413" strokeWidth="1.45" />
                <line x1="881" y1="143" x2="911" y2="143" stroke="#141413" strokeWidth="1.45" strokeLinecap="round" />
                <line x1="896" y1="135.5" x2="896" y2="156" stroke="#141413" strokeWidth="1.45" />
                <path d="M 884 170 L 896 156 L 908 170" fill="none" stroke="#141413" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
                <text x="896" y="189" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  体育专审组
                </text>
                <text x="896" y="207" textAnchor="middle" fill="#1b3b82" fontSize="11.8" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  TY 20+10 · 3 项工具
                </text>
              </g>

              {/* 体育专审组 -> 通过 */}
              <path d="M 896 110 V 62 H 970" fill="none" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="969.5,59.4 975,62 969.5,64.6" fill="#57534e" />
              <text x="907" y="89" textAnchor="start" fill="#292524" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                审定通过
              </text>

              {/* 体育专审组 -> 拒绝（认定套利） */}
              <line x1="924" y1="160" x2="970" y2="160" stroke="#141413" strokeWidth="1.25" />
              <polygon points="969.5,157.3 975,160 969.5,162.7" fill="#141413" />
              <text x="949" y="147" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                认定套利
              </text>

              {/* 终局节点：通过 (y=30..76, cy=53) */}
              <g>
                <rect x="976" y="30" width="76" height="46" fill="#faf9f6" stroke="#292524" strokeWidth="1.35" />
                <text x="1014" y="58.5" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  通过
                </text>
              </g>

              {/* 终局节点：拒绝 (y=138..184, cy=161) */}
              <g>
                <rect x="976" y="138" width="76" height="46" fill="#141413" />
                <text x="1014" y="166.5" textAnchor="middle" fill="#faf9f6" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  拒绝
                </text>
              </g>

              {/* 终局后置动作流 */}
              <line x1="1052" y1="53" x2="1090" y2="53" stroke="#1b3b82" strokeOpacity="0.85" strokeWidth="1.05" strokeDasharray="3.5 2.5" />
              <polygon points="1089.5,50.4 1095,53 1089.5,55.6" fill="#1b3b82" />

              <line x1="1052" y1="161" x2="1090" y2="161" stroke="#141413" strokeWidth="1.25" />
              <polygon points="1089.5,158.3 1095,161 1089.5,163.7" fill="#141413" />

              <path d="M 1052 172 H 1074 V 263 H 1090" fill="none" stroke="#78716c" strokeWidth="1.05" />
              <polygon points="1089.5,260.4 1095,263 1089.5,265.6" fill="#78716c" />

              {/* 体验放行 · 巡检（暖石纸底 + 2.25px 钴蓝顶线） */}
              <g>
                <rect x="1096" y="30" width="120" height="46" fill="#f3f1ec" />
                <line x1="1096" y1="30" x2="1216" y2="30" stroke="#1b3b82" strokeWidth="2.25" />
                <text x="1156" y="58.5" textAnchor="middle" fill="#1b3b82" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  体验放行 · 巡检
                </text>
              </g>

              <g>
                <rect x="1096" y="138" width="120" height="46" fill="#141413" />
                <text x="1156" y="166.5" textAnchor="middle" fill="#faf9f6" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  扣盈利 · 封号
                </text>
              </g>

              <g>
                <rect x="1096" y="240" width="120" height="46" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
                <text x="1156" y="268.5" textAnchor="middle" fill="#292524" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  降水 · 延迟放款
                </text>
              </g>

              {/* ---------- 第二层：开放式支撑模块栏 (y: 330..560，零四面边框、零内部分割线，仅 2.25px 钴蓝顶线定界) ---------- */}
              {supportCards.map((card, idx) => {
                const ranges = [
                  { x: 14, w: 174 },
                  { x: 202, w: 168 },
                  { x: 384, w: 176 },
                  { x: 574, w: 194 },
                  { x: 782, w: 212 },
                  { x: 1008, w: 208 },
                ];
                const { x, w } = ranges[idx];
                const innerLeft = x + 14;
                return (
                  <g key={card.id}>
                    <rect x={x} y="376" width={w} height="138" fill="#faf9f6" />
                    <line x1={x} y1="376" x2={x + w} y2="376" stroke="#1b3b82" strokeWidth="2.25" />

                    <text x={innerLeft} y="412" textAnchor="start" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      <tspan fill="#1b3b82">{card.id} </tspan>
                      {card.name}
                    </text>

                    <text x={innerLeft} y="452" textAnchor="start" fill="#78716c" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                      {card.label}
                    </text>
                    <text x={innerLeft} y="480" textAnchor="start" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      {card.value}
                    </text>
                  </g>
                );
              })}

              {/* ---------- 第三层：开放式复盘闭环栏 (y: 560..790，去掉外围大框与圆圈箭头，仅 1.35px 顶线 + 清晰 3 栏留白) ---------- */}
              <g>
                <text x="16" y="624" textAnchor="start" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  操盘对接与每日复查调优
                </text>
                <text x="248" y="624" textAnchor="start" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                  赛前预警上标衔接 B 端调盘 · 赛后误拦漏拦当天写回预警及 C/B 端策略
                </text>
                <text x="1216" y="624" textAnchor="end" fill="#1b3b82" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  兼顾正常玩家赔率体验与体育杀率达标
                </text>

                <line x1="16" y1="640" x2="1216" y2="640" stroke="#141413" strokeWidth="1.35" />

                {calibrationSteps.map((step, idx) => {
                  const colW = 400;
                  const colX = 16 + idx * colW;
                  const textX = idx === 0 ? colX : colX + 22;
                  return (
                    <g key={step.id}>
                      {idx > 0 && (
                        <line x1={colX} y1="658" x2={colX} y2="758" stroke="#e5e2da" strokeWidth="1" />
                      )}
                      <text x={textX} y="678" textAnchor="start" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                        <tspan fill="#1b3b82">{step.id} </tspan>
                        {step.title}
                      </text>
                      <text x={textX} y="710" textAnchor="start" fill="#292524" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                        {step.line1}
                      </text>
                      <text x={textX} y="738" textAnchor="start" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                        {step.line2}
                      </text>
                    </g>
                  );
                })}
              </g>
            </g>
          </svg>
        </div>

        {/* 移动端 / 平板端：开放式左对齐 3 层编辑式视图（去除卡片嵌套与机械居中） */}
        <div className="lg:hidden border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#cfcbc2]">
          {/* 第一层：审核流 */}
          <div className="py-5 space-y-4">
            <div className="flex items-baseline justify-between border-b border-[#e5e2da] pb-2">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-semibold tracking-wider text-[#78716c]">第一层</span>
                <span className="text-base font-bold text-[#141413]">审核流</span>
              </div>
              <span className="text-xs text-[#57534e]">C/B 端串联</span>
            </div>

            <div className="divide-y divide-[#e5e2da]">
              <div className="py-2.5 grid grid-cols-[40px_1fr] gap-3 items-baseline">
                <span className="text-xs font-semibold text-[#78716c] tabular-nums">00</span>
                <div>
                  <div className="text-sm font-bold text-[#141413]">上标</div>
                  <div className="text-xs text-[#57534e] mt-0.5">预警 · 提款前打标</div>
                </div>
              </div>

              <div className="py-2.5 grid grid-cols-[40px_1fr] gap-3 items-baseline">
                <span className="text-xs font-semibold text-[#78716c] tabular-nums">01</span>
                <div>
                  <div className="text-sm font-bold text-[#141413]">C 端提款</div>
                  <div className="text-xs text-[#57534e] mt-0.5">发起出款</div>
                </div>
              </div>

              <div className="py-2.5 grid grid-cols-[40px_1fr] gap-3 items-baseline">
                <span className="text-xs font-semibold text-[#1b3b82] tabular-nums">02</span>
                <div>
                  <div className="text-sm font-bold text-[#1b3b82]">C 端本地策略</div>
                  <div className="text-xs text-[#292524] mt-0.5">13 项体育异常 · 跨站关联</div>
                </div>
              </div>

              <div className="py-2.5 grid grid-cols-[40px_1fr] gap-3 items-baseline">
                <span className="text-xs font-semibold text-[#1b3b82] tabular-nums">03</span>
                <div>
                  <div className="text-sm font-bold text-[#1b3b82]">B 端 API 直连策略</div>
                  <div className="text-xs text-[#292524] mt-0.5">B 端策略 + 百家赔(3–5s) · 危险球</div>
                </div>
              </div>

              <div className="py-3 space-y-2.5">
                <div className="text-sm font-bold text-[#141413]">
                  综合判断 <span className="text-xs font-normal text-[#57534e] ml-1.5">C + B 双结果融合封控</span>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-1 border-t border-dashed border-[#e5e2da] text-xs sm:text-sm">
                  <div>
                    <span className="text-[#57534e]">未触发</span>
                    <div className="font-bold text-[#141413] mt-0.5">➔ 直接通过</div>
                  </div>
                  <div>
                    <span className="text-[#1b3b82] font-semibold">给人核查</span>
                    <div className="font-bold text-[#1b3b82] mt-0.5">➔ 派单策略</div>
                  </div>
                </div>
              </div>

              <div className="py-3 space-y-2.5">
                <div className="text-sm font-bold text-[#141413]">
                  派单策略 <span className="text-xs font-normal text-[#57534e] ml-1.5">优先给到体育组</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-dashed border-[#e5e2da] text-xs sm:text-sm">
                  <div>
                    <div className="font-bold text-[#141413]">优先 ➔ 体育专审组</div>
                    <div className="text-[#1b3b82] font-medium mt-0.5 tabular-nums">TY 一审 20 / 二审 10 · 3 项工具</div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#57534e]">常规单分流 ➔ 常规风控组</div>
                  </div>
                </div>
              </div>

              <div className="pt-3 grid grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="border-t-[1.5px] border-t-[#1b3b82] pt-2">
                  <div className="text-xs text-[#57534e]">终局 · 通过</div>
                  <div className="font-bold text-[#1b3b82] mt-0.5">体验放行 · 巡检</div>
                </div>
                <div className="border-t-[1.5px] border-t-[#141413] pt-2">
                  <div className="text-xs text-[#57534e]">终局 · 拒绝</div>
                  <div className="font-bold text-[#141413] mt-0.5">降水 / 扣盈利 / 封号</div>
                </div>
              </div>
            </div>
          </div>

          {/* 第二层：支撑层 */}
          <div className="py-5 bg-[#f3f1ec] -mx-4 px-4 sm:mx-0 sm:px-5 space-y-4">
            <div className="flex items-baseline gap-2.5 border-b border-[#cfcbc2] pb-2">
              <span className="text-xs font-semibold tracking-wider text-[#78716c]">第二层</span>
              <span className="text-base font-bold text-[#141413]">支撑层</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {supportCards.map((card) => (
                <div key={card.id} className="border-t-[1.5px] border-t-[#1b3b82] pt-2.5 space-y-1">
                  <div className="text-sm font-bold text-[#141413] tabular-nums">
                    <span className="text-[#1b3b82] mr-1.5">{card.id}</span>
                    {card.name}
                  </div>
                  <div className="text-xs text-[#57534e]">
                    {card.label}：<span className="font-semibold text-[#141413]">{card.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 第三层：复盘 */}
          <div className="py-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-[1.5px] border-b-[#141413] pb-2">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-semibold tracking-wider text-[#78716c]">第三层</span>
                <span className="text-base font-bold text-[#141413]">操盘对接与每日复查调优</span>
              </div>
              <div className="text-xs font-semibold text-[#1b3b82]">兼顾玩家体验与杀率达标</div>
            </div>
            <div className="divide-y divide-[#e5e2da]">
              {calibrationSteps.map((step) => (
                <div key={step.id} className="py-3 space-y-1">
                  <div className="text-sm font-bold text-[#141413] tabular-nums">
                    <span className="text-[#1b3b82] mr-1.5">{step.id}</span>
                    {step.title}
                  </div>
                  <div className="text-xs text-[#292524] leading-relaxed">{step.line1}</div>
                  <div className="text-xs text-[#57534e] leading-relaxed">{step.line2}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

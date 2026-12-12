import React from "react";
import { ArrowDown } from "lucide-react";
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
    label: "定向兜底",
    value: "TY 一审20/二审10 · 3工具",
  },
  {
    id: "06",
    name: "处置与限额联动",
    label: "精准止损",
    value: "降水 / 延迟放款 / 扣盈利",
  },
];

const calibrationSteps = [
  {
    id: "01",
    title: "操盘早盘联动",
    line1: "早盘滚球抽水 8/10 · 4,000 万单场极限",
    line2: "赛前 5/3/1h 盯盘，触发预警并前置上标",
  },
  {
    id: "02",
    title: "每日误漏复查",
    line1: "每日挑出误拦、漏拦典型体育单查明根因",
    line2: "交叉核验 B 端百家赔差与危险球延迟窗口",
  },
  {
    id: "03",
    title: "当天修正策略",
    line1: "当天将错漏特征写回预警上标及 C 端 13 项规则",
    line2: "同步调优 B 端校验参数与派单优先级权重",
  },
];

export const SportsTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack">
      <ReportSubsectionHeader
        title="顶层架构：C/B 端联动体育审核流"
        rightContent={<span>提款前预警上标 ➔ 先 C 端本地、再 B 端 API（含百家赔）➔ 优先派体育专审组</span>}
      />

      <SummaryBox
        variant="module"
        lead="提款前由[[预警和上标策略]]前置打标；C 端提款后先跑[[C 端本地策略]]、再走 [[B 端 API 策略（+ 百家赔）]]，双结果综合判断转人工后由[[派单策略优先派体育组]]，并由每日复查当天修正。"
      />

      <div className="w-full">
        {/* 桌面端 2 列 3 行架构流图（严格对标 4.1 云盾框架：左列层级栏 + 右列上标->提款->先 C 后 B 串联审核流/支撑层/复盘层） */}
        <div className="hidden lg:block w-full border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2]">
          <svg
            viewBox="0 0 1316 588"
            className="w-full h-auto select-none block"
            role="img"
            aria-label="体育专项全链路审核架构流：第一层为业务审核流（C 端提款前先经过预警与前置上标，再于提款后依次执行 C 端本地策略与 B 端 API 直连含百家赔策略，综合封控判断后未触发放行，触发则经派单策略优先派给体育专审组，输出通过或拒绝与降水扣款处置）；第二层为六项策略与数据支撑模块（含预警和上标策略）；第三层为操盘联动与每日复查调优"
          >
            {/* ==================== 三行等宽层级背景 ==================== */}
            <rect x="0" y="0" width="1316" height="256" fill="#faf9f6" />
            <rect x="0" y="0" width="88" height="256" fill="#f3f1ec" />

            <rect x="0" y="256" width="1316" height="172" fill="#f3f1ec" fillOpacity="0.65" />
            <rect x="0" y="256" width="88" height="172" fill="#edeae2" />

            <rect x="0" y="428" width="1316" height="160" fill="#f3f1ec" />
            <rect x="0" y="428" width="88" height="160" fill="#e5e2da" />

            <line x1="88" y1="0" x2="88" y2="588" stroke="#cfcbc2" strokeWidth="0.75" />
            <line x1="0" y1="256" x2="1316" y2="256" stroke="#cfcbc2" strokeWidth="0.75" />
            <line x1="0" y1="428" x2="1316" y2="428" stroke="#cfcbc2" strokeWidth="0.75" />

            {/* 左列第 1 行：第一层 · 审核流 */}
            <g>
              <text x="44" y="116" textAnchor="middle" fill="#78716c" fontSize="13" fontWeight="600" letterSpacing="0.08em" fontFamily="var(--font-sans, sans-serif)">
                第一层
              </text>
              <text x="44" y="145" textAnchor="middle" fill="#141413" fontSize="20" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                审核流
              </text>
            </g>

            {/* 左列第 2 行：第二层 · 支撑层 */}
            <g>
              <text x="44" y="330" textAnchor="middle" fill="#78716c" fontSize="13" fontWeight="600" letterSpacing="0.08em" fontFamily="var(--font-sans, sans-serif)">
                第二层
              </text>
              <text x="44" y="359" textAnchor="middle" fill="#141413" fontSize="20" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                支撑层
              </text>
            </g>

            {/* 左列第 3 行：第三层 · 复盘 */}
            <g>
              <text x="44" y="497" textAnchor="middle" fill="#78716c" fontSize="13" fontWeight="600" letterSpacing="0.08em" fontFamily="var(--font-sans, sans-serif)">
                第三层
              </text>
              <text x="44" y="526" textAnchor="middle" fill="#141413" fontSize="20" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复盘
              </text>
            </g>

            {/* ==================== 右侧三层主体 ==================== */}
            <g transform="translate(88, 0)">
              {/* ---------- 第一层：上标 -> C端提款 -> 先 C 后 B 串联业务审核流 (y: 0..256, 主轴 cy=126) ---------- */}
              {/* 00 前置上标 (x: 14..90, cx=52) */}
              <g>
                <rect x="14" y="102" width="76" height="48" fill="#faf9f6" stroke="#292524" strokeWidth="1.25" />
                <text x="52" y="123" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  上标
                </text>
                <text x="52" y="141" textAnchor="middle" fill="#1b3b82" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  预警 · 打标
                </text>
              </g>

              {/* 串联流：上标 -> C 端提款 */}
              <line x1="90" y1="126" x2="99" y2="126" stroke="#57534e" strokeWidth="1" />
              <polygon points="98.5,123.6 104,126 98.5,128.4" fill="#57534e" />

              {/* 01 C 端提款 (x: 105..179, cx=142) */}
              <g>
                <rect x="105" y="102" width="74" height="48" fill="#faf9f6" stroke="#292524" strokeWidth="1.25" />
                <text x="142" y="123" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  C端提款
                </text>
                <text x="142" y="141" textAnchor="middle" fill="#57534e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                  发起出款
                </text>
              </g>

              {/* 串联流：C 端提款 -> 先 C 端本地策略 */}
              <line x1="179" y1="126" x2="188" y2="126" stroke="#1b3b82" strokeWidth="1.05" />
              <polygon points="187.5,123.6 193,126 187.5,128.4" fill="#1b3b82" />

              {/* 第一步：C 端本地策略 (x: 194..344, cx=269) */}
              <g>
                <rect x="194" y="96" width="150" height="60" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                <text x="269" y="121" textAnchor="middle" fill="#1b3b82" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  C端本地策略
                </text>
                <text x="269" y="142" textAnchor="middle" fill="#292524" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                  13 项体育异常 · 跨站
                </text>
              </g>

              {/* 串联流：先 C 后 B -> B 端 API 直连策略 */}
              <line x1="344" y1="126" x2="353" y2="126" stroke="#1b3b82" strokeWidth="1.05" />
              <polygon points="352.5,123.6 358,126 352.5,128.4" fill="#1b3b82" />

              {/* 第二步：B 端 API 直连策略（B 端策略 + 百家赔） (x: 359..525, cx=442) */}
              <g>
                <rect x="359" y="96" width="166" height="60" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                <text x="442" y="121" textAnchor="middle" fill="#1b3b82" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  B端 API 直连策略
                </text>
                <text x="442" y="142" textAnchor="middle" fill="#292524" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                  B 端策略 + 百家赔(3–5s)
                </text>
              </g>

              {/* 串联流：双结果进入综合判断 */}
              <line x1="525" y1="126" x2="534" y2="126" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="533.5,123.6 539,126 533.5,128.4" fill="#57534e" />

              {/* 策略网关 1：综合风控判断 (C + B 结果融合) (cx=593, cy=126) */}
              <g>
                <polygon
                  points="593,86 646,126 593,166 540,126"
                  fill="#f3f1ec"
                  stroke="#1b3b82"
                  strokeWidth="1.35"
                />
                <text x="593" y="122" textAnchor="middle" fill="#1b3b82" fontSize="13.8" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  综合判断
                </text>
                <text x="593" y="141" textAnchor="middle" fill="#292524" fontSize="11.2" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  C+B 融合封控
                </text>
              </g>

              {/* 分支 1：未触发 -> 通过 */}
              <path d="M 593 86 V 28 H 967" fill="none" stroke="#57534e" strokeWidth="0.85" />
              <polygon points="966.5,25.6 972,28 966.5,30.4" fill="#57534e" />
              <text x="605" y="21" textAnchor="start" fill="#292524" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                未触发（低风险常规单直通放行）
              </text>

              {/* 分支 2：触发封控 -> 转人工派单策略 */}
              <line x1="646" y1="126" x2="689" y2="126" stroke="#b91c1c" strokeWidth="1.15" />
              <polygon points="688.5,123.5 694,126 688.5,128.5" fill="#b91c1c" />
              <text x="670" y="115" textAnchor="middle" fill="#b91c1c" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                给人核查
              </text>

              {/* 策略网关 2：派单策略 (优先给到体育组) (cx=746, cy=126) */}
              <g>
                <polygon
                  points="746,90 797,126 746,162 695,126"
                  fill="#f3f1ec"
                  stroke="#1b3b82"
                  strokeWidth="1.35"
                />
                <text x="746" y="131" textAnchor="middle" fill="#1b3b82" fontSize="13.8" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  派单策略
                </text>
              </g>

              {/* 优先定向派单 -> 体育专审组 */}
              <line x1="797" y1="126" x2="858" y2="126" stroke="#1b3b82" strokeWidth="1.4" />
              <polygon points="857.5,123.4 864,126 857.5,128.6" fill="#1b3b82" />
              <text x="830" y="115" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                优先给体育组
              </text>

              {/* 常规单分流 -> 常规风控组（位于派单策略正下方） */}
              <line x1="746" y1="162" x2="746" y2="188" stroke="#78716c" strokeWidth="0.9" />
              <polygon points="743.6,187.5 748.4,187.5 746,193" fill="#78716c" />
              <text x="756" y="180" textAnchor="start" fill="#57534e" fontSize="11.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                非体育单分流
              </text>
              <g>
                <rect x="695" y="194" width="102" height="32" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.1" />
                <text x="746" y="214.5" textAnchor="middle" fill="#57534e" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  常规风控组
                </text>
              </g>
              {/* 跨越 x=892 体育专审垂直支撑线的桥洞连线 -> 拒绝 */}
              <path
                d="M 797 210 H 885 A 7 7 0 0 1 899 210 H 956 V 137 H 967"
                fill="none"
                stroke="#78716c"
                strokeWidth="0.85"
                strokeDasharray="3 2.5"
              />
              <polygon points="966.5,134.8 972,137 966.5,139.2" fill="#78716c" />

              {/* 人工角色 UML 图标：体育专审组 (cx=892, cy=126) */}
              <g>
                <circle cx="892" cy="94" r="8" fill="#f3f1ec" stroke="#141413" strokeWidth="1.35" />
                <line x1="879" y1="108" x2="905" y2="108" stroke="#141413" strokeWidth="1.35" strokeLinecap="round" />
                <line x1="892" y1="102" x2="892" y2="120" stroke="#141413" strokeWidth="1.35" />
                <path d="M 882 132 L 892 120 L 902 132" fill="none" stroke="#141413" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
                <text x="892" y="149" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  体育专审组
                </text>
                <text x="892" y="166" textAnchor="middle" fill="#1b3b82" fontSize="11.2" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  TY 20+10 · 3 项工具
                </text>
              </g>

              {/* 体育专审组 -> 通过 */}
              <path d="M 892 82 V 40 H 967" fill="none" stroke="#57534e" strokeWidth="0.85" />
              <polygon points="966.5,37.8 972,40 966.5,42.2" fill="#57534e" />
              <text x="902" y="67" textAnchor="start" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                审定通过
              </text>

              {/* 体育专审组 -> 拒绝（套利确认） */}
              <line x1="920" y1="125" x2="967" y2="125" stroke="#141413" strokeWidth="1.15" />
              <polygon points="966.5,122.5 972,125 966.5,127.5" fill="#141413" />
              <text x="946" y="114" textAnchor="middle" fill="#141413" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                认定套利
              </text>

              {/* 终局节点：通过 */}
              <g>
                <rect x="973" y="12" width="76" height="40" fill="#faf9f6" stroke="#292524" strokeWidth="1.25" />
                <text x="1011" y="37.5" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  通过
                </text>
              </g>

              {/* 终局节点：拒绝 */}
              <g>
                <rect x="973" y="108" width="76" height="40" fill="#141413" stroke="#141413" strokeWidth="1.25" />
                <text x="1011" y="133.5" textAnchor="middle" fill="#faf9f6" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  拒绝
                </text>
              </g>

              {/* 终局后置动作流 */}
              <line x1="1049" y1="32" x2="1088" y2="32" stroke="#1b3b82" strokeOpacity="0.85" strokeWidth="0.85" strokeDasharray="3.5 2.5" />
              <polygon points="1087.5,29.8 1093,32 1087.5,34.2" fill="#1b3b82" />

              <line x1="1049" y1="128" x2="1088" y2="128" stroke="#141413" strokeWidth="1.15" />
              <polygon points="1087.5,125.6 1093,128 1087.5,130.4" fill="#141413" />

              <path d="M 1049 138 H 1071 V 188 H 1088" fill="none" stroke="#78716c" strokeWidth="0.9" />
              <polygon points="1087.5,185.8 1093,188 1087.5,190.2" fill="#78716c" />

              <g>
                <rect x="1094" y="12" width="118" height="40" fill="#f3f1ec" stroke="#1b3b82" strokeWidth="1.15" strokeDasharray="4 2.5" />
                <text x="1153" y="37" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  体验放行 · 巡检
                </text>
              </g>

              <g>
                <rect x="1094" y="108" width="118" height="40" fill="#141413" />
                <text x="1153" y="133" textAnchor="middle" fill="#faf9f6" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  扣盈利 · 封号
                </text>
              </g>

              <g>
                <rect x="1094" y="168" width="118" height="40" fill="#faf9f6" stroke="#78716c" strokeWidth="1.15" />
                <text x="1153" y="193" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  降水 · 延迟放款
                </text>
              </g>

              {/* ---------- 第二层：策略与数据支撑模块 (y: 256..428，6 项严格对齐无交叉) ---------- */}
              {/* 01 -> 上标（预警和上标策略） */}
              <line x1="52" y1="286" x2="52" y2="156" stroke="#1b3b82" strokeOpacity="0.6" strokeWidth="0.85" strokeDasharray="3.5 3.5" />
              <polygon points="49.6,156.5 54.4,156.5 52,151" fill="#1b3b82" fillOpacity="0.8" />

              {/* 02 -> C 端本地策略 */}
              <line x1="269" y1="286" x2="269" y2="162" stroke="#1b3b82" strokeOpacity="0.6" strokeWidth="0.85" strokeDasharray="3.5 3.5" />
              <polygon points="266.6,162.5 271.4,162.5 269,157" fill="#1b3b82" fillOpacity="0.8" />

              {/* 03 -> B 端 API 直连策略 */}
              <line x1="442" y1="286" x2="442" y2="162" stroke="#1b3b82" strokeOpacity="0.6" strokeWidth="0.85" strokeDasharray="3.5 3.5" />
              <polygon points="439.6,162.5 444.4,162.5 442,157" fill="#1b3b82" fillOpacity="0.8" />

              {/* 04 -> 综合判断 */}
              <line x1="593" y1="286" x2="593" y2="172" stroke="#1b3b82" strokeOpacity="0.6" strokeWidth="0.85" strokeDasharray="3.5 3.5" />
              <polygon points="590.6,172.5 595.4,172.5 593,167" fill="#1b3b82" fillOpacity="0.8" />

              {/* 05 -> 体育专审组 */}
              <line x1="892" y1="286" x2="892" y2="178" stroke="#1b3b82" strokeOpacity="0.6" strokeWidth="0.85" strokeDasharray="3.5 3.5" />
              <polygon points="889.6,178.5 894.4,178.5 892,173" fill="#1b3b82" fillOpacity="0.8" />

              {/* 06 -> 处置与限额联动 */}
              <line x1="1153" y1="286" x2="1153" y2="214" stroke="#1b3b82" strokeOpacity="0.6" strokeWidth="0.85" strokeDasharray="3.5 3.5" />
              <polygon points="1150.6,214.5 1155.4,214.5 1153,209" fill="#1b3b82" fillOpacity="0.8" />

              {/* 6 张等高支撑模块卡片 */}
              {supportCards.map((card, idx) => {
                const ranges = [
                  { x: 14, w: 174 },
                  { x: 202, w: 168 },
                  { x: 384, w: 176 },
                  { x: 574, w: 194 },
                  { x: 782, w: 212 },
                  { x: 1008, w: 204 },
                ];
                const { x, w } = ranges[idx];
                const innerLeft = x + 12;
                const innerRight = x + w - 12;
                return (
                  <g key={card.id}>
                    <rect x={x} y="286" width={w} height="114" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
                    <text x={innerLeft} y="317" textAnchor="start" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      <tspan fill="#1b3b82">{card.id} </tspan>
                      {card.name}
                    </text>
                    <line x1={innerLeft} y1="333" x2={innerRight} y2="333" stroke="#e5e2da" strokeWidth="0.75" />
                    <text x={innerLeft} y="357" textAnchor="start" fill="#78716c" fontSize="11.8" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                      {card.label}
                    </text>
                    <text x={innerLeft} y="381" textAnchor="start" fill="#141413" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      {card.value}
                    </text>
                  </g>
                );
              })}

              {/* ---------- 第三层：操盘联动与每日复盘反哺底座 (y: 428..588) ---------- */}
              {[101, 286, 472, 671, 888, 1110].map((cx) => (
                <g key={cx}>
                  <line x1={cx} y1="452" x2={cx} y2="406" stroke="#78716c" strokeOpacity="0.65" strokeWidth="0.8" strokeDasharray="2 2.5" />
                  <polygon points={`${cx - 2.3},406.5 ${cx + 2.3},406.5 ${cx},401`} fill="#78716c" fillOpacity="0.85" />
                </g>
              ))}

              <g>
                <rect x="14" y="452" width="1198" height="118" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
                <text x="30" y="479" textAnchor="start" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  操盘联动与每日复查调优
                </text>
                <text x="262" y="479" textAnchor="start" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                  赛前预警上标联动 B 端调盘 · 赛后误拦漏拦当天写回预警及 C/B 端策略
                </text>
                <text x="1196" y="479" textAnchor="end" fill="#1b3b82" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  兼顾正常玩家赔率体验与体育杀率达标
                </text>

                <line x1="14" y1="494" x2="1212" y2="494" stroke="#e5e2da" strokeWidth="0.75" />

                {calibrationSteps.map((step, idx) => {
                  const colW = 399;
                  const colX = 14 + idx * colW;
                  const textX = colX + 18;
                  return (
                    <g key={step.id}>
                      {idx > 0 && (
                        <>
                          <line x1={colX} y1="504" x2={colX} y2="560" stroke="#e5e2da" strokeWidth="0.75" />
                          <circle cx={colX} cy="532" r="9" fill="#faf9f6" />
                          <polyline
                            points={`${colX - 2.5},528.5 ${colX + 2},532 ${colX - 2.5},535.5`}
                            fill="none"
                            stroke="#78716c"
                            strokeWidth="0.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </>
                      )}
                      <text x={textX} y="520" textAnchor="start" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                        <tspan fill="#1b3b82">{step.id} </tspan>
                        {step.title}
                      </text>
                      <text x={textX} y="541" textAnchor="start" fill="#292524" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                        {step.line1}
                      </text>
                      <text x={textX} y="559" textAnchor="start" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                        {step.line2}
                      </text>
                    </g>
                  );
                })}
              </g>
            </g>
          </svg>
        </div>

        {/* 移动端 / 平板端：2 列 3 行架构视图（上标 -> 提款 -> 先 C 后 B 串联流） */}
        <div className="lg:hidden border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#cfcbc2]">
          {/* 第一层：审核流 */}
          <div className="grid grid-cols-[72px_1fr] bg-[#faf9f6]">
            <div className="bg-[#f3f1ec] border-r border-[#e5e2da] flex flex-col items-center justify-center text-center px-1.5 py-3">
              <span className="text-xs font-semibold text-[#78716c]">第一层</span>
              <span className="text-lg font-bold text-[#141413] mt-0.5 leading-tight">审核流</span>
            </div>
            <div className="p-3.5 space-y-3 bg-[#faf9f6]">
              <div className="border-t-[1.5px] border-t-[#141413] bg-[#f3f1ec]/70 py-2 px-3 text-center">
                <div className="text-sm font-bold text-[#141413]">上标（预警 · 提款前打标）</div>
              </div>

              <div className="flex justify-center text-[#57534e]" aria-hidden="true">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="border-t-[1.5px] border-t-[#141413] bg-[#f3f1ec]/70 py-2 px-3 text-center">
                <div className="text-sm font-bold text-[#141413]">C 端提款（发起出款）</div>
              </div>

              <div className="flex justify-center text-[#1b3b82]" aria-hidden="true">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="border-t-[1.5px] border-t-[#1b3b82] bg-[#faf9f6] border border-[#e5e2da] p-2.5 text-center">
                <div className="text-sm font-bold text-[#1b3b82]">① C 端本地策略</div>
                <div className="text-xs text-[#292524] mt-0.5">13 项体育异常 · 跨站关联</div>
              </div>

              <div className="flex justify-center text-[#1b3b82]" aria-hidden="true">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="border-t-[1.5px] border-t-[#1b3b82] bg-[#faf9f6] border border-[#e5e2da] p-2.5 text-center">
                <div className="text-sm font-bold text-[#1b3b82]">② B 端 API 直连策略</div>
                <div className="text-xs text-[#292524] mt-0.5">B 端策略 + 百家赔(3–5s) · 危险球</div>
              </div>

              <div className="flex justify-center text-[#57534e]" aria-hidden="true">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="border-t-[1.5px] border-t-[#1b3b82] bg-[#f3f1ec] p-3 space-y-2">
                <div className="text-sm font-bold text-[#1b3b82]">◆ 综合判断（C + B 双结果融合封控）</div>
                <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                  <div className="bg-[#faf9f6] border-t border-t-[#cfcbc2] px-2.5 py-2 font-bold text-[#141413]">
                    未触发 ➔ 直接通过
                  </div>
                  <div className="bg-[#faf9f6] border-t border-t-[#b91c1c] px-2.5 py-2 font-bold text-[#b91c1c]">
                    给人核查 ➔ 派单策略
                  </div>
                </div>
              </div>

              <div className="flex justify-center text-[#57534e]" aria-hidden="true">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="border-t-[1.5px] border-t-[#1b3b82] bg-[#f3f1ec] p-3 space-y-2">
                <div className="text-sm font-bold text-[#1b3b82]">◆ 派单策略（优先给到体育组）</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  <div className="bg-[#faf9f6] border border-[#1b3b82] px-2.5 py-2">
                    <div className="font-bold text-[#141413]">优先 ➔ 体育专审组</div>
                    <div className="text-[#1b3b82] font-medium mt-0.5">TY 一审 20 / 二审 10 · 3 项工具</div>
                  </div>
                  <div className="bg-[#faf9f6] border border-[#cfcbc2] px-2.5 py-2">
                    <div className="font-semibold text-[#57534e]">常规单分流 ➔ 常规风控组</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-center text-xs sm:text-sm">
                <div className="border border-[#292524] bg-[#faf9f6] py-2 px-2 font-bold text-[#141413]">
                  通过 ➔ 体验放行 · 巡检
                </div>
                <div className="bg-[#141413] py-2 px-2 font-bold text-[#faf9f6]">
                  拒绝 ➔ 降水 / 扣盈利 / 封号
                </div>
              </div>
            </div>
          </div>

          {/* 第二层：支撑层 */}
          <div className="grid grid-cols-[72px_1fr] bg-[#f3f1ec]/65">
            <div className="bg-[#edeae2] border-r border-[#cfcbc2] flex flex-col items-center justify-center text-center px-1.5 py-4">
              <span className="text-xs font-semibold text-[#78716c]">第二层</span>
              <span className="text-lg font-bold text-[#141413] mt-0.5 leading-tight">支撑层</span>
            </div>
            <div className="p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {supportCards.map((card) => (
                <div
                  key={card.id}
                  className="border-t border-t-[#cfcbc2] bg-[#faf9f6] p-3 space-y-1"
                >
                  <div className="text-sm font-bold text-[#141413] tabular-nums">
                    <span className="text-[#1b3b82] mr-1">{card.id}</span>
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
          <div className="grid grid-cols-[72px_1fr] bg-[#f3f1ec]">
            <div className="bg-[#e5e2da] border-r border-[#cfcbc2] flex flex-col items-center justify-center text-center px-1.5 py-4">
              <span className="text-xs font-semibold text-[#78716c]">第三层</span>
              <span className="text-lg font-bold text-[#141413] mt-0.5 leading-tight">复盘</span>
            </div>
            <div className="p-3.5">
              <div className="bg-[#faf9f6] border-t border-t-[#cfcbc2] divide-y divide-[#e5e2da]">
                {calibrationSteps.map((step) => (
                  <div key={step.id} className="p-3 space-y-1">
                    <div className="text-sm font-bold text-[#141413] tabular-nums">
                      <span className="text-[#1b3b82] mr-1">{step.id}</span>
                      {step.title}
                    </div>
                    <div className="text-xs text-[#292524]">{step.line1}</div>
                    <div className="text-xs text-[#57534e]">{step.line2}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

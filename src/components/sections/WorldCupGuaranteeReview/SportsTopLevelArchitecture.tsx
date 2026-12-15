import React from "react";
import { ReportSectionHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers, SummaryBox } from "./utils";

const sportsProcessRows = [
  {
    id: "01",
    stage: "预警上标",
    before: "缺少早盘预警与跨站关联自动打标，人工群内零散报备",
    now: "早盘/滚球抽水 8/10、赛前 5/3/1h 盯盘预警，提款前自动前置打标",
  },
  {
    id: "02",
    stage: "C端策略",
    before: "体育异常规则未细分，无跨站批量排查同赛事关联下注工具",
    now: "拆分 13 项体育异常规则并上线「同局关联下注工具」，直抓跨站对冲与集注",
  },
  {
    id: "03",
    stage: "B端API",
    before: "缺少实时百家赔比对与危险球延迟匹配，赔率差抢投难察觉",
    now: "直连 B 端策略 +「优势赔率(3–5s)」+「卡危险球(5–10s延迟)」双工具校验",
  },
  {
    id: "04",
    stage: "派单专审",
    before: "体育与电竞单随机分派，专才分散导致误判与返工率居高",
    now: "C+B 融合定分，优先定向派入体育专审组（TY 一审 20 / 二审 10 人），100% 归口",
  },
  {
    id: "05",
    stage: "分级处置",
    before: "粗放通过或拒单，缺乏赔率/限额及正常用户体验分层处置",
    now: "低风险体验直放并巡检；疑难及套利按级触发降水、延迟放款或扣盈利封号",
  },
  {
    id: "06",
    stage: "操盘复盘",
    before: "操盘限额与审核脱节，误拦与漏拦发现滞后、规则迭代周期长",
    now: "每日复查误拦与漏拦体育单，当天将新特征写回 01–03 预警及 C/B 端策略闭环",
  },
];

const sportsSupportNotes = [
  {
    id: "01",
    title: "同局关联下注工具",
    desc: "跨站批量排查同设备/IP/币址/卡号的同赛事同玩法对冲与[[关联集注规避限额]]。",
  },
  {
    id: "02",
    title: "优势赔率查询工具",
    desc: "每 [[3–5 秒]]刷新百家赔、平均赔与最高赔，实时比对捕捉赔率差与时差套利。",
  },
  {
    id: "03",
    title: "卡危险球查询工具",
    desc: "按 [[5–10 秒]]延迟窗匹配进球、红牌、点球等事件，直抓数据源信号差抢投。",
  },
  {
    id: "04",
    title: "专审配置与操盘联动",
    desc: "[[TY 一审 20 / 二审 10 人]]定向归口，叠加早盘抽水 [[8/10]] 与单场极限 4,000 万联动。",
  },
];

export const SportsTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack lg:min-h-[calc(100vh-84px)] lg:gap-3.5 flex flex-col justify-between">
      <div className="flex flex-col gap-3 shrink-0">
        <ReportSectionHeader
          title="5.1 体育专项：先 C 后 B 全流程重构"
          rightContent={<span className="tabular-nums">占整体审核 40%+ · TY 30 人专审 + 3 项工具</span>}
        />

        <SummaryBox
          lead="[[结论：针对占审核总量 40%+ 的体育盘口，从 0 到 1 重构「前置预警 ➔ 先 C 端 13 项策略 ➔ 后 B 端 API 与百家赔校验 ➔ 定向派体育专审组 ➔ 每日复盘写回」全闭环]]，终结随机混派与操盘脱节。"
        />

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr>
                <th className="w-[15%] py-1.5!">核心流程</th>
                <th className="w-[33%] py-1.5!">原来做法</th>
                <th className="w-[52%] py-1.5!">现在机制</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-[13px]">
              {sportsProcessRows.map((row) => (
                <tr key={row.id}>
                  <td className="align-top py-1.5! font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#1b3b82] font-semibold text-xs mr-1.5">
                      {row.id}
                    </span>
                    {row.stage}
                  </td>
                  <td className="text-[#57534e] align-top py-1.5! leading-snug">
                    {row.before}
                  </td>
                  <td className="text-[#141413] align-top py-1.5! leading-snug">
                    {highlightNumbers(row.now)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 流程图画幅 + 底部工具与配置备注：与 4.1 保持一致的结构与投屏高度适配 */}
      <div className="w-full flex-1 flex flex-col justify-between min-h-0 bg-[#f3f1ec]/55 border-y border-[#e5e2da] px-4 py-3 sm:px-5 lg:px-6 lg:py-3.5 gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#e5e2da] shrink-0">
          <span className="text-sm font-bold text-[#141413] tracking-tight">
            体育先 C 后 B 全链路审核闭环流程图（01 预警上标 ➔ 06 操盘复盘）
          </span>
          <div className="hidden lg:flex items-center gap-5 text-xs text-[#57534e] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-[1.5px] bg-[#57534e] inline-block" />
              <span>业务主流程</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1b3b82]">
              <span className="w-3 h-3 border-[1.5px] border-[#1b3b82] bg-[#faf9f6] rotate-45 inline-block scale-75" />
              <span>策略判定网关</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1b3b82]">
              <span className="w-4 border-t-[1.5px] border-dashed border-[#1b3b82] inline-block" />
              <span>巡检 / 当天回写</span>
            </span>
          </div>
        </div>

        {/* 桌面端：1360x432 零交叉体育全链路闭环流程图 */}
        <div className="hidden lg:flex flex-1 items-center justify-center min-h-0">
          <svg
            viewBox="0 0 1360 432"
            className="w-full h-full select-none block"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="体育先C后B全链路审核闭环流程图：01预警上标前置打标，提款后进入02 C端本地策略与03 B端API直连策略串联校验，经综合判断与派单策略优先分派至04体育专审组，输出通过或拒绝及05分级处置（体验放行巡检、降水延迟放款、扣盈利封号），最后由06操盘复盘每日复查误漏单并当天写回01至03策略"
          >
            {/* 背景微导区：上轨（体验放行）、中轨（先C后B主干）、下轨（06操盘复盘闭环） */}
            <rect x="18" y="22" width="1324" height="86" fill="#faf9f6" fillOpacity="0.65" />
            <rect x="18" y="352" width="1324" height="66" fill="#faf9f6" />
            <line x1="18" y1="352" x2="1342" y2="352" stroke="#1b3b82" strokeWidth="1.6" />

            {/* ==================== 第一步：01 预警上标 (x=24..148, cy=188) ==================== */}
            <g>
              <rect x="24" y="142" width="124" height="92" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
              <line x1="24" y1="142" x2="148" y2="142" stroke="#1b3b82" strokeWidth="2.5" />
              <text x="86" y="174" textAnchor="middle" fill="#1b3b82" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                01
              </text>
              <text x="86" y="198" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                预警上标
              </text>
              <text x="86" y="219" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                赛前盯盘 · 提款打标
              </text>
            </g>

            {/* 01 -> 02 */}
            <line x1="148" y1="188" x2="174" y2="188" stroke="#57534e" strokeWidth="1.2" />
            <polygon points="173.5,185 180,188 173.5,191" fill="#57534e" />

            {/* ==================== 第二步：02 C 端本地策略 (x=180..338, cy=188) ==================== */}
            <g>
              <rect x="180" y="142" width="158" height="92" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.4" />
              <line x1="180" y1="142" x2="338" y2="142" stroke="#1b3b82" strokeWidth="3" />
              <text x="259" y="172" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                02 C端本地策略
              </text>
              <text x="259" y="196" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                13 项规则 · 同局关联
              </text>
              <text x="259" y="218" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                跨站对冲与关联集注
              </text>
            </g>

            {/* 先 C 后 B：02 -> 03 */}
            <line x1="338" y1="188" x2="368" y2="188" stroke="#1b3b82" strokeWidth="1.3" />
            <polygon points="367.5,185 374,188 367.5,191" fill="#1b3b82" />
            <text x="356" y="177" textAnchor="middle" fill="#1b3b82" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              串联
            </text>

            {/* ==================== 第三步：03 B 端 API 直连策略 (x=374..542, cy=188) ==================== */}
            <g>
              <rect x="374" y="142" width="168" height="92" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.4" />
              <line x1="374" y1="142" x2="542" y2="142" stroke="#1b3b82" strokeWidth="3" />
              <text x="458" y="172" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 B端 API 策略
              </text>
              <text x="458" y="196" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                百家赔 · 卡危险球
              </text>
              <text x="458" y="218" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                3–5s 赔率差 · 延迟窗口
              </text>
            </g>

            {/* 03 -> 综合判断 */}
            <line x1="542" y1="188" x2="566" y2="188" stroke="#57534e" strokeWidth="1.2" />
            <polygon points="565.5,185 572,188 565.5,191" fill="#57534e" />

            {/* ==================== 网关 1：综合判断 (cx=630, cy=188, x=572..688) ==================== */}
            <g>
              <polygon
                points="630,142 688,188 630,234 572,188"
                fill="#faf9f6"
                stroke="#1b3b82"
                strokeWidth="1.5"
              />
              <text x="630" y="185" textAnchor="middle" fill="#1b3b82" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                综合判断
              </text>
              <text x="630" y="203" textAnchor="middle" fill="#57534e" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                C+B 融合
              </text>
            </g>

            {/* 综合判断(未触发) -> 通过 (上轨 y=56) */}
            <path d="M 630 142 V 56 H 1044" fill="none" stroke="#1b3b82" strokeWidth="1.3" />
            <polygon points="1043.5,53 1050,56 1043.5,59" fill="#1b3b82" />
            <rect x="644" y="44" width="212" height="22" fill="#faf9f6" />
            <text x="650" y="60" textAnchor="start" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              未触发（低风险常规单直通放行）
            </text>

            {/* 综合判断(给人核查) -> 派单策略 */}
            <line x1="688" y1="188" x2="722" y2="188" stroke="#1b3b82" strokeWidth="1.3" />
            <polygon points="721.5,185 728,188 721.5,191" fill="#1b3b82" />
            <text x="706" y="177" textAnchor="middle" fill="#1b3b82" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              核查
            </text>

            {/* ==================== 网关 2：派单策略 (cx=782, cy=188, x=728..836) ==================== */}
            <g>
              <polygon
                points="782,146 836,188 782,230 728,188"
                fill="#faf9f6"
                stroke="#1b3b82"
                strokeWidth="1.5"
              />
              <text x="782" y="193" textAnchor="middle" fill="#1b3b82" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                派单策略
              </text>
            </g>

            {/* 派单策略(非体育单) -> 常规风控组 (下支路) */}
            <line x1="782" y1="230" x2="782" y2="270" stroke="#78716c" strokeWidth="1.15" />
            <polygon points="779.5,269.5 784.5,269.5 782,275" fill="#78716c" />
            <text x="790" y="257" textAnchor="start" fill="#57534e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              非体育分流
            </text>
            <g>
              <rect x="726" y="275" width="112" height="42" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
              <text x="782" y="301" textAnchor="middle" fill="#57534e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                常规风控组
              </text>
            </g>
            {/* 常规风控组 -> 拒绝 (水平下轨 y=306 汇入拒绝) */}
            <path d="M 838 296 H 1044" fill="none" stroke="#78716c" strokeWidth="1.15" strokeDasharray="4 2.5" />
            <polygon points="1043.5,293.2 1050,296 1043.5,298.8" fill="#78716c" />

            {/* 派单策略(优先给体育组) -> 04 体育专审组 */}
            <line x1="836" y1="188" x2="872" y2="188" stroke="#1b3b82" strokeWidth="1.35" />
            <polygon points="871.5,185 878,188 871.5,191" fill="#1b3b82" />
            <text x="857" y="177" textAnchor="middle" fill="#1b3b82" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              优先
            </text>

            {/* ==================== 第四步：04 体育专审组 (x=878..1014, cy=188) ==================== */}
            <g>
              <rect x="878" y="142" width="136" height="92" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
              <line x1="878" y1="142" x2="1014" y2="142" stroke="#1b3b82" strokeWidth="2.5" />
              <text x="946" y="170" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                04 体育专审
              </text>
              <circle cx="904" cy="190" r="5.5" fill="#f3f1ec" stroke="#141413" strokeWidth="1.3" />
              <path d="M 896 204 C 896 198, 912 198, 912 204" fill="none" stroke="#141413" strokeWidth="1.3" strokeLinecap="round" />
              <text x="958" y="197" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                TY 专审组
              </text>
              <text x="946" y="219" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                TY 20+10 · 3 项工具
              </text>
            </g>

            {/* 04 审定通过 -> 通过 (上轨 y=84) */}
            <path d="M 946 142 V 84 H 1044" fill="none" stroke="#57534e" strokeWidth="1.2" />
            <polygon points="1043.5,81 1050,84 1043.5,87" fill="#57534e" />
            <text x="956" y="104" textAnchor="start" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              审定通过
            </text>

            {/* 04 认定套利 -> 拒绝 (下轨 y=276) */}
            <path d="M 946 234 V 276 H 1044" fill="none" stroke="#141413" strokeWidth="1.35" />
            <polygon points="1043.5,273 1050,276 1043.5,279" fill="#141413" />
            <text x="956" y="266" textAnchor="start" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              认定套利
            </text>

            {/* ==================== 终局节点：通过 & 拒绝 (x=1052..1142) ==================== */}
            <g>
              <rect x="1052" y="38" width="90" height="62" fill="#faf9f6" stroke="#141413" strokeWidth="1.5" />
              <text x="1097" y="65" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>
              <text x="1097" y="86" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                正常放行
              </text>
            </g>

            <g>
              <rect x="1052" y="256" width="90" height="62" fill="#141413" />
              <text x="1097" y="283" textAnchor="middle" fill="#faf9f6" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                拒绝
              </text>
              <text x="1097" y="304" textAnchor="middle" fill="#cfcbc2" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                拦截套利
              </text>
            </g>

            {/* ==================== 第五步：05 分级处置 (x=1208..1336) ==================== */}
            {/* 通过 -> 体验放行·巡检 */}
            <line x1="1142" y1="68" x2="1202" y2="68" stroke="#1b3b82" strokeWidth="1.3" strokeDasharray="4 3" />
            <polygon points="1201.5,65 1208,68 1201.5,71" fill="#1b3b82" />
            <text x="1175" y="57" textAnchor="middle" fill="#1b3b82" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              05 巡检
            </text>

            <g>
              <rect x="1208" y="38" width="128" height="58" fill="#f3f1ec" />
              <line x1="1208" y1="38" x2="1336" y2="38" stroke="#1b3b82" strokeWidth="2.5" />
              <text x="1272" y="64" textAnchor="middle" fill="#1b3b82" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                体验放行 · 巡检
              </text>
              <text x="1272" y="83" textAnchor="middle" fill="#57534e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                保障赔率体验
              </text>
            </g>

            {/* 拒绝 -> 降水·延迟放款 */}
            <path d="M 1142 268 H 1172 V 188 H 1202" fill="none" stroke="#78716c" strokeWidth="1.2" />
            <polygon points="1201.5,185 1208,188 1201.5,191" fill="#78716c" />
            <g>
              <rect x="1208" y="158" width="128" height="58" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
              <text x="1272" y="184" textAnchor="middle" fill="#292524" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                降水 · 延迟放款
              </text>
              <text x="1272" y="203" textAnchor="middle" fill="#57534e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                限额分级调节
              </text>
            </g>

            {/* 拒绝 -> 扣盈利·封号 */}
            <line x1="1142" y1="296" x2="1202" y2="296" stroke="#141413" strokeWidth="1.35" />
            <polygon points="1201.5,293 1208,296 1201.5,299" fill="#141413" />
            <text x="1175" y="286" textAnchor="middle" fill="#141413" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              坐实
            </text>
            <g>
              <rect x="1208" y="264" width="128" height="58" fill="#141413" />
              <text x="1272" y="290" textAnchor="middle" fill="#faf9f6" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                扣盈利 · 封号
              </text>
              <text x="1272" y="309" textAnchor="middle" fill="#cfcbc2" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                高危套利截断
              </text>
            </g>

            {/* ==================== 第六步：06 操盘复盘当日闭环 (底部 y=352..418) ==================== */}
            {/* 右侧赛后样本采集回落 */}
            <line x1="1272" y1="322" x2="1272" y2="346" stroke="#1b3b82" strokeWidth="1.25" strokeDasharray="3.5 2.5" />
            <polygon points="1269,345.5 1275,345.5 1272,352" fill="#1b3b82" />
            <text x="1260" y="344" textAnchor="end" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              赛后误漏单入池
            </text>

            {/* 06 操盘复盘主内容 */}
            <text x="38" y="390" textAnchor="start" fill="#1b3b82" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              06 操盘复盘
            </text>
            <text x="148" y="390" textAnchor="start" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              早盘/滚球抽水 8/10 对接 · 每日复查误拦与漏拦体育单
            </text>
            <text x="548" y="390" textAnchor="start" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
              ➔ 核验百家赔差与危险球延迟窗口
            </text>
            <text x="820" y="390" textAnchor="start" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              ➔ 当天写回 01–03 预警及 C/B 端策略（兼顾体验与杀率）
            </text>

            {/* 左侧回写虚线箭头：06 复盘 -> 01 预警上标, 02 C端策略, 03 B端API (零交叉) */}
            <line x1="86" y1="352" x2="86" y2="240" stroke="#1b3b82" strokeWidth="1.3" strokeDasharray="4 3" />
            <polygon points="83,240.5 89,240.5 86,234" fill="#1b3b82" />

            <line x1="259" y1="352" x2="259" y2="240" stroke="#1b3b82" strokeWidth="1.3" strokeDasharray="4 3" />
            <polygon points="256,240.5 262,240.5 259,234" fill="#1b3b82" />

            <line x1="458" y1="352" x2="458" y2="240" stroke="#1b3b82" strokeWidth="1.3" strokeDasharray="4 3" />
            <polygon points="455,240.5 461,240.5 458,234" fill="#1b3b82" />

            <text x="358" y="339" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              策略当天回写闭环
            </text>
          </svg>
        </div>

        {/* 移动端 / 平板端：01–06 体育先 C 后 B 纵向卡片流 */}
        <div className="lg:hidden space-y-3">
          <div className="bg-[#faf9f6] p-3.5 border-t-2 border-[#1b3b82]">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">01 预警上标</div>
            <div className="text-sm font-bold text-[#141413] mt-0.5">赛前 5/3/1h 盯盘预警 · 提款前自动打标</div>
          </div>

          <div className="bg-[#faf9f6] p-3.5 border-t-2 border-[#1b3b82]">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">02 C 端本地策略（先 C）</div>
            <div className="text-sm font-bold text-[#141413] mt-0.5">13 项体育异常规则 · 跨站同局关联排查</div>
          </div>

          <div className="bg-[#faf9f6] p-3.5 border-t-2 border-[#1b3b82]">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">03 B 端 API 策略（后 B）</div>
            <div className="text-sm font-bold text-[#141413] mt-0.5">B 端直连 + 百家赔 (3–5s) · 卡危险球延迟匹配</div>
          </div>

          <div className="bg-[#faf9f6] p-3.5 border-t-2 border-[#1b3b82] space-y-2">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">综合判断 ➔ 派单策略 ➔ 04 体育专审</div>
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <span className="text-[#57534e]">未触发</span>
                <div className="font-bold text-[#1b3b82] mt-0.5">➔ 低风险体验直放</div>
              </div>
              <div>
                <span className="text-[#57534e]">给人核查</span>
                <div className="font-bold text-[#141413] mt-0.5">➔ 优先体育专审组 (TY 20+10)</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="bg-[#faf9f6] p-3.5 space-y-1">
              <div className="font-bold text-[#1b3b82]">05 分级处置</div>
              <div className="text-[#141413] font-semibold">通过：体验放行 · 巡检</div>
              <div className="text-[#57534e]">拒绝：降水延迟放款 / 扣盈利封号</div>
            </div>
            <div className="bg-[#faf9f6] p-3.5 space-y-1 border-t-2 border-[#141413]">
              <div className="font-bold text-[#141413]">06 操盘复盘当日闭环</div>
              <div className="text-[#292524]">早盘抽水 8/10 · 每日复查误漏单</div>
              <div className="text-[#1b3b82] font-semibold">当天回写更新 01–03 策略</div>
            </div>
          </div>
        </div>

        {/* 备注说明：已上线排查工具与专审配置 */}
        <div className="border-t border-[#e5e2da] pt-2.5 shrink-0 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
            <span className="font-bold text-[#141413] tracking-tight">
              备注 · 体育专项工具集与专审配置
            </span>
            <span className="text-[#57534e]">
              体系支撑方式：跨站关联 · 实时赔率 · 信号延迟 · 专审闭环
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-2">
            {sportsSupportNotes.map((item) => (
              <div key={item.id} className="space-y-0.5 text-xs leading-[1.55]">
                <div className="font-bold text-[#141413] tabular-nums">
                  <span className="text-[#1b3b82] font-semibold mr-1.5">{item.id}</span>
                  {item.title}
                </div>
                <p className="text-[#57534e]">
                  {highlightNumbers(item.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

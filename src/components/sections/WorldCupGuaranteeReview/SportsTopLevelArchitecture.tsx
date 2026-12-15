import React, { useState } from "react";
import { ReportSectionHeader, ReportSubmoduleHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

const sportsProcessRows = [
  {
    id: "01",
    stage: "预警上标",
    before: "缺少早盘预警与跨站关联自动打标，人工群内零散报备",
    now: "早盘/滚球抽水 [[8/10]]、限额分级前置调节；赛前 [[5/3/1h]] 盯盘联动早盘预警，提款前自动前置打标",
  },
  {
    id: "02",
    stage: "C端策略",
    before: "体育异常规则未细分，缺少跨站批量排查同赛事关联下注工具，难发现关联套利",
    now: "拆分 [[13 项]]体育规则（赛前预警+赛中直抓）并上线「同局关联下注工具」：按同设备/IP/币址/手机/银行卡批量排查跨站同赛事/同玩法下注，直抓[[跨站对冲套利]]（分投大小球/刷流水，如同设备 2 秒对投 10 万）与[[关联集注]]规避限额",
  },
  {
    id: "03",
    stage: "B端API",
    before: "缺少实时百家赔比对与危险球延迟匹配工具，赔率差与信号延迟抢投难察觉",
    now: "直连 B 端策略叠加双工具校验：「优势赔率查询」每 [[3–5 秒]]刷新百家赔/平均赔/最高赔（欧赔实时比对抓打水与时差套利，如 IM 1.98 vs B体育 1.95）；「卡危险球查询」按 [[5–10 秒]]延迟窗匹配进球、罚牌、角球，识别 Betradar/Sportradar [[3–8 秒]]信号差抢投（如进球危险球占比达 [[79.06%]]）",
  },
  {
    id: "04",
    stage: "派单专审",
    before: "体育与电竞单随机分派，专才分散导致误判与返工率居高",
    now: "C+B 融合定分，考核筛选并定向派入体育专审组（[[TY 一审 20 / 二审 10 人]]）；体育与电竞单 [[100%]] 归口专审，大幅减少误判返工",
  },
  {
    id: "05",
    stage: "分级处置",
    before: "粗放通过或拒单，缺乏赔率/限额及正常用户体验分层处置",
    now: "低风险正常单体验直放并巡检赔率；疑难及套利按级触发[[降水、延迟放款]]或[[扣盈利封号]]截断",
  },
  {
    id: "06",
    stage: "操盘复盘",
    before: "操盘限额与审核脱节，误拦与漏拦发现滞后、规则迭代周期长",
    now: "每日误漏复查联动操盘调优（兼顾体验与杀率），当天将新特征写回 01–03 预警及 C/B 端策略闭环",
  },
];

const sameMatchOrders = [
  {
    groupId: "1",
    rows: [
      {
        site: "Site_A",
        account: "member_001",
        relation: "设备号",
        game: "足球",
        roundId: "5125374",
        playType: "全场大小",
        venue: "CG_A",
        orderId: "5322059000694376",
        match: "欧洲冠军联赛 皇家马德里 v 曼城",
        detail: "赔率: 1.95 ｜ 玩法: 全场大小 ｜ 下注: 大 2.5/3",
        amount: "100,000",
        pnl: "+95,000",
        pnlPositive: true,
        time: "2026-03-20 23:14:26",
      },
      {
        site: "Site_B",
        account: "member_002",
        relation: "设备号",
        game: "足球",
        roundId: "5125374",
        playType: "全场大小",
        venue: "CG_B",
        orderId: "5322059158218639",
        match: "欧洲冠军联赛 皇家马德里 v 曼城",
        detail: "赔率: 1.95 ｜ 玩法: 全场大小 ｜ 下注: 小 2.5/3",
        amount: "100,000",
        pnl: "-100,000",
        pnlPositive: false,
        time: "2026-03-20 23:14:28",
      },
    ],
  },
  {
    groupId: "2",
    rows: [
      {
        site: "Site_A",
        account: "member_001",
        relation: "设备号",
        game: "足球",
        roundId: "5127500",
        playType: "上半场让球",
        venue: "CG_A",
        orderId: "5322011127642402",
        match: "越南甲级联赛 隆安 v 平福",
        detail: "赔率: 1.85 ｜ 玩法: 上半场让球 ｜ 下注: 隆安 -0.5",
        amount: "50,000",
        pnl: "+42,500",
        pnlPositive: true,
        time: "2026-03-20 18:48:29",
      },
      {
        site: "Site_B",
        account: "member_002",
        relation: "设备号",
        game: "足球",
        roundId: "5127500",
        playType: "上半场让球",
        venue: "CG_B",
        orderId: "5322011192391445",
        match: "越南甲级联赛 隆安 v 平福",
        detail: "赔率: 1.85 ｜ 玩法: 上半场让球 ｜ 下注: 隆安 -0.5",
        amount: "50,000",
        pnl: "+42,500",
        pnlPositive: true,
        time: "2026-03-20 18:48:31",
      },
    ],
  },
];

const advantageOddsRows = [
  {
    id: "1",
    site: "Site_A",
    account: "M_00101",
    oddsType: "百家赔",
    venue: "IM",
    game: "足球",
    content: "欧洲冠军联赛: 皇家马德里 vs 曼城 | 全场大小 [2.5/3]",
    odds: "1.98",
    time: "2026-03-20 23:14:26",
  },
  {
    id: "2",
    site: "Site_B",
    account: "M_00102",
    oddsType: "百家赔",
    venue: "B体育",
    game: "足球",
    content: "欧洲冠军联赛: 皇家马德里 vs 曼城 | 全场大小 [2.5/3]",
    odds: "1.95",
    time: "2026-03-20 23:14:28",
  },
  {
    id: "3",
    site: "Site_A",
    account: "M_00201",
    oddsType: "百家赔",
    venue: "IM",
    game: "足球",
    content: "越南甲级联赛: 隆安 vs 平福 | 上半场让球 [-0.5]",
    odds: "1.85",
    time: "2026-03-20 18:48:29",
  },
];

const dangerBallRows = [
  {
    site: "Site_A",
    account: "member_999",
    type: "进球",
    totalCount: "998",
    totalAmount: "20,317,000",
    dangerCount: "789",
    ratio: "79.06%",
    isHighRisk: true,
  },
  {
    site: "Site_A",
    account: "member_888",
    type: "红牌",
    totalCount: "1,257",
    totalAmount: "12,937,100",
    dangerCount: "294",
    ratio: "23.39%",
    isHighRisk: false,
  },
  {
    site: "Site_A",
    account: "member_777",
    type: "点球",
    totalCount: "2,192",
    totalAmount: "8,302,600",
    dangerCount: "285",
    ratio: "13.00%",
    isHighRisk: false,
  },
  {
    site: "Site_A",
    account: "member_666",
    type: "危险任意球",
    totalCount: "1,543",
    totalAmount: "5,182,000",
    dangerCount: "120",
    ratio: "7.78%",
    isHighRisk: false,
  },
];

export const SportsTopLevelArchitecture: React.FC = () => {
  const [showSampleOrders, setShowSampleOrders] = useState(false);

  return (
    <div className="report-module-stack lg:min-h-[calc(100vh-84px)] lg:gap-3.5 flex flex-col justify-between">
      <div className="flex flex-col gap-3 shrink-0">
        <ReportSectionHeader
          title="5.1 体育专项：先 C 后 B 全流程重构"
          rightContent={
            <button
              type="button"
              onClick={() => setShowSampleOrders((prev) => !prev)}
              className="print:hidden bg-[#f3f1ec] hover:bg-[#e7e4dc] px-2.5 py-0.5 text-xs font-medium text-[#141413] transition-colors cursor-pointer"
            >
              {showSampleOrders ? "收起排查样例" : "排查样例 (3 组)"}
            </button>
          }
        />

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr>
                <th className="w-[15%] py-1.5!">核心流程</th>
                <th className="w-[31%] py-1.5!">原来做法</th>
                <th className="w-[54%] py-1.5!">现在机制（含已上线规则与工具）</th>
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

        <p className="text-xs text-[#57534e] tabular-nums">
          {highlightNumbers("注：体育占整体审核 40%+；C/B 策略独立拦截率[[【待补充】]]。")}
        </p>

        {showSampleOrders && (
          <div className="report-module-stack pt-2 border-t border-[#e5e2da]">
            <ReportSubmoduleHeader
              title="02 C端策略 · 样例 01 · 同局关联下注排查账单（member_001 / member_002 · 元）"
            />
            <ReportTableFrame>
              <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[1080px] tabular-nums">
                <thead>
                  <tr>
                    <th className="w-[3%]">ID</th>
                    <th className="w-[6%] pl-3!">站点</th>
                    <th className="w-[9%]">会员账号</th>
                    <th className="w-[6%]">关联</th>
                    <th className="w-[5%]">游戏</th>
                    <th className="w-[7%]">局号</th>
                    <th className="w-[8%]">玩法</th>
                    <th className="w-[5%]">场馆</th>
                    <th className="w-[11%]">订单号</th>
                    <th className="w-[17%]">下注内容</th>
                    <th className="text-right w-[7%]">金额</th>
                    <th className="text-right w-[6%]">盈亏</th>
                    <th className="text-right w-[10%]">下注时间</th>
                  </tr>
                </thead>
                <tbody>
                  {sameMatchOrders.map((group) =>
                    group.rows.map((row, rIdx) => (
                      <tr key={`${group.groupId}-${rIdx}`}>
                        {rIdx === 0 && (
                          <td
                            rowSpan={group.rows.length}
                            className="font-semibold text-[#57534e] align-middle pr-3"
                          >
                            {group.groupId}
                          </td>
                        )}
                        <td className="pl-3! text-[#292524]">{row.site}</td>
                        <td className="font-semibold text-[#141413]">{row.account}</td>
                        <td className="text-[#292524]">{row.relation}</td>
                        <td className="text-[#292524]">{row.game}</td>
                        <td className="text-[#57534e]">{row.roundId}</td>
                        <td className="text-[#141413]">{row.playType}</td>
                        <td className="text-[#292524]">{row.venue}</td>
                        <td className="text-[14px] text-[#57534e]">{row.orderId}</td>
                        <td>
                          <div className="font-semibold text-[#141413]">{row.match}</div>
                          <div className="text-[14px] text-[#57534e] mt-0.5">{row.detail}</div>
                        </td>
                        <td className="text-right font-semibold text-[#141413]">{row.amount}</td>
                        <td className={`text-right font-semibold ${row.pnlPositive ? "text-[#1b3b82]" : "text-[#57534e]"}`}>
                          {row.pnl}
                        </td>
                        <td className="text-right text-[14px] text-[#57534e] whitespace-nowrap">{row.time}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </ReportTableFrame>

            <ReportSubmoduleHeader title="03 B端API · 样例 02 · 优势赔率实时比对记录" />
            <ReportTableFrame>
              <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[820px] tabular-nums">
                <thead>
                  <tr>
                    <th className="w-[5%]">ID</th>
                    <th className="w-[8%]">站点</th>
                    <th className="w-[10%]">会员账号</th>
                    <th className="w-[9%]">赔率类型</th>
                    <th className="w-[8%]">场馆</th>
                    <th className="w-[7%]">游戏</th>
                    <th className="w-[33%]">下注内容</th>
                    <th className="text-right w-[7%]">赔率</th>
                    <th className="text-right w-[13%]">更新时间</th>
                  </tr>
                </thead>
                <tbody>
                  {advantageOddsRows.map((row) => (
                    <tr key={row.id}>
                      <td className="text-[#57534e]">{row.id}</td>
                      <td className="text-[#292524]">{row.site}</td>
                      <td className="font-semibold text-[#141413]">{row.account}</td>
                      <td className="text-[#292524]">{row.oddsType}</td>
                      <td className="font-semibold text-[#141413]">{row.venue}</td>
                      <td className="text-[#292524]">{row.game}</td>
                      <td className="text-[#141413]">{row.content}</td>
                      <td className="text-right font-semibold text-[#1b3b82]">{row.odds}</td>
                      <td className="text-right text-sm text-[#57534e] whitespace-nowrap">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ReportTableFrame>

            <ReportSubmoduleHeader title="03 B端API · 样例 03 · 卡危险球排查统计" />
            <ReportTableFrame>
              <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px] tabular-nums">
                <thead>
                  <tr>
                    <th className="w-[12%]">站点</th>
                    <th className="w-[18%]">会员账号</th>
                    <th className="w-[16%]">危险类型</th>
                    <th className="text-right w-[13%]">投注总次</th>
                    <th className="text-right w-[16%]">投注金额</th>
                    <th className="text-right w-[13%]">危险球次数</th>
                    <th className="text-right w-[12%]">占比</th>
                  </tr>
                </thead>
                <tbody>
                  {dangerBallRows.map((row) => (
                    <tr key={row.account}>
                      <td className="text-[#292524]">{row.site}</td>
                      <td className="font-semibold text-[#141413]">{row.account}</td>
                      <td className="text-[#141413] font-medium">{row.type}</td>
                      <td className="text-right text-[#292524]">{row.totalCount}</td>
                      <td className="text-right text-[#141413]">{row.totalAmount}</td>
                      <td className="text-right font-semibold text-[#141413]">{row.dangerCount}</td>
                      <td className={`text-right ${row.isHighRisk ? "font-semibold text-[#1b3b82]" : "font-medium text-[#292524]"}`}>
                        {row.ratio}{row.isHighRisk ? "（高危）" : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ReportTableFrame>
          </div>
        )}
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

      </div>
    </div>
  );
};

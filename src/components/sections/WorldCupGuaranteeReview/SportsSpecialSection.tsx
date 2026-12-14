import React, { useState } from "react";
import { ReportSubmoduleHeader, ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers, SummaryBox } from "./utils";
import { SportsTopLevelArchitecture } from "./SportsTopLevelArchitecture";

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

const sportsDetailGroups = [
  {
    categoryId: "01",
    categoryName: "派单与专审",
    archRole: "04 派单 · 05 专审",
    items: [
      {
        name: "派单与专审分工",
        meta: "定向归口",
        before: "体育与电竞单随机分派，专才分散，易误判返工",
        now: "考核筛选 + 定向派单（TY 一审 [[20]] / 二审 [[10]] 人）；体育与电竞单 [[100%]] 归口专审，减少误判返工。",
      },
    ],
  },
  {
    categoryId: "02",
    categoryName: "规则与工具集",
    archRole: "02 C端 · 03 B端 · 05 工具",
    items: [
      {
        name: "拆分 13 项体育规则",
        meta: "赛前预警 + 赛中规则",
        before: "缺少早盘预警，体育异常规则未拆分",
        now: "拆分 [[13 项]]体育规则并联动早盘预警；赛前预警 + 赛中直抓打水、危险球与同秒团伙。",
      },
      {
        name: "同局关联下注工具",
        meta: "已上线 · 跨站排查 · 02 C端",
        before: "没有跨站批量排查工具，难发现关联套利",
        now: "批量排查跨站同设备、IP、币址、手机、银行卡的同赛事/同玩法下注；直抓[[跨站对冲套利]]（分投大小球/刷流水）与[[关联集注]]规避限额。",
      },
      {
        name: "优势赔率查询工具",
        meta: "已上线 · 3–5 秒刷新 · 03 B端 API",
        before: "没有实时百家赔比对工具，难抓赔率差套利",
        now: "每 [[3–5 秒]]刷新百家赔、平均赔与最高赔（支持欧赔实时比对）；捕捉打水与利用赔率差、更新时差的无风险套利。",
      },
      {
        name: "卡危险球查询工具",
        meta: "已上线 · 按延迟差 · 03 B端实时",
        before: "没有危险球延迟匹配工具，难抓信号延迟抢投",
        now: "按设定时间差（如 [[5–10 秒]]）围绕进球、罚牌、角球批量匹配投注；识别利用现场信号与数据源（Betradar、Sportradar）[[3–8 秒]]延迟的抢投。",
      },
    ],
  },
  {
    categoryId: "03",
    categoryName: "操盘与校准",
    archRole: "01 预警 · 06 处置 · 复盘",
    items: [
      {
        name: "操盘与日常校准",
        meta: "盯盘与当天校准",
        before: "操盘限额与审核脱节，错漏发现滞后",
        now: "抽水 [[8/10]]、限额分级调整 + 每日误漏复查；赛前 [[5/3/1h]] 盯盘，错漏当天写回规则，兼顾体验与杀率。",
      },
    ],
  },
];

export const SportsSpecialSection: React.FC = () => {
  const [showSampleOrders, setShowSampleOrders] = useState(false);

  return (
    <div id="section-sports-special" className="report-subsection-stack">
      <SportsTopLevelArchitecture />

      {/* 顶层架构详细论述：统一呈现核心变化、业务收效与已上线工具集 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="顶层架构细则：核心变化、业务收效与已上线工具"
          rightContent={
            <button
              type="button"
              onClick={() => setShowSampleOrders((prev) => !prev)}
              className="print:hidden bg-[#f3f1ec] hover:bg-[#e7e4dc] px-3 py-1 text-[13px] font-medium text-[#141413] transition-colors cursor-pointer"
            >
              {showSampleOrders ? "收起排查样例" : "展开排查样例 (3 组)"}
            </button>
          }
        />

        <SummaryBox
          lead="围绕「[[专精派单 + C/B 端直连工具 + 操盘当日校准]]」重塑体育审单链路：体育与电竞单 [[100%]] 归口专审，3–5 秒实时比对百家赔并按延迟窗口批量抓捕危险球抢投。"
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr>
                <th className="w-[15%]">环节</th>
                <th className="w-[19%] pl-3.5!">项目 / 工具</th>
                <th className="w-[24%]">原来（问题 / 缺失）</th>
                <th className="w-[42%]">现在（解决方式与效果）</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {sportsDetailGroups.map((group, groupIdx) => (
                <React.Fragment key={group.categoryId}>
                  {group.items.map((item, itemIdx) => (
                    <tr
                      key={`${group.categoryId}-${item.name}`}
                      className={groupIdx % 2 === 1 ? "bg-[#f3f1ec]/45" : ""}
                    >
                      {itemIdx === 0 && (
                        <td
                          rowSpan={group.items.length}
                          className="align-middle pr-4"
                        >
                          <div className="text-[15px] font-bold text-[#141413] whitespace-nowrap">
                            <span className="text-[#78716c] font-medium text-xs mr-1.5">
                              {group.categoryId}
                            </span>
                            {group.categoryName}
                          </div>
                          <div className="text-[12.5px] font-medium text-[#1b3b82] mt-0.5 whitespace-nowrap">
                            {group.archRole}
                          </div>
                        </td>
                      )}

                      <td className="align-top pl-3.5!">
                        <div className="font-semibold text-[#141413]">
                          {item.name}
                        </div>
                        <div className="text-[12.5px] text-[#57534e] mt-0.5">
                          {item.meta}
                        </div>
                      </td>

                      <td className="align-top text-[#57534e] leading-relaxed">
                        {item.before}
                      </td>

                      <td className="align-top text-[#141413] leading-relaxed">
                        {highlightNumbers(item.now)}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>

        {/* 可展开的 3 组排查账单样例 */}
        <div className={showSampleOrders ? "report-module-stack pt-4" : "hidden print:block report-module-stack pt-4"}>
          <ReportSubmoduleHeader
            title="样例 01 · 同局关联下注排查账单（member_001 / member_002）"
            rightContent={<span>单位：元</span>}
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

          <ReportSubmoduleHeader title="样例 02 · 优势赔率实时比对记录" />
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

          <ReportSubmoduleHeader title="样例 03 · 卡危险球排查统计" />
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
      </div>
    </div>
  );
};

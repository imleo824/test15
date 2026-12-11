import React, { useState } from "react";
import { ReportSubmoduleHeader, ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { SportsTopLevelArchitecture } from "./SportsTopLevelArchitecture";

const interceptionRules = [
  { id: "01", name: "单注高盈利", desc: "针对单笔注单超额盈利进行实时预警。" },
  { id: "02", name: "提前结算高盈利", desc: "监控提前结算功能下的异常盈利行为。" },
  { id: "03", name: "短时间连续高盈利", desc: "识别短时间内连续获利的高风险模式。" },
  { id: "04", name: "注单量及覆盖时长", desc: "分析注单密度与覆盖时长，识别机器行为。" },
  { id: "05", name: "取消注单高占比", desc: "监控取消注单比例，防范异常波动。" },
  { id: "06", name: "同赛事同秒多人投注", desc: "识别团伙化同秒投注行为。" },
  { id: "07", name: "野鸡赛事异常", desc: "针对非主流赛事的异常投注进行拦截。" },
  { id: "08", name: "场馆游戏异常盈利", desc: "监控场馆内游戏的非正常盈利曲线。" },
  { id: "09", name: "进球点", desc: "精准识别利用延迟差在进球瞬间的投注。" },
  { id: "10", name: "早盘出货", desc: "分析早盘注单分布，拦截集中出货风险。" },
  { id: "11", name: "滚球出货", desc: "实时监控滚球高频注单，识别异常行为。" },
  { id: "12", name: "足球打水", desc: "监控足球赔率差，识别打水套利行为。" },
  { id: "13", name: "篮球打水", desc: "监控篮球赔率差，识别打水套利行为。" },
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

const sportsToolItems = [
  {
    id: "01",
    name: "同局关联下注工具",
    mode: "跨站排查",
    capability:
      "批量查询跨站点设备、IP、虚拟币、手机号、银行卡关联用户在同赛事/同玩法下注记录。",
    scenario:
      "[[跨站对冲套利]]（关联号分投大/小球套红利或流水）与[[多账号关联集注]]规避限额。",
  },
  {
    id: "02",
    name: "优势赔率查询工具",
    mode: "3–5 秒刷新",
    capability:
      "每 [[3-5 秒]]实时刷新全系统百家赔、平均赔与最高赔（支持十进制欧赔实时比对）。",
    scenario:
      "提前捕捉打水机会，识别职业玩家利用不同平台间赔率差与更新时差的无风险套利。",
  },
  {
    id: "03",
    name: "卡危险球查询工具",
    mode: "按延迟差",
    capability:
      "支持设定时间差（如 [[5-10 秒]]），按进球、罚牌、角球事件批量统计匹配投注记录。",
    scenario:
      "识别利用现场信号与数据源（Betradar、Sportradar）[[3-8 秒]]传输延迟抢投行为。",
  },
];

const sportsDeltaRows = [
  {
    id: "01",
    dimension: "派单与专审分工",
    before: "体育与电竞单随机分派，懂体育人手分散",
    upgrade: "考核筛选 + 定向派单（TY 一审 20 人 / 二审 10 人）",
    outcome: "体育与电竞单 100% 由专业小组把关，减少误判与返工。",
  },
  {
    id: "02",
    dimension: "工具与拦截规则",
    before: "缺早盘预警，缺跨站/赔差/危险球专用排查工具",
    upgrade: "上线 3 项专属查询工具 + 13 项异常规则拆分上线",
    outcome: "赛前预警 + 赛中实时抓打水、危险球与同秒团伙，堵住三大失血口。",
  },
  {
    id: "03",
    dimension: "操盘与日常校准",
    before: "操盘限额与审核脱节，异常调盘与错漏发现滞后",
    upgrade: "早盘滚球抽水 8/10、限额分级联动 + 每日误漏复查",
    outcome: "赛前 5/3/1h 盯盘，误拦漏拦当天反哺规则迭代，兼顾体验与杀率。",
  },
];

export const SportsSpecialSection: React.FC = () => {
  const [showAllRules, setShowAllRules] = useState(false);
  const [showSampleOrders, setShowSampleOrders] = useState(false);

  return (
    <div id="section-sports-special" className="report-subsection-stack">
      <SportsTopLevelArchitecture />

      {/* 改变与收效对照表 */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader title="体育专项核心变化与业务收效" />
        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr>
                <th className="w-[18%]">改变维度</th>
                <th className="w-[24%]">原来做法</th>
                <th className="w-[27%]">升级举措</th>
                <th className="w-[31%]">业务结果</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2da] tabular-nums">
              {sportsDeltaRows.map((row) => (
                <tr key={row.id}>
                  <td className="font-semibold text-[#141413]">
                    <span className="text-[#1b3b82] mr-1.5">{row.id}</span>
                    {row.dimension}
                  </td>
                  <td className="text-[#57534e]">{row.before}</td>
                  <td className="font-semibold text-[#1b3b82]">{row.upgrade}</td>
                  <td className="text-[#141413]">{row.outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 5.1.1 关键举措与规则落地 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="5.1.1 关键落地举措与拦截规则"
          rightContent={
            <button
              type="button"
              onClick={() => setShowAllRules((prev) => !prev)}
              className="print:hidden border border-[#cfcbc2] bg-transparent px-2.5 py-1 text-sm font-medium text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
            >
              {showAllRules ? "收起 13 项规则" : "展开 13 项规则"}
            </button>
          }
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr>
                <th className="py-3.5 px-4 w-[18%]">核心环节</th>
                <th className="py-3.5 px-4 w-[24%]">解决什么问题</th>
                <th className="py-3.5 px-4 w-[58%]">具体做法与标准</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2da] text-sm sm:text-base text-[#292524] leading-relaxed tabular-nums">
              <tr>
                <td className="py-4 px-4 align-top font-semibold text-[#141413]">
                  <span className="text-[#1b3b82] mr-1.5">01</span>操盘监控
                </td>
                <td className="py-4 px-4 align-top text-[#292524]">
                  动态平衡货量与价格合理性，保住正常赔率体验并提升杀率。
                </td>
                <td className="py-4 px-4 align-top space-y-2.5">
                  <div>
                    <strong className="text-[#141413] font-semibold">让球大小（杀率约 1.x%）：</strong>
                    {highlightNumbers(
                      "早盘滚球抽水暂定 [[8/10]]；单场出涨额度参照欧洲杯峰值（2,000 万）2 倍暂定 [[4,000 万]]极限值；初早期单注限额 20 万、中后期提至 [[30 万+]]，强弱队对标 IM 上浮 1.1 至 1.2 倍，异常及时反馈 C 端风控。"
                    )}
                  </div>
                  <div>
                    <strong className="text-[#141413] font-semibold">高赔引导与平均赔率：</strong>
                    {highlightNumbers("波胆串关等高赔玩法用[[活动和红利]]引导提升收益；要求 B 端提供主要盘口平均赔率，防范恶意调盘造成水钱流失。")}
                  </div>
                </td>
              </tr>

              <tr>
                <td className="py-4 px-4 align-top font-semibold text-[#141413]">
                  <span className="text-[#1b3b82] mr-1.5">02</span>早盘监控
                </td>
                <td className="py-4 px-4 align-top text-[#292524]">
                  盯紧赛前早盘波动，提前识别初盘异常与风险敞口。
                </td>
                <td className="py-4 px-4 align-top space-y-1.5">
                  <div>
                    <strong className="text-[#1b3b82] mr-1.5">01.</strong>
                    {highlightNumbers("紧盯赛前 [[5 小时、3 小时、1 小时]]全玩法注单量、投注额、客损及盈利率。")}
                  </div>
                  <div>
                    <strong className="text-[#1b3b82] mr-1.5">02.</strong>
                    跟踪流水出涨与平均赔率偏离，发现恶意调盘立即向 B 端预警修正。
                  </div>
                </td>
              </tr>

              <tr>
                <td className="py-4 px-4 align-top font-semibold text-[#141413]">
                  <span className="text-[#1b3b82] mr-1.5">03</span>体育拦截规则
                </td>
                <td className="py-4 px-4 align-top text-[#292524]">
                  独立拆分体育预警通道，全面覆盖 13 类体育套利与异常场景。
                </td>
                <td className="py-4 px-4 align-top">
                  {highlightNumbers("[[13 项体育异常拦截规则已全部上线]]，独立拆分防止被常规预警淹没，覆盖高盈利、注单密度、同秒团伙、野鸡赛事、危险球及打水（可点击右上角展开清单）。")}
                </td>
              </tr>

              <tr>
                <td className="py-4 px-4 align-top font-semibold text-[#141413]">
                  <span className="text-[#1b3b82] mr-1.5">04</span>每日复查纠偏
                </td>
                <td className="py-4 px-4 align-top text-[#292524]">
                  用每日实盘表现校准规则阈值，避免长期误拦或漏拦。
                </td>
                <td className="py-4 px-4 align-top">
                  每日核对流程、参数与体育杀率达标情况；挑出误拦、漏拦典型单查明根因，当天补进规则。
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>

        <div className={showAllRules ? "report-module-stack" : "hidden print:block report-module-stack"}>
          <ReportSubmoduleHeader
            title="体育预警与拦截 13 项规则清单"
            rightContent={<span className="font-medium text-[#1b3b82]">13 项已全部上线</span>}
          />

          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px] tabular-nums">
              <thead>
                <tr>
                  <th className="py-3 px-3.5 w-[10%] text-center">序号</th>
                  <th className="py-3 px-3.5 w-[28%]">规则名称</th>
                  <th className="py-3 px-3.5 w-[62%]">规则说明</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e2da]">
                {interceptionRules.map((rule) => (
                  <tr key={rule.id}>
                    <td className="text-center font-semibold text-[#1b3b82]">{rule.id}</td>
                    <td className="font-semibold text-[#141413]">{rule.name}</td>
                    <td className="text-[#292524]">{rule.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ReportTableFrame>
        </div>
      </div>

      {/* 5.1.2 体育审核工具集（非对称 3 行技术规范排表） */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="5.1.2 体育审核工具集（已上线）"
          rightContent={
            <button
              type="button"
              onClick={() => setShowSampleOrders((prev) => !prev)}
              className="print:hidden border border-[#cfcbc2] bg-transparent px-2.5 py-1 text-sm font-medium text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
            >
              {showSampleOrders ? "收起样例" : "展开样例 (3 组)"}
            </button>
          }
        />

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#e5e2da]">
          {sportsToolItems.map((tool) => (
            <div
              key={tool.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-y-2 lg:gap-x-8 py-4 items-baseline"
            >
              <div className="lg:col-span-3 space-y-0.5">
                <div className="text-base sm:text-[17px] font-semibold text-[#141413] tabular-nums">
                  <span className="text-[#1b3b82] mr-2">{tool.id}</span>
                  {tool.name}
                </div>
                <div className="text-sm font-medium text-[#1b3b82]">{tool.mode}</div>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-[#292524] leading-relaxed">
                {highlightNumbers(tool.capability)}
              </p>
              <div className="lg:col-span-4 text-sm text-[#57534e] leading-relaxed">
                <span className="font-semibold text-[#141413]">套利识别：</span>
                {highlightNumbers(tool.scenario)}
              </div>
            </div>
          ))}
        </div>

        {/* 可展开的 3 组排查账单样例 */}
        <div className={showSampleOrders ? "report-module-stack" : "hidden print:block report-module-stack"}>
          <ReportSubmoduleHeader
            title="样例 01 · 同局关联下注排查账单（member_001 / member_002）"
            rightContent={<span>单位：元</span>}
          />
          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[1080px] tabular-nums">
              <thead>
                <tr>
                  <th className="text-center w-[4%]">ID</th>
                  <th className="w-[7%]">站点</th>
                  <th className="w-[10%]">会员账号</th>
                  <th className="w-[7%]">关联</th>
                  <th className="w-[6%]">游戏</th>
                  <th className="w-[8%]">局号</th>
                  <th className="w-[9%]">玩法</th>
                  <th className="w-[6%]">场馆</th>
                  <th className="w-[12%]">订单号</th>
                  <th className="w-[21%]">下注内容</th>
                  <th className="text-right w-[8%]">金额</th>
                  <th className="text-right w-[8%]">盈亏</th>
                  <th className="text-right w-[12%]">下注时间</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e2da]">
                {sameMatchOrders.map((group) =>
                  group.rows.map((row, rIdx) => (
                    <tr key={`${group.groupId}-${rIdx}`}>
                      {rIdx === 0 && (
                        <td
                          rowSpan={group.rows.length}
                          className="text-center font-semibold text-[#57534e] align-middle border-r border-[#e5e2da]"
                        >
                          {group.groupId}
                        </td>
                      )}
                      <td className="text-[#292524]">{row.site}</td>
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
                  <th className="text-center w-[5%]">ID</th>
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
              <tbody className="divide-y divide-[#e5e2da]">
                {advantageOddsRows.map((row) => (
                  <tr key={row.id}>
                    <td className="text-center text-[#57534e]">{row.id}</td>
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
              <tbody className="divide-y divide-[#e5e2da]">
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

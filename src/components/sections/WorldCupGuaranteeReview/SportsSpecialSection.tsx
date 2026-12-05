import React, { useState } from "react";
import { ReportSubmoduleHeader, ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";
import { SummaryBox, highlightNumbers } from "./utils";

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

export const SportsSpecialSection: React.FC = () => {
  const [showAllRules, setShowAllRules] = useState(false);
  const [showSampleOrders, setShowSampleOrders] = useState(false);

  return (
    <div id="section-sports-special" className="report-subsection-stack">
      {/* 5.1 体育导语 */}
      <SummaryBox
        variant="module"
        lead={highlightNumbers(
          "体育审核聚焦[[操盘监控、早盘监控、体育工具、体育拦截、人工拦截、复盘迭代]] 6 个环节系统升级，并组建 TY 一审 20 人 / 二审 10 人专项小组。"
        )}
      >
        {highlightNumbers(
          "客观看，具备体育专业知识的审核人员较少，且派单逻辑仍为智能派单，有限的专业人员未能充分利用；但体育长期是利用技术手段套利的重灾区（如自动化套利及机器下注），需通过系统工具与专项分派同步强化。"
        )}
      </SummaryBox>

      {/* 5.1.1 六环节升级方案 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="5.1.1 体育审核六环节升级"
          rightContent={
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-slate-600">
                操盘 · 早盘 · 工具 · 拦截 · 人工 · 复盘
              </span>
              <button
                type="button"
                onClick={() => setShowAllRules((prev) => !prev)}
                className="print:hidden border border-slate-300 bg-white px-2.5 py-1 text-sm font-medium text-slate-800 hover:border-slate-500 hover:text-slate-950 transition-colors cursor-pointer"
              >
                {showAllRules ? "收起 13 项拦截规则" : "展开 13 项拦截规则清单"}
              </button>
            </div>
          }
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
                <th className="py-3.5 px-4 w-[18%]">升级环节</th>
                <th className="py-3.5 px-4 w-[10%] text-center">调整类型</th>
                <th className="py-3.5 px-4 w-[24%]">目标定位</th>
                <th className="py-3.5 px-4 w-[48%]">核心策略与执行标准</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-sm sm:text-base text-slate-700 leading-relaxed tabular-nums">
              {/* 01 操盘监控 */}
              <tr>
                <td className="py-4 px-4 align-top font-semibold text-slate-950">
                  <span className="text-[#1e40af] mr-1.5">01</span>操盘监控
                </td>
                <td className="py-4 px-4 align-top text-center font-medium text-slate-700">
                  增加
                </td>
                <td className="py-4 px-4 align-top text-slate-700">
                  深入介入操盘逻辑，动态调控货量平衡与价格合理性，在保障正常客户赔率体验的同时提升杀率。
                </td>
                <td className="py-4 px-4 align-top space-y-2.5">
                  <div>
                    <strong className="text-slate-950 font-semibold">01. 让球大小等基础玩法（杀率约 1.x%）：</strong>
                    {highlightNumbers(
                      "早盘滚球抽水暂定 [[8/10]]；单场出涨额度参照欧洲杯峰值（2,000 万）的 2 倍暂定 [[4,000 万]]极限值；赛事初早期（第 1/2 轮）单注限额 20 万，中后期（第 3 轮及以后）提升至 [[30 万+]]，强弱队对阵对标 IM 上浮 1.1 至 1.2 倍，异常情况及时反馈 C 端风控。"
                    )}
                  </div>
                  <div>
                    <strong className="text-slate-950 font-semibold">02. 波胆串关等高赔玩法：</strong>
                    {highlightNumbers("该类玩法杀率较高，建议提供针对性[[活动与红利引导]]，扩大确定性收益。")}
                  </div>
                  <div>
                    <strong className="text-slate-950 font-semibold">03. 操盘策略监控分析：</strong>
                    推进百家赔数据完整度，监控优质玩家赔率节点与高峰流水走向；要求 B 端提供主要盘口【平均赔率】，防范恶意调盘导致水钱流失。
                  </div>
                </td>
              </tr>

              {/* 02 早盘监控 */}
              <tr>
                <td className="py-4 px-4 align-top font-semibold text-slate-950">
                  <span className="text-[#1e40af] mr-1.5">02</span>早盘监控
                </td>
                <td className="py-4 px-4 align-top text-center font-medium text-slate-700">
                  强化
                </td>
                <td className="py-4 px-4 align-top text-slate-700">
                  建立早盘监控机制，识别初盘风险，实现前置预警。
                </td>
                <td className="py-4 px-4 align-top space-y-1.5">
                  <div>
                    <strong className="text-[#1e40af] mr-1.5">01.</strong>
                    {highlightNumbers("实时监控赛前 [[5 小时、3 小时、1 小时]]关键数据，涵盖全玩法、注单量、投注额、客损及盈利率。")}
                  </div>
                  <div>
                    <strong className="text-[#1e40af] mr-1.5">02.</strong>
                    严密监控流水出涨趋势，评估平台可承担风险敞口并制定应对措施；持续跟踪平均赔率，发现恶意调盘立即向 B 端预警修正。
                  </div>
                </td>
              </tr>

              {/* 03 体育工具 */}
              <tr>
                <td className="py-4 px-4 align-top font-semibold text-slate-950">
                  <span className="text-[#1e40af] mr-1.5">03</span>体育工具
                </td>
                <td className="py-4 px-4 align-top text-center font-medium text-slate-700">
                  增加
                </td>
                <td className="py-4 px-4 align-top text-slate-700">
                  建设体育审核工具集，通过关联排查与异常识别，精准发现套利行为（均已上线）。
                </td>
                <td className="py-4 px-4 align-top space-y-1.5">
                  <div>
                    <strong className="text-slate-950 font-semibold">01. 同局关联下注监控：</strong>
                    批量查询跨站点设备、IP、虚拟币、手机号、银行卡关联用户在同赛事/同玩法下注。
                  </div>
                  <div>
                    <strong className="text-slate-950 font-semibold">02. 优势赔率下注监控：</strong>
                    监控职业打水客利用 365、188、IM、平博等平台赔率更新时间差套利。
                  </div>
                  <div>
                    <strong className="text-slate-950 font-semibold">03. 卡危险球下注监控：</strong>
                    覆盖进球类、罚牌类、角球类事件，按设定时间差一键查询套利客户。
                  </div>
                  <div>
                    <strong className="text-slate-950 font-semibold">04. 体育系统预警拆分：</strong>
                    独立拆分 13 项体育异常预警，防止被其他预警信息覆盖干扰。
                  </div>
                </td>
              </tr>

              {/* 04 体育拦截 */}
              <tr>
                <td className="py-4 px-4 align-top font-semibold text-slate-950">
                  <span className="text-[#1e40af] mr-1.5">04</span>体育拦截
                </td>
                <td className="py-4 px-4 align-top text-center font-medium text-slate-700">
                  增加
                </td>
                <td className="py-4 px-4 align-top text-slate-700">
                  构建多层级拦截规则，覆盖 13 类典型体育套利场景。
                </td>
                <td className="py-4 px-4 align-top">
                  {highlightNumbers("[[13 项体育异常拦截规则已全部上线]]，涵盖高盈利、注单密度、同秒团伙、野鸡赛事、危险球及打水等核心场景（可点击右上角展开规则清单）。")}
                </td>
              </tr>

              {/* 05 人工拦截 */}
              <tr>
                <td className="py-4 px-4 align-top font-semibold text-slate-950">
                  <span className="text-[#1e40af] mr-1.5">05</span>人工拦截
                </td>
                <td className="py-4 px-4 align-top text-center font-medium text-slate-700">
                  增加
                </td>
                <td className="py-4 px-4 align-top text-slate-700">
                  升级派单逻辑，实现体育专业人才与体育提款订单匹配，开展全员培训筛选。
                </td>
                <td className="py-4 px-4 align-top space-y-1.5">
                  <div>
                    <strong className="text-slate-950 font-semibold">派单调整：</strong>
                    体育与电竞订单由「随机分配」调整为「<strong className="text-[#1e40af]">体育小组专项审核</strong>」。
                  </div>
                  <div>
                    <strong className="text-slate-950 font-semibold">世界杯前人力目标配置：</strong>
                    {highlightNumbers("全员培训考核后纳入专项角色，配置 [[TY 一审 20 人]]、[[TY 二审 10 人]]。")}
                  </div>
                </td>
              </tr>

              {/* 06 复盘迭代 */}
              <tr>
                <td className="py-4 px-4 align-top font-semibold text-slate-950">
                  <span className="text-[#1e40af] mr-1.5">06</span>复盘迭代
                </td>
                <td className="py-4 px-4 align-top text-center font-medium text-slate-700">
                  强化
                </td>
                <td className="py-4 px-4 align-top text-slate-700">
                  建立日常复盘机制，通过案例回溯驱动策略和参数优化。
                </td>
                <td className="py-4 px-4 align-top space-y-1.5">
                  <div>
                    <strong className="text-slate-950 font-semibold">01. 每日数据：</strong>
                    每日复盘流程、策略、参数及体育杀率，及时修正偏差确保杀率达标。
                  </div>
                  <div>
                    <strong className="text-slate-950 font-semibold">02. 质量复盘：</strong>
                    针对误报与漏报典型案例回溯分析，反向迭代优化规则。
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>

        <div className={showAllRules ? "report-module-stack" : "hidden print:block report-module-stack"}>
          <ReportSubmoduleHeader
            title="体育预警与拦截 13 项规则清单"
            rightContent={<span className="font-medium text-[#1e40af]">13 项已全部上线</span>}
          />

          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px] tabular-nums">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold">
                  <th className="py-3 px-3.5 w-[8%] text-center">序号</th>
                  <th className="py-3 px-3.5 w-[24%]">规则名称</th>
                  <th className="py-3 px-3.5 w-[12%] text-center">上线状态</th>
                  <th className="py-3 px-3.5 w-[56%]">防控规则说明</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {interceptionRules.map((rule) => (
                  <tr key={rule.id}>
                    <td className="text-center font-semibold text-[#1e40af]">{rule.id}</td>
                    <td className="font-semibold text-slate-950">{rule.name}</td>
                    <td className="text-center font-semibold text-[#1e40af]">已上线</td>
                    <td className="text-slate-700">{rule.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ReportTableFrame>
        </div>
      </div>

      {/* 5.1.2 体育工具详解（统一三线表替代 3 层嵌套 SummaryBox） */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="5.1.2 体育审核工具集"
          rightContent={
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-slate-600">
                3 项专属工具均已上线
              </span>
              <button
                type="button"
                onClick={() => setShowSampleOrders((prev) => !prev)}
                className="print:hidden border border-slate-300 bg-white px-2.5 py-1 text-sm font-medium text-slate-800 hover:border-slate-500 hover:text-slate-950 transition-colors cursor-pointer"
              >
                {showSampleOrders ? "收起排查账单样例" : "展开排查账单样例 (3 组)"}
              </button>
            </div>
          }
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
                <th className="py-3 px-3.5 w-[22%]">工具名称</th>
                <th className="py-3 px-3.5 w-[12%] text-center">状态 / 时效</th>
                <th className="py-3 px-3.5 w-[33%]">核心排查能力</th>
                <th className="py-3 px-3.5 w-[33%]">典型套利识别场景</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-sm sm:text-base tabular-nums">
              <tr>
                <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                  <span className="text-[#1e40af] mr-1.5">01</span>同局关联下注工具
                </td>
                <td className="py-3.5 px-3.5 text-center font-semibold text-[#1e40af] align-top">
                  已上线 · 跨站
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  批量查询跨站点设备、IP、虚拟币、手机号、银行卡关联用户在同赛事/同玩法下注记录。
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  {highlightNumbers("[[跨站对冲套利]]（关联号分投大/小球套红利或流水）与[[多账号关联集注]]规避限额。")}
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                  <span className="text-[#1e40af] mr-1.5">02</span>优势赔率查询工具
                </td>
                <td className="py-3.5 px-3.5 text-center font-semibold text-[#1e40af] align-top">
                  已上线 · 3-5秒
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  {highlightNumbers("每 [[3-5 秒]]实时刷新全系统百家赔、平均赔与最高赔（支持十进制欧赔实时比对）。")}
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  提前捕捉打水机会，识别职业玩家利用不同平台间赔率差与更新时差的无风险套利。
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                  <span className="text-[#1e40af] mr-1.5">03</span>卡危险球查询工具
                </td>
                <td className="py-3.5 px-3.5 text-center font-semibold text-[#1e40af] align-top">
                  已上线 · 延迟差
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  {highlightNumbers("支持设定时间差（如 [[5-10 秒]]），按进球、罚牌、角球事件批量统计匹配投注记录。")}
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  {highlightNumbers("识别利用现场信号与数据源（Betradar、Sportradar）[[3-8 秒]]传输延迟抢投行为。")}
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>

        {/* 可展开的 3 组排查账单样例 */}
        <div className={showSampleOrders ? "report-module-stack" : "hidden print:block report-module-stack"}>
          <ReportSubmoduleHeader
            title="样例 01 · 同局关联下注排查账单（member_001 / member_002）"
            rightContent={<span>单位：元</span>}
          />
          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[1080px] tabular-nums">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-300 text-slate-900 font-semibold">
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
              <tbody className="divide-y divide-slate-200 bg-white">
                {sameMatchOrders.map((group) =>
                  group.rows.map((row, rIdx) => (
                    <tr key={`${group.groupId}-${rIdx}`}>
                      {rIdx === 0 && (
                        <td
                          rowSpan={group.rows.length}
                          className="text-center font-semibold text-slate-700 bg-slate-50/70 align-middle border-r border-slate-200"
                        >
                          {group.groupId}
                        </td>
                      )}
                      <td className="text-slate-700">{row.site}</td>
                      <td className="font-semibold text-slate-950">{row.account}</td>
                      <td className="text-slate-700">{row.relation}</td>
                      <td className="text-slate-700">{row.game}</td>
                      <td className="text-slate-600">{row.roundId}</td>
                      <td className="text-slate-800">{row.playType}</td>
                      <td className="text-slate-700">{row.venue}</td>
                      <td className="text-[14px] text-slate-600">{row.orderId}</td>
                      <td>
                        <div className="font-semibold text-slate-950">{row.match}</div>
                        <div className="text-[14px] text-slate-600 mt-0.5">{row.detail}</div>
                      </td>
                      <td className="text-right font-semibold text-slate-900">{row.amount}</td>
                      <td className={`text-right font-semibold ${row.pnlPositive ? "text-[#1e40af]" : "text-slate-600"}`}>
                        {row.pnl}
                      </td>
                      <td className="text-right text-[14px] text-slate-600 whitespace-nowrap">{row.time}</td>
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
                <tr className="bg-slate-50 border-b border-slate-300 text-slate-900 font-semibold">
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
              <tbody className="divide-y divide-slate-200 bg-white">
                {advantageOddsRows.map((row) => (
                  <tr key={row.id}>
                    <td className="text-center text-slate-600">{row.id}</td>
                    <td className="text-slate-700">{row.site}</td>
                    <td className="font-semibold text-slate-950">{row.account}</td>
                    <td className="text-slate-700">{row.oddsType}</td>
                    <td className="font-semibold text-slate-900">{row.venue}</td>
                    <td className="text-slate-700">{row.game}</td>
                    <td className="text-slate-900">{row.content}</td>
                    <td className="text-right font-semibold text-[#1e40af]">{row.odds}</td>
                    <td className="text-right text-sm text-slate-600 whitespace-nowrap">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ReportTableFrame>

          <ReportSubmoduleHeader title="样例 03 · 卡危险球排查统计" />
          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px] tabular-nums">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-300 text-slate-900 font-semibold">
                  <th className="w-[12%]">站点</th>
                  <th className="w-[18%]">会员账号</th>
                  <th className="w-[16%]">危险类型</th>
                  <th className="text-right w-[13%]">投注总次</th>
                  <th className="text-right w-[16%]">投注金额</th>
                  <th className="text-right w-[13%]">危险球次数</th>
                  <th className="text-right w-[12%]">占比</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {dangerBallRows.map((row) => (
                  <tr key={row.account} className={row.isHighRisk ? "bg-slate-50/80" : ""}>
                    <td className="text-slate-700">{row.site}</td>
                    <td className="font-semibold text-slate-950">{row.account}</td>
                    <td className="text-slate-900 font-medium">{row.type}</td>
                    <td className="text-right text-slate-700">{row.totalCount}</td>
                    <td className="text-right text-slate-900">{row.totalAmount}</td>
                    <td className="text-right font-semibold text-slate-900">{row.dangerCount}</td>
                    <td className={`text-right ${row.isHighRisk ? "font-bold text-[#1e40af]" : "font-medium text-slate-800"}`}>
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

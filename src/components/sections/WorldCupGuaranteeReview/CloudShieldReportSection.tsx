import React from "react";
import { AlertTriangle, Search } from "lucide-react";

const winLossRows = [
  {
    group: "游戏输赢金额",
    rowSpan: 1,
    metric: "总游戏输赢金额",
    d7: "-968.50",
    d14: "1,268.20",
    d30: "-2,136.80",
    all: "3,286.60",
    tone: ["neg", "pos", "neg", "pos"] as const,
    isSummary: false,
  },
  {
    group: "整体输赢金额",
    rowSpan: 4,
    metric: "提款总金额",
    d7: "3,860.20",
    d14: "6,652.75",
    d30: "18,525.00",
    all: "46,414.25",
    tone: ["base", "base", "base", "base"] as const,
    isSummary: false,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "钱包剩余总金额",
    d7: "860.35",
    d14: "860.35",
    d30: "860.35",
    all: "860.35",
    tone: ["base", "base", "base", "base"] as const,
    isSummary: false,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "存款总金额",
    d7: "4,300.00",
    d14: "7,800.00",
    d30: "18,200.00",
    all: "48,600.00",
    tone: ["base", "base", "base", "base"] as const,
    isSummary: false,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "整体输赢金额",
    d7: "420.55",
    d14: "-286.90",
    d30: "1,185.35",
    all: "-1,325.40",
    tone: ["pos", "neg", "pos", "neg"] as const,
    isSummary: true,
  },
];

const relationRows = [
  { type: "设备号关联", disabled: 2, highRisk: 3, lowVip: 8 },
  { type: "银行卡号关联", disabled: 1, highRisk: 2, lowVip: 4 },
  { type: "手机号关联", disabled: 0, highRisk: 0, lowVip: 1 },
  { type: "真实姓名关联", disabled: 1, highRisk: 2, lowVip: 5 },
  { type: "虚拟币地址关联", disabled: 0, highRisk: 1, lowVip: 2 },
  { type: "IP地址关联", disabled: 3, highRisk: 5, lowVip: 16 },
];

const bonusRows = [
  {
    group: "红利占比存款",
    rowSpan: 3,
    metric: "总红利金额",
    d7: "1,380.00",
    d14: "2,640.00",
    d30: "4,760.00",
    all: "11,580.00",
    isRatio: false,
    tone: "base" as const,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "总存款金额",
    d7: "4,300.00",
    d14: "7,800.00",
    d30: "18,200.00",
    all: "48,600.00",
    isRatio: false,
    tone: "base" as const,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "红利占比存款",
    d7: "32.09%",
    d14: "33.85%",
    d30: "26.15%",
    all: "23.83%",
    isRatio: true,
    tone: "blue" as const,
  },
  {
    group: "红利占比盈利",
    rowSpan: 3,
    metric: "总红利金额",
    d7: "1,380.00",
    d14: "2,640.00",
    d30: "4,760.00",
    all: "11,580.00",
    isRatio: false,
    tone: "base" as const,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "|投注输赢金额|",
    d7: "968.50",
    d14: "1,268.20",
    d30: "2,136.80",
    all: "3,286.60",
    isRatio: false,
    tone: "base" as const,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "红利占比盈利",
    d7: "58.76%",
    d14: "67.55%",
    d30: "69.02%",
    all: "77.89%",
    isRatio: true,
    tone: "red" as const,
  },
  {
    group: "红利返水占比存款",
    rowSpan: 4,
    metric: "总红利金额",
    d7: "1,380.00",
    d14: "2,640.00",
    d30: "4,760.00",
    all: "11,580.00",
    isRatio: false,
    tone: "base" as const,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "总返水金额",
    d7: "325.80",
    d14: "612.60",
    d30: "1,284.50",
    all: "3,468.20",
    isRatio: false,
    tone: "base" as const,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "总存款金额",
    d7: "4,300.00",
    d14: "7,800.00",
    d30: "18,200.00",
    all: "48,600.00",
    isRatio: false,
    tone: "base" as const,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "红利返水占比存款",
    d7: "39.67%",
    d14: "41.70%",
    d30: "33.21%",
    all: "30.96%",
    isRatio: true,
    tone: "blue" as const,
  },
  {
    group: "红利返水占比盈利",
    rowSpan: 4,
    metric: "总红利金额",
    d7: "1,380.00",
    d14: "2,640.00",
    d30: "4,760.00",
    all: "11,580.00",
    isRatio: false,
    tone: "base" as const,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "总返水金额",
    d7: "325.80",
    d14: "612.60",
    d30: "1,284.50",
    all: "3,468.20",
    isRatio: false,
    tone: "base" as const,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "|投注输赢金额|",
    d7: "968.50",
    d14: "1,268.20",
    d30: "2,136.80",
    all: "3,286.60",
    isRatio: false,
    tone: "base" as const,
  },
  {
    group: "",
    rowSpan: 0,
    metric: "红利返水占比盈利",
    d7: "63.78%",
    d14: "71.95%",
    d30: "73.88%",
    all: "82.07%",
    isRatio: true,
    tone: "red" as const,
  },
];

const riskTags = [
  { name: "系统预警", time: "2026-12-04 21:36:12", operator: "系统" },
  { name: "野鸡赛事下注异常", time: "2026-12-03 18:22:45", operator: "系统" },
  { name: "套利会员", time: "2026-12-01 10:35:12", operator: "FK_002" },
  { name: "不参加活动", time: "2026-11-15 16:20:18", operator: "FK_015" },
  { name: "待观察", time: "2026-10-28 09:14:32", operator: "FK_008" },
];

const riskNotes = [
  { note: "提款盈利发群", time: "2026-12-05 14:32:18", operator: "FK_012" },
  { note: "体育对打违规投注", time: "2026-12-04 19:25:36", operator: "FK_006" },
  { note: "批量红利刷子，提款严查", time: "2026-12-03 16:48:22", operator: "FK_015" },
  { note: "红利套利违规玩家", time: "2026-12-01 10:35:12", operator: "FK_002" },
  { note: "提款出禁", time: "2026-11-28 21:16:45", operator: "FK_008" },
];

const deductionRows = [
  { type: "输赢调整", amount: "-800.00", time: "2026-12-04 20:18:36", operator: "FK_006" },
  { type: "系统调整", amount: "-250.00", time: "2026-12-01 11:42:08", operator: "FK_002" },
  { type: "输赢调整", amount: "-450.00", time: "2026-11-28 21:20:15", operator: "FK_008" },
];

const WIN_LOSS_TONE: Record<"neg" | "pos" | "base", string> = {
  neg: "text-[#9a3412] font-semibold",
  pos: "text-[#0f766e] font-semibold",
  base: "text-[#292524]",
};

export const CloudShieldReportSection: React.FC = () => {
  return (
    <div id="section-cloud-shield-report" className="report-module-stack">
      {/* 解决的两个核心问题：效率 + 标准化 */}
      <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da]">
        <div className="py-4 md:pr-6 space-y-1.5">
          <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">
            01 审核效率问题 · 一屏替代反复查表
          </div>
          <div className="text-[14px] font-bold text-[#141413]">
            输入账号直接展示云盾报告，终结跨页面来回查询汇总
          </div>
          <p className="text-[13px] text-[#57534e] leading-relaxed">
            取代过去在会员、输赢、关联、红利、风控标签等多模块反复点击拼凑的低效模式，单账号一页直出全维度判定依据。
          </p>
        </div>

        <div className="py-4 md:pl-6 space-y-1.5">
          <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">
            02 审核标准化问题 · 风险结论不因人而异
          </div>
          <div className="text-[14px] font-bold text-[#141413]">
            逐步转为默认只看一份报告，全员拉齐判定尺度
          </div>
          <p className="text-[13px] text-[#57534e] leading-relaxed">
            统一报告模板与客观维度特征，所有人审核只看同一套风险事实与等级判定——玩家有没有风险，跟谁审没有关系。
          </p>
        </div>
      </div>

      {/* 单页完整云盾报告示意 */}
      <div className="border border-[#cfcbc2] bg-[#faf9f6] p-3.5 sm:p-5 space-y-3.5 tabular-nums">
        {/* 顶栏 + 账号查询框 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-[#dcd8ce]">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[15px] font-bold text-[#141413]">会员云盾报告</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#57534e]">会员账号</span>
            <span className="font-mono font-semibold text-[#141413] bg-white border border-[#cfcbc2] px-2.5 py-1 min-w-[120px]">
              cntest289
            </span>
            <span className="inline-flex items-center gap-1 bg-[#1b3b82] text-white px-2.5 py-1 font-semibold">
              <Search className="w-3 h-3" />
              <span>查询</span>
            </span>
          </div>
        </div>

        {/* 1. 风险等级 */}
        <div className="border border-[#dcd8ce] bg-white px-4 py-2.5 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-[13px] font-bold text-[#141413]">
            <span className="w-[3px] h-3.5 bg-[#1b3b82] inline-block" />
            <span>风险等级</span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-[#9a3412]/40 bg-[#9a3412]/[0.06] text-xs font-bold text-[#9a3412]">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>风险较高</span>
          </span>
        </div>

        {/* 2. 基本信息 */}
        <div className="border border-[#dcd8ce] bg-white">
          <div className="px-4 py-2 border-b border-[#e5e2da] bg-[#f3f1ec]/70 flex items-center gap-2 text-[13px] font-bold text-[#141413]">
            <span className="w-[3px] h-3.5 bg-[#1b3b82] inline-block" />
            <span>基本信息</span>
          </div>
          <div className="p-3.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-3 text-xs">
            <div>
              <div className="text-[#635e59] mb-0.5">会员账号</div>
              <div className="font-mono font-semibold text-[#141413]">
                cntest289 <span className="text-[#0f766e] ml-1">启用</span>
              </div>
            </div>
            <div>
              <div className="text-[#635e59] mb-0.5">KYC</div>
              <div className="font-medium">
                <span className="text-[#0f766e]">手机号通过</span>{" "}
                <span className="text-[#9a3412] ml-1">银行卡不通过</span>
              </div>
            </div>
            <div>
              <div className="text-[#635e59] mb-0.5">VIP等级</div>
              <div className="font-semibold text-[#141413]">VIP2</div>
            </div>
            <div>
              <div className="text-[#635e59] mb-0.5">上级代理</div>
              <div className="font-mono text-[#141413]">agent008</div>
            </div>
            <div>
              <div className="text-[#635e59] mb-0.5">主玩游戏</div>
              <div className="font-semibold text-[#141413]">体育</div>
            </div>
            <div className="col-span-2 sm:col-span-1 lg:col-span-2 pt-2 border-t border-[#e5e2da]">
              <div className="text-[#635e59] mb-0.5">
                账号注册时间 <span className="text-[#1b3b82] ml-1">1年11月26天</span>
              </div>
              <div className="font-mono text-[#141413]">2024-12-10 14:32:18</div>
            </div>
            <div className="pt-2 border-t border-[#e5e2da]">
              <div className="text-[#635e59] mb-0.5">
                最近登录时间 <span className="text-[#9a3412] ml-1">5天未登录</span>
              </div>
              <div className="font-mono text-[#141413]">2026-12-01 12:45:36</div>
            </div>
            <div className="pt-2 border-t border-[#e5e2da]">
              <div className="text-[#635e59] mb-0.5">最近存款时间</div>
              <div className="font-mono text-[#141413]">2026-11-30 19:28:42</div>
            </div>
            <div className="pt-2 border-t border-[#e5e2da]">
              <div className="text-[#635e59] mb-0.5">最近提款时间</div>
              <div className="font-mono text-[#141413]">2026-12-01 12:18:56</div>
            </div>
          </div>
        </div>

        {/* 3. 输赢信息 */}
        <div className="border border-[#dcd8ce] bg-white">
          <div className="px-4 py-2 border-b border-[#e5e2da] bg-[#f3f1ec]/70 flex items-center justify-between text-[13px] font-bold text-[#141413]">
            <div className="flex items-center gap-2">
              <span className="w-[3px] h-3.5 bg-[#1b3b82] inline-block" />
              <span>输赢信息</span>
            </div>
            <span className="text-xs font-medium text-[#1b3b82]">详情 ↗</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11.5px]">
              <thead>
                <tr className="bg-[#faf9f6] border-b border-[#dcd8ce] text-[#57534e]">
                  <th className="py-1.5 px-3 font-semibold w-36">指标</th>
                  <th className="py-1.5 px-3 font-semibold">指标内容</th>
                  <th className="py-1.5 px-3 font-semibold text-right">近7天</th>
                  <th className="py-1.5 px-3 font-semibold text-right">近14天</th>
                  <th className="py-1.5 px-3 font-semibold text-right">近30天</th>
                  <th className="py-1.5 px-3 font-semibold text-right">历史数据</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e2da]">
                {winLossRows.map((row) => (
                  <tr
                    key={`${row.group}-${row.metric}`}
                    className={row.isSummary ? "bg-[#f3f1ec]/45 font-semibold" : "bg-white"}
                  >
                    {row.rowSpan > 0 && (
                      <td
                        rowSpan={row.rowSpan}
                        className="py-1.5 px-3 font-semibold text-[#141413] bg-[#faf9f6] border-r border-[#e5e2da] align-middle"
                      >
                        {row.group}
                      </td>
                    )}
                    <td className="py-1.5 px-3 text-[#292524]">{row.metric}</td>
                    <td className={`py-1.5 px-3 text-right ${WIN_LOSS_TONE[row.tone[0]]}`}>{row.d7}</td>
                    <td className={`py-1.5 px-3 text-right ${WIN_LOSS_TONE[row.tone[1]]}`}>{row.d14}</td>
                    <td className={`py-1.5 px-3 text-right ${WIN_LOSS_TONE[row.tone[2]]}`}>{row.d30}</td>
                    <td className={`py-1.5 px-3 text-right ${WIN_LOSS_TONE[row.tone[3]]}`}>{row.all}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. 关联信息 */}
        <div className="border border-[#dcd8ce] bg-white">
          <div className="px-4 py-2 border-b border-[#e5e2da] bg-[#f3f1ec]/70 flex items-center justify-between text-[13px] font-bold text-[#141413]">
            <div className="flex items-center gap-2">
              <span className="w-[3px] h-3.5 bg-[#1b3b82] inline-block" />
              <span>关联信息</span>
            </div>
            <span className="text-xs font-medium text-[#1b3b82]">详情 ↗</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11.5px]">
              <thead>
                <tr className="bg-[#faf9f6] border-b border-[#dcd8ce] text-[#57534e]">
                  <th className="py-1.5 px-3 font-semibold w-36">关联类型</th>
                  <th className="py-1.5 px-3 font-semibold text-center">与被禁用账号有关联</th>
                  <th className="py-1.5 px-3 font-semibold text-center">与有高危险标签账号有关联</th>
                  <th className="py-1.5 px-3 font-semibold text-center">与低VIP账号有关联</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e2da]">
                {relationRows.map((row) => (
                  <tr key={row.type} className="bg-white">
                    <td className="py-1.5 px-3 font-semibold text-[#141413] bg-[#faf9f6] border-r border-[#e5e2da]">
                      {row.type}
                    </td>
                    <td
                      className={`py-1.5 px-3 text-center ${
                        row.disabled > 0 ? "text-[#9a3412] font-bold" : "text-[#57534e]"
                      }`}
                    >
                      {row.disabled} 个
                    </td>
                    <td
                      className={`py-1.5 px-3 text-center ${
                        row.highRisk > 0 ? "text-[#9a3412] font-bold" : "text-[#57534e]"
                      }`}
                    >
                      {row.highRisk} 个
                    </td>
                    <td className="py-1.5 px-3 text-center text-[#292524]">{row.lowVip} 个</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5. 红利信息 */}
        <div className="border border-[#dcd8ce] bg-white">
          <div className="px-4 py-2 border-b border-[#e5e2da] bg-[#f3f1ec]/70 flex items-center justify-between text-[13px] font-bold text-[#141413]">
            <div className="flex items-center gap-2">
              <span className="w-[3px] h-3.5 bg-[#1b3b82] inline-block" />
              <span>红利信息</span>
            </div>
            <span className="text-xs font-medium text-[#1b3b82]">详情 ↗</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11.5px]">
              <thead>
                <tr className="bg-[#faf9f6] border-b border-[#dcd8ce] text-[#57534e]">
                  <th className="py-1.5 px-3 font-semibold w-36">指标</th>
                  <th className="py-1.5 px-3 font-semibold">指标内容</th>
                  <th className="py-1.5 px-3 font-semibold text-right">近7天</th>
                  <th className="py-1.5 px-3 font-semibold text-right">近14天</th>
                  <th className="py-1.5 px-3 font-semibold text-right">近30天</th>
                  <th className="py-1.5 px-3 font-semibold text-right">历史数据</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e2da]">
                {bonusRows.map((row, idx) => {
                  const ratioColor =
                    row.tone === "red"
                      ? "text-[#9a3412] font-bold"
                      : row.tone === "blue"
                      ? "text-[#1b3b82] font-bold"
                      : "text-[#292524]";
                  return (
                    <tr
                      key={`${row.metric}-${idx}`}
                      className={row.isRatio ? "bg-[#f3f1ec]/45 font-semibold" : "bg-white"}
                    >
                      {row.rowSpan > 0 && (
                        <td
                          rowSpan={row.rowSpan}
                          className="py-1.5 px-3 font-semibold text-[#141413] bg-[#faf9f6] border-r border-[#e5e2da] align-middle"
                        >
                          {row.group}
                        </td>
                      )}
                      <td className="py-1.5 px-3 text-[#292524]">{row.metric}</td>
                      <td className={`py-1.5 px-3 text-right ${ratioColor}`}>{row.d7}</td>
                      <td className={`py-1.5 px-3 text-right ${ratioColor}`}>{row.d14}</td>
                      <td className={`py-1.5 px-3 text-right ${ratioColor}`}>{row.d30}</td>
                      <td className={`py-1.5 px-3 text-right ${ratioColor}`}>{row.all}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 6. 风控信息（风险标签 + 重要备注 + 扣款信息） */}
        <div className="border border-[#dcd8ce] bg-white">
          <div className="px-4 py-2 border-b border-[#e5e2da] bg-[#f3f1ec]/70 flex items-center gap-2 text-[13px] font-bold text-[#141413]">
            <span className="w-[3px] h-3.5 bg-[#1b3b82] inline-block" />
            <span>风控信息</span>
          </div>

          <div className="divide-y divide-[#e5e2da] text-[11.5px]">
            {/* 风险标签 */}
            <div className="grid grid-cols-1 md:grid-cols-[144px_minmax(0,1fr)]">
              <div className="py-2.5 px-3 font-semibold text-[#141413] bg-[#faf9f6] border-b md:border-b-0 md:border-r border-[#e5e2da] flex items-center">
                风险标签
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#e5e2da] text-[#635e59]">
                      <th className="py-1.5 px-3 font-semibold">标签名称</th>
                      <th className="py-1.5 px-3 font-semibold text-right">操作时间</th>
                      <th className="py-1.5 px-3 font-semibold text-right">操作人</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f3f1ec]">
                    {riskTags.map((item) => (
                      <tr key={`${item.name}-${item.time}`}>
                        <td className="py-1.5 px-3">
                          <span className="inline-block px-2 py-0.5 border border-[#9a3412]/35 bg-[#9a3412]/[0.05] text-[#9a3412] font-medium">
                            {item.name}
                          </span>
                        </td>
                        <td className="py-1.5 px-3 text-right font-mono text-[#57534e]">
                          {item.time}
                        </td>
                        <td className="py-1.5 px-3 text-right font-mono text-[#57534e]">
                          {item.operator}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 重要备注 */}
            <div className="grid grid-cols-1 md:grid-cols-[144px_minmax(0,1fr)]">
              <div className="py-2.5 px-3 font-semibold text-[#141413] bg-[#faf9f6] border-b md:border-b-0 md:border-r border-[#e5e2da] flex items-center">
                重要备注
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#e5e2da] text-[#635e59]">
                      <th className="py-1.5 px-3 font-semibold">备注内容</th>
                      <th className="py-1.5 px-3 font-semibold text-right">操作时间</th>
                      <th className="py-1.5 px-3 font-semibold text-right">操作人</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f3f1ec]">
                    {riskNotes.map((item) => (
                      <tr key={`${item.note}-${item.time}`}>
                        <td className="py-1.5 px-3 text-[#141413] font-medium">{item.note}</td>
                        <td className="py-1.5 px-3 text-right font-mono text-[#57534e]">
                          {item.time}
                        </td>
                        <td className="py-1.5 px-3 text-right font-mono text-[#57534e]">
                          {item.operator}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 扣款信息 */}
            <div className="grid grid-cols-1 md:grid-cols-[144px_minmax(0,1fr)]">
              <div className="py-2.5 px-3 font-semibold text-[#141413] bg-[#faf9f6] border-b md:border-b-0 md:border-r border-[#e5e2da] flex items-center">
                扣款信息
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#e5e2da] text-[#635e59]">
                      <th className="py-1.5 px-3 font-semibold">扣款类型</th>
                      <th className="py-1.5 px-3 font-semibold text-right">扣款金额</th>
                      <th className="py-1.5 px-3 font-semibold text-right">操作时间</th>
                      <th className="py-1.5 px-3 font-semibold text-right">操作人</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f3f1ec]">
                    {deductionRows.map((item) => (
                      <tr key={`${item.type}-${item.time}`}>
                        <td className="py-1.5 px-3 text-[#141413] font-medium">{item.type}</td>
                        <td className="py-1.5 px-3 text-right font-mono font-semibold text-[#9a3412]">
                          {item.amount}
                        </td>
                        <td className="py-1.5 px-3 text-right font-mono text-[#57534e]">
                          {item.time}
                        </td>
                        <td className="py-1.5 px-3 text-right font-mono text-[#57534e]">
                          {item.operator}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

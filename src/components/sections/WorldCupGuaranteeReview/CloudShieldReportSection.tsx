import React from "react";
import { highlightNumbers } from "./utils";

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
  { name: "低级别赛事下注异常", time: "2026-12-03 18:22:45", operator: "系统" },
  { name: "套利会员", time: "2026-12-01 10:35:12", operator: "FK_002" },
  { name: "不参加活动", time: "2026-11-15 16:20:18", operator: "FK_015" },
  { name: "待观察", time: "2026-10-28 09:14:32", operator: "FK_008" },
];

const riskNotes = [
  { note: "高危盈利核查预警", time: "2026-12-05 14:32:18", operator: "FK_012" },
  { note: "体育对打违规投注", time: "2026-12-04 19:25:36", operator: "FK_006" },
  { note: "批量红利刷子，提款严查", time: "2026-12-03 16:48:22", operator: "FK_015" },
  { note: "红利套利违规玩家", time: "2026-12-01 10:35:12", operator: "FK_002" },
  { note: "高危提款触发禁用", time: "2026-11-28 21:16:45", operator: "FK_008" },
];

const deductionRows = [
  { type: "输赢调整", amount: "-800.00", time: "2026-12-04 20:18:36", operator: "FK_006" },
  { type: "系统调整", amount: "-250.00", time: "2026-12-01 11:42:08", operator: "FK_002" },
  { type: "输赢调整", amount: "-450.00", time: "2026-11-28 21:20:15", operator: "FK_008" },
];

const WIN_LOSS_TONE: Record<"neg" | "pos" | "base", string> = {
  neg: "text-[#8c2d19] font-semibold",
  pos: "text-[#1a365d] font-semibold",
  base: "text-[#262523]",
};

export const CloudShieldReportSection: React.FC = () => {
  return (
    <div id="section-cloud-shield-report" className="report-module-stack">
      {/* 解决的两个核心问题：效率 + 标准化（统一双栏细线带） */}
      <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e7e4de]">
        <div className="py-5 md:pr-6 space-y-2">
          <div className="text-[14px] font-semibold text-[#1a365d] tabular-nums">
            01 审核效率 · 单页替代反复查表
          </div>
          <div className="text-[16.5px] font-bold text-[#141413]">
            输入账号直接展示云盾报告，减少跨页面查询汇总
          </div>
          <p className="text-[14.5px] text-[#262523] leading-[1.7]">
            {highlightNumbers("替代过去在会员、输赢、关联、红利、风控标签等多模块反复切换汇总的方式，[[单账号一页呈现主要判定依据]]。")}
          </p>
        </div>

        <div className="py-5 md:pl-6 space-y-2">
          <div className="text-[14px] font-semibold text-[#1a365d] tabular-nums">
            02 审核标准化 · 减少结论因人而异
          </div>
          <div className="text-[16.5px] font-bold text-[#141413]">
            默认查阅同一份报告，统一判定尺度
          </div>
          <p className="text-[14.5px] text-[#262523] leading-[1.7]">
            {highlightNumbers("统一报告模板与风险指标，[[按同一事实与等级口径判定，减少主观差异]]。")}
          </p>
        </div>
      </div>

      {/* 单页完整云盾报告示意（档案样张卷宗账本） */}
      <div className="border border-[#c7c4bc] border-t-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc] tabular-nums">
        {/* 顶栏 + 样张声明 + 风险判定摘要 */}
        <div className="bg-transparent px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="border border-[#52504c] text-[#52504c] px-2 py-0.5 text-[12px] font-semibold tracking-wide">
              样张示例
            </span>
            <span className="text-[16.5px] font-bold text-[#141413]">会员云盾单账号报告</span>
            <span className="text-[13.5px] text-[#52504c]">模拟数据 · 非本年实绩统计</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-4 text-[14px]">
            <span>
              <span className="text-[#52504c] mr-1.5">示例账号</span>
              <span className="font-semibold text-[#141413]">cntest289</span>
            </span>
            <span className="text-[#d6d3cc]" aria-hidden="true">|</span>
            <span>
              <span className="text-[#52504c] mr-1.5">综合风险等级</span>
              <span className="font-bold text-[#8c2d19]">风险较高</span>
            </span>
          </div>
        </div>

        {/* 1. 基本信息 */}
        <div>
          <div className="bg-transparent px-4 sm:px-6 py-2.5 border-b border-[#e7e4de] flex items-baseline justify-between gap-2 text-[14.5px] font-bold text-[#141413]">
            <span>01 · 基本信息</span>
            <span className="text-[13.5px] font-semibold text-[#8c2d19]">风险评级：风险较高</span>
          </div>
          <div className="px-4 sm:px-6 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-3.5 text-[14px]">
            <div>
              <div className="text-[#52504c] mb-0.5">会员账号</div>
              <div className="font-semibold text-[#141413]">
                cntest289 <span className="text-[#1a365d] ml-1">启用</span>
              </div>
            </div>
            <div>
              <div className="text-[#52504c] mb-0.5">KYC</div>
              <div className="font-medium">
                <span className="text-[#1a365d]">手机号通过</span>{" "}
                <span className="text-[#8c2d19] ml-1">银行卡不通过</span>
              </div>
            </div>
            <div>
              <div className="text-[#52504c] mb-0.5">VIP等级</div>
              <div className="font-semibold text-[#141413]">VIP2</div>
            </div>
            <div>
              <div className="text-[#52504c] mb-0.5">上级代理</div>
              <div className="text-[#141413]">agent008</div>
            </div>
            <div>
              <div className="text-[#52504c] mb-0.5">主玩游戏</div>
              <div className="font-semibold text-[#141413]">体育</div>
            </div>
            <div className="col-span-2 sm:col-span-1 lg:col-span-2 pt-2.5 border-t border-[#e7e4de]">
              <div className="text-[#52504c] mb-0.5">
                账号注册时间 <span className="text-[#1a365d] ml-1">1年11月26天</span>
              </div>
              <div className="text-[#141413]">2024-12-10 14:32:18</div>
            </div>
            <div className="pt-2.5 border-t border-[#e7e4de]">
              <div className="text-[#52504c] mb-0.5">
                最近登录时间 <span className="text-[#8c2d19] ml-1">5天未登录</span>
              </div>
              <div className="text-[#141413]">2026-12-01 12:45:36</div>
            </div>
            <div className="pt-2.5 border-t border-[#e7e4de]">
              <div className="text-[#52504c] mb-0.5">最近存款时间</div>
              <div className="text-[#141413]">2026-11-30 19:28:42</div>
            </div>
            <div className="pt-2.5 border-t border-[#e7e4de]">
              <div className="text-[#52504c] mb-0.5">最近提款时间</div>
              <div className="text-[#141413]">2026-12-01 12:18:56</div>
            </div>
          </div>
        </div>

        {/* 2. 输赢信息 */}
        <div>
          <div className="bg-transparent px-4 sm:px-6 py-2.5 border-b border-[#e7e4de] flex items-center justify-between text-[14.5px] font-bold text-[#141413]">
            <span>02 · 输赢信息</span>
            <span className="text-[13.5px] font-normal text-[#52504c]">支持下钻明细</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[#d6d3cc] text-[#52504c]">
                  <th className="py-2 px-4 sm:px-6 font-semibold w-40">指标</th>
                  <th className="py-2 px-3 font-semibold">指标内容</th>
                  <th className="py-2 px-3 font-semibold text-right">近7天</th>
                  <th className="py-2 px-3 font-semibold text-right">近14天</th>
                  <th className="py-2 px-3 font-semibold text-right">近30天</th>
                  <th className="py-2 px-4 sm:px-6 font-semibold text-right">历史数据</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7e4de]">
                {winLossRows.map((row) => (
                  <tr
                    key={`${row.group}-${row.metric}`}
                    className={row.isSummary ? "bg-transparent font-semibold" : ""}
                  >
                    {row.rowSpan > 0 && (
                      <td
                        rowSpan={row.rowSpan}
                        className="py-2 px-4 sm:px-6 font-semibold text-[#141413] bg-transparent align-middle"
                      >
                        {row.group}
                      </td>
                    )}
                    <td className="py-2 px-3 text-[#262523]">{row.metric}</td>
                    <td className={`py-2 px-3 text-right ${WIN_LOSS_TONE[row.tone[0]]}`}>{row.d7}</td>
                    <td className={`py-2 px-3 text-right ${WIN_LOSS_TONE[row.tone[1]]}`}>{row.d14}</td>
                    <td className={`py-2 px-3 text-right ${WIN_LOSS_TONE[row.tone[2]]}`}>{row.d30}</td>
                    <td className={`py-2 px-4 sm:px-6 text-right ${WIN_LOSS_TONE[row.tone[3]]}`}>{row.all}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. 关联信息 */}
        <div>
          <div className="bg-transparent px-4 sm:px-6 py-2.5 border-b border-[#e7e4de] flex items-center justify-between text-[14.5px] font-bold text-[#141413]">
            <span>03 · 关联信息</span>
            <span className="text-[13.5px] font-normal text-[#52504c]">支持下钻明细</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[#d6d3cc] text-[#52504c]">
                  <th className="py-2 px-4 sm:px-6 font-semibold w-40">关联类型</th>
                  <th className="py-2 px-3 font-semibold text-center">与被禁用账号有关联</th>
                  <th className="py-2 px-3 font-semibold text-center">与高危标签账号有关联</th>
                  <th className="py-2 px-4 sm:px-6 font-semibold text-center">与低VIP账号有关联</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7e4de]">
                {relationRows.map((row) => (
                  <tr key={row.type}>
                    <td className="py-2 px-4 sm:px-6 font-semibold text-[#141413] bg-transparent">
                      {row.type}
                    </td>
                    <td
                      className={`py-2 px-3 text-center ${
                        row.disabled > 0 ? "text-[#8c2d19] font-bold" : "text-[#52504c]"
                      }`}
                    >
                      {row.disabled} 个
                    </td>
                    <td
                      className={`py-2 px-3 text-center ${
                        row.highRisk > 0 ? "text-[#8c2d19] font-bold" : "text-[#52504c]"
                      }`}
                    >
                      {row.highRisk} 个
                    </td>
                    <td className="py-2 px-4 sm:px-6 text-center text-[#262523]">{row.lowVip} 个</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. 红利信息 */}
        <div>
          <div className="bg-transparent px-4 sm:px-6 py-2.5 border-b border-[#e7e4de] flex items-center justify-between text-[14.5px] font-bold text-[#141413]">
            <span>04 · 红利信息</span>
            <span className="text-[13.5px] font-normal text-[#52504c]">支持下钻明细</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[#d6d3cc] text-[#52504c]">
                  <th className="py-2 px-4 sm:px-6 font-semibold w-40">指标</th>
                  <th className="py-2 px-3 font-semibold">指标内容</th>
                  <th className="py-2 px-3 font-semibold text-right">近7天</th>
                  <th className="py-2 px-3 font-semibold text-right">近14天</th>
                  <th className="py-2 px-3 font-semibold text-right">近30天</th>
                  <th className="py-2 px-4 sm:px-6 font-semibold text-right">历史数据</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7e4de]">
                {bonusRows.map((row, idx) => {
                  const ratioColor =
                    row.tone === "red"
                      ? "text-[#8c2d19] font-bold"
                      : row.tone === "blue"
                      ? "text-[#1a365d] font-bold"
                      : "text-[#262523]";
                  return (
                    <tr
                      key={`${row.metric}-${idx}`}
                      className={row.isRatio ? "bg-transparent font-semibold" : ""}
                    >
                      {row.rowSpan > 0 && (
                        <td
                          rowSpan={row.rowSpan}
                          className="py-2 px-4 sm:px-6 font-semibold text-[#141413] bg-transparent align-middle"
                        >
                          {row.group}
                        </td>
                      )}
                      <td className="py-2 px-3 text-[#262523]">{row.metric}</td>
                      <td className={`py-2 px-3 text-right ${ratioColor}`}>{row.d7}</td>
                      <td className={`py-2 px-3 text-right ${ratioColor}`}>{row.d14}</td>
                      <td className={`py-2 px-3 text-right ${ratioColor}`}>{row.d30}</td>
                      <td className={`py-2 px-4 sm:px-6 text-right ${ratioColor}`}>{row.all}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5. 风控信息（风险标签 × 扣款记录并列 + 重要备注通栏） */}
        <div>
          <div className="bg-transparent px-4 sm:px-6 py-2.5 border-b border-[#e7e4de] text-[14.5px] font-bold text-[#141413]">
            <span>05 · 风控信息（标签 · 扣款记录 · 重要备注）</span>
          </div>

          <div className="divide-y divide-[#e7e4de] text-[14px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#e7e4de]">
              <div className="px-4 sm:px-6 py-3 space-y-2">
                <div className="text-[13px] font-bold text-[#52504c]">风险标签</div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody className="divide-y divide-[#e7e4de]">
                      {riskTags.map((item) => (
                        <tr key={`${item.name}-${item.time}`}>
                          <td className="py-1.5 pr-2 font-semibold text-[#8c2d19]">{item.name}</td>
                          <td className="py-1.5 px-2 text-right text-[#52504c] whitespace-nowrap">{item.time}</td>
                          <td className="py-1.5 pl-2 text-right text-[#52504c] w-16 whitespace-nowrap">{item.operator}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="px-4 sm:px-6 py-3 space-y-2">
                <div className="text-[13px] font-bold text-[#52504c]">扣款记录</div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <tbody className="divide-y divide-[#e7e4de]">
                      {deductionRows.map((item) => (
                        <tr key={`${item.type}-${item.time}`}>
                          <td className="py-1.5 pr-2 text-[#141413] font-medium whitespace-nowrap">{item.type}</td>
                          <td className="py-1.5 px-2 text-right font-semibold text-[#8c2d19] whitespace-nowrap">{item.amount}</td>
                          <td className="py-1.5 px-2 text-right text-[#52504c] whitespace-nowrap">{item.time}</td>
                          <td className="py-1.5 pl-2 text-right text-[#52504c] w-16 whitespace-nowrap">{item.operator}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="px-4 sm:px-6 py-3 space-y-2">
              <div className="text-[13px] font-bold text-[#52504c]">重要备注</div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-[#e7e4de]">
                    {riskNotes.map((item) => (
                      <tr key={`${item.note}-${item.time}`}>
                        <td className="py-1.5 pr-3 text-[#141413] font-medium">{item.note}</td>
                        <td className="py-1.5 px-3 text-right text-[#52504c]">{item.time}</td>
                        <td className="py-1.5 pl-3 text-right text-[#52504c] w-24">{item.operator}</td>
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

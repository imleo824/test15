import React from "react";
import { Check, ChevronRight } from "lucide-react";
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
  { name: "待观察", time: "2026-12-04 21:36:12", operator: "系统" },
  { name: "套利会员", time: "2026-12-01 10:35:12", operator: "FK_002" },
];

const deductionRows = [
  { type: "输赢调整", amount: "-800.00", time: "2026-12-04 20:18:36", operator: "FK_006" },
  { type: "系统调整", amount: "-250.00", time: "2026-12-01 11:42:08", operator: "FK_002" },
];

const riskNotes = [
  { note: "体育对打违规投注", time: "2026-12-04 19:25:36", operator: "FK_006" },
  { note: "批量红利刷子，提款严查", time: "2026-12-03 16:48:22", operator: "FK_015" },
];

const ledgerChangeRows = [
  {
    item: "中心钱包负数",
    detail: "提款前出现负余额记录（最低 -120.50）",
    time: "2026-12-01 11:52:08",
  },
  {
    item: "转账失败退回",
    detail: "场馆转出失败退回 2 笔（合计 1,800.00）",
    time: "2026-12-01 11:58:34",
  },
  {
    item: "场馆疑似多钱",
    detail: "体育场馆回调余款与账变差额 +680.00",
    time: "2026-12-01 12:05:19",
  },
];

const rentalSaleRows = [
  {
    item: "设备IP",
    detail: "常用设备与登录 IP 归属地跨省突变（新增异地设备 2 台）",
    time: "2026-12-01 12:40:12",
  },
  {
    item: "提款账户",
    detail: "提款前新增非历史常用收款卡/地址 1 组",
    time: "2026-12-01 12:10:05",
  },
  {
    item: "存款账户",
    detail: "近 7 天换用 3 个不同来源账户小额试存",
    time: "2026-11-30 19:28:42",
  },
  {
    item: "敏感信息",
    detail: "提款前重置登录密码并变更密保设备授权",
    time: "2026-12-01 12:02:18",
  },
  {
    item: "游戏行为",
    detail: "由过往低额娱乐突变为高频体育高倍套利投注",
    time: "2026-12-01 12:14:30",
  },
];

const WIN_LOSS_TONE: Record<"neg" | "pos" | "base", string> = {
  neg: "text-[#141413] font-semibold",
  pos: "text-[#1a365d] font-semibold",
  base: "text-[#262523]",
};

interface CheckItem {
  sub: string;
  note: string;
  flagged?: boolean;
}

const MarginCallout: React.FC<{
  title: string;
  hint: string;
  items: CheckItem[];
  compactTop?: boolean;
  footer?: React.ReactNode;
}> = ({ title, hint, items, compactTop = false, footer }) => (
  <div className={`pt-1.5 pb-3 ${compactTop ? "lg:pt-2.5" : "lg:pt-3"} lg:pb-2.5 flex items-start gap-0`}>
    {/* 由左侧报告维度边缘引出的水平引导线 */}
    <div className="hidden lg:flex items-center w-9 shrink-0 mt-[8px]" aria-hidden="true">
      <span className="h-[1px] w-full bg-[#1a365d]/75" />
    </div>

    <div className="flex-1 min-w-0 lg:pl-2.5 space-y-1.5">
      <div>
        <div className="text-[12.5px] font-bold text-[#1a365d] leading-[1.35]">{title}</div>
        <div className="text-[11.5px] text-[#52504c] leading-[1.4]">{hint}</div>
      </div>

      <div className="space-y-1 border-t border-[#e7e4de] pt-1.5">
        {items.map((item) => (
          <div key={item.sub} className="flex items-start gap-2 text-[12px] leading-[1.4]">
            <span
              aria-hidden="true"
              className={`mt-0.5 w-[13px] h-[13px] shrink-0 border flex items-center justify-center ${
                item.flagged
                  ? "bg-[#1a365d] border-[#1a365d] text-[#fcfcfb]"
                  : "bg-[#fcfcfb] border-[#1a365d] text-[#1a365d]"
              }`}
            >
              <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
            </span>
            <div className="min-w-0">
              <span className="font-semibold text-[#141413]">{item.sub}</span>
              <span className="text-[#d6d3cc] mx-1">·</span>
              <span className={item.flagged ? "text-[#141413] font-medium" : "text-[#52504c]"}>
                {item.note}
              </span>
            </div>
          </div>
        ))}
      </div>

      {footer}
    </div>
  </div>
);

const DimensionTitleRow: React.FC<{ index: string; title: string }> = ({ index, title }) => (
  <div className="mb-1.5 flex items-center justify-between gap-2 text-[12.5px] font-bold text-[#141413] leading-[1.35]">
    <div className="flex items-center gap-2.5 min-w-0">
      <span>
        <span className="text-[#1a365d] mr-1.5">{index}</span>
        {title}
      </span>
      <span
        aria-hidden="true"
        className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#1a365d]/85"
      >
        <span>详情</span>
        <ChevronRight className="w-3 h-3" strokeWidth={2} />
      </span>
    </div>
    <span
      aria-hidden="true"
      className="w-[14px] h-[14px] shrink-0 bg-[#1a365d] text-[#fcfcfb] flex items-center justify-center"
    >
      <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
    </span>
  </div>
);

export const CloudShieldReportSection: React.FC = () => {
  return (
    <div id="section-cloud-shield-report" className="report-module-stack">
      {/* 解决的两个核心问题：效率 + 标准化（统一双栏细线带） */}
      <div className="bg-transparent border-t border-t-[#141413] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
        <div className="py-5 md:pr-8 space-y-1.5">
          <div className="text-[15.5px] font-bold text-[#141413] tabular-nums">
            <span className="text-[#1a365d] font-semibold text-[13.5px] mr-2">01</span>
            审核效率 · 单页替代跨页查表
          </div>
          <p className="text-[14.5px] text-[#262523] leading-[1.7]">
            {highlightNumbers("输入账号即生成一页云盾报告，替代过去在会员、输赢、关联、红利与风控标签等多模块间反复切换汇总，直观呈现[[主要判定依据]]。")}
          </p>
        </div>

        <div className="py-5 md:pl-8 space-y-1.5">
          <div className="text-[15.5px] font-bold text-[#141413] tabular-nums">
            <span className="text-[#1a365d] font-semibold text-[13.5px] mr-2">02</span>
            审核标准化 · 逐项核验统一尺度
          </div>
          <p className="text-[14.5px] text-[#262523] leading-[1.7]">
            {highlightNumbers("全体审核员依托同一份单页云盾报告逐维对照核查，按[[同一事实与口径]]勾选收口，减少审单遗漏与主观差异。")}
          </p>
        </div>
      </div>

      {/* 左侧一页纸报告 + 由各维度直接引出的右侧 Check 检查说明 */}
      <div className="space-y-2.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="text-[16px] font-bold text-[#141413]">云盾报告与核查说明</span>
            <span className="text-[13px] text-[#52504c]">样张示例</span>
          </div>
        </div>

        {/* 统一网格：Row 0 页眉 + Row 1..7 各检查维度与对应引出检查说明 */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.88fr)_minmax(285px,1fr)] gap-0">
          {/* Row 0：左侧单页纸报告页眉 / 右侧引出栏题头 */}
          <div className="border-t border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div className="pb-2 border-b border-[#141413] flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-[14.5px] font-bold text-[#141413]">会员云盾报告</span>
              </div>
              <div className="flex items-baseline gap-3 text-[12px]">
                <span>
                  <span className="text-[#52504c] mr-1">账号</span>
                  <span className="font-bold text-[#141413]">cntest289</span>
                </span>
                <span className="text-[#d6d3cc]" aria-hidden="true">|</span>
                <span>
                  <span className="text-[#52504c] mr-1">综合风险</span>
                  <span className="font-bold text-[#141413]">风险较高</span>
                </span>
              </div>
            </div>
          </div>

          {/* Row 1：01 基本信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-2.5 pb-2">
            <div>
              <DimensionTitleRow index="01" title="基本信息" />
              <div className="border-t border-[#141413] border-b border-[#d6d3cc] divide-y divide-[#ebe8e1] text-[12px] leading-[1.45]">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-1.5 py-2">
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[11px]">会员账号</div>
                    <div className="font-semibold text-[#141413]">
                      cntest289 <span className="text-[#1a365d] ml-1">启用</span>
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[11px]">KYC</div>
                    <div className="font-medium">
                      <span className="text-[#1a365d]">手机通过</span>{" "}
                      <span className="text-[#141413] font-semibold">银行卡不通过</span>
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[11px]">等级 / 代理</div>
                    <div className="text-[#141413]">
                      <span className="font-semibold">VIP2</span> · agent008
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[11px]">主玩游戏</div>
                    <div className="font-semibold text-[#141413]">体育</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-1.5 py-2">
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[11px]">
                      注册时间 <span className="text-[#1a365d] ml-1">1年11月26天</span>
                    </div>
                    <div className="text-[#141413]">2024-12-10 14:32:18</div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[11px]">
                      最近登录 <span className="text-[#141413] font-semibold ml-1">5天未登录</span>
                    </div>
                    <div className="text-[#141413]">2026-12-01 12:45:36</div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[11px]">最近存款时间</div>
                    <div className="text-[#141413]">2026-11-30 19:28:42</div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[11px]">最近提款时间</div>
                    <div className="text-[#141413]">2026-12-01 12:18:56</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <MarginCallout
            compactTop
            title="核查 01 · 基本信息"
            hint="核对身份资质、KYC 状态与近期存提登录异常"
            items={[
              { sub: "身份与等级", note: "cntest289 启用 · VIP2 · agent008" },
              { sub: "KYC 认证", note: "银行卡认证不通过", flagged: true },
              { sub: "账龄与活跃", note: "5天未登录 · 提款后未复登", flagged: true },
            ]}
          />

          {/* Row 2：02 账变信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="02" title="账变信息" />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[12px] leading-[1.4]">
                  <colgroup>
                    <col className="w-[120px]" />
                    <col />
                    <col className="w-[144px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[11.5px]">
                      <th className="py-1.5 pl-0 pr-3 font-semibold">类别</th>
                      <th className="py-1.5 px-2.5 font-semibold">明细</th>
                      <th className="py-1.5 pl-2.5 pr-0 font-semibold text-right whitespace-nowrap">触发时间</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe8e1] border-b border-[#d6d3cc]">
                    {ledgerChangeRows.map((row) => (
                      <tr key={row.item}>
                        <td className="py-1.5 pl-0 pr-3 font-semibold text-[#141413] whitespace-nowrap">{row.item}</td>
                        <td className="py-1.5 px-2.5 text-[#262523]">{row.detail}</td>
                        <td className="py-1.5 pl-2.5 pr-0 text-right text-[#52504c] whitespace-nowrap">{row.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <MarginCallout
            title="核查 02 · 账变信息"
            hint="排查中心钱包负数、转账退回与场馆疑似多钱"
            items={[
              { sub: "中心钱包负数", note: "提款前触发负余额 -120.50", flagged: true },
              { sub: "转账失败退回", note: "场馆转出退回 2 笔（1,800.00）", flagged: true },
              { sub: "场馆疑似多钱", note: "体育场馆账变差额 +680.00 待核", flagged: true },
            ]}
          />

          {/* Row 3：03 租卖信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="03" title="租卖信息" />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[12px] leading-[1.4]">
                  <colgroup>
                    <col className="w-[120px]" />
                    <col />
                    <col className="w-[144px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[11.5px]">
                      <th className="py-1.5 pl-0 pr-3 font-semibold">类别</th>
                      <th className="py-1.5 px-2.5 font-semibold">明细</th>
                      <th className="py-1.5 pl-2.5 pr-0 font-semibold text-right whitespace-nowrap">触发时间</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe8e1] border-b border-[#d6d3cc]">
                    {rentalSaleRows.map((row) => (
                      <tr key={row.item}>
                        <td className="py-1.5 pl-0 pr-3 font-semibold text-[#141413] whitespace-nowrap">{row.item}</td>
                        <td className="py-1.5 px-2.5 text-[#262523]">{row.detail}</td>
                        <td className="py-1.5 pl-2.5 pr-0 text-right text-[#52504c] whitespace-nowrap">{row.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <MarginCallout
            title="核查 03 · 租卖信息"
            hint="比对环境设备、收付账户、改密与行为突变"
            items={[
              { sub: "设备IP", note: "异地新设备与 IP 跨省突变", flagged: true },
              { sub: "提款账户", note: "新增外部提款账户待核", flagged: true },
              { sub: "存款账户", note: "近 7 天换用 3 个分散来源" },
              { sub: "敏感信息", note: "提款前修改密码及设备授权", flagged: true },
              { sub: "游戏行为", note: "突变为高频体育套利投注", flagged: true },
            ]}
          />

          {/* Row 4：04 输赢信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="04" title="输赢信息" />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[12px] leading-[1.4]">
                  <colgroup>
                    <col className="w-[120px]" />
                    <col />
                    <col className="w-[74px]" />
                    <col className="w-[74px]" />
                    <col className="w-[74px]" />
                    <col className="w-[84px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[11.5px]">
                      <th className="py-1.5 pl-0 pr-3 font-semibold">类别</th>
                      <th className="py-1.5 px-2.5 font-semibold">指标</th>
                      <th className="py-1.5 px-2 font-semibold text-right whitespace-nowrap">近7天</th>
                      <th className="py-1.5 px-2 font-semibold text-right whitespace-nowrap">近14天</th>
                      <th className="py-1.5 px-2 font-semibold text-right whitespace-nowrap">近30天</th>
                      <th className="py-1.5 pl-2 pr-0 font-semibold text-right whitespace-nowrap">历史数据</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe8e1] border-b border-[#d6d3cc]">
                    {winLossRows.map((row, idx) => {
                      const isGroupBreak = row.rowSpan > 0 && idx > 0;
                      const groupBorder = isGroupBreak ? "border-t border-[#d6d3cc]" : "";
                      return (
                        <tr
                          key={`${row.group}-${row.metric}`}
                          className={`${row.isSummary ? "font-semibold bg-[#faf9f6]" : ""}`}
                        >
                          {row.rowSpan > 0 && (
                            <td
                              rowSpan={row.rowSpan}
                              className={`py-1 pl-0 pr-3 font-semibold text-[#141413] align-middle whitespace-nowrap bg-[#ffffff] ${groupBorder}`}
                            >
                              {row.group}
                            </td>
                          )}
                          <td className={`py-1 px-2.5 text-[#262523] whitespace-nowrap ${groupBorder}`}>{row.metric}</td>
                          <td className={`py-1 px-2 text-right ${WIN_LOSS_TONE[row.tone[0]]} ${groupBorder}`}>{row.d7}</td>
                          <td className={`py-1 px-2 text-right ${WIN_LOSS_TONE[row.tone[1]]} ${groupBorder}`}>{row.d14}</td>
                          <td className={`py-1 px-2 text-right ${WIN_LOSS_TONE[row.tone[2]]} ${groupBorder}`}>{row.d30}</td>
                          <td className={`py-1 pl-2 pr-0 text-right ${WIN_LOSS_TONE[row.tone[3]]} ${groupBorder}`}>{row.all}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <MarginCallout
            title="核查 04 · 输赢信息"
            hint="核对近 7/14/30 天及历史净游戏输赢与存提差"
            items={[
              { sub: "游戏输赢", note: "历史净盈利 +3,286.60", flagged: true },
              { sub: "整体存提差", note: "累计净输赢 -1,325.40（存 48,600）" },
            ]}
          />

          {/* Row 5：05 关联信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="05" title="关联信息" />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[12px] leading-[1.4]">
                  <colgroup>
                    <col className="w-[120px]" />
                    <col />
                    <col />
                    <col />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[11.5px]">
                      <th className="py-1.5 pl-0 pr-3 font-semibold">关联类型</th>
                      <th className="py-1.5 px-2.5 font-semibold text-center whitespace-nowrap">与被禁用账号</th>
                      <th className="py-1.5 px-2.5 font-semibold text-center whitespace-nowrap">与高危标签账号</th>
                      <th className="py-1.5 pl-2.5 pr-0 font-semibold text-center whitespace-nowrap">与批量注册账号</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe8e1] border-b border-[#d6d3cc]">
                    {relationRows.map((row) => (
                      <tr key={row.type}>
                        <td className="py-1 pl-0 pr-3 font-semibold text-[#141413] whitespace-nowrap">{row.type}</td>
                        <td className={`py-1 px-2.5 text-center ${row.disabled > 0 ? "text-[#141413] font-bold" : "text-[#52504c]"}`}>
                          {row.disabled} 个
                        </td>
                        <td className={`py-1 px-2.5 text-center ${row.highRisk > 0 ? "text-[#141413] font-bold" : "text-[#52504c]"}`}>
                          {row.highRisk} 个
                        </td>
                        <td className="py-1 pl-2.5 pr-0 text-center text-[#262523]">{row.lowVip} 个</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <MarginCallout
            title="核查 05 · 关联信息"
            hint="排查同设备、银行卡、实名与 IP 团伙关联"
            items={[
              { sub: "禁用账号关联", note: "设备 2 / 卡 1 / 姓名 1 / IP 3", flagged: true },
              { sub: "高危与低VIP", note: "5类高危关联 13次 · 低VIP 36次", flagged: true },
            ]}
          />

          {/* Row 6：06 红利信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="06" title="红利信息" />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[12px] leading-[1.4]">
                  <colgroup>
                    <col className="w-[120px]" />
                    <col />
                    <col className="w-[74px]" />
                    <col className="w-[74px]" />
                    <col className="w-[74px]" />
                    <col className="w-[84px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[11.5px]">
                      <th className="py-1.5 pl-0 pr-3 font-semibold">指标</th>
                      <th className="py-1.5 px-2.5 font-semibold">指标内容</th>
                      <th className="py-1.5 px-2 font-semibold text-right whitespace-nowrap">近7天</th>
                      <th className="py-1.5 px-2 font-semibold text-right whitespace-nowrap">近14天</th>
                      <th className="py-1.5 px-2 font-semibold text-right whitespace-nowrap">近30天</th>
                      <th className="py-1.5 pl-2 pr-0 font-semibold text-right whitespace-nowrap">历史数据</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe8e1] border-b border-[#d6d3cc]">
                    {bonusRows.map((row, idx) => {
                      const isGroupBreak = row.rowSpan > 0 && idx > 0;
                      const groupBorder = isGroupBreak ? "border-t border-[#d6d3cc]" : "";
                      const ratioColor =
                        row.tone === "red"
                          ? "text-[#141413] font-bold"
                          : row.tone === "blue"
                          ? "text-[#1a365d] font-bold"
                          : "text-[#262523]";
                      return (
                        <tr
                          key={`${row.metric}-${idx}`}
                          className={row.isRatio ? "font-semibold bg-[#faf9f6]" : ""}
                        >
                          {row.rowSpan > 0 && (
                            <td
                              rowSpan={row.rowSpan}
                              className={`py-[3.5px] pl-0 pr-3 font-semibold text-[#141413] align-middle whitespace-nowrap bg-[#ffffff] ${groupBorder}`}
                            >
                              {row.group}
                            </td>
                          )}
                          <td className={`py-[3.5px] px-2.5 text-[#262523] whitespace-nowrap ${groupBorder}`}>{row.metric}</td>
                          <td className={`py-[3.5px] px-2 text-right ${ratioColor} ${groupBorder}`}>{row.d7}</td>
                          <td className={`py-[3.5px] px-2 text-right ${ratioColor} ${groupBorder}`}>{row.d14}</td>
                          <td className={`py-[3.5px] px-2 text-right ${ratioColor} ${groupBorder}`}>{row.d30}</td>
                          <td className={`py-[3.5px] pl-2 pr-0 text-right ${ratioColor} ${groupBorder}`}>{row.all}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <MarginCallout
            title="核查 06 · 红利信息"
            hint="核算红利与返水占存款及投注盈利比例"
            items={[
              { sub: "红利占比存款", note: "历史 23.83%（含返水 30.96%）" },
              { sub: "红利占比盈利", note: "红利 77.89% · 含返水 82.07%", flagged: true },
            ]}
          />

          {/* Row 7：07 风控信息 */}
          <div className="border-x border-b border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-3.5">
            <div>
              <DimensionTitleRow index="07" title="风控信息" />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[12px] leading-[1.4]">
                  <colgroup>
                    <col className="w-[120px]" />
                    <col />
                    <col className="w-[140px]" />
                    <col className="w-[66px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[11.5px]">
                      <th className="py-1.5 pl-0 pr-3 font-semibold">类别</th>
                      <th className="py-1.5 px-2.5 font-semibold">明细</th>
                      <th className="py-1.5 px-2.5 font-semibold text-right whitespace-nowrap">操作时间</th>
                      <th className="py-1.5 pl-2.5 pr-0 font-semibold text-right whitespace-nowrap">操作人</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe8e1] border-b border-[#d6d3cc]">
                    {riskTags.map((item, idx) => (
                      <tr key={`tag-${item.name}-${item.time}`}>
                        {idx === 0 && (
                          <td rowSpan={riskTags.length} className="py-1.5 pl-0 pr-3 font-semibold text-[#141413] align-middle whitespace-nowrap bg-[#ffffff]">
                            风险标签
                          </td>
                        )}
                        <td className="py-1.5 px-2.5 font-semibold text-[#141413]">{item.name}</td>
                        <td className="py-1.5 px-2.5 text-right text-[#52504c] whitespace-nowrap">{item.time}</td>
                        <td className="py-1.5 pl-2.5 pr-0 text-right text-[#52504c] whitespace-nowrap">{item.operator}</td>
                      </tr>
                    ))}
                    {deductionRows.map((item, idx) => (
                      <tr key={`ded-${item.type}-${item.time}`}>
                        {idx === 0 && (
                          <td rowSpan={deductionRows.length} className="py-1.5 pl-0 pr-3 font-semibold text-[#141413] align-middle border-t border-[#d6d3cc] whitespace-nowrap bg-[#ffffff]">
                            扣款记录
                          </td>
                        )}
                        <td className={`py-1.5 px-2.5 text-[#141413] ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          <span className="mr-2">{item.type}</span>
                          <span className="font-bold">{item.amount}</span>
                        </td>
                        <td className={`py-1.5 px-2.5 text-right text-[#52504c] whitespace-nowrap ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          {item.time}
                        </td>
                        <td className={`py-1.5 pl-2.5 pr-0 text-right text-[#52504c] whitespace-nowrap ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          {item.operator}
                        </td>
                      </tr>
                    ))}
                    {riskNotes.map((item, idx) => (
                      <tr key={`note-${item.note}-${item.time}`}>
                        {idx === 0 && (
                          <td rowSpan={riskNotes.length} className="py-1.5 pl-0 pr-3 font-semibold text-[#141413] align-middle border-t border-[#d6d3cc] whitespace-nowrap bg-[#ffffff]">
                            重要备注
                          </td>
                        )}
                        <td className={`py-1.5 px-2.5 font-medium text-[#141413] ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          {item.note}
                        </td>
                        <td className={`py-1.5 px-2.5 text-right text-[#52504c] whitespace-nowrap ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          {item.time}
                        </td>
                        <td className={`py-1.5 pl-2.5 pr-0 text-right text-[#52504c] whitespace-nowrap ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          {item.operator}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <MarginCallout
            title="核查 07 · 风控信息"
            hint="复核历史风险标签、人工扣款与严查备注"
            items={[
              { sub: "风险标签", note: "命中系统预警 · 套利会员", flagged: true },
              { sub: "扣款记录", note: "既往人工调整扣款 2 笔（-1,050）" },
              { sub: "重要备注", note: "体育对打 · 批量红利刷子严查", flagged: true },
            ]}
            footer={
              <div className="pt-2 mt-2 border-t border-[#141413]">
                <div className="flex items-center justify-between gap-2 text-[12px] font-bold text-[#141413]">
                  <span>核验收口</span>
                  <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
                    <span
                      aria-hidden="true"
                      className="w-[13px] h-[13px] bg-[#1a365d] text-[#fcfcfb] flex items-center justify-center"
                    >
                      <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                    </span>
                    <span>七项核验完成 · 转复审拦截</span>
                  </span>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </div>
  );
};

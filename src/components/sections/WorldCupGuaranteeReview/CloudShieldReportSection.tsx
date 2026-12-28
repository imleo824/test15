import React, { useState } from "react";
import { Check, ChevronRight, RotateCcw, X } from "lucide-react";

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
  { type: "IP 地址关联", disabled: 3, highRisk: 5, lowVip: 16 },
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
    item: "设备 IP",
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

const MarginCallout: React.FC<{
  title: string;
  hint: string;
  compactTop?: boolean;
}> = ({ title, hint, compactTop = false }) => (
  <div className={`pt-1 pb-2 ${compactTop ? "lg:pt-0" : "lg:pt-0.5"} lg:pb-1.5 flex items-start gap-0`}>
    {/* 由左侧报告维度边缘引出的水平引导线 */}
    <div className="hidden lg:flex items-center w-6 shrink-0 mt-[18px] -mr-[2px]" aria-hidden="true">
      <span className="h-[1px] w-full bg-[#1a365d]/75" />
    </div>

    <div className="flex-1 min-w-0 relative flex items-start">
      {/* 气泡左侧尖角 */}
      <span
        aria-hidden="true"
        className="hidden lg:block w-2 h-2 shrink-0 mt-[14.5px] -mr-[4.5px] rotate-45 bg-[#ffffff] border-l border-b border-[#1a365d]/40 z-10"
      />
      <div className="flex-1 min-w-0 border border-[#1a365d]/40 bg-[#ffffff] px-3.5 py-2">
        <div className="text-[14px] font-bold text-[#1a365d] leading-[1.35]">{title}</div>
        <div className="mt-0.5 text-[13px] font-medium text-[#141413] leading-[1.45]">{hint}</div>
      </div>
    </div>
  </div>
);

const DIMENSION_IDS = ["01", "02", "03", "04", "05", "06", "07"] as const;

const DimensionTitleRow: React.FC<{
  index: string;
  title: string;
  checked: boolean;
  onToggle: (index: string) => void;
}> = ({ index, title, checked, onToggle }) => (
  <div className="mb-1.5 flex items-center justify-between gap-2 text-[13.5px] font-bold text-[#141413] leading-[1.35]">
    <div className="flex items-center gap-2.5 min-w-0">
      <span>
        <span className="text-[#1a365d] mr-1.5">{index}</span>
        {title}
      </span>
      <span
        aria-hidden="true"
        className="inline-flex items-center gap-0.5 text-[12px] font-medium text-[#1a365d]/85"
      >
        <span>详情</span>
        <ChevronRight className="w-3 h-3" strokeWidth={2} />
      </span>
    </div>
    <button
      type="button"
      onClick={() => onToggle(index)}
      aria-pressed={checked}
      aria-label={`${title}${checked ? "已核对，点击取消" : "未核对，点击确认"}`}
      className={`w-[17px] h-[17px] shrink-0 flex items-center justify-center transition-colors cursor-pointer ${
        checked
          ? "bg-[#1a365d] text-[#fcfcfb]"
          : "border border-[#9c968c] bg-[#ffffff] text-transparent hover:border-[#1a365d]"
      }`}
    >
      <Check className="w-3 h-3" strokeWidth={2.5} />
    </button>
  </div>
);

export const CloudShieldReportSection: React.FC = () => {
  const [checkedDims, setCheckedDims] = useState<Record<string, boolean>>({
    "01": true,
    "02": true,
    "03": true,
    "04": true,
    "05": true,
    "06": true,
    "07": true,
  });
  const [reviewState, setReviewState] = useState<"pending" | "approved" | "cancelled">("pending");

  const checkedCount = DIMENSION_IDS.filter((id) => checkedDims[id]).length;
  const allChecked = checkedCount === DIMENSION_IDS.length;

  const handleToggleDim = (index: string) => {
    setCheckedDims((prev) => ({ ...prev, [index]: !prev[index] }));
    if (reviewState !== "pending") {
      setReviewState("pending");
    }
  };

  const handleToggleAll = () => {
    const nextValue = !allChecked;
    setCheckedDims(
      DIMENSION_IDS.reduce<Record<string, boolean>>((acc, id) => {
        acc[id] = nextValue;
        return acc;
      }, {})
    );
    if (reviewState !== "pending") {
      setReviewState("pending");
    }
  };

  return (
    <div id="section-cloud-shield-report" className="report-module-stack">
      {/* 左侧一页纸报告 + 由各维度直接引出的右侧 Check 检查说明（整体水平居中） */}
      <div className="w-full max-w-[1140px] mx-auto space-y-3 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="text-[17px] font-bold text-[#141413]">云盾报告与核查说明</span>
            <span className="text-[13.5px] text-[#52504c]">样张示例（可点击右侧勾选框试操作）</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[13px] sm:text-[13.5px] text-[#52504c]">
            <span>
              左侧 <strong className="font-bold text-[#141413]">7 大维度</strong>同页汇总 · 已核验{" "}
              <strong className="font-bold text-[#1a365d]">{checkedCount}/7</strong> 项
            </span>
            <button
              type="button"
              onClick={handleToggleAll}
              className="text-[12.5px] font-semibold text-[#1a365d] underline underline-offset-4 cursor-pointer hover:text-[#141413]"
            >
              {allChecked ? "清空勾选" : "全部勾选"}
            </button>
          </div>
        </div>

        {/* 统一双栏网格：适度放大整体宽度与字号，保持单页紧凑感 */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.82fr)_minmax(270px,0.78fr)] gap-0">
          {/* Row 0：左侧单页纸报告页眉 / 右侧占位 */}
          <div className="border-t border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div className="pb-2 border-b border-[#141413] flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-[16px] font-bold text-[#141413]">会员云盾报告</span>
              </div>
              <div className="flex items-baseline gap-3 text-[13px]">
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
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Row 1：01 基本信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="01" title="基本信息" checked={checkedDims["01"]} onToggle={handleToggleDim} />
              <div className="border-t border-[#141413] border-b border-[#d6d3cc] divide-y divide-[#ebe8e1] text-[13px] leading-[1.42]">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3.5 gap-y-1.5 py-2">
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[12px]">会员账号</div>
                    <div className="font-semibold text-[#141413] whitespace-nowrap">
                      cntest289 <span className="text-[#1a365d] font-semibold ml-1">VIP2</span>
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[12px]">KYC</div>
                    <div className="font-medium whitespace-nowrap">
                      <span className="text-[#1a365d]">手机通过</span>{" "}
                      <span className="text-[#141413] font-semibold">银行卡不通过</span>
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[12px]">代理</div>
                    <div className="font-semibold text-[#141413]">agent008</div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[12px]">主玩游戏</div>
                    <div className="font-semibold text-[#141413]">体育</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3.5 gap-y-1.5 py-2">
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[12px]">
                      注册时间 <span className="text-[#1a365d] ml-0.5">1年11月26天</span>
                    </div>
                    <div className="text-[#141413]">2024-12-10 14:32:18</div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[12px]">
                      最近登录 <span className="text-[#141413] font-semibold ml-0.5">5天未登录</span>
                    </div>
                    <div className="text-[#141413]">2026-12-01 12:45:36</div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[12px]">最近存款时间</div>
                    <div className="text-[#141413]">2026-11-30 19:28:42</div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[#52504c] text-[12px]">最近提款时间</div>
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
          />

          {/* Row 2：02 账变信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="02" title="账变信息" checked={checkedDims["02"]} onToggle={handleToggleDim} />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[13px] leading-[1.42]">
                  <colgroup>
                    <col className="w-[126px]" />
                    <col />
                    <col className="w-[152px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[12px]">
                      <th className="py-1.5 pl-0 pr-2 font-semibold">类别</th>
                      <th className="py-1.5 px-2.5 font-semibold">明细</th>
                      <th className="py-1.5 pl-2 pr-0 font-semibold text-right whitespace-nowrap">触发时间</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe8e1] border-b border-[#d6d3cc]">
                    {ledgerChangeRows.map((row) => (
                      <tr key={row.item}>
                        <td className="py-1.5 pl-0 pr-2 font-semibold text-[#141413] whitespace-nowrap">{row.item}</td>
                        <td className="py-1.5 px-2.5 text-[#262523]">{row.detail}</td>
                        <td className="py-1.5 pl-2 pr-0 text-right text-[#52504c] whitespace-nowrap">{row.time}</td>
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
          />

          {/* Row 3：03 租卖信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="03" title="租卖信息" checked={checkedDims["03"]} onToggle={handleToggleDim} />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[13px] leading-[1.42]">
                  <colgroup>
                    <col className="w-[126px]" />
                    <col />
                    <col className="w-[152px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[12px]">
                      <th className="py-1.5 pl-0 pr-2 font-semibold">类别</th>
                      <th className="py-1.5 px-2.5 font-semibold">明细</th>
                      <th className="py-1.5 pl-2 pr-0 font-semibold text-right whitespace-nowrap">触发时间</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe8e1] border-b border-[#d6d3cc]">
                    {rentalSaleRows.map((row) => (
                      <tr key={row.item}>
                        <td className="py-1.5 pl-0 pr-2 font-semibold text-[#141413] whitespace-nowrap">{row.item}</td>
                        <td className="py-1.5 px-2.5 text-[#262523]">{row.detail}</td>
                        <td className="py-1.5 pl-2 pr-0 text-right text-[#52504c] whitespace-nowrap">{row.time}</td>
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
          />

          {/* Row 4：04 输赢信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="04" title="输赢信息" checked={checkedDims["04"]} onToggle={handleToggleDim} />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[13px] leading-[1.38]">
                  <colgroup>
                    <col className="w-[126px]" />
                    <col />
                    <col className="w-[80px]" />
                    <col className="w-[80px]" />
                    <col className="w-[80px]" />
                    <col className="w-[88px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[12px]">
                      <th className="py-1.5 pl-0 pr-2 font-semibold">类别</th>
                      <th className="py-1.5 px-2.5 font-semibold">指标</th>
                      <th className="py-1.5 px-1.5 font-semibold text-right whitespace-nowrap">近7天</th>
                      <th className="py-1.5 px-1.5 font-semibold text-right whitespace-nowrap">近14天</th>
                      <th className="py-1.5 px-1.5 font-semibold text-right whitespace-nowrap">近30天</th>
                      <th className="py-1.5 pl-1.5 pr-0 font-semibold text-right whitespace-nowrap">历史数据</th>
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
                              className={`py-1 pl-0 pr-2 font-semibold text-[#141413] align-middle whitespace-nowrap bg-[#ffffff] ${groupBorder}`}
                            >
                              {row.group}
                            </td>
                          )}
                          <td className={`py-1 px-2.5 text-[#262523] whitespace-nowrap ${groupBorder}`}>{row.metric}</td>
                          <td className={`py-1 px-1.5 text-right ${WIN_LOSS_TONE[row.tone[0]]} ${groupBorder}`}>{row.d7}</td>
                          <td className={`py-1 px-1.5 text-right ${WIN_LOSS_TONE[row.tone[1]]} ${groupBorder}`}>{row.d14}</td>
                          <td className={`py-1 px-1.5 text-right ${WIN_LOSS_TONE[row.tone[2]]} ${groupBorder}`}>{row.d30}</td>
                          <td className={`py-1 pl-1.5 pr-0 text-right ${WIN_LOSS_TONE[row.tone[3]]} ${groupBorder}`}>{row.all}</td>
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
          />

          {/* Row 5：05 关联信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="05" title="关联信息" checked={checkedDims["05"]} onToggle={handleToggleDim} />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[13px] leading-[1.38]">
                  <colgroup>
                    <col className="w-[126px]" />
                    <col />
                    <col />
                    <col />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[12px]">
                      <th className="py-1.5 pl-0 pr-2 font-semibold">关联类型</th>
                      <th className="py-1.5 px-2 font-semibold text-center whitespace-nowrap">与被禁用账号</th>
                      <th className="py-1.5 px-2 font-semibold text-center whitespace-nowrap">与高危标签账号</th>
                      <th className="py-1.5 pl-2 pr-0 font-semibold text-center whitespace-nowrap">与批量注册账号</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe8e1] border-b border-[#d6d3cc]">
                    {relationRows.map((row) => (
                      <tr key={row.type}>
                        <td className="py-1 pl-0 pr-2 font-semibold text-[#141413] whitespace-nowrap">{row.type}</td>
                        <td className={`py-1 px-2 text-center ${row.disabled > 0 ? "text-[#141413] font-bold" : "text-[#52504c]"}`}>
                          {row.disabled} 个
                        </td>
                        <td className={`py-1 px-2 text-center ${row.highRisk > 0 ? "text-[#141413] font-bold" : "text-[#52504c]"}`}>
                          {row.highRisk} 个
                        </td>
                        <td className="py-1 pl-2 pr-0 text-center text-[#262523]">{row.lowVip} 个</td>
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
          />

          {/* Row 6：06 红利信息 */}
          <div className="border-x border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-2">
            <div>
              <DimensionTitleRow index="06" title="红利信息" checked={checkedDims["06"]} onToggle={handleToggleDim} />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[13px] leading-[1.38]">
                  <colgroup>
                    <col className="w-[126px]" />
                    <col />
                    <col className="w-[80px]" />
                    <col className="w-[80px]" />
                    <col className="w-[80px]" />
                    <col className="w-[88px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[12px]">
                      <th className="py-1.5 pl-0 pr-2 font-semibold">类别</th>
                      <th className="py-1.5 px-2.5 font-semibold">指标</th>
                      <th className="py-1.5 px-1.5 font-semibold text-right whitespace-nowrap">近7天</th>
                      <th className="py-1.5 px-1.5 font-semibold text-right whitespace-nowrap">近14天</th>
                      <th className="py-1.5 px-1.5 font-semibold text-right whitespace-nowrap">近30天</th>
                      <th className="py-1.5 pl-1.5 pr-0 font-semibold text-right whitespace-nowrap">历史数据</th>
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
                              className={`py-1 pl-0 pr-2 font-semibold text-[#141413] align-middle whitespace-nowrap bg-[#ffffff] ${groupBorder}`}
                            >
                              {row.group}
                            </td>
                          )}
                          <td className={`py-1 px-2.5 text-[#262523] whitespace-nowrap ${groupBorder}`}>{row.metric}</td>
                          <td className={`py-1 px-1.5 text-right ${ratioColor} ${groupBorder}`}>{row.d7}</td>
                          <td className={`py-1 px-1.5 text-right ${ratioColor} ${groupBorder}`}>{row.d14}</td>
                          <td className={`py-1 px-1.5 text-right ${ratioColor} ${groupBorder}`}>{row.d30}</td>
                          <td className={`py-1 pl-1.5 pr-0 text-right ${ratioColor} ${groupBorder}`}>{row.all}</td>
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
          />

          {/* Row 7：07 风控信息 */}
          <div className="border-x border-b border-[#c6c1b8] bg-[#ffffff] px-4 sm:px-5 pt-3 pb-3.5">
            <div>
              <DimensionTitleRow index="07" title="风控信息" checked={checkedDims["07"]} onToggle={handleToggleDim} />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-fixed text-left border-collapse text-[13px] leading-[1.38]">
                  <colgroup>
                    <col className="w-[126px]" />
                    <col />
                    <col className="w-[152px]" />
                    <col className="w-[70px]" />
                  </colgroup>
                  <thead>
                    <tr className="border-t border-b border-[#141413] bg-[#faf9f6] text-[#52504c] text-[12px]">
                      <th className="py-1.5 pl-0 pr-2 font-semibold">类别</th>
                      <th className="py-1.5 px-2.5 font-semibold">明细</th>
                      <th className="py-1.5 px-2 font-semibold text-right whitespace-nowrap">操作时间</th>
                      <th className="py-1.5 pl-2 pr-0 font-semibold text-right whitespace-nowrap">操作人</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ebe8e1] border-b border-[#d6d3cc]">
                    {riskTags.map((item, idx) => (
                      <tr key={`tag-${item.name}-${item.time}`}>
                        {idx === 0 && (
                          <td rowSpan={riskTags.length} className="py-1.5 pl-0 pr-2 font-semibold text-[#141413] align-middle whitespace-nowrap bg-[#ffffff]">
                            风险标签
                          </td>
                        )}
                        <td className="py-1.5 px-2.5 font-semibold text-[#141413]">{item.name}</td>
                        <td className="py-1.5 px-2 text-right text-[#52504c] whitespace-nowrap">{item.time}</td>
                        <td className="py-1.5 pl-2 pr-0 text-right text-[#52504c] whitespace-nowrap">{item.operator}</td>
                      </tr>
                    ))}
                    {deductionRows.map((item, idx) => (
                      <tr key={`ded-${item.type}-${item.time}`}>
                        {idx === 0 && (
                          <td rowSpan={deductionRows.length} className="py-1.5 pl-0 pr-2 font-semibold text-[#141413] align-middle border-t border-[#d6d3cc] whitespace-nowrap bg-[#ffffff]">
                            扣款记录
                          </td>
                        )}
                        <td className={`py-1.5 px-2.5 text-[#141413] ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          <span className="mr-1.5">{item.type}</span>
                          <span className="font-bold">{item.amount}</span>
                        </td>
                        <td className={`py-1.5 px-2 text-right text-[#52504c] whitespace-nowrap ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          {item.time}
                        </td>
                        <td className={`py-1.5 pl-2 pr-0 text-right text-[#52504c] whitespace-nowrap ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          {item.operator}
                        </td>
                      </tr>
                    ))}
                    {riskNotes.map((item, idx) => (
                      <tr key={`note-${item.note}-${item.time}`}>
                        {idx === 0 && (
                          <td rowSpan={riskNotes.length} className="py-1.5 pl-0 pr-2 font-semibold text-[#141413] align-middle border-t border-[#d6d3cc] whitespace-nowrap bg-[#ffffff]">
                            重要备注
                          </td>
                        )}
                        <td className={`py-1.5 px-2.5 font-medium text-[#141413] ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          {item.note}
                        </td>
                        <td className={`py-1.5 px-2 text-right text-[#52504c] whitespace-nowrap ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
                          {item.time}
                        </td>
                        <td className={`py-1.5 pl-2 pr-0 text-right text-[#52504c] whitespace-nowrap ${idx === 0 ? "border-t border-[#d6d3cc]" : ""}`}>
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
          />

          {/* 报告下方：确认通过弹窗 */}
          <div className="pt-4 lg:col-start-1 flex justify-center">
            {reviewState === "pending" ? (
              <div className="w-full max-w-[380px] border border-[#141413] bg-[#ffffff]">
                <div className="px-4 py-2.5 border-b border-[#e7e4de] bg-[#faf9f6] flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold text-[#141413]">
                    核验确认（已勾 {checkedCount}/7）
                  </span>
                  <button
                    type="button"
                    onClick={() => setReviewState("cancelled")}
                    aria-label="关闭核验确认弹窗"
                    className="p-0.5 text-[#52504c] hover:text-[#141413] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="px-4 py-3.5 space-y-1">
                  <p className="text-[14px] font-medium text-[#141413] leading-[1.45]">
                    是否确认审核通过？
                  </p>
                  {!allChecked && (
                    <p className="text-[12.5px] text-[#52504c]">
                      当前尚有 {DIMENSION_IDS.length - checkedCount} 项维度未勾选核对
                    </p>
                  )}
                </div>

                <div className="px-4 py-2.5 border-t border-[#e7e4de] bg-[#faf9f6] flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReviewState("cancelled")}
                    className="px-3 py-1.5 text-[12px] font-medium text-[#52504c] border border-[#c6c1b8] bg-[#ffffff] whitespace-nowrap cursor-pointer hover:border-[#141413] hover:text-[#141413]"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewState("approved")}
                    className="px-3.5 py-1.5 text-[12px] font-semibold text-[#fcfcfb] bg-[#1a365d] whitespace-nowrap cursor-pointer hover:bg-[#142a4a]"
                  >
                    确认通过
                  </button>
                </div>
              </div>
            ) : (
              <div className="w-full max-w-[380px] border border-[#141413] bg-[#faf9f6] px-4 py-3 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-[13px] font-bold text-[#141413]">
                    {reviewState === "approved"
                      ? `已确认审核通过（核验 ${checkedCount}/7 项）`
                      : "已取消本次核验确认"}
                  </div>
                  <div className="text-[12px] text-[#52504c]">
                    {reviewState === "approved"
                      ? "样张流程已完成留痕放行"
                      : "订单保持待复核状态"}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setReviewState("pending")}
                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1a365d] underline underline-offset-4 whitespace-nowrap cursor-pointer hover:text-[#141413]"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>恢复弹窗</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { ReportSubsectionHeader } from "../../ReportSections";

const pillars = [
  {
    id: "01",
    label: "策略引擎",
    title: "覆盖主流体育风控策略",
    items: [
      { k: "拦截规则", v: "13 项异常拆分上线" },
      { k: "操盘早盘", v: "抽水 8/10 · 5/3/1h 盯盘" },
    ],
  },
  {
    id: "02",
    label: "数据时效性",
    title: "B 端 API 接口直连",
    accent: true,
    items: [
      { k: "实时回传", v: "注单 · 流水 · 平均赔" },
      { k: "延迟捕捉", v: "5–10 秒危险球比对" },
    ],
  },
  {
    id: "03",
    label: "外部数据",
    title: "主流盘口百家赔",
    accent: true,
    items: [
      { k: "多源对标", v: "365 · 188 · IM · 平博" },
      { k: "高频刷新", v: "3–5 秒比对优势赔" },
    ],
  },
  {
    id: "04",
    label: "专人审核",
    title: "体育专项审核小组",
    items: [
      { k: "专单专审", v: "TY 一审 20 / 二审 10" },
      { k: "工具复查", v: "3 项工具 + 每日纠偏" },
    ],
  },
];

export const SportsTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack">
      <ReportSubsectionHeader
        title="顶层架构：核心四维协同"
        rightContent={<span>主流策略先拦 · 内外实时数据驱动 · 体育专审兜底</span>}
      />

      <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] pt-5 pb-4 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {pillars.map((pillar) => (
            <div key={pillar.id} className="space-y-2.5">
              <div
                className={`border-t pt-2.5 space-y-0.5 ${
                  pillar.accent ? "border-t-[#1b3b82]" : "border-t-[#cfcbc2]"
                }`}
              >
                <div className="text-sm font-semibold text-[#1b3b82] tabular-nums">
                  {pillar.id} {pillar.label}
                </div>
                <div className="text-base font-semibold text-[#141413]">
                  {pillar.title}
                </div>
              </div>

              <div className="divide-y divide-[#edeae2] text-sm text-[#292524]">
                {pillar.items.map((item) => (
                  <div key={item.k} className="py-1.5 flex items-baseline justify-between gap-2">
                    <span className="font-medium text-[#57534e]">{item.k}</span>
                    <span className="font-medium text-[#141413] tabular-nums text-right">
                      {item.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-3.5 border-t border-[#e5e2da] flex flex-wrap items-baseline justify-between gap-3 text-sm sm:text-base">
          <div className="font-semibold text-[#141413]">
            <span className="text-[#1b3b82] mr-2">协同闭环</span>
            赛前早盘预警 ➔ 赛中秒级防打水与危险球 ➔ 误拦漏拦当日反哺规则
          </div>
          <span className="text-sm text-[#57534e]">
            兼顾正常玩家赔率体验与体育杀率达标
          </span>
        </div>
      </div>
    </div>
  );
};

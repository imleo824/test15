import React from "react";
import { highlightNumbers } from "./utils";

interface DefenseLayerRow {
  level: string;
  name: string;
  focus: string;
  anchor: string;
  problem: string;
  change: string;
  outcome: string;
  status: "可加强" | "执行中";
  statusDetail: string;
  isFoundation?: boolean;
}

const DEFENSE_LAYERS: DefenseLayerRow[] = [
  {
    level: "L0",
    name: "源头控制",
    focus: "权限分级管控",
    anchor: "#section-4.1",
    problem: "一线与对接岗位可跨范围查阅客户资料，未按职责及绑定客户隔离。",
    change: "划分为**「长期、绑定关系、凭单」**三档，对接岗位仅可查绑定客户，接单临时开通、完结即收回。",
    outcome: "实现**按绑定查看、按单授权、完结收回**，从入口收窄敏感资料接触面。",
    status: "可加强",
    statusDetail: "长期已支持 · 绑定试点已上线(WH) / 凭单待上线",
  },
  {
    level: "L1",
    name: "信息管理",
    focus: "统一字段与权限回收",
    anchor: "#section-4.2",
    problem: "敏感字段分散于各页面及财务中台等独立系统，统一管理易遗漏，维护成本较高。",
    change: "盘清字段位置并**统一各系统标准**，回收非必要岗位冗余查看权。",
    outcome: "减少漏管与重复维护，**限制非核心岗位明文查看**。",
    status: "可加强",
    statusDetail: "权限回收中 · 跨系统待统一",
  },
  {
    level: "L2",
    name: "流转管控",
    focus: "群聊与工单规范",
    anchor: "#section-4.3",
    problem: "跨部门长期通过群聊发送敏感资料截图、口头核对，缺少留痕与权限隔离。",
    change: "关闭冗余对接群，高敏业务**全部转入后台工单**，同时从源头压降无效单。",
    outcome: "自动解锁压降约 **15%–20%** 无效单，高敏审核 **100%** 线上留痕。",
    status: "执行中",
    statusDetail: "高敏已转线上 · 低敏待配合切换",
  },
  {
    level: "L3",
    name: "独立监督",
    focus: "专人日常巡检",
    anchor: "#section-4.4",
    problem: "缺少独立日常巡检，越权查数、错派与违规操作难以及时发现。",
    change: "设立**「敏感组 + 稽查组」每日巡检**，核查操作日志，并覆盖聊天软件外发与外部钓鱼排查。",
    outcome: "明文查看降至日均 **0–2 条**，查实违规按规处理，补齐日常监督缺口。",
    status: "执行中",
    statusDetail: "敏感组与稽查组每日巡检",
    isFoundation: true,
  },
];

export const SafetyArchitectureDiagram: React.FC = () => {
  const apertureWidths = ["lg:w-full", "lg:w-[94%]", "lg:w-[88%]", "lg:w-[82%]"];

  return (
    <div id="section-4.0-arch" className="bg-[#efece4] p-5 sm:p-6 border-t border-[#d9d2c5] space-y-5 scroll-mt-18">
      {/* 标题与图例 */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-[#d9d2c5]">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-[16.5px] font-bold text-[#141413] tracking-tight">
            L0–L3 纵深防御屏障（Defense-in-Depth）
          </span>
          <span className="text-[13.5px] text-[#423e3a]">
            逐层收窄高敏信息暴露面，单一防线失守仍由下层兜底
          </span>
        </div>
        <div className="flex items-center gap-5 text-[13.5px] font-medium text-[#423e3a]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#9a3412] inline-block" />
            <span className="text-[#9a3412] font-semibold">可加强（持续加固）</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#1b3b82] inline-block" />
            <span className="text-[#1b3b82] font-semibold">执行中（日常运行）</span>
          </span>
        </div>
      </div>

      {/* 自外向内逐层收窄的四道屏障（桌面端呈现递进防御宽度） */}
      <div className="space-y-3 flex flex-col items-center">
        {DEFENSE_LAYERS.map((layer, idx) => {
          const isExecuting = layer.status === "执行中";
          const accentText = isExecuting ? "text-[#1b3b82]" : "text-[#9a3412]";
          const accentBorder = isExecuting ? "border-l-[#1b3b82]" : "border-l-[#9a3412]";
          const widthClass = apertureWidths[idx];

          return (
            <div
              key={layer.level}
              className={`w-full ${widthClass} bg-[#faf9f6] border border-[#d9d2c5] border-l-[4px] ${accentBorder} px-4 sm:px-5 py-4 space-y-2.5`}
            >
              {/* 层级头部 + 跳转锚点 + 状态 */}
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#e5dfd4]">
                <a href={layer.anchor} className="group inline-flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 no-underline">
                  <span className={`text-[14px] font-bold tabular-nums ${accentText}`}>
                    {layer.level} 防线
                  </span>
                  <span className="font-display text-[17px] font-bold text-[#141413] group-hover:text-[#1b3b82]">
                    {layer.name}
                  </span>
                  <span className="text-[13.5px] font-medium text-[#423e3a]">
                    · {layer.focus} <span className="text-[#1b3b82]">↘</span>
                  </span>
                </a>

                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-[13.5px]">
                  <span className={`font-bold ${accentText}`}>{layer.status}</span>
                  <span className="text-[#4f4a45]">{layer.statusDetail}</span>
                </div>
              </div>

              {/* 层内三列因果摘要 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-2 text-[14px] leading-[1.62]">
                <div>
                  <span className="text-[12.5px] font-bold text-[#4f4a45] block mb-0.5">改造前缺口</span>
                  <p className="text-[#423e3a]">{highlightNumbers(layer.problem)}</p>
                </div>
                <div>
                  <span className="text-[12.5px] font-bold text-[#141413] block mb-0.5">防御措施</span>
                  <p className="text-[#141413] font-medium">{highlightNumbers(layer.change)}</p>
                </div>
                <div>
                  <span className={`text-[12.5px] font-bold block mb-0.5 ${accentText}`}>收敛效果</span>
                  <p className="text-[#292524]">{highlightNumbers(layer.outcome)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 底部收敛终点提示 */}
      <div className="pt-1 flex items-center justify-center gap-3 text-[13.5px] text-[#423e3a] tabular-nums">
        <span className="h-[1px] w-10 bg-[#bfb7a8]" aria-hidden="true" />
        <span>
          最终收口目标：<strong className="text-[#1b3b82] font-semibold">明文查看日均 0–2 条</strong> · 高敏审核 <strong className="text-[#1b3b82] font-semibold">100% 线上留痕</strong>
        </span>
        <span className="h-[1px] w-10 bg-[#bfb7a8]" aria-hidden="true" />
      </div>
    </div>
  );
};

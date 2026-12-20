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
    focus: "权限拆成三档",
    anchor: "#section-4.1",
    problem: "一线和对接岗位能跨范围查客户资料，没有按职责和负责的客户隔开。",
    change: "拆成**「长期、绑定关系、凭单」**三档，对接岗位只能查绑定的客户，接单临时开、审完就收回。",
    outcome: "做到**按绑定查看、按单授权、审完收回**，从入口减少敏感资料接触面。",
    status: "可加强",
    statusDetail: "长期已支持 · 绑定试点已跑通(WH) / 凭单待上线",
  },
  {
    level: "L1",
    name: "信息管理",
    focus: "统一字段与收紧权限",
    anchor: "#section-4.2",
    problem: "敏感字段散在各个页面和财务中台等独立系统里，统一管理易遗漏，维护成本较高。",
    change: "盘清字段位置并**统一各系统标准**，收回非必要岗位的多余查看权。",
    outcome: "减少漏管和重复维护，**拦住非核心岗位看明文**。",
    status: "可加强",
    statusDetail: "权限回收中 · 跨系统待统一",
  },
  {
    level: "L2",
    name: "流转管控",
    focus: "群聊与工单规范",
    anchor: "#section-4.3",
    problem: "跨部门长期在群里发敏感资料截图、口头核对，既没记录也没权限隔离。",
    change: "关停多余对接群，高敏业务**全部改走后台工单**，同时从源头减少无效单。",
    outcome: "自动解锁压降约 **15%–20%** 无效单，高敏审核 **100%** 线上留记录。",
    status: "执行中",
    statusDetail: "高敏已转线上 · 低敏待配合切换",
  },
  {
    level: "L3",
    name: "独立监督",
    focus: "专人日常排查",
    anchor: "#section-4.4",
    problem: "没有独立的日常检查，越权查数、错派和违规操作很难及时发现。",
    change: "设立**「敏感组 + 稽查组」每日巡检**，核查操作日志，并覆盖聊天软件外发与外部钓鱼排查。",
    outcome: "明文查看降到日均 **0–2 条**，查实违规按规处理，补上事后抽查缺口。",
    status: "执行中",
    statusDetail: "敏感组 & 稽查组每天排查",
    isFoundation: true,
  },
];

export const SafetyArchitectureDiagram: React.FC = () => {
  return (
    <div id="section-4.0-arch" className="bg-[#faf9f6] scroll-mt-18">
      {/* 极简标题栏（与 2.0 会员云盾三层架构保持统一） */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 px-4 sm:px-5 py-3.5 bg-[#efece4]">
        <span className="text-[16.5px] font-bold text-[#141413] tracking-tight">
          L0–L3 四道安全防线架构
        </span>
        <div className="flex items-center gap-5 text-[13.5px] font-medium text-[#423e3a]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#9a3412] inline-block" />
            <span className="text-[#9a3412] font-semibold">可加强（持续加固）</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#1b3b82] inline-block" />
            <span className="text-[#1b3b82] font-semibold">执行中（常态运行）</span>
          </span>
        </div>
      </div>

      {/* 自上而下四层结构矩阵 */}
      <div className="bg-[#faf9f6]">
        {/* 桌面端列头 */}
        <div className="hidden lg:grid lg:grid-cols-[204px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_168px] gap-x-6 px-5 py-3 border-b border-[#d9d2c5] bg-[#faf9f6] text-[14px] font-bold text-[#423e3a]">
          <div>防线层级 · 定位</div>
          <div>改造前问题</div>
          <div>核心变化</div>
          <div>解决效果</div>
          <div className="text-right">当前状态</div>
        </div>

        <div className="divide-y divide-[#e5dfd4]">
          {DEFENSE_LAYERS.map((layer) => {
            const isExecuting = layer.status === "执行中";
            return (
              <div
                key={layer.level}
                className={`px-4 sm:px-5 py-4.5 lg:grid lg:grid-cols-[204px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_168px] gap-x-6 gap-y-3 items-start ${
                  layer.isFoundation ? "bg-[#efece4]/50" : "bg-[#faf9f6]"
                }`}
              >
                {/* 第 1 列：层级定位 + 锚点 */}
                <div className="flex items-start justify-between gap-3 lg:block">
                  <a href={layer.anchor} className="group inline-flex flex-col gap-0.5 no-underline">
                    <div className="flex items-center gap-2 tabular-nums">
                      <span
                        className={`w-2 h-2 shrink-0 ${
                          isExecuting ? "bg-[#1b3b82]" : "bg-[#9a3412]"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`text-[13.5px] font-bold ${
                          isExecuting ? "text-[#1b3b82]" : "text-[#9a3412]"
                        }`}
                      >
                        {layer.level}
                      </span>
                      <span className="font-display text-[17.5px] font-bold text-[#141413] group-hover:text-[#1b3b82]">
                        {layer.name}
                      </span>
                    </div>
                    <div className="text-[13.5px] font-semibold text-[#423e3a] pl-4">
                      {layer.focus} <span className="text-[#1b3b82]">↘</span>
                    </div>
                  </a>

                  {/* 移动端状态 */}
                  <div className="lg:hidden text-right shrink-0">
                    <span
                      className={`text-[13.5px] font-bold ${
                        isExecuting ? "text-[#1b3b82]" : "text-[#9a3412]"
                      }`}
                    >
                      {layer.status}
                    </span>
                    <div className="text-[13.5px] text-[#423e3a] mt-0.5">{layer.statusDetail}</div>
                  </div>
                </div>

                {/* 第 2 列：改造前问题 */}
                <div className="space-y-0.5">
                  <div className="lg:hidden text-[13.5px] font-bold text-[#4f4a45]">改造前问题</div>
                  <p className="text-[14.5px] text-[#423e3a] leading-[1.68]">
                    {highlightNumbers(layer.problem)}
                  </p>
                </div>

                {/* 第 3 列：核心变化 */}
                <div className="space-y-0.5">
                  <div className="lg:hidden text-[13.5px] font-bold text-[#141413]">核心变化</div>
                  <p className="text-[14.5px] text-[#141413] font-medium leading-[1.68]">
                    {highlightNumbers(layer.change)}
                  </p>
                </div>

                {/* 第 4 列：解决效果 */}
                <div className="space-y-0.5">
                  <div className="lg:hidden text-[13.5px] font-bold text-[#1b3b82]">解决效果</div>
                  <p className="text-[14.5px] text-[#292524] leading-[1.68]">
                    {highlightNumbers(layer.outcome)}
                  </p>
                </div>

                {/* 第 5 列：当前状态 */}
                <div className="hidden lg:flex flex-col items-end text-right gap-0.5">
                  <span
                    className={`text-[14.5px] font-bold ${
                      isExecuting ? "text-[#1b3b82]" : "text-[#9a3412]"
                    }`}
                  >
                    {layer.status}
                  </span>
                  <span className="text-[13.5px] text-[#423e3a] leading-snug">
                    {layer.statusDetail}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

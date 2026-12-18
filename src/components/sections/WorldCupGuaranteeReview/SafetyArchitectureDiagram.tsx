import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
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
    focus: "权限模式升级",
    anchor: "#section-3.1",
    problem: "一线及对接角色可跨范围调阅客户资料，未按职责范围与服务对象做权限隔离。",
    change: "拆分为「长期、绑定关系、凭单」三档授权，对接角色仅查绑定客户、工单审完即销。",
    outcome: "实现按绑定关系隔离、按单授权与审完即销，从入口严控敏感资料接触面。",
    status: "可加强",
    statusDetail: "长期已支持 · 绑定关系/凭单待支持",
  },
  {
    level: "L1",
    name: "敏感信息治理",
    focus: "跨体系收口与权限收紧",
    anchor: "#section-3.2",
    problem:
      "部分敏感字段分散在不同模块页面乃至财务中台等独立体系中，统一管理与收口易遗漏且成本高。",
    change:
      "盘点分散字段并建立跨体系统一收口口径，同步按最小必要原则回收非必要查看权限。",
    outcome: "消除跨体系分散带来的遗漏与高维护成本，阻断非核心岗位明文接触。",
    status: "可加强",
    statusDetail: "权限回收执行中 · 跨体系待收口",
  },
  {
    level: "L2",
    name: "流转管控",
    focus: "风控工单治理",
    anchor: "#section-3.3",
    problem: "跨部门长期依赖线下群明文报单与核对，流转过程缺乏留痕与权限隔离。",
    change: "关停冗余对接群、高敏业务全面迁入后台工单，并从源头改造消减无效单。",
    outcome: "大幅压降无效咨询单量，高敏审核业务全部实现线上留痕可追溯。",
    status: "执行中",
    statusDetail: "高敏已转线上 · 低敏待配合切换",
  },
  {
    level: "L3",
    name: "独立监督",
    focus: "专职角色巡检",
    anchor: "#section-3.4",
    problem: "缺少独立日常稽查防线，越权查敏、派错及异常操作难以及时发现止损。",
    change: "设立「敏感组 + 稽查组」双线日巡，每日核清操作日志并开展 IM 与外部钓鱼排查。",
    outcome: "明文查看显著收敛并形成常态化追责震慑，筑牢全链路兜底防线。",
    status: "执行中",
    statusDetail: "敏感组 & 稽查组常态日巡",
    isFoundation: true,
  },
];

export const SafetyArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full report-module-stack">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <ReportSectionHeader title="顶层架构：四道安全防线（L0 ➔ L3）" />
        <div className="flex items-center gap-5 text-xs font-medium text-[#57534e]">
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
      <div className="border-t-[2px] border-t-[#141413] border-b border-b-[#cfcbc2] bg-[#faf9f6]">
        {/* 桌面端列头 */}
        <div className="hidden lg:grid lg:grid-cols-[196px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_148px] gap-x-6 px-5 py-2.5 bg-[#f3f1ec] border-b border-[#dcd8ce] text-[12.5px] font-bold text-[#57534e]">
          <div>防线层级 · 定位</div>
          <div>改造前问题</div>
          <div>核心变化</div>
          <div>解决效果</div>
          <div className="text-right">当前状态</div>
        </div>

        <div className="divide-y divide-[#e5e2da]">
          {DEFENSE_LAYERS.map((layer) => {
            const isExecuting = layer.status === "执行中";
            return (
              <div
                key={layer.level}
                className={`border-l-[3.5px] px-4 sm:px-5 py-4 lg:grid lg:grid-cols-[196px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_148px] gap-x-6 gap-y-3 items-start ${
                  isExecuting ? "border-l-[#1b3b82]" : "border-l-[#9a3412]"
                } ${layer.isFoundation ? "bg-[#eef2f7]/55" : ""}`}
              >
                {/* 第 1 列：层级定位 + 锚点 */}
                <div className="flex items-start justify-between gap-3 lg:block">
                  <a href={layer.anchor} className="group inline-flex flex-col gap-0.5 no-underline">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span
                        className={`text-xs font-bold ${
                          isExecuting ? "text-[#1b3b82]" : "text-[#9a3412]"
                        }`}
                      >
                        {layer.level}
                      </span>
                      <span className="font-display text-[16.5px] font-bold text-[#141413] group-hover:text-[#1b3b82] group-hover:underline underline-offset-4">
                        {layer.name}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#57534e]">
                      {layer.focus} <span className="text-[#1b3b82]">↘</span>
                    </div>
                  </a>

                  {/* 移动端状态 */}
                  <div className="lg:hidden text-right shrink-0">
                    <span
                      className={`text-xs font-bold ${
                        isExecuting ? "text-[#1b3b82]" : "text-[#9a3412]"
                      }`}
                    >
                      {layer.status}
                    </span>
                    <div className="text-[11px] text-[#57534e] mt-0.5">{layer.statusDetail}</div>
                  </div>
                </div>

                {/* 第 2 列：改造前问题 */}
                <div className="space-y-0.5">
                  <div className="lg:hidden text-[11px] font-bold text-[#78716c]">改造前问题</div>
                  <p className="text-[13px] text-[#57534e] leading-[1.64]">
                    {highlightNumbers(layer.problem)}
                  </p>
                </div>

                {/* 第 3 列：核心变化 */}
                <div className="space-y-0.5">
                  <div className="lg:hidden text-[11px] font-bold text-[#141413]">核心变化</div>
                  <p className="text-[13px] text-[#141413] font-medium leading-[1.64]">
                    {highlightNumbers(layer.change)}
                  </p>
                </div>

                {/* 第 4 列：解决效果 */}
                <div className="space-y-0.5">
                  <div className="lg:hidden text-[11px] font-bold text-[#1b3b82]">解决效果</div>
                  <p className="text-[13px] text-[#292524] leading-[1.64]">
                    {highlightNumbers(layer.outcome)}
                  </p>
                </div>

                {/* 第 5 列：当前状态 */}
                <div className="hidden lg:flex flex-col items-end text-right gap-0.5">
                  <span
                    className={`text-[13px] font-bold ${
                      isExecuting ? "text-[#1b3b82]" : "text-[#9a3412]"
                    }`}
                  >
                    {layer.status}
                  </span>
                  <span className="text-[11.5px] text-[#57534e] leading-snug">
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

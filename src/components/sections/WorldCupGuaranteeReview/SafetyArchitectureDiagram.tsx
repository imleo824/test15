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
    problem: "原权限仅对应「[[具体信息与模块]]」，未限制「[[能查谁]]」，开通模块即可查全站会员。",
    change: "新增「[[绑定关系、凭单查询]]」两档对象级鉴权，按绑定查客户、接单临时开通。",
    outcome: "WH 试点跑通「[[按绑定查会员]]」对象级拦截，从源头收窄敏感资料接触面。",
    status: "可加强",
    statusDetail: "WH 绑定试点已上线 · 凭单待上线（27 Q1）",
  },
  {
    level: "L1",
    name: "信息管理",
    focus: "统一字段与权限回收",
    anchor: "#section-4.2",
    problem: "敏感字段[[分散于各页面及财务中台]]等独立系统，统一管理易遗漏。",
    change: "盘清字段位置并[[统一各系统标准]]，回收非必要岗位冗余查看权。",
    outcome: "减少漏管与重复维护，[[限制非核心明文查看]]。",
    status: "可加强",
    statusDetail: "权限回收中 · 跨系统待统一",
  },
  {
    level: "L2",
    name: "流转管控",
    focus: "群聊与工单规范",
    anchor: "#section-4.3",
    problem: "跨部门长期通过[[群聊发送敏感截图]]、口头核对，缺少留痕与隔离。",
    change: "关闭冗余对接群，高敏业务[[全部转入后台工单]]，并源头压降无效单。",
    outcome: "自动解锁压降约 [[15%–20%]] 无效单，高敏审核 [[100%]] 线上留痕。",
    status: "执行中",
    statusDetail: "高敏已转线上 · 低敏待配合切换",
  },
  {
    level: "L3",
    name: "独立监督",
    focus: "专人日常巡检",
    anchor: "#section-4.4",
    problem: "[[缺少独立日常巡检]]，越权查数、错派与违规操作难以及时发现。",
    change: "设立「[[敏感组 + 稽查组]]」每日巡检日志，并覆盖外发与钓鱼排查。",
    outcome: "明文查看降至日均 [[0–2 条]]，查实违规按规处理，补齐监督缺口。",
    status: "执行中",
    statusDetail: "敏感组与稽查组每日巡检",
    isFoundation: true,
  },
];

export const SafetyArchitectureDiagram: React.FC = () => {
  const apertureRatios = ["100%", "72%", "46%", "22%"];

  return (
    <div id="section-4.0-arch" className="space-y-3 scroll-mt-18 tabular-nums">
      {/* 标题与图例 */}
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-[16.5px] font-bold text-[#141413] tracking-tight">
            L0–L3 分层防护架构
          </span>
          <span className="text-[13.5px] text-[#52504c]">
            由入口权限到独立巡检逐层收窄接触面，降低单点疏漏影响
          </span>
        </div>
        <div className="flex items-center gap-5 text-[13.5px] font-medium text-[#52504c]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#52504c] inline-block" />
            <span className="text-[#52504c] font-semibold">可加强（持续加固）</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#1a365d] inline-block" />
            <span className="text-[#1a365d] font-semibold">执行中（日常运行）</span>
          </span>
        </div>
      </div>

      <div className="border-t border-t-[#141413] border-b border-b-[#141413] py-4 space-y-4">

      {/* 桌面端列标题 */}
      <div className="hidden lg:grid lg:grid-cols-[220px_minmax(0,1fr)_minmax(0,1.08fr)_minmax(0,1fr)] gap-x-6 pb-2 border-b border-[#d6d3cc] text-[12.5px] font-bold text-[#52504c] tracking-[0.04em]">
        <div>防线与暴露面收敛</div>
        <div>改造前缺口</div>
        <div className="text-[#141413]">防御措施</div>
        <div className="text-[#1a365d]">阶段效果与当前状态</div>
      </div>

      {/* 自外向内四层 Booktabs 横行防线 */}
      <div className="divide-y divide-[#d6d3cc]">
        {DEFENSE_LAYERS.map((layer, idx) => {
          const isExecuting = layer.status === "执行中";
          const accentText = isExecuting ? "text-[#1a365d]" : "text-[#52504c]";
          const barColor = isExecuting ? "bg-[#1a365d]" : "bg-[#52504c]";

          return (
            <div
              key={layer.level}
              className="py-4.5 first:pt-2 last:pb-3 grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)_minmax(0,1.08fr)_minmax(0,1fr)] gap-y-3 gap-x-6 items-start"
            >
              {/* 1. 层级标尺与逐层收窄视觉条 */}
              <div className="space-y-2 lg:pr-3 lg:border-r lg:border-[#ebe8e1]">
                <a href={layer.anchor} className="group block no-underline space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className={`text-[13px] font-bold tracking-[0.04em] ${accentText}`}>
                      {layer.level} 防线
                    </span>
                    <span className={`text-[12.5px] font-bold ${accentText}`}>
                      {layer.status}
                    </span>
                  </div>
                  <div className="font-display text-[17.5px] font-bold text-[#141413] group-hover:text-[#1a365d] leading-snug">
                    {layer.name}
                  </div>
                  <div className="text-[13px] font-medium text-[#52504c]">
                    {layer.focus}
                  </div>
                </a>

                {/* 暴露面逐层收窄标尺 */}
                <div className="pt-1 space-y-1">
                  <div className="h-1.5 w-full bg-[#eeebe4] overflow-hidden">
                    <div className={`h-full ${barColor}`} style={{ width: apertureRatios[idx] }} />
                  </div>
                  <div className="text-[12px] text-[#52504c] leading-tight">
                    {layer.statusDetail}
                  </div>
                </div>
              </div>

              {/* 2. 改造前缺口 */}
              <div className="text-[14px] leading-[1.64]">
                <span className="lg:hidden text-[12px] font-bold text-[#52504c] block mb-0.5">改造前缺口</span>
                <p className="text-[#52504c]">{highlightNumbers(layer.problem)}</p>
              </div>

              {/* 3. 防御措施 */}
              <div className="text-[14px] leading-[1.64]">
                <span className="lg:hidden text-[12px] font-bold text-[#141413] block mb-0.5">防御措施</span>
                <p className="text-[#141413] font-medium">{highlightNumbers(layer.change)}</p>
              </div>

              {/* 4. 收敛效果 */}
              <div className="text-[14px] leading-[1.64]">
                <span className={`lg:hidden text-[12px] font-bold block mb-0.5 ${accentText}`}>阶段效果</span>
                <p className="text-[#262523]">{highlightNumbers(layer.outcome)}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* 底部收敛终点提示 */}
      <div className="pt-3 border-t border-[#f0ede6] flex flex-wrap items-center justify-between gap-2 text-[13.5px] text-[#52504c]">
        <span>四层防护目标</span>
        <span>
          <strong className="text-[#1a365d] font-semibold">明文查看日均 0–2 条</strong>
          <span className="mx-2 text-[#8a857d]" aria-hidden="true">·</span>
          高敏审核 <strong className="text-[#1a365d] font-semibold">100% 线上留痕</strong>
        </span>
      </div>
      </div>
    </div>
  );
};

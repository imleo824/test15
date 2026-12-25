import React from "react";
import { highlightNumbers } from "./utils";

interface DefenseLayerRow {
  level: string;
  tierTag: string;
  name: string;
  focus: string;
  anchor: string;
  problem: string;
  change: string;
  outcome: string;
  status: "可加强" | "执行中";
  statusDetail: string;
  apertureWidth: string;
  surfaceClass: string;
  dividerClass: string;
  pillarBorderClass: string;
}

const DEFENSE_LAYERS: DefenseLayerRow[] = [
  {
    level: "L0",
    tierTag: "入口 · 源头",
    name: "源头控制",
    focus: "权限分级管控",
    anchor: "#section-4.1",
    problem: "原权限仅对应「[[具体信息与模块]]」，未限制「[[能查谁]]」，开通模块即可查全站会员。",
    change: "新增「[[绑定关系、凭单查询]]」两档对象级鉴权，按绑定查客户、接单临时开通。",
    outcome: "维护试点跑通「[[按绑定查会员]]」对象级拦截，从源头收窄敏感资料接触面。",
    status: "可加强",
    statusDetail: "维护绑定试点已上线 · 凭单待上线（27 Q1）",
    apertureWidth: "100%",
    surfaceClass: "bg-[#f5f3ef] border-[#dcd7ce] border-l-[3px] border-l-[#66635e]",
    dividerClass: "lg:border-[#e3dfd7]",
    pillarBorderClass: "border-t-[#66635e]",
  },
  {
    level: "L1",
    tierTag: "数据 · 口径",
    name: "信息管理",
    focus: "统一字段与权限回收",
    anchor: "#section-4.2",
    problem: "敏感字段[[分散于各页面及财务中台]]等独立系统，统一管理易遗漏。",
    change: "盘清字段位置并[[统一各系统标准]]，回收非必要岗位冗余查看权。",
    outcome: "减少漏管与重复维护，[[限制非核心明文查看]]。",
    status: "可加强",
    statusDetail: "权限回收中 · 跨系统待统一",
    apertureWidth: "72%",
    surfaceClass: "bg-[#fcfcfb] border-[#d6d3cc] border-l-[3px] border-l-[#52504c]",
    dividerClass: "lg:border-[#ebe8e1]",
    pillarBorderClass: "border-t-[#52504c]",
  },
  {
    level: "L2",
    tierTag: "过程 · 流转",
    name: "流转管控",
    focus: "群聊与工单规范",
    anchor: "#section-4.3",
    problem: "跨部门长期通过[[群聊发送敏感截图]]、口头核对，缺少留痕与隔离。",
    change: "关闭冗余对接群，高敏业务[[全部转入后台工单]]，并源头压降无效单。",
    outcome: "自动解锁压降约 [[15%–20%]] 无效单，高敏审核 [[100%]] 线上留痕。",
    status: "执行中",
    statusDetail: "高敏已转线上 · 低敏待配合切换",
    apertureWidth: "46%",
    surfaceClass: "bg-[#f6f8fb] border-[#d6dde8] border-l-[3px] border-l-[#1a365d]",
    dividerClass: "lg:border-[#dde3ec]",
    pillarBorderClass: "border-t-[#1a365d]",
  },
  {
    level: "L3",
    tierTag: "兜底 · 监督",
    name: "独立监督",
    focus: "专人日常巡检",
    anchor: "#section-4.4",
    problem: "[[缺少独立日常巡检]]，越权查数、错派与违规操作难以及时发现。",
    change: "设立「[[敏感组 + 稽查组]]」每日巡检日志，并覆盖外发与钓鱼排查。",
    outcome: "明文查看降至日均 [[0–2 条]]，查实违规按规处理，补齐监督缺口。",
    status: "执行中",
    statusDetail: "敏感组与稽查组每日巡检",
    apertureWidth: "22%",
    surfaceClass: "bg-[#f6f8fb] border-[#cfd7e3] border-l-[3px] border-l-[#1a365d]",
    dividerClass: "lg:border-[#d6dde8]",
    pillarBorderClass: "border-t-[#1a365d]",
  },
];

const LAYER_BRIDGES = [
  { label: "收敛访问入口 · 统一跨系统字段标准", tone: "ink" as const },
  { label: "回收静态权限 · 规范动态工单流转", tone: "accent" as const },
  { label: "全程线上留痕 · 支撑每日独立巡检", tone: "accent" as const },
];

const TierElevationMark4: React.FC<{ activeIndex: number }> = ({ activeIndex }) => (
  <svg width="20" height="18" viewBox="0 0 20 18" aria-hidden="true" className="shrink-0">
    {[0, 1, 2, 3].map((i) => {
      const fill =
        i === activeIndex
          ? activeIndex >= 2
            ? "#1a365d"
            : "#52504c"
          : "#d6d3cc";
      return <rect key={i} x="0" y={i * 5} width="20" height="2.6" fill={fill} />;
    })}
  </svg>
);

const LayerBridge: React.FC<{ label: string; tone: "accent" | "ink" }> = ({ label, tone }) => {
  const strokeColor = tone === "accent" ? "#1a365d" : "#8a857d";
  const textColor = tone === "accent" ? "text-[#1a365d]" : "text-[#52504c]";

  return (
    <div className="px-4 sm:px-5 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] items-center py-2">
      <div className="hidden lg:flex justify-center" aria-hidden="true">
        <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
          <line x1="5" y1="0" x2="5" y2="14" stroke={strokeColor} strokeWidth="1" strokeDasharray="2 2" />
          <path d="M1.5 11.5L5 15.5L8.5 11.5" stroke={strokeColor} strokeWidth="1" fill="none" />
        </svg>
      </div>
      <div className="flex items-center justify-center lg:pl-6">
        <span className={`text-[12px] font-medium whitespace-nowrap ${textColor}`}>
          {label}
        </span>
      </div>
    </div>
  );
};

export const SafetyArchitectureDiagram: React.FC = () => {
  return (
    <div id="section-4.0-arch" className="space-y-2.5 scroll-mt-18 tabular-nums">
      {/* 标题与图例：对齐云盾审核三层架构风格 */}
      <div className="flex flex-wrap items-baseline justify-between gap-2.5">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-[17px] font-bold text-[#141413] tracking-tight">
            L0–L3 分层防护架构
          </span>
          <span className="text-[13px] font-semibold text-[#1a365d]">
            自外向内逐层收窄 · 独立巡检兜底
          </span>
        </div>
        <div className="flex items-center gap-5 text-[13px] font-medium text-[#52504c]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#52504c] inline-block" />
            <span>可加强（持续加固）</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#1a365d] inline-block" />
            <span className="text-[#1a365d] font-semibold">执行中（日常运行）</span>
          </span>
        </div>
      </div>

      {/* 出版级四层架构栈：微妙纸色阶梯 + 1px 细框 + 3px 左侧层级脊线 + 层间传导箭头 */}
      <div className="border-t border-t-[#141413] border-b border-b-[#141413] py-5 space-y-0">
        {DEFENSE_LAYERS.map((layer, idx) => {
          const isExecuting = layer.status === "执行中";
          const accentText = isExecuting ? "text-[#1a365d]" : "text-[#52504c]";
          const barColor = isExecuting ? "bg-[#1a365d]" : "bg-[#52504c]";

          return (
            <React.Fragment key={layer.level}>
              <div
                className={`${layer.surfaceClass} border px-4 sm:px-5 py-4 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch`}
              >
                {/* 左侧层级脊柱 */}
                <div
                  className={`lg:pr-5 lg:border-r ${layer.dividerClass} flex flex-row lg:flex-col justify-between items-start gap-2`}
                >
                  <a href={layer.anchor} className="group block no-underline space-y-1">
                    <div className="flex items-center gap-2">
                      <TierElevationMark4 activeIndex={idx} />
                      <span className={`text-[12px] font-semibold ${accentText}`}>
                        {layer.level} · {layer.tierTag}
                      </span>
                    </div>
                    <div
                      className={`text-[18.5px] font-bold leading-tight tracking-tight group-hover:text-[#1a365d] ${
                        isExecuting ? "text-[#1a365d]" : "text-[#141413]"
                      }`}
                    >
                      {layer.name}
                    </div>
                    <div className="text-[12.5px] text-[#52504c] leading-snug">
                      {layer.focus}
                    </div>
                  </a>

                  <div className="shrink-0 text-right lg:text-left lg:pt-1 space-y-1 min-w-[96px] lg:w-full">
                    <div className="flex items-center justify-end lg:justify-between gap-2 text-[12px] font-bold">
                      <span className={accentText}>{layer.status}</span>
                      <span className="hidden lg:inline text-[11.5px] font-medium text-[#66635e]">
                        接触面 {layer.apertureWidth}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#e6e2da] overflow-hidden">
                      <div
                        className={`h-full ${barColor}`}
                        style={{ width: layer.apertureWidth }}
                      />
                    </div>
                  </div>
                </div>

                {/* 右侧三列 Booktabs 开放模块 + 当前状态脚注 */}
                <div className="lg:pl-6 flex flex-col justify-between gap-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-3 items-stretch">
                    <div className={`border-t ${layer.pillarBorderClass} pt-2.5 flex flex-col gap-1 min-w-0`}>
                      <span className="text-[12px] font-bold text-[#52504c] tracking-[0.03em]">
                        改造前缺口
                      </span>
                      <p className="text-[13.5px] text-[#52504c] leading-[1.6]">
                        {highlightNumbers(layer.problem)}
                      </p>
                    </div>

                    <div className={`border-t ${isExecuting ? "border-t-[#1a365d]" : "border-t-[#141413]"} pt-2.5 flex flex-col gap-1 min-w-0`}>
                      <span className="text-[12px] font-bold text-[#141413] tracking-[0.03em]">
                        防御措施
                      </span>
                      <p className="text-[13.5px] text-[#141413] font-medium leading-[1.6]">
                        {highlightNumbers(layer.change)}
                      </p>
                    </div>

                    <div className={`border-t ${layer.pillarBorderClass} pt-2.5 flex flex-col gap-1 min-w-0`}>
                      <span className={`text-[12px] font-bold tracking-[0.03em] ${accentText}`}>
                        阶段效果
                      </span>
                      <p className="text-[13.5px] text-[#262523] leading-[1.6]">
                        {highlightNumbers(layer.outcome)}
                      </p>
                    </div>
                  </div>

                  <div className="text-[12.5px] text-[#52504c] leading-snug">
                    <span className="font-semibold text-[#141413] mr-2">当前进展</span>
                    <span>{layer.statusDetail}</span>
                  </div>
                </div>
              </div>

              {idx < DEFENSE_LAYERS.length - 1 && (
                <LayerBridge
                  label={LAYER_BRIDGES[idx].label}
                  tone={LAYER_BRIDGES[idx].tone}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>     
    </div>
  );
};

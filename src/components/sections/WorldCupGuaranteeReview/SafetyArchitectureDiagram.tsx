import React from "react";
import { highlightNumbers } from "./utils";

interface DefensePillar {
  ref: string;
  name: string;
  detail: string;
  isCore?: boolean;
  isPending?: boolean;
}

interface DefenseLayerRow {
  level: string;
  tierTag: string;
  name: string;
  focus: string;
  anchor: string;
  isAccent?: boolean;
  pillars: DefensePillar[];
  beforeProblem: string;
  surfaceClass: string;
  dividerClass: string;
}

const DEFENSE_LAYERS: DefenseLayerRow[] = [
  {
    level: "L0",
    tierTag: "入口 · 源头",
    name: "源头控制",
    focus: "权限分级管控",
    anchor: "#section-4.1",
    pillars: [
      {
        ref: "01",
        name: "绑定关系鉴权",
        detail: "按账号标签校验会员归属，仅查名下[[绑定会员]]，非绑定直接拦截",
        isCore: true,
      },
      {
        ref: "02",
        name: "凭单临时查询",
        detail: "平时无查询权，[[接单临时开通、完结即收回]]（待工单全面运行后启用）",
        isPending: true,
      },
    ],
    beforeProblem:
      "原权限仅管控「[[具体信息与模块]]」，未限制「[[能查谁]]」，开通模块即可查全站任意会员。",
    surfaceClass: "bg-[#f5f3ef] border-[#d6d3cc] border-l-[3px] border-l-[#66635e]",
    dividerClass: "lg:border-[#ebe8e1]",
  },
  {
    level: "L1",
    tierTag: "数据 · 口径",
    name: "信息管理",
    focus: "隔离信息与调权",
    anchor: "#section-4.2",
    pillars: [
      {
        ref: "01",
        name: "敏感信息隔离",
        detail: "隔离风控等敏感信息与普通业务视图，并统一财务中台等[[跨系统字段与授权标准]]",
        isCore: true,
      },
      {
        ref: "02",
        name: "页面梳理调权",
        detail: "梳理分散在各模块页面的敏感字段，[[按需补充权限并收回多余查看权]]",
      },
    ],
    beforeProblem:
      "[[风控信息未隔离]]、多页面分散且权限混乱，财务中台等[[独立系统各自授权维护]]。",
    surfaceClass: "bg-[#fcfcfb] border-[#d6d3cc] border-l-[3px] border-l-[#52504c]",
    dividerClass: "lg:border-[#ebe8e1]",
  },
  {
    level: "L2",
    tierTag: "过程 · 流转",
    name: "流转管控",
    focus: "群聊与工单规范",
    anchor: "#section-4.3",
    isAccent: true,
    pillars: [
      {
        ref: "01",
        name: "冗余群清理",
        detail: "分类关停 [[20+ 个]]冗余对接群，严格管控群聊敏感截图外发",
      },
      {
        ref: "02",
        name: "高敏转工单",
        detail: "[[7 项高敏审批流程]]全面转入后台工单，审核与放行[[全程线上留痕]]",
        isCore: true,
      },
    ],
    beforeProblem:
      "高敏审批长期依赖[[群聊发送截图与口头核对]]，既衍生无效群单又[[缺少隔离与留痕]]。",
    surfaceClass: "bg-[#f6f8fb] border-[#d6dde8] border-l-[3px] border-l-[#1a365d]",
    dividerClass: "lg:border-[#dde3ec]",
  },
  {
    level: "L3",
    tierTag: "日常 · 监督",
    name: "独立监督",
    focus: "专人日常巡检",
    anchor: "#section-4.4",
    isAccent: true,
    pillars: [
      {
        ref: "01",
        name: "敏感操作日巡",
        detail: "敏感组每日核查[[明文查看]]、异常导出、规则改参及[[异常 IP 访问]]",
        isCore: true,
      },
      {
        ref: "02",
        name: "专项违规稽查",
        detail: "稽查组复核错派与违规放行，覆盖[[忠诚度测试]]与[[敏感词告警]]",
      },
    ],
    beforeProblem:
      "[[缺少独立日常巡检]]，越权查数、错派反弹与内部违规操作难以及时发现。",
    surfaceClass: "bg-[#f6f8fb] border-[#cfd7e3] border-l-[3px] border-l-[#1a365d]",
    dividerClass: "lg:border-[#d6dde8]",
  },
];

const LAYER_BRIDGES = [
  { label: "限制能查谁 → 隔离并理清敏感字段", tone: "ink" as const },
  { label: "收紧多余权限 → 规范线上工单流转", tone: "accent" as const },
  { label: "全程线上留痕 → 支撑每日独立巡检", tone: "accent" as const },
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
    <div className="px-4 sm:px-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] items-center py-2.5">
      <div className="hidden lg:flex justify-center" aria-hidden="true">
        <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
          <line x1="5" y1="0" x2="5" y2="14" stroke={strokeColor} strokeWidth="1" strokeDasharray="2 2" />
          <path d="M1.5 11.5L5 15.5L8.5 11.5" stroke={strokeColor} strokeWidth="1" fill="none" />
        </svg>
      </div>
      <div className="flex items-center justify-center lg:pl-6">
        <span className={`text-[12.5px] font-medium whitespace-nowrap ${textColor}`}>
          {label}
        </span>
      </div>
    </div>
  );
};

export const SafetyArchitectureDiagram: React.FC = () => {
  return (
    <div id="section-4.0-arch" className="space-y-2.5 scroll-mt-18 tabular-nums">
      {/* 标题行：对齐 2.0 / 3.0 三层架构风格 */}
      <div className="flex flex-wrap items-baseline gap-2.5">
        <span className="text-[17px] font-bold text-[#141413] tracking-tight">
          L0–L3 分层防护架构
        </span>
        <span className="text-[13px] font-semibold text-[#1a365d]">
          逐层管控 · 独立巡检
        </span>
      </div>

      {/* 出版级四层架构栈：微妙纸色阶梯 + 1px 细框 + 3px 左侧层级脊线 + 层间传导箭头 */}
      <div className="border-t border-t-[#141413] border-b border-b-[#141413] py-5 space-y-0">
        {DEFENSE_LAYERS.map((layer, idx) => {
          const isAccent = Boolean(layer.isAccent);
          const accentText = isAccent ? "text-[#1a365d]" : "text-[#52504c]";
          const gridColsClass =
            layer.pillars.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-3";

          return (
            <React.Fragment key={layer.level}>
              <div
                className={`${layer.surfaceClass} border px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[148px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch`}
              >
                {/* 左侧层级脊柱：与 2.0 / 3.0 架构保持一致 */}
                <a
                  href={layer.anchor}
                  className={`group block no-underline lg:pr-5 lg:border-r ${layer.dividerClass} flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-2`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <TierElevationMark4 activeIndex={idx} />
                      <span className={`text-[12px] font-semibold ${accentText}`}>
                        {layer.level} · {layer.tierTag}
                      </span>
                    </div>
                    <div
                      className={`text-[19px] font-bold leading-tight tracking-tight group-hover:text-[#1a365d] ${
                        isAccent ? "text-[#1a365d]" : "text-[#141413]"
                      }`}
                    >
                      {layer.name}
                    </div>
                  </div>
                  <div className="text-[12.5px] text-[#52504c] lg:pt-2">
                    {layer.focus}
                  </div>
                </a>

                {/* 右侧模块化管控点 + 单行改造前问题 */}
                <div className="lg:pl-6 flex flex-col justify-between gap-4">
                  <div className={`grid ${gridColsClass} gap-x-6 gap-y-4 items-stretch`}>
                    {layer.pillars.map((item) => {
                      const topRuleClass = item.isPending
                        ? "border-dashed border-t-[#8a857d]"
                        : item.isCore
                        ? isAccent
                          ? "border-t-[#1a365d]"
                          : "border-t-[#141413]"
                        : isAccent
                        ? "border-t-[#52504c]"
                        : "border-t-[#66635e]";

                      const titleColorClass =
                        item.isCore && isAccent
                          ? "text-[#1a365d]"
                          : item.isPending
                          ? "text-[#52504c]"
                          : "text-[#141413]";

                      const refColorClass =
                        item.isCore && isAccent ? "text-[#1a365d]" : "text-[#66635e]";

                      return (
                        <div
                          key={`${layer.level}-${item.ref}`}
                          className={`border-t pt-3 flex flex-col gap-1.5 min-w-0 ${topRuleClass}`}
                        >
                          <div className="flex items-baseline justify-between gap-1.5">
                            <span className={`text-[15.5px] font-bold whitespace-nowrap ${titleColorClass}`}>
                              {item.name}
                            </span>
                            <span className={`text-[12px] font-semibold shrink-0 ${refColorClass}`}>
                              {item.ref}
                            </span>
                          </div>
                          <p className="text-[13.5px] text-[#262523] leading-[1.64]">
                            {highlightNumbers(item.detail)}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-[13px] leading-[1.64] text-[#52504c]">
                    <span className="font-semibold text-[#141413] mr-2">改造前问题</span>
                    {highlightNumbers(layer.beforeProblem)}
                  </p>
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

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
  valueStatement: string;
  anchor: string;
  isAccent?: boolean;
  pillars: DefensePillar[];
  surfaceClass: string;
  dividerClass: string;
}

const DEFENSE_LAYERS: DefenseLayerRow[] = [
  {
    level: "L0",
    tierTag: "源头",
    name: "源头控制",
    focus: "源头不让查",
    valueStatement: "基于[[实际工作内容]]定范围，在源头[[直接不让查]]无关客户。",
    anchor: "#section-4.1",
    pillars: [
      {
        ref: "01",
        name: "绑定关系鉴权",
        detail: "按岗位标签校验归属，非绑定会员[[系统直接拦截]]。",
        isCore: true,
      },
      {
        ref: "02",
        name: "凭单临时查询",
        detail: "平时无权，[[接单临时开通、完结即收回]]（待工单全覆盖后启用）。",
        isPending: true,
      },
    ],
    surfaceClass: "bg-[#f5f3ef] border-[#d6d3cc] border-l-[3px] border-l-[#66635e]",
    dividerClass: "lg:border-[#ebe8e1]",
  },
  {
    level: "L1",
    tierTag: "集中",
    name: "信息管理",
    focus: "集中防漏管",
    valueStatement: "解决权限与敏感信息[[分散难管、容易漏管]]的问题，集中收口权限与字段。",
    anchor: "#section-4.2",
    pillars: [
      {
        ref: "01",
        name: "敏感信息隔离",
        detail: "推进[[敏感信息隔离]]（风控等核心敏感信息已完成隔离），并统一财务中台等独立系统标准。",
        isCore: true,
      },
      {
        ref: "02",
        name: "分散页面调权",
        detail: "梳理各模块散落字段，[[补齐漏配权限并收回多余查看权]]。",
      },
    ],
    surfaceClass: "bg-[#fcfcfb] border-[#d6d3cc] border-l-[3px] border-l-[#52504c]",
    dividerClass: "lg:border-[#ebe8e1]",
  },
  {
    level: "L2",
    tierTag: "流转",
    name: "流转管控",
    focus: "严防外传泄露",
    valueStatement: "管住流转渠道，[[不让敏感信息随便传输和外泄]]。",
    anchor: "#section-4.3",
    isAccent: true,
    pillars: [
      {
        ref: "01",
        name: "关停冗余群聊",
        detail: "分类关停 [[20+ 个]]冗余群，[[禁止在群内传输敏感截图与资料]]。",
      },
      {
        ref: "02",
        name: "高敏转后台工单",
        detail: "[[7 项高敏审批]]全部转入后台工单，[[全程线上留痕]]。",
        isCore: true,
      },
    ],
    surfaceClass: "bg-[#f6f8fb] border-[#d6dde8] border-l-[3px] border-l-[#1a365d]",
    dividerClass: "lg:border-[#dde3ec]",
  },
  {
    level: "L3",
    tierTag: "震慑",
    name: "独立监督",
    focus: "巡检盯防持权人",
    valueStatement: "靠专人巡检形成[[震慑]]，重点盯防[[工作必须有权限、但可能利用职务之便违规]]的人。",
    anchor: "#section-4.4",
    isAccent: true,
    pillars: [
      {
        ref: "01",
        name: "敏感组",
        detail: "每日核查持权岗位[[明文查看、异常导出、改参及异常 IP]]。",
        isCore: true,
      },
      {
        ref: "02",
        name: "稽查组",
        detail: "负责[[日常办公监控、审核预警抽查与外部钓鱼]]排查，并开展[[忠诚度测试及 IM 敏感词告警]]。",
      },
    ],
    surfaceClass: "bg-[#f6f8fb] border-[#cfd7e3] border-l-[3px] border-l-[#1a365d]",
    dividerClass: "lg:border-[#d6dde8]",
  },
];

const LAYER_BRIDGES = [
  { label: "源头卡死能查谁 → 再把分散的权限与敏感信息集中管起来", tone: "ink" as const },
  { label: "后台集中收口 → 再严控流转渠道，杜绝群聊外泄", tone: "accent" as const },
  { label: "流转全程留痕 → 支撑专人巡检，震慑利用职务之便的持权人", tone: "accent" as const },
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
          源头不让查 · 集中防漏 · 严防外泄 · 巡检震慑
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
                  <div className={`text-[12.5px] font-semibold lg:pt-2 ${isAccent ? "text-[#1a365d]" : "text-[#52504c]"}`}>
                    {layer.focus}
                  </div>
                </a>

                {/* 右侧核心价值一句话 + 模块化管控点 */}
                <div className="lg:pl-6 flex flex-col justify-between gap-3.5">
                  <p className="text-[14.5px] font-medium leading-[1.6] text-[#141413]">
                    <span className={`font-bold mr-2 ${isAccent ? "text-[#1a365d]" : "text-[#52504c]"}`}>
                      核心价值
                    </span>
                    {highlightNumbers(layer.valueStatement)}
                  </p>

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
                          className={`border-t pt-2.5 flex flex-col gap-1 min-w-0 ${topRuleClass}`}
                        >
                          <div className="flex items-baseline justify-between gap-1.5">
                            <span className={`text-[15px] font-bold whitespace-nowrap ${titleColorClass}`}>
                              {item.name}
                            </span>
                            <span className={`text-[12px] font-semibold shrink-0 ${refColorClass}`}>
                              {item.ref}
                            </span>
                          </div>
                          <p className="text-[13.5px] text-[#52504c] leading-[1.6]">
                            {highlightNumbers(item.detail)}
                          </p>
                        </div>
                      );
                    })}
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

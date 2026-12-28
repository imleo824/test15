import React from "react";
import { highlightNumbers } from "./utils";
import { SECURITY_METRICS } from "./reportMetrics";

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
  surfaceClass: string;
  dividerClass: string;
}

const DEFENSE_LAYERS: DefenseLayerRow[] = [
  {
    level: "L0",
    tierTag: "源头",
    name: "源头控制",
    focus: "源头不让查",
    anchor: "#section-4.1",
    pillars: [
      {
        ref: "01",
        name: "绑定关系鉴权",
        detail: "按岗位标签校验归属，非绑定会员[[系统直接拒绝查询]]。",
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
    anchor: "#section-4.2",
    pillars: [
      {
        ref: "01",
        name: "分散信息集中隔离",
        detail: "推进[[敏感信息隔离]]（风控已隔离）、多页面归拢管控，并统一财务中台等独立系统标准。",
        isCore: true,
      },
      {
        ref: "02",
        name: "页面权限调整",
        detail: "梳理各页面权限配置，[[补缺失、收多余]]，保留专岗并全程记日志。",
      },
      {
        ref: "03",
        name: "半脱敏全面收紧",
        detail: "对风控信息、手机、卡号、姓名等[[半脱敏展示全面收紧]]，杜绝结合线索被[[「开盒」]]拼凑。",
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
    anchor: "#section-4.3",
    isAccent: true,
    pillars: [
      {
        ref: "01",
        name: "关停冗余群聊",
        detail: `分类关停 [[${SECURITY_METRICS.l2RedundantGroups}]]冗余群，[[禁止在群内传输敏感截图与资料]]。`,
      },
      {
        ref: "02",
        name: "高敏转后台工单",
        detail: `${SECURITY_METRICS.l2TotalWorkflows} 项线下流程全治理：[[${SECURITY_METRICS.l2TicketCount} 项高敏]]转后台工单，${SECURITY_METRICS.l2CancelCount} 项取消、${SECURITY_METRICS.l2AutoUnlockCount} 项自动解锁。`,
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
    anchor: "#section-4.4",
    isAccent: true,
    pillars: [
      {
        ref: "01",
        name: "敏感组",
        detail: "每日核查持权岗位[[明文查看、红利错派、参数/信息修改、异常 IP 与导出]]。",
        isCore: true,
      },
      {
        ref: "02",
        name: "稽查组",
        detail: "负责日常办公监控、审核预警抽查与外部钓鱼排查，并开展[[忠诚度测试及 IM 告警]]。",
      },
    ],
    surfaceClass: "bg-[#f6f8fb] border-[#cfd7e3] border-l-[3px] border-l-[#1a365d]",
    dividerClass: "lg:border-[#d6dde8]",
  },
];

const LAYER_BRIDGES = [
  { label: "源头卡死能查谁 → 再把分散的权限与敏感信息集中管起来", tone: "ink" as const },
  { label: "后台集中管理 → 再严控流转渠道，杜绝群聊外泄", tone: "accent" as const },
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
    <div className="px-4 sm:px-5 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] items-center py-2.5">
      <div className="hidden lg:flex justify-center lg:pr-5" aria-hidden="true">
        <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
          <line x1="5" y1="0" x2="5" y2="14" stroke={strokeColor} strokeWidth="1" strokeDasharray="2 2" />
          <path d="M1.5 11.5L5 15.5L8.5 11.5" stroke={strokeColor} strokeWidth="1" fill="none" />
        </svg>
      </div>
      <div className="flex items-center justify-center lg:pl-6">
        <span className={`text-[12.5px] font-medium whitespace-normal sm:whitespace-nowrap text-center ${textColor}`}>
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
          体系化防护 · 源头不让查 · 集中防漏 · 严防外泄 · 巡检震慑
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
                className={`${layer.surfaceClass} border px-4 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch`}
              >
                {/* 左侧层级脊柱：与 2.0 / 3.0 架构保持一致 */}
                <a
                  href={layer.anchor}
                  className={`group no-underline lg:pr-5 lg:border-r ${layer.dividerClass} flex flex-col justify-center items-center text-center gap-2`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <TierElevationMark4 activeIndex={idx} />
                    <span className={`text-[12px] font-semibold whitespace-nowrap ${accentText}`}>
                      {layer.level} · {layer.tierTag}
                    </span>
                  </div>
                  <div
                    className={`text-[22px] lg:text-[24px] font-bold leading-tight tracking-tight whitespace-nowrap group-hover:text-[#1a365d] ${
                      isAccent ? "text-[#1a365d]" : "text-[#141413]"
                    }`}
                  >
                    {layer.name}
                  </div>
                  <div className={`text-[12.5px] font-semibold whitespace-nowrap ${isAccent ? "text-[#1a365d]" : "text-[#52504c]"}`}>
                    {layer.focus}
                  </div>
                </a>

                {/* 右侧模块化管控点 */}
                <div className="lg:pl-6 flex flex-col justify-center">
                  <div className={`grid ${gridColsClass} gap-3 items-stretch`}>
                    {layer.pillars.map((item) => {
                      const surfaceBorderClass = item.isPending
                        ? "bg-[#faf9f6] border-[#d6d3cc] border-dashed border-t-[#8a857d]"
                        : item.isCore && isAccent
                        ? "bg-[#fcfcfb] border-[#c8d4e3] border-t-[#1a365d]"
                        : item.isCore
                        ? "bg-[#fcfcfb] border-[#dcd8cf] border-t-[#141413]"
                        : isAccent
                        ? "bg-[#fcfcfb] border-[#d6dde8] border-t-[#52504c]"
                        : "bg-[#fcfcfb] border-[#dcd8cf] border-t-[#66635e]";

                      const titleColorClass =
                        item.isCore && isAccent
                          ? "text-[#1a365d]"
                          : item.isPending
                          ? "text-[#52504c]"
                          : "text-[#141413]";

                      const refBadgeClass =
                        item.isCore && isAccent
                          ? "bg-[#1a365d] text-[#fcfcfb]"
                          : "bg-[#efece5] text-[#52504c]";

                      return (
                        <div
                          key={`${layer.level}-${item.ref}`}
                          className={`border border-t-2 p-3.5 flex flex-col gap-2 min-w-0 ${surfaceBorderClass}`}
                        >
                          <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#ebe8e1]">
                            <span className={`text-[15px] font-bold whitespace-nowrap ${titleColorClass}`}>
                              {item.name}
                            </span>
                            <span className={`text-[12px] font-bold px-1.5 py-0.5 leading-none shrink-0 tabular-nums ${refBadgeClass}`}>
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

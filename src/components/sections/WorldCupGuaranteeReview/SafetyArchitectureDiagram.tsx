import React from "react";
import { highlightNumbers } from "./utils";
import { SECURITY_METRICS } from "./reportMetrics";
import { ArchitectureBridge } from "./ArchitectureBridge";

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
  statusNote: string;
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
    focus: "源头限查谁",
    statusNote: "推进中 · 试点",
    anchor: "#section-4.1",
    pillars: [
      {
        ref: "01",
        name: "绑定关系鉴权",
        detail: "按岗位标签校验会员归属，非绑定客户[[系统直接拒绝查询]]。",
        isCore: true,
      },
      {
        ref: "02",
        name: "凭单查询",
        detail: "平时无权查看，[[接单临时开通、完结收回]]（待评估可行性）。",
        isPending: true,
      },
    ],
    surfaceClass: "bg-[#f5f3ef]/60",
    dividerClass: "lg:border-[#ebe8e1]",
  },
  {
    level: "L1",
    tierTag: "集中",
    name: "信息治理",
    focus: "集中防漏管",
    statusNote: "4 项已上线 · 1 项开发中",
    anchor: "#section-4.2",
    pillars: [
      {
        ref: "01",
        name: "分散信息集中隔离",
        detail: "已完成[[信息混放隔离]]与入口归拢，财务中台等跨系统标准统一（开发中）。",
        isCore: true,
      },
      {
        ref: "02",
        name: "角色权限清理",
        detail: "重估历史已授权角色权限，[[取消非必要授权]]并全程记录日志。",
      },
      {
        ref: "03",
        name: "半脱敏展示收紧",
        detail: "非授权场景[[完全隐藏]]风控、手机、卡号与姓名局部位数，防[[开盒拼凑还原身份]]。",
      },
    ],
    surfaceClass: "bg-[#fcfcfb]",
    dividerClass: "lg:border-[#ebe8e1]",
  },
  {
    level: "L2",
    tierTag: "流转",
    name: "流转管控",
    focus: "严防群外泄",
    statusNote: "已上线",
    anchor: "#section-4.3",
    isAccent: true,
    pillars: [
      {
        ref: "01",
        name: "关停冗余群聊",
        detail: `分类关停 ${SECURITY_METRICS.l2RedundantGroups} 冗余业务对接群，[[严禁群内传输敏感截图与资料]]。`,
      },
      {
        ref: "02",
        name: "按优先级分级治理",
        detail: `${SECURITY_METRICS.l2TotalWorkflows} 项核心流程全治理：[[${SECURITY_METRICS.l2CancelCount} 项取消]]、${SECURITY_METRICS.l2AutoSystemCount} 项系统直办、${SECURITY_METRICS.l2TicketCount} 项转工单（${SECURITY_METRICS.l2ManualFallbackCount} 项人工）。`,
        isCore: true,
      },
    ],
    surfaceClass: "bg-[#f6f8fb]/55",
    dividerClass: "lg:border-[#d6dde8]",
  },
  {
    level: "L3",
    tierTag: "震慑",
    name: "独立监督",
    focus: "盯防持权人",
    statusNote: "已上线",
    anchor: "#section-4.4",
    isAccent: true,
    pillars: [
      {
        ref: "01",
        name: "敏感组",
        detail: "每日核查持权岗位明文查看、红利错派、参数修改、[[异常 IP 与导出]]。",
        isCore: true,
      },
      {
        ref: "02",
        name: "稽查组",
        detail: "负责办公监控、预警抽查与钓鱼排查，开展[[忠诚度测试及告警]]。",
      },
    ],
    surfaceClass: "bg-[#f6f8fb]/55",
    dividerClass: "lg:border-[#d6dde8]",
  },
];

const LAYER_BRIDGES = [
  { label: "源头卡死能查谁 → 再把分散的权限与敏感信息集中收口", tone: "ink" as const },
  { label: "后台集中管控 → 再严控流转渠道，切断群聊外泄", tone: "accent" as const },
  { label: "流转全程留痕 → 支撑双线巡检，及时发现并追责违规", tone: "accent" as const },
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
      return <rect key={`tier-${i}`} x="0" y={i * 5} width="20" height="2.6" fill={fill} />;
    })}
  </svg>
);

export const SafetyArchitectureDiagram: React.FC = () => {
  return (
    <div id="section-4.0-arch" className="report-module-stack scroll-mt-18 tabular-nums">
      <div className="space-y-2.5">
      {/* 标题行：对齐 2.0 / 3.0 三层架构风格 */}
      <div className="flex flex-wrap items-baseline gap-2.5">
        <span className="text-[17px] font-bold text-[#141413] tracking-tight">
          L0–L3 分层防护架构
        </span>
        <span className="text-[13px] font-semibold text-[#1a365d]">
          源头限查谁 · 集中防漏管 · 严防群外泄 · 盯防持权人
        </span>
      </div>

      {/* 出版级四层架构栈：Booktabs 横向细线分层，消除盒套盒边框堆砌 */}
      <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] divide-y divide-[#d6d3cc]">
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
                className={`${layer.surfaceClass} px-3 sm:px-4 py-5 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)] gap-4 lg:gap-0 items-stretch`}
              >
                {/* 左侧层级脊柱：与 2.0 / 3.0 架构保持一致 */}
                <a
                  href={layer.anchor}
                  className={`group no-underline lg:pr-5 lg:border-r ${layer.dividerClass} flex flex-col justify-center items-center text-center gap-1.5`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <TierElevationMark4 activeIndex={idx} />
                    <span className={`text-[13px] font-semibold whitespace-nowrap ${accentText}`}>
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
                  <div className={`text-[13px] font-semibold whitespace-nowrap ${isAccent ? "text-[#1a365d]" : "text-[#52504c]"}`}>
                    {layer.focus}
                  </div>
                  <div
                    className={`text-[13px] font-medium whitespace-nowrap pt-0.5 ${
                      isAccent ? "text-[#1a365d]/85" : "text-[#66635e]"
                    }`}
                  >
                    {layer.statusNote}
                  </div>
                </a>

                {/* 右侧无框顶线分栏 */}
                <div className="lg:pl-6 flex flex-col justify-center">
                  <div
                    className={`grid ${gridColsClass} gap-y-4 md:gap-y-0 md:gap-x-0 md:divide-x ${
                      isAccent ? "md:divide-[#d6dde8]" : "md:divide-[#d6d3cc]"
                    } items-stretch`}
                  >
                    {layer.pillars.map((item, pIdx) => {
                      const topRuleClass = item.isPending
                        ? "border-dashed border-t-[#78736a]"
                        : item.isCore && isAccent
                        ? "border-t-[#1a365d]"
                        : "border-t-[#d6d3cc]";

                      const titleColorClass =
                        item.isCore && isAccent
                          ? "text-[#1a365d]"
                          : item.isPending
                          ? "text-[#52504c]"
                          : "text-[#141413]";

                      const refTextClass =
                        item.isCore && isAccent
                          ? "text-[#1a365d]"
                          : "text-[#66635e]";

                      const padClass =
                        pIdx === 0
                          ? "md:pr-5"
                          : pIdx === layer.pillars.length - 1
                          ? "md:pl-5"
                          : "md:px-5";

                      return (
                        <div
                          key={`${layer.level}-${item.ref}`}
                          className={`border-t pt-2.5 pb-2 flex flex-col gap-1.5 min-w-0 ${padClass} ${topRuleClass} ${
                            item.isCore && isAccent ? "bg-[#f6f8fb] px-3 sm:px-3.5 md:px-5" : ""
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className={`text-[15px] font-bold whitespace-nowrap ${titleColorClass}`}>
                              {item.name}
                            </span>
                            <span className={`text-[13px] font-semibold leading-none shrink-0 tabular-nums ${refTextClass}`}>
                              {item.ref}
                            </span>
                          </div>
                          <p className="text-[14px] text-[#262523] leading-[1.62]">
                            {highlightNumbers(item.detail)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {idx < DEFENSE_LAYERS.length - 1 && (
                <ArchitectureBridge
                  label={LAYER_BRIDGES[idx].label}
                  direction="down"
                  tone={LAYER_BRIDGES[idx].tone}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
      </div>
    </div>
  );
};

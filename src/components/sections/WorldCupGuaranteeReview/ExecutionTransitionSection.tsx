import React from "react";

interface ExecutionBridgeRow {
  id: string;
  chapter: string;
  href: string;
  actions: string;
  outcomes: string;
  gaps: string;
}

const EXECUTION_BRIDGE_ROWS: ExecutionBridgeRow[] = [
  {
    id: "1.0",
    chapter: "组织升级",
    href: "#section-1.0",
    actions: "清退全部外包及远程人员，优化绩效考核，改为按组考核质量准确率与全盘 SLA 达标。",
    outcomes: "在职人数压降同时人均单量提升，消除外包泄密与尺度波动，全职聚焦高危疑难单。",
    gaps: "继续松绑高危疑难单压时长压力，强化质检差错刚性追责。",
  },
  {
    id: "2.0",
    chapter: "数据概览",
    href: "#section-2.0",
    actions: "按站点、作弊类型、体育、代理、工作室、高 VIP 六个维度核查风险分布与人工工作量。",
    outcomes: "锁定头部 3 站及体育、代理高发风险；系统分流常规单后，人工审单量明显下降。",
    gaps: "持续跟踪高发站点（Top 3）及体育、代理域套利转移新手法。",
  },
  {
    id: "3.0",
    chapter: "云盾审核",
    href: "#section-3.0",
    actions: "补齐基础字段与线上留痕，上线云盾规则与派单/复审策略，并接入体育与团伙/代理打负专项。",
    outcomes: "系统接管多数常规提款并拦截跨站对打与代理套佣，全盘单均时长与系统差错率同步下降。",
    gaps: "清理流水计算偏差、线下特殊规则、质量追责及代理云盾试运行初期 12 项误报。",
  },
  {
    id: "4.0",
    chapter: "安全合规",
    href: "#section-4.0",
    actions: "围绕 L0–L3 四层防线，收紧跨体系查看权限，关停非必要群聊并建立双线日巡追责。",
    outcomes: "封堵明文查看、批量导出与线下传图泄密，11 项高敏业务全部转工单留痕。",
    gaps: "推进 L0 绑定/凭单权限、L1 财务中台收口及红利流水派错二次校验。",
  },
];

export const ExecutionTransitionSection: React.FC = () => {
  return (
    <section
      id="section-transition-execution"
      aria-label="由总入分：各章举措、成效与待完善事项对照"
      className="border-t-[3px] border-t-[#141413] pt-8 sm:pt-12 pb-4 lg:min-h-[calc(100vh-112px)] flex flex-col justify-between gap-8"
    >
      {/* 上部：过渡主旨 */}
      <div className="space-y-3">
        <div className="text-[13px] font-bold tracking-[0.08em] text-[#1b3b82]">
          第二部分 · 分章展开
        </div>
        <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-bold text-[#141413] tracking-tight leading-[1.2]">
          各模块核心举措、阶段成效与待完善事项
        </h2>
      </div>

      {/* 下部：四大板块「举措 ➔ 成效 ➔ 待完善」对照总表 */}
      <div className="bg-[#f3f1ec] px-5 sm:px-8 py-6 sm:py-7 flex-1 flex flex-col justify-between gap-5">
        <div className="hidden lg:grid lg:grid-cols-[152px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.85fr)_28px] gap-x-6 pb-2.5 border-b border-[#141413] text-[13px] font-bold text-[#57534e]">
          <div>板块章节</div>
          <div>核心举措</div>
          <div>年度成效</div>
          <div>待完善事项</div>
          <div />
        </div>

        <div className="flex-1 flex flex-col justify-between divide-y divide-[#dcd8ce]">
          {EXECUTION_BRIDGE_ROWS.map((row) => (
            <a
              key={row.id}
              href={row.href}
              className="group py-4 lg:py-5 grid grid-cols-1 lg:grid-cols-[152px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.85fr)_28px] gap-y-2.5 gap-x-6 items-baseline hover:bg-[#faf9f6] px-3 -mx-3 no-underline transition-colors"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="text-sm font-bold text-[#1b3b82] tabular-nums">
                  {row.id}
                </span>
                <span className="font-display text-[18px] sm:text-[19px] font-bold text-[#141413] group-hover:text-[#1b3b82]">
                  {row.chapter}
                </span>
              </div>

              <div className="space-y-1">
                <span className="lg:hidden text-xs font-bold text-[#57534e] block">
                  核心举措
                </span>
                <p className="text-[13.5px] sm:text-[14px] text-[#292524] leading-[1.65]">
                  {row.actions}
                </p>
              </div>

              <div className="space-y-1">
                <span className="lg:hidden text-xs font-bold text-[#1b3b82] block">
                  年度成效
                </span>
                <p className="text-[13.5px] sm:text-[14px] text-[#141413] font-medium leading-[1.65]">
                  {row.outcomes}
                </p>
              </div>

              <div className="space-y-1">
                <span className="lg:hidden text-xs font-bold text-[#9a3412] block">
                  待完善事项
                </span>
                <p className="text-[13.5px] text-[#57534e] leading-[1.65]">
                  {row.gaps}
                </p>
              </div>

              <div className="hidden lg:flex justify-end text-sm font-semibold text-[#78716c] group-hover:text-[#1b3b82]">
                ↘
              </div>
            </a>
          ))}
        </div>

        <div className="pt-3 border-t border-[#dcd8ce] flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#57534e]">
          <span>上述业务短板与安全加固项，统一在文末收口安排落地计划。</span>
          <a
            href="#section-5.0"
            className="font-semibold text-[#1b3b82] hover:underline underline-offset-4 no-underline"
          >
            5.0 后续计划（收口安排）↘
          </a>
        </div>
      </div>
    </section>
  );
};

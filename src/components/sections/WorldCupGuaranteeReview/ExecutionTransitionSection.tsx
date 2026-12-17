import React from "react";

interface ExecutionBridgeRow {
  id: string;
  chapter: string;
  href: string;
  actions: string;
  outcomes: string;
}

const EXECUTION_BRIDGE_ROWS: ExecutionBridgeRow[] = [
  {
    id: "1.0",
    chapter: "组织升级",
    href: "#section-1.0",
    actions: "清退全部外包及远程人员，推行「组长负责 + 末位淘汰」按组考核，明确四个职场分工与专审队列。",
    outcomes: "在职人数压降同时人均单量提升，消除外包泄密与尺度波动，场地全职集中处理高危疑难单。",
  },
  {
    id: "2.0",
    chapter: "数据概览",
    href: "#section-2.0",
    actions: "按站点、作弊类型、体育、代理、工作室、高 VIP 六个维度核查风险分布与人工工作量。",
    outcomes: "锁定头部 3 站及体育、代理高发风险；系统分流常规单后，人工审单量明显下降。",
  },
  {
    id: "3.0",
    chapter: "安全合规",
    href: "#section-3.0",
    actions: "建成 L0–L3 四层防线，集中收口跨体系敏感字段、收紧查看权限，关停非必要群聊并建立日巡追责。",
    outcomes: "封堵明文查看、批量导出与线下传图泄密通道，11 项高敏业务全部转工单留痕，修补红利错派漏洞。",
  },
  {
    id: "4.0",
    chapter: "云盾审核",
    href: "#section-4.0",
    actions: "先补齐基础字段与线上留痕，再上线云盾规则与派单/复审策略，实现低风险秒放、高风险人审兜底。",
    outcomes: "系统接管多数常规提款，压降人力与全盘单均时长，审单差错率降至年内低位。",
  },
  {
    id: "5.0",
    chapter: "专项升级",
    href: "#section-5.0",
    actions: "针对体育盘口与跨站团伙/代理打负开展专项治理，落地同局关联、百家赔/危险球工具及三轨识别模型。",
    outcomes: "把一线排查经验固化进系统工具与模型，有效拦截跨站对打、无关联聚团及 AB 线代理套佣。",
  },
];

export const ExecutionTransitionSection: React.FC = () => {
  return (
    <section
      id="section-transition-execution"
      aria-label="由总入分：各章举措与效果对照"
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

      {/* 下部：五大板块「举措 ➔ 成效」极简对照总表 */}
      <div className="bg-[#f3f1ec] px-5 sm:px-8 py-6 sm:py-7 flex-1 flex flex-col justify-between gap-5">
        <div className="hidden lg:grid lg:grid-cols-[164px_minmax(0,1fr)_minmax(0,1fr)_32px] gap-x-8 pb-2.5 border-b border-[#141413] text-[13px] font-bold text-[#57534e]">
          <div>板块章节</div>
          <div>核心举措</div>
          <div>阶段成效</div>
          <div />
        </div>

        <div className="flex-1 flex flex-col justify-between divide-y divide-[#dcd8ce]">
          {EXECUTION_BRIDGE_ROWS.map((row) => (
            <a
              key={row.id}
              href={row.href}
              className="group py-4 lg:py-5 grid grid-cols-1 lg:grid-cols-[164px_minmax(0,1fr)_minmax(0,1fr)_32px] gap-y-2.5 gap-x-8 items-baseline hover:bg-[#faf9f6] px-3 -mx-3 no-underline transition-colors"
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
                <p className="text-[14px] text-[#292524] leading-[1.65]">
                  {row.actions}
                </p>
              </div>

              <div className="space-y-1">
                <span className="lg:hidden text-xs font-bold text-[#1b3b82] block">
                  阶段成效
                </span>
                <p className="text-[14px] text-[#141413] font-medium leading-[1.65]">
                  {row.outcomes}
                </p>
              </div>

              <div className="hidden lg:flex justify-end text-sm font-semibold text-[#78716c] group-hover:text-[#1b3b82]">
                ↘
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

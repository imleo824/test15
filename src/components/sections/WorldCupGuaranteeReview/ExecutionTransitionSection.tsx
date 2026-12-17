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
    actions: "清退全部外包及远程人员，推行「组长负责 + 末位淘汰」按组考核机制，明确四个职场人员分工与专审队列。",
    outcomes: "在职人数压降的同时人均承载量提升，消除外包泄密风险与审核尺度波动，场地全职人员集中处理高危疑难订单。",
  },
  {
    id: "2.0",
    chapter: "数据概览",
    href: "#section-2.0",
    actions: "围绕站点、作弊类型、体育、代理、工作室、高 VIP 六个维度开展数据核查，厘清风险分布特征与人工工作量结构。",
    outcomes: "定位头部高危站点及体育、代理两类高发风险领域，验证系统策略分流常规订单后人工审核量显著下滑。",
  },
  {
    id: "3.0",
    chapter: "安全合规",
    href: "#section-3.0",
    actions: "构建「L0 源头控制 — L1 敏感信息治理 — L2 线上工单 — L3 日巡稽查」四层全平台防线，集中收口分散于各模块及财务中台的敏感字段并收紧查看权限、关停非必要群聊并建立违规追责机制。",
    outcomes: "基本封堵后台明文查看、批量导出及线下群传图等泄密通道，11 项高敏业务实现全量工单留痕，重点整改红利发放合规漏洞。",
  },
  {
    id: "4.0",
    chapter: "云盾审核",
    href: "#section-4.0",
    actions: "优先推进基础字段治理与线上留痕，进而部署云盾规则与策略体系，实现低风险自动秒放、高风险人工审核及复审兜底。",
    outcomes: "系统策略接管多数常规提款审核，显著压降人力配置与全盘单均时长，审单差错率降至阶段低位。",
  },
  {
    id: "5.0",
    chapter: "专项升级",
    href: "#section-5.0",
    actions: "针对体育盘口与跨站团伙/代理打负两类高发风险开展专项治理，落地同局关联、百家赔/危险球工具及三轨识别模型。",
    outcomes: "将一线体育及团伙排查经验固化为系统工具与识别模型，有效拦截跨站对打、无关联聚团及 AB 线代理套佣。",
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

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
    actions: "清退全部外包和远程员工，改为「组长负责 + 末位淘汰」按组考核，理顺四个职场的人员分工和专审队列。",
    outcomes: "人少了但人均承载更高，消除了外包泄密和质量波动，场地全职集中专攻高危疑难单。",
  },
  {
    id: "2.0",
    chapter: "数据概览",
    href: "#section-2.0",
    actions: "按站点、作弊类型、体育、代理、工作室、高 VIP 六个维度核查实际数据，摸清风险分布和人工工作量结构。",
    outcomes: "锁定头部高危站点与体育/代理两大重灾区，验证系统接走常规单后人工单量明显下滑。",
  },
  {
    id: "3.0",
    chapter: "安全合规",
    href: "#section-3.0",
    actions: "搭建「L0 拆权 — L1 熔断 — L2 留痕 — L3 日巡稽查」四道全平台防线，并对违规行为按规追责。",
    outcomes: "后台明文查看和批量导出权限基本封住，日常违规能当天巡查定位并挽损，正重点修复红利错派漏洞。",
  },
  {
    id: "4.0",
    chapter: "云盾审核",
    href: "#section-4.0",
    actions: "先治理基础字段和线上留痕，再上线云盾规则和策略体系，实现低危秒放、高危转人工并配合复审兜底。",
    outcomes: "系统接管了大部分常规提款，大幅省人、全盘审核明显提速，审单出错率压到历史新低。",
  },
  {
    id: "5.0",
    chapter: "专项升级",
    href: "#section-5.0",
    actions: "针对体育盘口、敏感外泄和团伙/代理打负三个顽疾做专项整改，开发排查工具并切换为线上工单。",
    outcomes: "堵住了跨部门微信群传图的泄密口子，把一线排查经验做成系统工具和模型，直接拦下大额套利。",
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
          各模块做了什么、效果如何、还差什么
        </h2>
      </div>

      {/* 下部：五大板块「动作 ➔ 效果」极简对照总表 */}
      <div className="bg-[#f3f1ec] px-5 sm:px-8 py-6 sm:py-7 flex-1 flex flex-col justify-between gap-5">
        <div className="hidden lg:grid lg:grid-cols-[164px_minmax(0,1fr)_minmax(0,1fr)_32px] gap-x-8 pb-2.5 border-b border-[#141413] text-[13px] font-bold text-[#57534e]">
          <div>板块章节</div>
          <div>具体做了什么</div>
          <div>取得了什么效果</div>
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
                  具体做了什么
                </span>
                <p className="text-[14px] text-[#292524] leading-[1.65]">
                  {row.actions}
                </p>
              </div>

              <div className="space-y-1">
                <span className="lg:hidden text-xs font-bold text-[#1b3b82] block">
                  取得了什么效果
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

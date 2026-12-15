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
    actions: "全面清退外包与远程用工，推行「组长负责制 + 末位淘汰」按组竞争，重构四职场职能协同与专审队列。",
    outcomes: "编制精简而总承载力不降反升，消除低效与泄密隐患，将全职兵力集中至高危疑难单。",
  },
  {
    id: "2.0",
    chapter: "数据概览",
    href: "#section-2.0",
    actions: "按站点、作弊品类、体育、代理、工作室及高 VIP 六大维度穿透核查，摸清盘面风险集中度与人工负荷结构。",
    outcomes: "精准锁定头部高危站点与体育/代理主战场，实证系统分流后人工队列正向“减量提难”迁移。",
  },
  {
    id: "3.0",
    chapter: "安全合规",
    href: "#section-3.0",
    actions: "落成「L0 拆权 — L1 熔断 — L2 留痕 — L3 日巡稽查」四道全平台内控防线，并对违规行为执行定量追责。",
    outcomes: "后台敏感明文回显与导出越权窗口基本收口，实现异常行为日巡定位与经济挽损（红利错派回归待纠偏）。",
  },
  {
    id: "4.0",
    chapter: "云盾审核",
    href: "#section-4.0",
    actions: "先治理标准字段与线上流转，再搭建三层规则/模型引擎，上线“系统秒放低危 + 人工专审高危”智能派单。",
    outcomes: "系统规模化接管常规提款，实现大幅降本、全盘审单显著提速，并将质检差错率压降至历史低位。",
  },
  {
    id: "5.0",
    chapter: "专项升级",
    href: "#section-5.0",
    actions: "聚焦体育盘口、敏感外泄工单化、团伙三轨及代理打负模型三大顽疾，开展全流程重构与工具研发。",
    outcomes: "封堵跨部门线下流转黑盒与原有规则盲区，将一线攻防经验固化为可持续复用的排查工具与识别模型。",
  },
];

export const ExecutionTransitionSection: React.FC = () => {
  return (
    <section
      id="section-transition-execution"
      aria-label="由总入分：举措落地与实效展开"
      className="border-t-[3px] border-t-[#141413] pt-8 sm:pt-12 pb-4 lg:min-h-[calc(100vh-112px)] flex flex-col justify-between gap-8"
    >
      {/* 上部：过渡主旨与章节导读 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
        <div className="lg:col-span-7 space-y-3">
          <div className="text-[13px] font-bold tracking-[0.08em] text-[#1b3b82]">
            第二部分 · 由总入分
          </div>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-bold text-[#141413] tracking-tight leading-[1.2]">
            具体做了什么，取得了什么效果
          </h2>
        </div>

        <div className="lg:col-span-5 lg:pb-1">
          <p className="text-[14.5px] sm:text-[15.5px] text-[#292524] leading-[1.72] border-l-2 border-[#1b3b82] pl-4">
            前章明确了风控理念转向、核心指标进度与当前所处阶段；以下 <strong className="font-semibold text-[#141413]">1.0 – 5.0</strong> 将沿五大业务战场，逐一展开具体落地举措与实盘验证效果（<strong className="font-semibold text-[#141413]">6.0</strong> 收口后续闭环路径）。
          </p>
        </div>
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

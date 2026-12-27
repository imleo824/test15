import React from "react";
import { highlightNumbers } from "./utils";

/* -------------------------------------------------------------------------- */
/*  3.2 系统派单                                                               */
/* -------------------------------------------------------------------------- */

interface DispatchPillar {
  id: string;
  item: string;
  tag: string;
  before: string;
  now: string;
}

const dispatchPillars: DispatchPillar[] = [
  {
    id: "01",
    item: "连审隔离",
    tag: "回避关联",
    before: "无连续派单限制，[[存在熟人照顾与廉洁隐患]]。",
    now: "强制执行[[同代理不连审]]规则（同一代理不连续派给同一个人审核），[[打断固定对应关系]]。",
  },
  {
    id: "02",
    item: "随机派单",
    tag: "随机打散",
    before: "线下人工分配，容易出现[[固定人员长期对接固定代理线]]的情况。",
    now: "全部改为[[系统随机分配]]，[[取消人工指定与线下分单]]。",
  },
  {
    id: "03",
    item: "修改留痕",
    tag: "限权可溯",
    before: "派单调整、更换审核人或状态修改多在线下口头安排，[[缺少统一权限限制与依据记录]]，事后难溯源。",
    now: "[[仅限授权管理修改审核人]]，所有改派[[线上全程留痕]]，记录[[原/新审核人]]、[[时间]]及[[原因]]。",
  },
];

export const AgentDispatchExhibit: React.FC = () => {
  return (
    <div className="space-y-7 tabular-nums">
      {/* 一、机制示意图 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[15.5px] sm:text-[16px] font-bold text-[#141413]">
            随机派单与改派留痕机制示意
          </span>
          <span className="text-[13px] sm:text-[13.5px] text-[#52504c]">
            主路径：连审隔离 + 随机分单 · 异常路径：授权改派 + 全程留痕
          </span>
        </div>

        <div className="hidden md:block border-t border-t-[#141413] border-b border-b-[#d6d3cc] py-5">
          <svg
            viewBox="0 0 960 202"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="代理系统派单机制图：佣金单进入后先执行同代理不连审规则屏蔽上期经办人，再从合格在岗池随机派单；若发生异常改派，必须经授权管理角色提交并强制记录原/新审核人、修改人、时间及原因。"
          >
            {/* 主路径：入单 */}
            <rect x="4" y="28" width="152" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
            <text x="80" y="55" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              代理佣金单入口
            </text>
            <text x="80" y="77" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
              AG_xxx 待审订单
            </text>

            {/* 箭头 1 */}
            <line x1="156" y1="62" x2="196" y2="62" stroke="#141413" strokeWidth="1" />
            <polygon points="193,58.5 201,62 193,65.5" fill="#141413" />

            {/* 节点 1：连审隔离 */}
            <rect x="201" y="16" width="214" height="92" fill="#f5f3ef" stroke="#141413" strokeWidth="1" />
            <text x="308" y="39" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              01 · 连审隔离（不连审）
            </text>
            <text x="308" y="61" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              自动屏蔽上期经办人
            </text>
            {/* 迷你示意：跳过甲 */}
            <rect x="225" y="73" width="54" height="22" fill="#fcfcfb" stroke="#8a857d" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="229" y1="92" x2="275" y2="76" stroke="#66635e" strokeWidth="1" />
            <text x="252" y="88" textAnchor="middle" fill="#66635e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              甲 跳过
            </text>
            <text x="296" y="88" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              保留 → 乙 / 丙 / 丁
            </text>

            {/* 箭头 2 */}
            <line x1="415" y1="62" x2="455" y2="62" stroke="#1a365d" strokeWidth="1.2" />
            <polygon points="452,58.5 460,62 452,65.5" fill="#1a365d" />

            {/* 节点 2：合格池随机派单 */}
            <rect x="460" y="16" width="236" height="92" fill="#f6f8fb" stroke="#1a365d" strokeWidth="1" />
            <text x="578" y="39" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              02 · 随机派单（系统分配）
            </text>
            <text x="578" y="61" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              合格在岗池随机抽取
            </text>
            {/* 三个候选节点 */}
            <rect x="484" y="73" width="52" height="22" fill="#fcfcfb" stroke="#8a857d" strokeWidth="1" />
            <text x="510" y="88" textAnchor="middle" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              专岗乙
            </text>
            <rect x="552" y="73" width="52" height="22" fill="#1a365d" stroke="#1a365d" strokeWidth="1" />
            <text x="578" y="88" textAnchor="middle" fill="#fcfcfb" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              专岗丙
            </text>
            <rect x="620" y="73" width="52" height="22" fill="#fcfcfb" stroke="#8a857d" strokeWidth="1" />
            <text x="646" y="88" textAnchor="middle" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              专岗丁
            </text>

            {/* 箭头 3 */}
            <line x1="696" y1="62" x2="738" y2="62" stroke="#1a365d" strokeWidth="1.2" />
            <polygon points="735,58.5 743,62 735,65.5" fill="#1a365d" />

            {/* 节点 4：派单落账 */}
            <rect x="743" y="28" width="213" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
            <text x="849.5" y="55" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              进入 03 人工审核队列
            </text>
            <text x="849.5" y="77" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
              初始派单轨迹自动记录
            </text>

            {/* 下方异常改派支路 */}
            <path d="M 849.5 96 V 158 H 768" fill="none" stroke="#52504c" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="771,154.5 763,158 771,161.5" fill="#52504c" />
            <text x="849.5" y="130" textAnchor="end" dx="-10" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              离岗 / 异常需改派
            </text>

            {/* 03 修改留痕长条 */}
            <rect x="201" y="130" width="562" height="56" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
            <text x="223" y="154" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              03 · 修改留痕与权限校验
            </text>
            <text x="223" y="174" fill="#262523" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
              仅限授权管理角色改派 · 强制填写原因 · 同步留痕：原审核人 / 新审核人 / 修改人 / 时间
            </text>
            <line x1="201" y1="158" x2="80" y2="158" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 3" />
            <text x="140" y="150" textAnchor="middle" fill="#66635e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              全程可追溯
            </text>
            <path d="M 80 158 V 102" fill="none" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="76.5,104 80,96 83.5,104" fill="#8a857d" />
          </svg>
        </div>

        {/* 移动端简洁步骤 */}
        <div className="md:hidden border-t border-t-[#141413] border-b border-b-[#d6d3cc] divide-y divide-[#eeebe4] text-[13.5px]">
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#141413]">1. 连审隔离</span>
            <span className="text-[#52504c] text-right">屏蔽上期经办人</span>
          </div>
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#1a365d]">2. 随机派单</span>
            <span className="text-[#52504c] text-right">合格在岗池内随机抽取</span>
          </div>
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#141413]">3. 改派留痕</span>
            <span className="text-[#52504c] text-right">授权管理角色操作并记原因</span>
          </div>
        </div>
      </div>

      {/* 二、三栏改造对照账本（替代原本单薄的 3 行表格） */}
      <div className="border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#ebe8e1] items-stretch">
        {dispatchPillars.map((pillar) => (
          <div
            key={pillar.id}
            className="py-5 sm:py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col"
          >
            <div className="space-y-3.5">
              <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#eeebe4]">
                <div className="flex items-baseline gap-2">
                  <span className="text-[13px] font-semibold text-[#1a365d] tabular-nums">{pillar.id}</span>
                  <span className="text-[16.5px] font-bold text-[#141413]">{pillar.item}</span>
                </div>
                <span className="text-[12.5px] font-medium text-[#52504c]">{pillar.tag}</span>
              </div>

              <div className="space-y-2.5">
                <div>
                  <div className="text-[12px] font-semibold text-[#66635e] mb-1">原来做法</div>
                  <p className="text-[13.5px] sm:text-[14px] text-[#52504c] leading-[1.64]">
                    {highlightNumbers(pillar.before)}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[#8a857d]" aria-hidden="true">
                  <span className="h-[1px] w-4 bg-[#d6d3cc]" />
                  <span className="text-[12px] leading-none">↓</span>
                  <span className="h-[1px] flex-1 bg-[#eeebe4]" />
                </div>

                <div>
                  <div className="text-[12px] font-semibold text-[#1a365d] mb-1">现在机制</div>
                  <p className="text-[14px] sm:text-[14.5px] text-[#141413] leading-[1.64]">
                    {highlightNumbers(pillar.now)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  3.4 人工审核                                                               */
/* -------------------------------------------------------------------------- */

interface ManualPillar {
  id: string;
  item: string;
  tag: string;
  before: string;
  now: string;
}

const manualPillars: ManualPillar[] = [
  {
    id: "01",
    item: "下级风控明细",
    tag: "线上留痕",
    before: "线下逐个记录每个代理下级的风控明细，[[月底依赖人工汇总]]，耗时长且难回查。",
    now: "改由[[线上系统直接记录与留痕]]，[[取消月底人工汇总]]，支持[[随时回查]]。",
  },
  {
    id: "02",
    item: "核验原始数据",
    tag: "同屏直查",
    before: "线上已有审核数据不全，需另用 [[Excel]] 补充核验所需的[[原始数据]]。",
    now: "补齐审核所需原始数据并[[统一接入线上页面]]，不再依赖 [[Excel]] 导表补数。",
  },
];

export const AgentManualAuditExhibit: React.FC = () => {
  return (
    <div className="space-y-7 tabular-nums">
      {/* 一、作业链路前后对照示意 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[15.5px] sm:text-[16px] font-bold text-[#141413]">
            人工审单作业链路前后对比
          </span>
          <span className="text-[13px] sm:text-[13.5px] text-[#52504c]">
            将「导表补数 + 线下抄录 + 月底汇总」改为同一线上页面完成
          </span>
        </div>

        <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] divide-y divide-[#ebe8e1]">
          {/* 改造前 */}
          <div className="py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-[136px_minmax(0,1fr)] gap-4 lg:gap-6 items-center">
            <div>
              <div className="text-[13.5px] font-semibold text-[#52504c]">改造前</div>
              <div className="text-[12px] text-[#66635e] mt-0.5">线下拼接 · 导表</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-2 sm:gap-2.5 items-center">
              {[
                { title: "线上审单页", sub: "数据展示不全" },
                { title: "Excel 补数", sub: "导出原始数据" },
                { title: "线下风控表", sub: "逐个手工抄录" },
                { title: "月底汇总", sub: "耗时长 · 难回查" },
              ].map((node, i, arr) => (
                <React.Fragment key={node.title}>
                  <div className="border border-dashed border-[#8a857d] bg-[#f5f3ef] px-3 py-2.5 text-center sm:text-left">
                    <div className="text-[13.5px] font-semibold text-[#52504c]">{node.title}</div>
                    <div className="text-[12px] text-[#66635e] mt-0.5">{node.sub}</div>
                  </div>
                  {i < arr.length - 1 && (
                    <span className="hidden sm:inline text-[#8a857d] text-[13px] text-center" aria-hidden="true">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* 改造后 */}
          <div className="py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-[136px_minmax(0,1fr)] gap-4 lg:gap-6 items-center">
            <div>
              <div className="text-[13.5px] font-semibold text-[#1a365d]">改造后</div>
              <div className="text-[12px] text-[#52504c] mt-0.5">线上完成 · 直查</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[1.25fr_auto_1fr] gap-2.5 items-center">
              <div className="border border-[#1a365d] bg-[#f6f8fb] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="text-[14px] font-bold text-[#1a365d]">线上统一审单工作台</div>
                  <div className="text-[12.5px] text-[#262523] mt-0.5">
                    01 下级风控明细页内直录 · 02 核验原始数据同屏直查
                  </div>
                </div>
                <span className="text-[12px] font-semibold text-[#1a365d] whitespace-nowrap">
                  告别 Excel 补数
                </span>
              </div>

              <span className="hidden sm:inline text-[#1a365d] text-[14px] font-bold text-center" aria-hidden="true">
                →
              </span>

              <div className="border border-[#141413] bg-[#fcfcfb] px-4 py-3">
                <div className="text-[14px] font-bold text-[#141413]">结构化留痕台账</div>
                <div className="text-[12.5px] text-[#52504c] mt-0.5">
                  取消月底汇总 · 支持按代理随时回查
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 二、双栏深化改造对照 */}
      <div className="border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1] items-stretch">
        {manualPillars.map((pillar) => (
          <div
            key={pillar.id}
            className="py-5 sm:py-6 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col"
          >
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#eeebe4]">
                <div className="flex items-baseline gap-2">
                  <span className="text-[13px] font-semibold text-[#1a365d] tabular-nums">{pillar.id}</span>
                  <span className="text-[17px] font-bold text-[#141413]">{pillar.item}</span>
                </div>
                <span className="text-[12.5px] font-medium text-[#52504c]">{pillar.tag}</span>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-[12px] font-semibold text-[#66635e] mb-1">原来做法</div>
                  <p className="text-[14px] sm:text-[14.5px] text-[#52504c] leading-[1.64]">
                    {highlightNumbers(pillar.before)}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[#8a857d]" aria-hidden="true">
                  <span className="h-[1px] w-4 bg-[#d6d3cc]" />
                  <span className="text-[12px] leading-none">↓</span>
                  <span className="h-[1px] flex-1 bg-[#eeebe4]" />
                </div>

                <div>
                  <div className="text-[12px] font-semibold text-[#1a365d] mb-1">现在机制</div>
                  <p className="text-[14.5px] sm:text-[15px] text-[#141413] leading-[1.68]">
                    {highlightNumbers(pillar.now)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  3.5 违规预警                                                               */
/* -------------------------------------------------------------------------- */

export const AgentWarningGateExhibit: React.FC = () => {
  return (
    <div className="space-y-7 tabular-nums">
      {/* 一、双轨比对与预警机制图 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[15.5px] sm:text-[16px] font-bold text-[#141413]">
            机审与人审逐单比对预警机制（预留）
          </span>
          <span className="text-[13px] sm:text-[13.5px] text-[#52504c]">
            机制已预留 · 待 02 系统审核达标后即可启动
          </span>
        </div>

        <div className="hidden md:block border-t border-t-[#141413] border-b border-b-[#d6d3cc] py-5">
          <svg
            viewBox="0 0 960 198"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="违规预警机制图：02系统审核判定与03人工审核结果并行输入后逐单比对；待02系统审核达标后即可启动，对判定高危却人工放行的订单自动标记预警并转入独立复核，结论一致的正常归档，偏差样本回流用于校准规则。"
          >
            {/* 输入一 */}
            <rect x="4" y="16" width="244" height="58" fill="#f6f8fb" stroke="#1a365d" strokeWidth="1" />
            <text x="126" y="39" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              输入一 · 系统侧
            </text>
            <text x="126" y="60" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              02 系统审核判定
            </text>

            {/* 输入二 */}
            <rect x="4" y="96" width="244" height="58" fill="#f5f3ef" stroke="#141413" strokeWidth="1" />
            <text x="126" y="119" textAnchor="middle" fill="#52504c" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              输入二 · 人工侧
            </text>
            <text x="126" y="140" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              03 人工审核实际结果
            </text>

            {/* 汇入连线 */}
            <path d="M 248 45 H 294 V 85 H 335" fill="none" stroke="#1a365d" strokeWidth="1" />
            <path d="M 248 125 H 294 V 85" fill="none" stroke="#141413" strokeWidth="1" />
            <polygon points="332,81.5 340,85 332,88.5" fill="#141413" />

            {/* 逐单比对节点 */}
            <rect x="340" y="49" width="204" height="72" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
            <text x="442" y="79" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              逐单偏差比对
            </text>
            <text x="442" y="102" textAnchor="middle" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              识别「判高危却放行」
            </text>

            {/* 出口 1：触发预警（待 02 系统审核达标后启动） */}
            <path d="M 544 85 H 596 V 53 H 647" fill="none" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="644,49.5 652,53 644,56.5" fill="#1a365d" />
            <text x="622" y="44" textAnchor="middle" fill="#1a365d" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              高危放行
            </text>
            <rect x="652" y="22" width="304" height="62" fill="#f6f8fb" stroke="#1a365d" strokeWidth="1" strokeDasharray="5 3" />
            <text x="804" y="48" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              标记预警 → 独立复核队列
            </text>
            <text x="804" y="69" textAnchor="middle" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              02 系统审核达标后即可启动复核拦截
            </text>

            {/* 出口 2：一致结案 */}
            <path d="M 544 85 H 596 V 121 H 647" fill="none" stroke="#8a857d" strokeWidth="1" />
            <polygon points="644,117.5 652,121 644,124.5" fill="#8a857d" />
            <text x="622" y="137" textAnchor="middle" fill="#52504c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              判定一致
            </text>
            <rect x="652" y="96" width="304" height="50" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
            <text x="804" y="126" textAnchor="middle" fill="#52504c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              结论一致 → 正常归档结案
            </text>

            {/* 底部反馈闭环 */}
            <path d="M 442 121 V 176 H 126 V 80" fill="none" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="122.5,82 126,74 129.5,82" fill="#8a857d" />
            <text x="284" y="170" textAnchor="middle" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              偏差样本持续回流，校准 02 系统审核特征权重与阈值
            </text>
          </svg>
        </div>

        {/* 移动端简洁步骤 */}
        <div className="md:hidden border-t border-t-[#141413] border-b border-b-[#d6d3cc] divide-y divide-[#eeebe4] text-[13.5px]">
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#141413]">1. 双轨输入</span>
            <span className="text-[#52504c] text-right">02 机审判定与 03 人审结果并行接入</span>
          </div>
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#141413]">2. 逐单比对</span>
            <span className="text-[#52504c] text-right">识别「判高危却放行」偏差单</span>
          </div>
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#1a365d]">3. 分流处置</span>
            <span className="text-[#52504c] text-right">高危放行标记预警；一致则归档</span>
          </div>
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#52504c]">4. 样本回流</span>
            <span className="text-[#52504c] text-right">校准 02 系统审核权重与阈值</span>
          </div>
        </div>
      </div>
    </div>
  );
};

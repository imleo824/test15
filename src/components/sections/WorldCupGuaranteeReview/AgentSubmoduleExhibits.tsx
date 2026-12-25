import React from "react";
import { ReportTableFrame } from "../../ReportSections";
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
  meta: string[];
}

const dispatchPillars: DispatchPillar[] = [
  {
    id: "01",
    item: "分单方式",
    tag: "随机打散",
    before: "线下人工分配，容易出现固定人员长期对接固定代理线的情况。",
    now: "全部改为[[系统随机分配]]，取消人工指定与线下分单。",
    meta: ["派单入口：系统统一分配", "取消项：群内点名与表格分单"],
  },
  {
    id: "02",
    item: "连审隔离",
    tag: "回避关联",
    before: "无连续派单限制，存在熟人照顾与廉洁隐患。",
    now: "强制执行[[同代理不连审]]规则（同一代理不连续派给同一个人审核），打断固定对应关系。",
    meta: ["约束口径：自动屏蔽上期经办人", "目标：打破固定一对一对接"],
  },
  {
    id: "03",
    item: "修改留痕",
    tag: "限权可溯",
    before: "派单调整、更换审核人或状态修改多在群聊口头处理，缺少统一权限限制与依据记录，事后难溯源。",
    now: "[[严格控制修改审核人权限]]（仅限授权管理角色），所有派单调整、改派与参数修改[[线上全程留痕]]，强制记录原/新审核人、修改人、时间及原因。",
    meta: ["权限：仅授权管理角色", "留痕：原/新审核人 · 修改人 · 时间 · 原因"],
  },
];

interface DispatchExample {
  scene: string;
  context: string;
  before: string;
  now: string;
  trace: string;
  highlight?: boolean;
}

const dispatchExamples: DispatchExample[] = [
  {
    scene: "例 1 · 固定代理线月度佣金",
    context: "代理 AG_102（月佣金 28.5 万）连续 3 个结算期提交佣金审核",
    before: "由专岗甲连续 3 期固定对接审核，易形成熟人对应关系，存在放松审核尺度的隐患。",
    now: "系统在专岗池（甲/乙/丙/丁）内[[随机分配]]并屏蔽上期经办人，打断固定对应。",
    trace: "甲 → 丙 → 乙",
    highlight: true,
  },
  {
    scene: "例 2 · 同代理短时连续申审",
    context: "代理 AG_215 15 分钟内连续提交 2 笔佣金/奖励单，第 1 笔刚由专岗甲审结",
    before: "按原对接范围或人工顺延继续分给专岗甲连续处理，同人连审缺乏交叉制约。",
    now: "第 2 笔触发[[同代理不连审]]规则，系统自动跳过甲，在其余合格在岗人员中随机派给[[专岗丙]]独立核验。",
    trace: "跳过甲 → 丙",
    highlight: true,
  },
  {
    scene: "例 3 · 月初集中出单分流",
    context: "月初结算高峰 6 人在线，代理 AG_309 涉及跨站成员关联复核",
    before: "线下群聊或表格点名派单，易集中派向个别熟手或原对接人，流转与经办记录难追溯。",
    now: "取消群内点名，由系统从合格池随机派单并[[跳过上轮审核人丁]]，派单轨迹与经办记录[[线上全程留痕]]。",
    trace: "跳过丁 → 随机",
  },
  {
    scene: "例 4 · 异常离岗改派审核人",
    context: "专岗丙突发离岗，需将其名下待审代理单 AG_418 变更审核人",
    before: "组内私下在群里转单或随意口头更换审核人，无权限校验，变更轨迹无留痕可查。",
    now: "普通岗位无权更改审核人；由授权管理岗在后台提交改派并填写原因，系统重派并[[同步留痕原/新审核人及修改人]]。",
    trace: "授权改派 · 全留痕",
  },
];

export const AgentDispatchExhibit: React.FC = () => {
  return (
    <div className="space-y-6 tabular-nums">
      {/* 一、机制示意图 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[15.5px] sm:text-[16px] font-bold text-[#141413]">
            随机派单与改派留痕机制示意
          </span>
          <span className="text-[13px] sm:text-[13.5px] text-[#52504c]">
            主路径：自动随机分单 + 连审隔离 · 异常路径：授权改派 + 全程留痕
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

            {/* 节点 2：连审隔离 */}
            <rect x="201" y="16" width="214" height="92" fill="#f5f3ef" stroke="#141413" strokeWidth="1" />
            <text x="308" y="39" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              02 · 同代理不连审
            </text>
            <text x="308" y="61" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              自动屏蔽上期经办人
            </text>
            {/* 迷你示意：跳过甲 */}
            <rect x="225" y="73" width="54" height="22" fill="#fcfcfb" stroke="#8a857d" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="229" y1="92" x2="275" y2="76" stroke="#66635e" strokeWidth="1" />
            <text x="252" y="88" textAnchor="middle" fill="#66635e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
              甲 跳过
            </text>
            <text x="296" y="88" fill="#52504c" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
              保留 → 乙 / 丙 / 丁
            </text>

            {/* 箭头 2 */}
            <line x1="415" y1="62" x2="455" y2="62" stroke="#1a365d" strokeWidth="1.2" />
            <polygon points="452,58.5 460,62 452,65.5" fill="#1a365d" />

            {/* 节点 3：合格池随机派单 */}
            <rect x="460" y="16" width="236" height="92" fill="#f6f8fb" stroke="#1a365d" strokeWidth="1" />
            <text x="578" y="39" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              01 · 系统随机分配
            </text>
            <text x="578" y="61" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              合格在岗池随机抽取
            </text>
            {/* 三个候选节点 */}
            <rect x="484" y="73" width="52" height="22" fill="#fcfcfb" stroke="#8a857d" strokeWidth="1" />
            <text x="510" y="88" textAnchor="middle" fill="#52504c" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
              专岗乙
            </text>
            <rect x="552" y="73" width="52" height="22" fill="#1a365d" stroke="#1a365d" strokeWidth="1" />
            <text x="578" y="88" textAnchor="middle" fill="#fcfcfb" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              专岗丙
            </text>
            <rect x="620" y="73" width="52" height="22" fill="#fcfcfb" stroke="#8a857d" strokeWidth="1" />
            <text x="646" y="88" textAnchor="middle" fill="#52504c" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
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
            <text x="849.5" y="130" textAnchor="end" dx="-10" fill="#52504c" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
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
            <text x="140" y="150" textAnchor="middle" fill="#66635e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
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
            className="py-5 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3.5">
              <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#eeebe4]">
                <div className="flex items-baseline gap-2">
                  <span className="text-[13px] font-bold text-[#1a365d]">{pillar.id}</span>
                  <span className="text-[16.5px] font-bold text-[#141413]">{pillar.item}</span>
                </div>
                <span className="text-[12.5px] font-medium text-[#52504c]">{pillar.tag}</span>
              </div>

              <div className="space-y-2.5">
                <div>
                  <div className="text-[12px] font-semibold text-[#66635e] mb-1">原来做法</div>
                  <p className="text-[13.5px] sm:text-[14px] text-[#52504c] leading-[1.64]">
                    {pillar.before}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[#8a857d]" aria-hidden="true">
                  <span className="h-[1px] w-4 bg-[#d6d3cc]" />
                  <span className="text-[12px] leading-none">↓</span>
                  <span className="h-[1px] flex-1 bg-[#eeebe4]" />
                </div>

                <div>
                  <div className="text-[12px] font-semibold text-[#1a365d] mb-1">现在机制</div>
                  <p className="text-[14px] sm:text-[14.5px] text-[#141413] leading-[1.66]">
                    {highlightNumbers(pillar.now)}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#eeebe4] space-y-1 text-[12.5px] text-[#52504c] leading-[1.55]">
              {pillar.meta.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 三、派单前后对比示例（增加路径摘要列） */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h5 className="report-exhibit-title">派单机制前后对比示例</h5>
          <span className="text-[13px] sm:text-[13.5px] text-[#52504c]">
            脱敏示意 · 对比「线下人工分单」与「系统随机 + 权限留痕」
          </span>
        </div>

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[880px] tabular-nums">
            <thead>
              <tr>
                <th className="w-[17%]">对比场景</th>
                <th className="w-[22%]">代理与审核情境</th>
                <th className="w-[23%]">原来做法</th>
                <th className="w-[26%]">现在机制</th>
                <th className="w-[12%] text-right">流转轨迹</th>
              </tr>
            </thead>
            <tbody>
              {dispatchExamples.map((ex) => (
                <tr key={ex.scene}>
                  <td className={`align-top font-bold whitespace-nowrap ${ex.highlight ? "text-[#1a365d]" : "text-[#141413]"}`}>
                    {ex.scene}
                  </td>
                  <td className="align-top text-[#262523] leading-[1.62]">
                    {highlightNumbers(ex.context)}
                  </td>
                  <td className="align-top text-[#52504c] leading-[1.62]">
                    {highlightNumbers(ex.before)}
                  </td>
                  <td className="align-top text-[#141413] leading-[1.62]">
                    {highlightNumbers(ex.now)}
                  </td>
                  <td className="align-top text-right whitespace-nowrap">
                    <span className={`text-[13px] font-bold ${ex.highlight ? "text-[#1a365d]" : "text-[#141413]"}`}>
                      {ex.trace}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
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
  details: Array<{ label: string; value: string }>;
}

const manualPillars: ManualPillar[] = [
  {
    id: "01",
    item: "下级风控明细",
    tag: "线上留痕",
    before: "线下逐个记录每个代理下级的风控明细，月底依赖人工汇总，耗时长且难回查。",
    now: "改由[[线上系统直接记录与留痕]]，取消月底人工汇总，支持随时回查。",
    details: [
      { label: "记录位置", value: "审单页面内嵌录入" },
      { label: "汇总方式", value: "取消月底手工汇总" },
      { label: "历史回查", value: "按代理随时线上追溯" },
    ],
  },
  {
    id: "02",
    item: "核验原始数据",
    tag: "同屏直查",
    before: "线上已有审核数据不全，需另用 Excel 补充核验所需的原始数据。",
    now: "补齐审核所需原始数据并[[统一接入线上页面]]，不再依赖 Excel 导表补数。",
    details: [
      { label: "数据供给", value: "核验原始数据全量接入" },
      { label: "退出工具", value: "告别 Excel 导表补数" },
      { label: "作业体验", value: "单页内完成核验与留痕" },
    ],
  },
];

export const AgentManualAuditExhibit: React.FC = () => {
  return (
    <div className="space-y-6 tabular-nums">
      {/* 一、作业链路前后对照示意 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[15.5px] sm:text-[16px] font-bold text-[#141413]">
            人工审单作业链路前后对比
          </span>
          <span className="text-[13px] sm:text-[13.5px] text-[#52504c]">
            将「导表补数 + 线下抄录 + 月底汇总」收口为线上单页闭环
          </span>
        </div>

        <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] divide-y divide-[#ebe8e1]">
          {/* 改造前 */}
          <div className="py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-[120px_minmax(0,1fr)] gap-4 items-center">
            <div>
              <div className="text-[13.5px] font-bold text-[#52504c]">改造前</div>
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
          <div className="py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-[120px_minmax(0,1fr)] gap-4 items-center">
            <div>
              <div className="text-[13.5px] font-bold text-[#1a365d]">改造后</div>
              <div className="text-[12px] text-[#52504c] mt-0.5">线上闭环 · 直查</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[1.25fr_auto_1fr] gap-2.5 items-center">
              <div className="border border-[#1a365d] bg-[#f6f8fb] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="text-[14px] font-bold text-[#1a365d]">线上统一审单工作台</div>
                  <div className="text-[12.5px] text-[#262523] mt-0.5">
                    02 原始数据已补齐同屏直查 · 01 下级风控明细页内直录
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
            className="py-5 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#eeebe4]">
                <div className="flex items-baseline gap-2">
                  <span className="text-[13.5px] font-bold text-[#1a365d]">{pillar.id}</span>
                  <span className="text-[17px] font-bold text-[#141413]">{pillar.item}</span>
                </div>
                <span className="text-[12.5px] font-medium text-[#52504c]">{pillar.tag}</span>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-[12px] font-semibold text-[#66635e] mb-1">原来做法</div>
                  <p className="text-[14px] sm:text-[14.5px] text-[#52504c] leading-[1.66]">
                    {pillar.before}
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-2 pt-3 border-t border-[#eeebe4]">
              {pillar.details.map((d) => (
                <div key={d.label}>
                  <div className="text-[11.5px] text-[#66635e]">{d.label}</div>
                  <div className="text-[13px] font-semibold text-[#141413] mt-0.5 leading-snug">
                    {d.value}
                  </div>
                </div>
              ))}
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
    <div className="space-y-6 tabular-nums">
      {/* 一、双轨比对与启用门控机制图 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[15.5px] sm:text-[16px] font-bold text-[#141413]">
            机审与人审逐单比对预警机制（预留）
          </span>
          <span className="text-[13px] sm:text-[13.5px] text-[#52504c]">
            当前处于前置锁定状态 · 待 02 机审与人审口径对齐达标后启用
          </span>
        </div>

        <div className="hidden md:block border-t border-t-[#141413] border-b border-b-[#d6d3cc] py-5">
          <svg
            viewBox="0 0 960 198"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="违规预警机制图：02系统审核判定与03人工审核结果并行输入后逐单比对；经过启用门控（02机审准确率达标且口径对齐）后，对判定高危却人工放行的订单自动标记预警并转入独立复核，结论一致的正常归档，偏差样本回流用于校准02规则。"
          >
            {/* 输入一 */}
            <rect x="4" y="16" width="232" height="58" fill="#f6f8fb" stroke="#1a365d" strokeWidth="1" />
            <text x="120" y="39" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              输入一 · 系统侧
            </text>
            <text x="120" y="60" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              02 系统审核（5 过程 / 3 结果）
            </text>

            {/* 输入二 */}
            <rect x="4" y="96" width="232" height="58" fill="#f5f3ef" stroke="#141413" strokeWidth="1" />
            <text x="120" y="119" textAnchor="middle" fill="#52504c" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              输入二 · 人工侧
            </text>
            <text x="120" y="140" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              03 人工审核实际结果
            </text>

            {/* 汇入连线 */}
            <path d="M 236 45 H 274 V 85 H 302" fill="none" stroke="#1a365d" strokeWidth="1" />
            <path d="M 236 125 H 274 V 85" fill="none" stroke="#141413" strokeWidth="1" />
            <polygon points="299,81.5 307,85 299,88.5" fill="#141413" />

            {/* 逐单比对节点 */}
            <rect x="307" y="51" width="168" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
            <text x="391" y="79" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              逐单偏差比对
            </text>
            <text x="391" y="101" textAnchor="middle" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              识别「判高危却放行」
            </text>

            {/* 虚线进入门控 */}
            <line x1="475" y1="85" x2="520" y2="85" stroke="#52504c" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="517,81.5 525,85 517,88.5" fill="#52504c" />

            {/* 启用门控 */}
            <rect x="525" y="24" width="128" height="122" fill="#f5f3ef" stroke="#52504c" strokeWidth="1" strokeDasharray="5 3" />
            <text x="589" y="56" textAnchor="middle" fill="#52504c" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              启用门控
            </text>
            <line x1="549" y1="68" x2="629" y2="68" stroke="#d6d3cc" strokeWidth="1" />
            <text x="589" y="88" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              02 机审达标
            </text>
            <text x="589" y="107" textAnchor="middle" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              与人审口径对齐
            </text>
            <text x="589" y="129" textAnchor="middle" fill="#66635e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
              （当前锁定中）
            </text>

            {/* 出口 1：触发预警 */}
            <path d="M 653 56 H 704" fill="none" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="701,52.5 709,56 701,59.5" fill="#1a365d" />
            <rect x="709" y="24" width="247" height="58" fill="#f6f8fb" stroke="#1a365d" strokeWidth="1" strokeDasharray="5 3" />
            <text x="832.5" y="48" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              标记预警 → 独立复核队列
            </text>
            <text x="832.5" y="68" textAnchor="middle" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
              拦截漏审、错放或人为违规放行
            </text>

            {/* 出口 2：一致结案 */}
            <path d="M 653 118 H 704" fill="none" stroke="#8a857d" strokeWidth="1" />
            <polygon points="701,114.5 709,118 701,121.5" fill="#8a857d" />
            <rect x="709" y="96" width="247" height="50" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
            <text x="832.5" y="126" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              结论一致 → 正常归档结案
            </text>

            {/* 底部反馈闭环 */}
            <path d="M 391 119 V 176 H 120 V 80" fill="none" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="116.5,82 120,74 123.5,82" fill="#8a857d" />
            <text x="255" y="170" textAnchor="middle" fill="#52504c" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
              偏差样本持续回流，校准 02 系统审核特征权重与阈值
            </text>
          </svg>
        </div>
      </div>

      {/* 二、机审 × 人审 2×2 判定矩阵 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[14.5px] sm:text-[15px] font-bold text-[#141413]">
            比对触发判定矩阵（02 机审结论 × 03 人审结果）
          </span>
          <span className="text-[13px] text-[#52504c]">
            仅「判高危却人工放行」触发预警，避免噪音打扰
          </span>
        </div>

        <ReportTableFrame>
          <table className="w-full min-w-[640px] border-collapse table-fixed border-t border-t-[#141413] border-b border-b-[#141413] tabular-nums">
            <colgroup>
              <col className="w-[26%]" />
              <col className="w-[37%]" />
              <col className="w-[37%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-b-[#141413]">
                <th className="py-2.5 pl-0 pr-3 text-left text-[13px] font-bold text-[#52504c] border-r border-r-[#ebe8e1]">
                  02 机审 ╲ 03 人审
                </th>
                <th className="py-2.5 px-4 text-left text-[13.5px] font-bold text-[#141413] border-r border-r-[#ebe8e1]">
                  人审拦截 / 扣佣
                </th>
                <th className="py-2.5 pl-4 pr-0 text-left text-[13.5px] font-bold text-[#141413]">
                  人审直接放行
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-b-[#eeebe4]">
                <td className="py-4 pl-0 pr-3 align-middle border-r border-r-[#ebe8e1]">
                  <div className="text-[14.5px] font-bold text-[#1a365d]">机审判定高危</div>
                  <div className="text-[12.5px] text-[#52504c] mt-0.5">疑似刷子 / 代理打负</div>
                </td>
                <td className="py-4 px-4 align-middle border-r border-r-[#ebe8e1]">
                  <div className="text-[14px] font-semibold text-[#141413]">结论一致 · 正常结案</div>
                  <div className="text-[12.5px] text-[#52504c] mt-1">
                    机审与人审同时命中风险，作为正向有效样本沉淀。
                  </div>
                </td>
                <td className="py-4 pl-4 pr-3 align-middle bg-[#f6f8fb] border border-dashed border-[#1a365d]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[14.5px] font-bold text-[#1a365d]">
                      触发预警 · 转独立复核
                    </span>
                    <span className="text-[12px] font-semibold text-[#1a365d]">
                      待解锁后生效
                    </span>
                  </div>
                  <div className="text-[12.5px] text-[#262523] mt-1 leading-[1.6]">
                    自动打标并推送复核队列，排查漏审、错放或人为违规放行。
                  </div>
                </td>
              </tr>
              <tr>
                <td className="py-4 pl-0 pr-3 align-middle border-r border-r-[#ebe8e1]">
                  <div className="text-[14.5px] font-bold text-[#141413]">机审常规无异常</div>
                  <div className="text-[12.5px] text-[#52504c] mt-0.5">未触发高危特征</div>
                </td>
                <td className="py-4 px-4 align-middle border-r border-r-[#ebe8e1]">
                  <div className="text-[14px] font-semibold text-[#141413]">人审从严 · 回流校准</div>
                  <div className="text-[12.5px] text-[#52504c] mt-1">
                    不判定违规，作为盲区样本回流优化 02 特征维度与权重。
                  </div>
                </td>
                <td className="py-4 pl-4 pr-0 align-middle">
                  <div className="text-[14px] font-semibold text-[#52504c]">结论一致 · 正常结案</div>
                  <div className="text-[12.5px] text-[#66635e] mt-1">
                    双方均无风险预警信号，按常规结算流程放行归档。
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 三、当前状态与解锁条件底栏 */}
      <div className="border-t border-t-[#d6d3cc] border-b border-b-[#141413] py-4 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
        <div className="pb-3 md:pb-0 md:pr-6">
          <div className="text-[12px] font-semibold text-[#66635e]">当前状态</div>
          <div className="text-[14.5px] font-bold text-[#141413] mt-1">前置锁定 · 机制已预留</div>
        </div>
        <div className="py-3 md:py-0 md:px-6">
          <div className="text-[12px] font-semibold text-[#66635e]">解锁前提</div>
          <div className="text-[14.5px] font-bold text-[#1a365d] mt-1">
            02 系统审核达标并与人审口径对齐
          </div>
        </div>
        <div className="pt-3 md:pt-0 md:pl-6">
          <div className="text-[12px] font-semibold text-[#66635e]">预期价值</div>
          <div className="text-[14.5px] font-semibold text-[#262523] mt-1">
            从有限人工抽查升级为全量偏差监测
          </div>
        </div>
      </div>
    </div>
  );
};

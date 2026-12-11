import React, { useState } from "react";
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import {
  chartAxisTick,
  chartBarRadius,
  chartColors,
  chartTooltipStyle,
  chartTooltipItemStyle,
} from "./chartStyles";
import {
  ReportChartCard,
  ReportChartLegend,
  ReportSectionHeader,
  ReportStepPipeline,
  ReportSubmoduleHeader,
  ReportSubsectionHeader,
  ReportTableFrame
} from "../../ReportSections";
import { highlightNumbers, SummaryBox } from "./utils";
import { SmartDispatchOrderStructure } from "./SmartDispatchOrderStructure";
import { SystemAuditMonthlyTrendChart } from "./SystemAuditMonthlyTrendChart";
import { CloudShieldTopLevelFramework } from "./CloudShieldTopLevelFramework";

const maskStrategyName = (name: string): string => {
  if (name === "……") return "……";
  if (name.startsWith("标签")) return name;
  if (name.length <= 2) return `${name[0]}**`;
  if (name.length === 3) return `${name[0]}**${name[2]}`;
  if (name.length === 4) return `${name[0]}**${name[3]}`;
  if (name.length <= 6) return `${name[0]}**${name.slice(2, 4)}**${name[name.length - 1]}`;
  const len = name.length;
  const p1 = name[0];
  const p2 = name.slice(Math.floor(len / 3), Math.floor(len / 3) + 2);
  const p3 = name[len - 1];
  return `${p1}**${p2}**${p3}`;
};

const abnormalScanItems = [
  { category: "账户", seq: 5, name: "命中高危险标签", score: "+25分" },
  { category: "环境", seq: 9, name: "使用新设备IP首提", score: "+15分" },
  { category: "内控", seq: 16, name: "短时提款次数过多", score: "+15分" },
  { category: "红利", seq: 21, name: "领取特邀红利超额", score: "+30分" },
  { category: "行为", seq: 31, name: "快进快出", score: "+20分" },
];

export const SystemAuditEvolutionSection: React.FC = () => {
  const [showAllScanRows, setShowAllScanRows] = useState(false);
  const [showWeeklyTuningDetail, setShowWeeklyTuningDetail] = useState(false);

  return (
    <div id="section-system-audit-evolution" className="report-chapter-content">
      {/* 4.0 顶层业务审核框架 */}
      <CloudShieldTopLevelFramework />

      {/* 4.1 审单模式变化 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="4.1 审单模式变化" />

        <SummaryBox
          variant="module"
          lead="审单模式由「人机均等分担」转为「[[系统自动为主、人工复核为辅]]」，在扩大系统自动放行规模的同时，明确 [[75%]] 为兼顾人效与资损安全的比例上限。"
        />

        {/* 统一四块视图：三柱同轴演进（过去 / 现在 / 目标）+ 大括号直连构成拆解 */}
        <div className="pt-1 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#e5e2da]">
            <h5 className="text-base sm:text-[17.5px] font-bold text-[#141413]">
              过去 ➔ 现在 ➔ 目标上限（比例演进与边界构成）
            </h5>
          </div>

          {/* 桌面端（md+）：每阶段拆分为「系统」与「人工」窄柱紧邻并列对比，仅红色提升空间引出合并拆解卡片 */}
          <div className="hidden md:block">
            <svg
              viewBox="0 0 960 296"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="审单模式双柱演进图：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标系统 75.0%（含 10.0% 红色提升空间）与人工 25.0%，并通过水平直线将提升空间 10.0% 构成与人工底线 25.0% 留存合并拆解"
            >
              {/* 纵轴基准线（0% -> 100%，总高 220px，y=24..244，1% = 2.2px） */}
              <line x1="44" y1="24" x2="452" y2="24" stroke="#ece9e2" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="134" x2="452" y2="134" stroke="#d8d4ca" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="244" x2="452" y2="244" stroke="#cfcbc2" strokeWidth="1.25" />

              <text x="38" y="28" textAnchor="end" fill="#a8a29e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                100%
              </text>
              <text x="38" y="138" textAnchor="end" fill="#a8a29e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                50%
              </text>
              <text x="38" y="248" textAnchor="end" fill="#a8a29e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                0%
              </text>

              {/* 阶段 1：过去（基线）— 系统 50.0%（深石灰）+ 人工 50.0%（浅暖灰） */}
              <g>
                {/* 系统 50.0% (x=60..104, w=44, y=134..244) */}
                <rect x="60" y="134" width="44" height="110" fill="#6b655e" />
                <text x="82" y="126" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  50.0%
                </text>
                <text x="82" y="261" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                {/* 人工 50.0% (x=108..152, w=44, y=134..244) */}
                <rect x="108" y="134" width="44" height="110" fill="#d6d1c6" />
                <text x="130" y="126" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  50.0%
                </text>
                <text x="130" y="261" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="106" y="286" textAnchor="middle" fill="#57534e" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  过去（基线）
                </text>
              </g>

              {/* 阶段流向箭头 1 -> 2 */}
              <text x="175" y="286" textAnchor="middle" fill="#a8a29e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 2：现在（全量）— 系统 65.0%（深石灰）+ 人工 35.0%（浅暖灰） */}
              <g>
                {/* 系统 65.0% (x=198..242, w=44, y=101..244) */}
                <rect x="198" y="101" width="44" height="143" fill="#6b655e" />
                <text x="220" y="93" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="220" y="261" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                {/* 人工 35.0% (x=246..290, w=44, y=167..244) */}
                <rect x="246" y="167" width="44" height="77" fill="#d6d1c6" />
                <text x="268" y="159" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  35.0%
                </text>
                <text x="268" y="261" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="244" y="286" textAnchor="middle" fill="#57534e" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  现在（全量）
                </text>
              </g>

              {/* 阶段流向箭头 2 -> 3 */}
              <text x="313" y="286" textAnchor="middle" fill="#a8a29e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 3：目标（极限）— 系统 75.0%（65% 深石灰 + 10% 红色提升空间）+ 人工 25.0%（统一浅暖灰） */}
              <g>
                {/* 系统目标 75.0% (x=336..380, w=44)：顶部 10% 提升空间（红色）(y=79..101) + 底部 65% 基线（深石灰）(y=101..244) */}
                <rect x="336" y="79" width="44" height="22" fill="#b91c1c" />
                <line x1="336" y1="101" x2="380" y2="101" stroke="#faf9f6" strokeWidth="1" />
                <text x="358" y="94" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  +10%
                </text>
                <rect x="336" y="101" width="44" height="143" fill="#6b655e" />
                <text x="358" y="177" textAnchor="middle" fill="#faf9f6" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="358" y="71" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  目标 75.0%
                </text>
                <text x="358" y="261" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                {/* 人工底线 25.0%（与前两阶段人工保持一致的浅暖灰）(x=384..428, w=44, y=189..244) */}
                <rect x="384" y="189" width="44" height="55" fill="#d6d1c6" />
                <text x="406" y="181" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  25.0%
                </text>
                <text x="406" y="261" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="382" y="286" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  目标（极限）
                </text>
              </g>

              {/* 唯一大括号：由「+10%」(y=80..100, 中点 y=90) 水平直线直连右侧合并构成卡片 (y=20..160, 中点 y=90) */}
              <g>
                <path
                  d="M 384 80 Q 391 80 391 84 L 391 86 Q 391 90 398 90 Q 391 90 391 94 L 391 96 Q 391 100 384 100"
                  fill="none"
                  stroke="#b91c1c"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <line x1="398" y1="90" x2="480" y2="90" stroke="#b91c1c" strokeWidth="1.35" />
                <circle cx="480" cy="90" r="2.75" fill="#b91c1c" />

                <rect x="480" y="20" width="468" height="140" fill="#fef2f2" stroke="#f5c2c2" strokeWidth="1" />
                <line x1="480" y1="20" x2="948" y2="20" stroke="#b91c1c" strokeWidth="2" />

                <text x="498" y="41" fill="#b91c1c" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  提升空间 10.0% 构成
                </text>
                <text x="930" y="41" textAnchor="end" fill="#991b1b" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  当前人工 35% ➔ 释放 10% · 留底 25%
                </text>
                <line x1="498" y1="50" x2="930" y2="50" stroke="#fad8d8" strokeWidth="1" />

                <text x="498" y="70" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  强关联多账号
                </text>
                <text x="588" y="70" fill="#292524" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  当前 10% ➔ 降到 5%，<tspan fill="#b91c1c" fontWeight="700">释放 5%</tspan>
                  <tspan fill="#78716c">（识别边界内极限优化）</tspan>
                </text>

                <text x="498" y="92" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  其他风险订单
                </text>
                <text x="588" y="92" fill="#292524" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  当前 10% ➔ 降到 5%，<tspan fill="#b91c1c" fontWeight="700">释放 5%</tspan>
                  <tspan fill="#78716c">（策略调优降低误拦）</tspan>
                </text>

                <text x="498" y="114" fill="#57534e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  存量风控标签
                </text>
                <text x="588" y="114" fill="#57534e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  当前 15% ➔ 维持 15%，释放 0%
                  <tspan fill="#78716c">（无优化空间全额兜底）</tspan>
                </text>

                <line x1="498" y1="128" x2="930" y2="128" stroke="#fad8d8" strokeWidth="1" />
                <text x="498" y="147" fill="#b91c1c" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  可释放提升空间：10.0%（5% + 5%）
                </text>
                <text x="930" y="147" textAnchor="end" fill="#57534e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工留底：25.0%（5% + 5% + 15%）
                </text>
              </g>
            </svg>
          </div>

          {/* 移动端（< md）：紧凑窄双柱并列对比图 + 合并后的提升空间构成卡片 */}
          <div className="md:hidden space-y-5">
            <svg
              viewBox="0 0 540 278"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="审单模式双柱演进：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标系统 75.0%（红色提升空间 10.0%）与人工 25.0%"
            >
              <line x1="44" y1="24" x2="496" y2="24" stroke="#ece9e2" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="124" x2="496" y2="124" stroke="#d8d4ca" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="224" x2="496" y2="224" stroke="#cfcbc2" strokeWidth="1.25" />

              <text x="38" y="28" textAnchor="end" fill="#a8a29e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">100%</text>
              <text x="38" y="128" textAnchor="end" fill="#a8a29e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">50%</text>
              <text x="38" y="228" textAnchor="end" fill="#a8a29e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">0%</text>

              {/* 过去（基线） */}
              <rect x="74" y="124" width="44" height="100" fill="#6b655e" />
              <text x="96" y="116" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
              <text x="96" y="241" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="122" y="124" width="44" height="100" fill="#d6d1c6" />
              <text x="144" y="116" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
              <text x="144" y="241" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="120" y="264" textAnchor="middle" fill="#57534e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">过去（基线）</text>

              <text x="194" y="264" textAnchor="middle" fill="#a8a29e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 现在（全量） */}
              <rect x="222" y="94" width="44" height="130" fill="#6b655e" />
              <text x="244" y="86" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="244" y="241" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="270" y="154" width="44" height="70" fill="#d6d1c6" />
              <text x="292" y="146" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">35.0%</text>
              <text x="292" y="241" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="268" y="264" textAnchor="middle" fill="#57534e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">现在（全量）</text>

              <text x="342" y="264" textAnchor="middle" fill="#a8a29e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 目标（极限） */}
              <rect x="370" y="74" width="44" height="20" fill="#b91c1c" />
              <line x1="370" y1="94" x2="414" y2="94" stroke="#faf9f6" strokeWidth="1" />
              <text x="392" y="87.5" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">+10%</text>
              <rect x="370" y="94" width="44" height="130" fill="#6b655e" />
              <text x="392" y="162" textAnchor="middle" fill="#faf9f6" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="392" y="66" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标 75.0%</text>
              <text x="392" y="241" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="418" y="174" width="44" height="50" fill="#d6d1c6" />
              <text x="440" y="166" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">25.0%</text>
              <text x="440" y="241" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="416" y="264" textAnchor="middle" fill="#292524" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（极限）</text>
            </svg>

            <div className="border border-[#f5c2c2] border-t-2 border-t-[#b91c1c] bg-[#fef2f2] p-3.5 space-y-2.5 tabular-nums">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-[#fad8d8]">
                <span className="text-sm font-bold text-[#b91c1c]">提升空间 10.0% 构成</span>
                <span className="text-xs font-semibold text-[#991b1b]">当前人工 35% ➔ 释放 10% · 留底 25%</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="text-[#292524]">
                  <span className="font-bold text-[#141413] mr-2">强关联多账号</span>
                  <span>当前 10% ➔ 降到 5%，<span className="font-bold text-[#b91c1c]">释放 5%</span><span className="text-[#78716c]">（识别边界内极限优化）</span></span>
                </div>
                <div className="text-[#292524]">
                  <span className="font-bold text-[#141413] mr-2">其他风险订单</span>
                  <span>当前 10% ➔ 降到 5%，<span className="font-bold text-[#b91c1c]">释放 5%</span><span className="text-[#78716c]">（策略调优降低误拦）</span></span>
                </div>
                <div className="text-[#57534e]">
                  <span className="font-bold mr-2">存量风控标签</span>
                  <span>当前 15% ➔ 维持 15%，释放 0%<span className="text-[#78716c]">（无优化空间全额兜底）</span></span>
                </div>
              </div>
              <div className="pt-1.5 border-t border-[#fad8d8] flex flex-wrap justify-between gap-2 text-xs">
                <span className="font-bold text-[#b91c1c]">可释放提升空间：10.0%（5% + 5%）</span>
                <span className="font-semibold text-[#57534e]">人工留底：25.0%（5% + 5% + 15%）</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4.2 带来核心收益 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="4.2 带来核心收益" />

        <SummaryBox
          variant="module"
          lead="系统自动审单放量并非以牺牲风控质量为代价，而是实现[[成本降低、时效提速与质量提升的同步共振]]，而非此消彼长。"
        />

        {/* 统一核心收益拆解表（降本 · 提速 · 提质） */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="核心收益拆解（降本 · 提速 · 提质）"
          />

          <ReportTableFrame>
            <table className="report-standard-table w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr>
                  <th className="py-3 px-3.5 w-[16%]">效果分类</th>
                  <th className="py-3 px-3.5 w-[16%]">评估对象</th>
                  <th className="py-3 px-3.5 w-[14%] text-right">基线 / 参照</th>
                  <th className="py-3 px-3.5 w-[13%] text-right">现在</th>
                  <th className="py-3 px-3.5 w-[12%] text-right">变化幅度</th>
                  <th className="py-3 px-3.5 w-[29%]">实际效果说明</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e2da] tabular-nums text-sm sm:text-base">
                {/* 01 降本 */}
                <tr>
                  <td rowSpan={3} className="py-3.5 px-3.5 align-middle border-r border-[#e5e2da]">
                    <div className="font-semibold text-[#141413]">
                      <span className="text-[#1b3b82] mr-1.5">01</span>降低成本
                    </div>
                    <div className="text-sm text-[#57534e] mt-0.5">约 250w / 月</div>
                  </td>
                  <td className="py-3 px-3.5 font-semibold text-[#141413] align-top">系统出单</td>
                  <td className="py-3 px-3.5 text-right text-[#57534e] align-top">50.4%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">65.0%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">+29.0%</td>
                  <td className="py-3 px-3.5 text-[#292524] leading-relaxed align-top">
                    {highlightNumbers("低风险订单秒级直出，[[占比净增 14.6pp]]（1-8 月均值 49.77%）。")}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-[#141413] align-top">外包审单</td>
                  <td className="py-3 px-3.5 text-right text-[#57534e] align-top">9.7%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">0%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">-100%</td>
                  <td className="py-3 px-3.5 text-[#292524] leading-relaxed align-top">
                    {highlightNumbers("已全部清退 133 名外包（现 0 人 0 订单），省本近 100w/月 + 减损 50w+/月 = [[150w/月]]。")}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-[#141413] align-top">总部人工</td>
                  <td className="py-3 px-3.5 text-right text-[#57534e] align-top">40.0%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#141413] align-top">35.0%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#141413] align-top">-12.5%</td>
                  <td className="py-3 px-3.5 text-[#292524] leading-relaxed align-top">
                    {highlightNumbers("减少 25w 单、释放约 30 人工作量，理论降本[[约 100w/月]]。")}
                  </td>
                </tr>

                {/* 02 提速 */}
                <tr>
                  <td rowSpan={3} className="py-3.5 px-3.5 align-middle border-r border-[#e5e2da]">
                    <div className="font-semibold text-[#141413]">
                      <span className="text-[#1b3b82] mr-1.5">02</span>提升时效
                    </div>
                    <div className="text-sm text-[#57534e] mt-0.5">单均 -1.17 分</div>
                  </td>
                  <td className="py-3 px-3.5 font-semibold text-[#141413] align-top">全盘均长</td>
                  <td className="py-3 px-3.5 text-right text-[#57534e] align-top">4.13分</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">2.96分</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">+28.2%</td>
                  <td className="py-3 px-3.5 text-[#292524] leading-relaxed align-top">
                    500w 单测算加权停留由 4.13 分降至 2.96 分，净省 1.17 分钟。
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-[#141413] align-top">优质客户 (65%)</td>
                  <td className="py-3 px-3.5 text-right text-[#57534e] align-top">原约 8 分</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#141413] align-top">系统自动</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">15秒内</td>
                  <td className="py-3 px-3.5 text-[#292524] leading-relaxed align-top">
                    {highlightNumbers("新增释放 75w 单与存量优质单（共 325w 单）[[秒级放行]]。")}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-[#141413] align-top">风险玩家 (35%)</td>
                  <td className="py-3 px-3.5 text-right text-[#57534e] align-top">混杂排查</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#141413] align-top">人工复核</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#141413] align-top">10分内</td>
                  <td className="py-3 px-3.5 text-[#292524] leading-relaxed align-top">
                    系统预审先标出风险点，专人集中复核，10 分钟内处理完结。
                  </td>
                </tr>

                {/* 03 提质 */}
                <tr>
                  <td rowSpan={3} className="py-3.5 px-3.5 align-middle border-r border-[#e5e2da]">
                    <div className="font-semibold text-[#141413]">
                      <span className="text-[#1b3b82] mr-1.5">03</span>提升质量
                    </div>
                    <div className="text-sm text-[#57534e] mt-0.5">差错率 -48.9%</div>
                  </td>
                  <td className="py-3 px-3.5 font-semibold text-[#141413] align-top">系统自比</td>
                  <td className="py-3 px-3.5 text-right text-[#57534e] align-top">0.141%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">0.072%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">1.96倍</td>
                  <td className="py-3 px-3.5 text-[#292524] leading-relaxed align-top">
                    {highlightNumbers("系统放量同时，自身质检差错率由 0.141% 降至 [[0.072%]]。")}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-[#141413] align-top">对比外包</td>
                  <td className="py-3 px-3.5 text-right text-[#57534e] align-top">1.910%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">0.072%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">26.5倍</td>
                  <td className="py-3 px-3.5 text-[#292524] leading-relaxed align-top">
                    已全部清退外包审核（0 人 0 订单），消除质量波动与内控隐患。
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-[#141413] align-top">对比总部</td>
                  <td className="py-3 px-3.5 text-right text-[#57534e] align-top">0.840%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">0.072%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1b3b82] align-top">11.6倍</td>
                  <td className="py-3 px-3.5 text-[#292524] leading-relaxed align-top">
                    释放总部人手集中处理高危、复杂和大额订单。
                  </td>
                </tr>
              </tbody>
            </table>
          </ReportTableFrame>

          <p className="text-sm text-[#57534e] leading-relaxed tabular-nums">
            注：加权时效 = 系统放行 0.25 分 + 人工 8.0 分；系统占比由 50.0% 升至 65.0%，均长由 4.13 分降至 2.96 分（+28.2%）。
          </p>
        </div>

        {/* 各角色订单结构演进与系统出单月度趋势图 */}
        <div className="flex flex-col gap-6 pt-1">
          <SmartDispatchOrderStructure />
          <SystemAuditMonthlyTrendChart />
        </div>
      </div>

      {/* 4.3 智能风控体系架构 */}
      <div id="section-cloud-shield-system" className="report-subsection-stack">
        {/* 4.3 标题与全局一句话总结 */}
        <div className="report-module-stack">
          <ReportSectionHeader title="4.3 云盾风控体系" />
          <SummaryBox
            variant="module"
            lead="围绕规则策略、数据对接、风险评分、动态派单、跨站关联与审核辅助工具六大能力建设[[云盾风控体系]]，界定系统自动放行与人工复审边界。"
          />
        </div>

        {/* 4.3.1 关键优化对比 */}
        <div className="report-module-stack">
          <ReportSubsectionHeader
            title="4.3.1 云盾体系 · 关键优化对比"
            rightContent={
              <p className="text-sm sm:text-base text-[#57534e] font-normal tabular-nums">
                <span className="font-semibold text-[#141413]">2025 Q4</span> 规划至 <span className="font-semibold text-[#141413]">2026 Q3</span> 完成优化
              </p>
            }
          />

          <ReportTableFrame>
            <table className="report-standard-table w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr>
                  <th className="w-[18%]">优化项目</th>
                  <th className="w-[16%]">原来做法</th>
                  <th className="w-[15%]">改动动作</th>
                  <th className="w-[15%]">现在能力</th>
                  <th className="w-[36%]">实际做法与效果</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e2da]">
                {[
                  {
                    id: "01",
                    dimension: "补充套利规则",
                    before: "仅粗放额度判定",
                    upgrade: "+29 项套利规则",
                    after: "自动识别套利",
                    scenario: "大额盈利无需一律转人工，系统[[自动识别全包、对打、打水、关联、快进快出、租卖号]]并直放正常玩家。",
                  },
                  {
                    id: "02",
                    dimension: "外部数据直连",
                    before: "无系统接口直连",
                    upgrade: "秒级 API 直连",
                    after: "三方数据互通",
                    scenario: "核心场馆实现[[接口秒级直连]]，替代人工登录三方后台逐笔查单，实时同步注单与风控数据。",
                  },
                  {
                    id: "03",
                    dimension: "风险评分判定",
                    before: "无风险评分体系",
                    upgrade: "模型量化分级",
                    after: "动态风险评分",
                    scenario: "消除人工经验尺度波动，按行为特征[[实时算分]]：低风险秒放行，高风险转复核。",
                  },
                  {
                    id: "04",
                    dimension: "智能动态派单",
                    before: "简单机械轮询",
                    upgrade: "多因子匹配",
                    after: "按专长和风险派单",
                    scenario: "按[[风险等级、业务类型与审核员专长]]精准分单，复杂单进资深组、普通单进基础组。",
                  },
                  {
                    id: "05",
                    dimension: "跨站关联识别",
                    before: "无跨站关联能力",
                    upgrade: "跨站特征比对",
                    after: "关联即时识别",
                    scenario: "高危拦截单超 70% 涉关联作弊；放行前实时比对跨站设备、手机、地址并[[自动标出关联]]。",
                  },
                  {
                    id: "06",
                    dimension: "审核辅助工具",
                    before: "人工手工核查",
                    upgrade: "工具集中集成",
                    after: "一键图谱辅助",
                    scenario: "[[一键生成关联图谱]]并标出异常点，替代跨系统人肉比对。",
                  },
                ].map((row) => (
                  <tr key={row.id}>
                    <td className="align-top font-semibold text-[#141413]">
                      <span className="text-[#1b3b82] mr-1.5">{row.id}</span>
                      {row.dimension}
                    </td>
                    <td className="text-[#57534e] align-top">{row.before}</td>
                    <td className="font-semibold text-[#1b3b82] align-top">{row.upgrade}</td>
                    <td className="font-semibold text-[#141413] align-top">{row.after}</td>
                    <td className="text-[#292524] leading-relaxed align-top">
                      {highlightNumbers(row.scenario)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ReportTableFrame>
        </div>

        {/* 4.3.2 云盾体系 · 运行流程 */}
        <div className="report-module-stack">
          <ReportSubsectionHeader
            title="4.3.2 云盾体系 · 运行流程"
          />

          {/* 框架说明 */}
          <SummaryBox
            variant="module"
            lead="云盾按「[[策略扫描 ➔ 风险评分 ➔ 动态派单 ➔ 复查校准]]」四步循环运转；第 4 步抽查出来的问题每周补回第 1 步策略库（[[4 ➔ 1 补回校准]]）。"
          />

          <ReportStepPipeline
            columns={4}
            steps={[
              { index: 1, title: "提款策略扫描", subtitle: "50+ 项规则校验", status: "分值 + 组合触发", statusType: "neutral" },
              { index: 2, title: "计算风险分数", subtitle: "分值累加 + 策略组合", status: "量化判定放行线", statusType: "neutral" },
              { index: 3, title: "派单动态匹配", subtitle: "系统直出 / 人工专审", status: "双向精准派发", statusType: "neutral" },
              { index: 4, title: "复查补回校准", subtitle: "抽查问题补回策略", status: "4 ➔ 1 补回校准", statusType: "success" },
            ]}
          />

            {/* 4 大核心阶段：各阶段详细内容 */}
            <div className="report-subsection-stack">
              {/* 阶段 1：对应上方【1. 提款策略扫描】 */}
              <div className="report-module-stack">
                <ReportSubmoduleHeader title="阶段一 · 提款策略扫描" />

                    {/* 双重转人工触发机制（非对称 5/7 排版） */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-5 lg:gap-x-10 pt-1">
                      <div className="lg:col-span-5 border-t-[1.5px] border-t-[#141413] pt-3 space-y-2">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="font-semibold text-[#141413] text-base">
                            逻辑一 · 风险分值累加
                          </span>
                          <span className="text-sm font-semibold text-[#1b3b82] tabular-nums whitespace-nowrap">
                            ≥ 60 分转人工
                          </span>
                        </div>
                        <p className="text-sm sm:text-[15px] text-[#292524] leading-relaxed">
                          {highlightNumbers(
                            "总风险分 = 策略规则得分（50+ 项） + 风控标签得分（命中自动累加）。"
                          )}
                        </p>
                      </div>

                      <div className="lg:col-span-7 border-t-[1.5px] border-t-[#1b3b82] pt-3 space-y-2">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="font-semibold text-[#141413] text-base">
                            逻辑二 · 特定策略组合强转
                          </span>
                          <span className="text-sm font-semibold text-[#1b3b82] whitespace-nowrap">
                            命中组合即转人工
                          </span>
                        </div>
                        <p className="text-sm sm:text-[15px] text-[#292524] leading-relaxed">
                          {highlightNumbers(
                            "即使[[总分未达门槛]]，命中高危组合（如特殊上分 + 快进快出）也按 VIP 等级配置（每级 30+ 组合）直接转人工。"
                          )}
                        </p>
                      </div>
                    </div>

                    {/* 策略与标签扫描明细 标题 */}
                    <div className="report-module-stack pt-2">
                      <ReportSubmoduleHeader
                        title="策略与标签扫描释义"
                        rightContent={
                          <div className="flex flex-wrap items-center gap-3">
                            <span>50+ 规则 / 100+ 特征 · 示例累计 105 分（&gt; 60 分门槛阻断）</span>
                            <button
                              type="button"
                              onClick={() => setShowAllScanRows((prev) => !prev)}
                              className="print:hidden border border-[#cfcbc2] bg-transparent px-2.5 py-1 text-sm font-medium text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
                            >
                              {showAllScanRows ? "只看异常命中 (5 项)" : "展开全部 41 项"}
                            </button>
                          </div>
                        }
                      />
                    </div>

                    {/* 5列策略扫描结果表格：默认聚焦 5 项异常加分项，可一键展开全量 41 项扫描示意 */}
                    <ReportTableFrame>
                      <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse">
                        <thead>
                          <tr>
                            <th className="w-[14%] text-center">分类</th>
                            <th className="w-[8%] text-center">序号</th>
                            <th className="w-[46%] text-left">名称</th>
                            <th className="w-[16%] text-center">扫描结果</th>
                            <th className="w-[16%] text-right">风险分数</th>
                          </tr>
                        </thead>
                        {!showAllScanRows ? (
                          <tbody className="divide-y divide-[#edeae2] text-sm sm:text-base tabular-nums">
                            {abnormalScanItems.map((item) => (
                              <tr key={item.seq}>
                                <td className="py-2 px-3 font-semibold text-[#141413] text-center border-r border-[#e5e2da]">
                                  {item.category}
                                </td>
                                <td className="py-2 px-3 text-center text-sm text-[#57534e] font-medium">
                                  {item.seq}
                                </td>
                                <td className="py-2 px-3 text-left text-[#141413] font-semibold">
                                  <span className="tracking-tight text-left">
                                    {maskStrategyName(item.name)}
                                  </span>
                                </td>
                                <td className="py-2 px-3 text-center">
                                  <span className="font-semibold text-[#1b3b82] text-sm">异常</span>
                                </td>
                                <td className="py-2 px-3 text-right text-sm font-semibold text-[#1b3b82]">
                                  {item.score}
                                </td>
                              </tr>
                            ))}
                            <tr className="text-[#57534e]">
                              <td className="py-2 px-3 text-center font-medium border-r border-[#e5e2da]">其他 9 类</td>
                              <td className="py-2 px-3 text-center text-sm">其余</td>
                              <td className="py-2 px-3 text-left text-sm">
                                其余 36 项均正常（0分），点击右上角可展开全部 41 项
                              </td>
                              <td className="py-2 px-3 text-center text-sm">正常</td>
                              <td className="py-2 px-3 text-right text-sm font-semibold text-[#141413]">累计 105 分</td>
                            </tr>
                          </tbody>
                        ) : (
                        <tbody className="divide-y divide-[#edeae2] text-sm sm:text-base">
                          {(() => {
                            let globalIndex = 0;
                            return [
                              {
                                category: "账户",
                                items: [
                                  { name: "存在关联账号", score: "0分", isError: false },
                                  { name: "新绑提款账户后首提", score: "0分", isError: false },
                                  { name: "命中高危险标签审核挂起", score: "0分", isError: false },
                                  { name: "敏感资料变更后首提", score: "0分", isError: false },
                                  { name: "命中高危险标签", score: "+25分", isError: true },
                                  { name: "白名单", score: "0分", isError: false },
                                  { name: "场馆钱包负数", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "环境",
                                items: [
                                  { name: "使用新设备IP首提", score: "+15分", isError: true },
                                  { name: "银行卡为海南地区", score: "0分", isError: false },
                                  { name: "提款IP为海南地区", score: "0分", isError: false },
                                  { name: "模拟器登录特征", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "内控",
                                items: [
                                  { name: "特殊上分类型", score: "0分", isError: false },
                                  { name: "N次提款未过人工审核", score: "0分", isError: false },
                                  { name: "短时提款次数过多", score: "+15分", isError: true },
                                  { name: "流水不达标", score: "0分", isError: false },
                                  { name: "N天内的首次提款", score: "0分", isError: false },
                                  { name: "场馆转账失败退回", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "红利",
                                items: [
                                  { name: "领取特邀红利超额", score: "+30分", isError: true },
                                  { name: "高红利占比", score: "0分", isError: false },
                                  { name: "领取红利后首提", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "新手",
                                items: [
                                  { name: "前N次提款", score: "0分", isError: false },
                                  { name: "红利超过限定额度", score: "0分", isError: false },
                                  { name: "大额提款", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "行为",
                                items: [
                                  { name: "命中多个套利特征", score: "0分", isError: false },
                                  { name: "睡眠账号", score: "0分", isError: false },
                                  { name: "租卖号", score: "0分", isError: false },
                                  { name: "快进快出", score: "+20分", isError: true },
                                  { name: "机器下注", score: "0分", isError: false },
                                  { name: "单人单线", score: "0分", isError: false },
                                  { name: "批量打水", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "盈利",
                                items: [
                                  { name: "高盈利率", score: "0分", isError: false },
                                  { name: "高盈利审核挂起", score: "0分", isError: false },
                                  { name: "短时提款金额过大", score: "0分", isError: false },
                                  { name: "高盈利倍数", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "游戏",
                                items: [
                                  { tag: "体育", name: "低赔率注单占比高", score: "0分", isError: false },
                                  { tag: "体育", name: "有二次结算注单", score: "0分", isError: false },
                                  { tag: "体育", name: "B端-下注行为异常", score: "0分", isError: false },
                                  { tag: "真人", name: "B端-下注行为异常", score: "0分", isError: false },
                                  { tag: "棋牌", name: "命中多个套利特征", score: "0分", isError: false },
                                  { tag: "棋牌", name: "全包", score: "0分", isError: false },
                                  { tag: "彩票", name: "全包", score: "0分", isError: false },
                                  { tag: "彩票", name: "高盈利额", score: "0分", isError: false },
                                  { tag: "电子", name: "卡免费", score: "0分", isError: false },
                                  { tag: "电子", name: "B端-下注行为异常", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "标签",
                                items: [
                                  { name: "标签1", score: "0分", isError: false },
                                  { name: "标签2", score: "0分", isError: false },
                                  { name: "标签3", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              }
                            ].map((group, groupIdx) => (
                              <React.Fragment key={groupIdx}>
                                {group.items.map((sub: any, itemIdx) => {
                                  globalIndex += 1;
                                  const currentSeq = globalIndex;

                                  return (
                                    <tr key={itemIdx}>
                                      {itemIdx === 0 && (
                                        <td
                                          rowSpan={group.items.length}
                                          className="py-2 px-3 font-semibold text-[#141413] align-middle text-center border-r border-[#e5e2da]"
                                        >
                                          {group.category}
                                        </td>
                                      )}
                                      <td className="py-1.5 px-3 text-center text-sm text-[#57534e] font-medium tabular-nums">
                                        {currentSeq}
                                      </td>
                                      <td className={`py-1.5 px-3 text-left ${
                                        sub.name === "……"
                                          ? "text-[#78716c] text-sm"
                                          : sub.isError
                                          ? "text-[#141413] font-semibold"
                                          : "text-[#292524] font-medium"
                                      }`}>
                                        <span className="tracking-tight text-left">
                                          {sub.tag ? `${sub.tag} · ${maskStrategyName(sub.name)}` : maskStrategyName(sub.name)}
                                        </span>
                                      </td>
                                      <td className="py-1.5 px-3 text-center">
                                        {sub.isError ? (
                                          <span className="font-semibold text-[#1b3b82] text-sm">
                                            异常
                                          </span>
                                        ) : (
                                          <span className={`font-medium text-[#57534e] text-sm ${sub.name === "……" ? "opacity-75" : ""}`}>
                                            正常
                                          </span>
                                        )}
                                      </td>
                                      <td className="py-1.5 px-3 text-right text-sm tabular-nums">
                                        {sub.isError ? (
                                          <span className="font-semibold text-[#1b3b82]">
                                            {sub.score}
                                          </span>
                                        ) : sub.name === "……" ? (
                                          <span className="text-[#78716c]">{sub.score}</span>
                                        ) : (
                                          <span className="text-[#57534e] font-medium">{sub.score}</span>
                                        )}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </React.Fragment>
                            ));
                          })()}
                        </tbody>
                        )}
                      </table>
                    </ReportTableFrame>
                  </div>

                {/* 阶段 2：单行横式算术推演轨 */}
                <div className="report-module-stack">
                  <ReportSubmoduleHeader
                    title="阶段二 · 计算风险分数"
                    rightContent={<span>算术累加 + 组合判定 · 示例 105 分触发阻断</span>}
                  />

                  <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] py-5">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-y-4 md:gap-x-8 items-start">
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-[#141413] tabular-nums">
                          <span className="text-[#1b3b82] mr-1.5">01</span>单特征计分
                        </div>
                        <div className="text-sm text-[#57534e]">高危标签 +25 / 快进快出 +20 等</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-[#141413] tabular-nums">
                          <span className="text-[#1b3b82] mr-1.5">02</span>分值累加汇总
                        </div>
                        <div className="text-lg font-semibold text-[#141413] tabular-nums">105 分</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-[#141413] tabular-nums">
                          <span className="text-[#1b3b82] mr-1.5">03</span>比对安全阈值
                        </div>
                        <div className="text-sm text-[#141413] tabular-nums">105 分 ≥ 60 分放行线 / 命中强转组合</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-[#1b3b82] tabular-nums">
                          <span className="mr-1.5">04</span>判定去向
                        </div>
                        <div className="text-sm font-semibold text-[#141413]">超线或命中组合即转人工复审，否则秒放行</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 阶段 3：三维度结构化派单矩阵表 */}
                <div className="report-module-stack">
                  <ReportSubmoduleHeader
                    title="阶段三 · 派单动态匹配"
                    rightContent={<span>订单特征 × 审核员能力 · 双向匹配</span>}
                  />

                  <ReportTableFrame>
                    <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px]">
                      <thead>
                        <tr>
                          <th className="w-[18%]">匹配维度</th>
                          <th className="w-[27%]">订单特征</th>
                          <th className="w-[27%]">审核员专长与权限</th>
                          <th className="w-[28%]">派发规则与效果</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e5e2da] tabular-nums">
                        <tr>
                          <td className="font-semibold text-[#141413]">
                            <span className="text-[#1b3b82] mr-1.5">01</span>业务与专长
                          </td>
                          <td className="text-[#292524]">场馆及游戏类型（体育 / 真人 / 综合）</td>
                          <td className="text-[#292524]">擅长业务领域（体育组 vs 真人组）</td>
                          <td className="text-[#141413]">体育订单约 <span className="font-semibold text-[#1b3b82]">80%</span> 分流至体育专精组</td>
                        </tr>
                        <tr>
                          <td className="font-semibold text-[#141413]">
                            <span className="text-[#1b3b82] mr-1.5">02</span>风险与质量
                          </td>
                          <td className="text-[#292524]">S/A/B 级风险量化分 / 复审单</td>
                          <td className="text-[#292524]">历史审核准确率（99%+ 资深 vs 常规）</td>
                          <td className="text-[#141413]">高危与复审单优先指派高绩效资深专员</td>
                        </tr>
                        <tr>
                          <td className="font-semibold text-[#141413]">
                            <span className="text-[#1b3b82] mr-1.5">03</span>金额与负载
                          </td>
                          <td className="text-[#292524]">提款金额大小与并发笔数</td>
                          <td className="text-[#292524]">权限组隔离（资深组 vs 普通组）与在审队列</td>
                          <td className="text-[#141413]">严守权限隔离并均衡负载，防止高额漏判</td>
                        </tr>
                      </tbody>
                    </table>
                  </ReportTableFrame>
                </div>

                {/* 阶段 4：精简 3 项校准要点条 + 趋势图 */}
                <div className="report-module-stack">
                  <ReportSubmoduleHeader
                    title="阶段四 · 复查补回校准"
                    rightContent={<span>每周抽取 500+ 实盘样本复核 · 按周校准权重</span>}
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-5 pt-1">
                    <div className="border-t border-[#cfcbc2] pt-2.5 space-y-1">
                      <div className="text-sm font-semibold text-[#141413] tabular-nums">
                        <span className="text-[#1b3b82] mr-1.5">01</span>样本回溯 · 500+ 实盘/周
                      </div>
                      <p className="text-sm text-[#57534e] leading-relaxed">
                        专人每周逐笔复查重点订单，倒查漏网注单并及时把漏洞补入规则库。
                      </p>
                    </div>
                    <div className="border-t border-[#cfcbc2] pt-2.5 space-y-1">
                      <div className="text-sm font-semibold text-[#141413] tabular-nums">
                        <span className="text-[#1b3b82] mr-1.5">02</span>阈值微调 · 误拦截 &lt; 0.1%
                      </div>
                      <p className="text-sm text-[#57534e] leading-relaxed">
                        随场馆与时段波动按周微调权重阈值，保障优质会员秒级出款。
                      </p>
                    </div>
                    <div className="border-t border-[#cfcbc2] pt-2.5 space-y-1">
                      <div className="text-sm font-semibold text-[#141413] tabular-nums">
                        <span className="text-[#1b3b82] mr-1.5">03</span>手法跟进 · 周度规则迭代
                      </div>
                      <p className="text-sm text-[#57534e] leading-relaxed">
                        紧盯频次伪装、多账户碰撞等新套利手法，按周更新策略保持防御有效性。
                      </p>
                    </div>
                  </div>

                  {/* 26年9月每周数据变化动态调优监控图表 */}
                  <div className="pt-2 report-module-stack">
                    <ReportChartCard
                      title="9 月每周规则调优监测（实盘数据）"
                      subtitle="单位：出单比例（%） / 质检率（%） · 2026 年 9 月第 1 周 — 第 4 周"
                      description={highlightNumbers(
                        "9 月每周例行调整策略和权重，系统出单比例升到 61.21%，质检差错率降到 0.0605%，[[出单更快、出错更少]]。"
                      )}
                      legend={
                        <ReportChartLegend
                          items={[
                            { label: "系统出单比例 (%)", color: "#1b3b82", shape: "rect" },
                            { label: "实际周度质检率 (%)", color: "#141413", shape: "line" },
                          ]}
                        />
                      }
                      bodyHeight="h-[380px] sm:h-[400px]"
                      footnote="注：左 Y 轴展示系统自动出单比例（%），右 Y 轴展示系统质检差错率（%），虚线标示第 1 周至第 4 周线性变化趋势。"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={[
                            {
                              name: "9月第1周",
                              ratio: 50.83,
                              errorRate: 0.0731,
                              linearRatio: 50.83,
                              linearErrorRate: 0.0731,
                            },
                            {
                              name: "9月第2周",
                              ratio: 57.71,
                              errorRate: 0.0598,
                              linearRatio: +(50.83 + (61.21 - 50.83) * (1 / 3)).toFixed(2),
                              linearErrorRate: +(0.0731 + (0.0605 - 0.0731) * (1 / 3)).toFixed(4),
                            },
                            {
                              name: "9月第3周",
                              ratio: 55.39,
                              errorRate: 0.0644,
                              linearRatio: +(50.83 + (61.21 - 50.83) * (2 / 3)).toFixed(2),
                              linearErrorRate: +(0.0731 + (0.0605 - 0.0731) * (2 / 3)).toFixed(4),
                            },
                            {
                              name: "9月第4周",
                              ratio: 61.21,
                              errorRate: 0.0605,
                              linearRatio: 61.21,
                              linearErrorRate: 0.0605,
                            },
                          ]}
                          margin={{ top: 42, right: 20, left: 10, bottom: 8 }}
                        >
                          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                          <XAxis
                            dataKey="name"
                            padding={{ left: 20, right: 20 }}
                            tick={{ ...chartAxisTick, fontSize: 14, fontFamily: "var(--font-sans, sans-serif)" }}
                            axisLine={{ stroke: chartColors.line }}
                            tickLine={false}
                          />
                          <YAxis
                            yAxisId="left"
                            width={56}
                            domain={[40, 70]}
                            ticks={[40, 50, 60, 70]}
                            tickFormatter={(val) => `${val}%`}
                            tick={{ ...chartAxisTick, fontSize: 14, fill: "#1b3b82", fontFamily: "var(--font-sans, sans-serif)" }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            yAxisId="right"
                            orientation="right"
                            width={68}
                            domain={[0.050, 0.080]}
                            ticks={[0.050, 0.060, 0.070, 0.080]}
                            tickFormatter={(val) => `${Number(val).toFixed(3)}%`}
                            tick={{ ...chartAxisTick, fontSize: 14, fill: "#141413", fontFamily: "var(--font-sans, sans-serif)" }}
                            axisLine={false}
                            tickLine={false}
                          />

                          <Tooltip
                            contentStyle={chartTooltipStyle}
                            itemStyle={chartTooltipItemStyle}
                            labelFormatter={(label) => `${label}`}
                            formatter={(val: any, name: string) => {
                              if (name.includes("出单比例")) return [`${Number(val).toFixed(2)}%`, name];
                              if (name.includes("质检")) return [`${Number(val).toFixed(4)}%`, name];
                              return [val, name];
                            }}
                          />

                          <Bar
                            yAxisId="left"
                            dataKey="ratio"
                            name="系统出单比例 (%)"
                            fill="#1b3b82"
                            radius={chartBarRadius.standard}
                            barSize={52}
                            isAnimationActive={false}
                            label={({ x, y, width, value }: any) => (
                              <text
                                x={x + width / 2}
                                y={y - 10}
                                textAnchor="middle"
                                fill="#1b3b82"
                                fontSize={14}
                                fontFamily="var(--font-sans, sans-serif)"
                                fontWeight={700}
                                stroke="#faf9f6"
                                strokeWidth={4}
                                paintOrder="stroke fill"
                                strokeLinejoin="round"
                              >
                                {Number(value).toFixed(2)}%
                              </text>
                            )}
                          />

                          <Line
                            yAxisId="left"
                            type="linear"
                            dataKey="linearRatio"
                            name="出单比例趋势 (50.83% ➔ 61.21%)"
                            stroke="#1b3b82"
                            strokeWidth={1.75}
                            strokeDasharray="4 3"
                            isAnimationActive={false}
                            dot={(props: any) => {
                              const { cx, cy, index } = props;
                              if (typeof cx !== "number" || typeof cy !== "number" || (index !== 0 && index !== 3)) {
                                return <g key={`dot-ratio-empty-${index}`} />;
                              }
                              return (
                                <circle
                                  key={`dot-ratio-${index}`}
                                  cx={cx}
                                  cy={cy}
                                  r={4}
                                  fill="#1b3b82"
                                  stroke="#faf9f6"
                                  strokeWidth={1.5}
                                />
                              );
                            }}
                          />

                          <Line
                            yAxisId="right"
                            type="linear"
                            dataKey="linearErrorRate"
                            name="质检率趋势 (0.0731% ➔ 0.0605%)"
                            stroke="#78716c"
                            strokeWidth={1.75}
                            strokeDasharray="4 3"
                            isAnimationActive={false}
                            dot={(props: any) => {
                              const { cx, cy, index } = props;
                              if (typeof cx !== "number" || typeof cy !== "number" || (index !== 0 && index !== 3)) {
                                return <g key={`dot-error-empty-${index}`} />;
                              }
                              return (
                                <circle
                                  key={`dot-error-${index}`}
                                  cx={cx}
                                  cy={cy}
                                  r={4}
                                  fill="#78716c"
                                  stroke="#faf9f6"
                                  strokeWidth={1.5}
                                />
                              );
                            }}
                          />

                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="errorRate"
                            name="实际周度质检率 (%)"
                            stroke="#141413"
                            strokeWidth={2.5}
                            isAnimationActive={false}
                            dot={{ r: 5, fill: "#faf9f6", stroke: "#141413", strokeWidth: 2.25 }}
                            label={({ x, y, value, index }: any) => {
                              const labelY = index === 0 ? y - 14 : y + 24;
                              return (
                                <text
                                  x={x}
                                  y={labelY}
                                  textAnchor="middle"
                                  fill="#141413"
                                  fontSize={14}
                                  fontFamily="var(--font-sans, sans-serif)"
                                  fontWeight={700}
                                  stroke="#faf9f6"
                                  strokeWidth={4}
                                  paintOrder="stroke fill"
                                  strokeLinejoin="round"
                                >
                                  {Number(value).toFixed(4)}%
                                </text>
                              );
                            }}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </ReportChartCard>

                    {/* 26年9月每周策略迭代动作明细：标准表格（默认折叠，聚焦主图） */}
                    <div className="mt-2 pt-1 report-module-stack">
                      <ReportSubmoduleHeader
                        title="9 月周度规则调优明细"
                        rightContent={
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="tabular-nums">共 4 轮调优 · 20 项规则更新</span>
                            <button
                              type="button"
                              onClick={() => setShowWeeklyTuningDetail((prev) => !prev)}
                              className="print:hidden border border-[#cfcbc2] bg-transparent px-2.5 py-1 text-sm font-medium text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
                            >
                              {showWeeklyTuningDetail ? "收起 20 项明细" : "展开 20 项明细"}
                            </button>
                          </div>
                        }
                      />

                      <div className={showWeeklyTuningDetail ? "block" : "hidden print:block"}>
                        <ReportTableFrame>
                          <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
                          <thead>
                            <tr>
                              <th className="w-[22%]">周度周期</th>
                              <th className="w-[10%] text-right">调整项数</th>
                              <th className="w-[68%]">规则调优明细（共 20 项）</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#e5e2da] tabular-nums">
                            <tr>
                              <td className="font-semibold text-[#141413] align-top">第 1 周 (09/01-09/07)</td>
                              <td className="text-right font-semibold text-[#57534e] align-top">2 项</td>
                              <td className="text-[#292524] align-top leading-relaxed">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                                  <span><strong className="text-[#141413]">参数</strong> 调整彩**策略参数 (09-01)</span>
                                  <span><strong className="text-[#141413]">彩票</strong> 全**级 (09-01 · <span className="text-[#1b3b82] font-medium">策略首发上线</span>)</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td className="font-semibold text-[#141413] align-top">第 2 周 (09/08-09/14)</td>
                              <td className="text-right font-semibold text-[#1b3b82] align-top">8 项</td>
                              <td className="text-[#292524] align-top leading-relaxed">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                                  <span><strong className="text-[#141413]">参数</strong> 调整套**策略参数 (09-08)</span>
                                  <span><strong className="text-[#141413]">策略</strong> 策**命中**级 (09-08)</span>
                                  <span><strong className="text-[#141413]">行为</strong> 快**快出**期 (09-11)</span>
                                  <span><strong className="text-[#141413]">彩票</strong> 全**级 (09-11 · <span className="text-[#1b3b82] font-medium">规则更新</span>)</span>
                                  <span><strong className="text-[#141413]">策略</strong> 转人**判断**级 (09-09)</span>
                                  <span><strong className="text-[#141413]">体育</strong> B**下注**常 (09-09)</span>
                                  <span><strong className="text-[#141413]">策略</strong> 转人**判断**级 (09-10)</span>
                                  <span><strong className="text-[#141413]">真人</strong> B**下注**常 (09-10)</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td className="font-semibold text-[#141413] align-top">第 3 周 (09/15-09/21)</td>
                              <td className="text-right font-semibold text-[#57534e] align-top">5 项</td>
                              <td className="text-[#292524] align-top leading-relaxed">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                                  <span><strong className="text-[#141413]">参数</strong> 调整单**策略参数 (09-15)</span>
                                  <span><strong className="text-[#141413]">行为</strong> 单**线 (09-16)</span>
                                  <span><strong className="text-[#141413]">账户</strong> 存**关联**号 (09-16)</span>
                                  <span><strong className="text-[#141413]">策略</strong> 转人**判断**级 (09-22)</span>
                                  <span><strong className="text-[#141413]">账户</strong> 存**关联**号 (09-22)</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td className="font-semibold text-[#141413] align-top">第 4 周 (09/22-09/30)</td>
                              <td className="text-right font-semibold text-[#57534e] align-top">5 项</td>
                              <td className="text-[#292524] align-top leading-relaxed">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                                  <span><strong className="text-[#141413]">参数</strong> 调整提**策略参数 (09-22)</span>
                                  <span><strong className="text-[#141413]">账户</strong> 睡**号 (09-28)</span>
                                  <span><strong className="text-[#141413]">账户</strong> 新**款账**提 (09-28)</span>
                                  <span><strong className="text-[#141413]">环境</strong> 使**设备**提 (09-28)</span>
                                  <span><strong className="text-[#141413]">体育</strong> B**下注**常 (09-28)</span>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </ReportTableFrame>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          {/* 4.3.3 云盾体系 · 规则保密防护（开放式 4 行编号规范清表） */}
          <div className="report-module-stack">
            <ReportSubsectionHeader
              title="4.3.3 云盾体系 · 规则保密防护"
              rightContent={<span>严控知晓 · 分段拆解 · 每周调参 · 持续回溯</span>}
            />

            <SummaryBox
              variant="module"
              lead="通过「[[严控知晓范围、多环节拆开跑、百项特征每周调、每周复查更新]]」四道做法，防止风控规则被外面试探摸底。"
            />

            <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#e5e2da]">
              {[
                {
                  id: "01",
                  title: "最小知晓与定期归档",
                  desc: "底层风控规则、策略参数及评分权重严格执行[[“最小知晓范围”]]，禁止扩散；规则与参数定期归档离线管理。",
                },
                {
                  id: "02",
                  title: "多环节拆开受控",
                  desc: "体系拆分为特征提取、规则校验、风险评分、动态路由四段独立受控，[[单个环节看不到全局逻辑]]。",
                },
                {
                  id: "03",
                  title: "上百特征每周调参",
                  desc: "涵盖 100+ 特征及核心权重参数；风控策略组结合实盘样本[[每周校准动态调参]]，避免规则固化。",
                },
                {
                  id: "04",
                  title: "定期复查与更新",
                  desc: "针对外部套利手法变化，通过[[样本回溯与命中率周度检查]]，及时调整并更新策略规则。",
                },
              ].map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-y-1.5 md:gap-x-8 py-4 items-baseline"
                >
                  <div className="md:col-span-4 text-base sm:text-[17px] font-semibold text-[#141413] tabular-nums">
                    <span className="text-[#1b3b82] mr-2">{item.id}</span>
                    {item.title}
                  </div>
                  <p className="md:col-span-8 text-sm sm:text-base text-[#292524] leading-relaxed">
                    {highlightNumbers(item.desc)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
  );
};

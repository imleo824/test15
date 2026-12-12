import React from "react";
import {
  ReportSectionHeader,
  ReportSubmoduleHeader,
} from "../../ReportSections";
import { highlightNumbers, SummaryBox } from "./utils";
import { SmartDispatchOrderStructure } from "./SmartDispatchOrderStructure";
import { MonthlyQualityTrendChart } from "./MonthlyQualityTrendChart";
import { SystemAuditMonthlyTrendChart } from "./SystemAuditMonthlyTrendChart";
import { CloudShieldTopLevelFramework } from "./CloudShieldTopLevelFramework";
import { CloudShieldSystemDetails } from "./CloudShieldSystemDetails";

interface CoreBenefitItem {
  target: string;
  before: string;
  after: string;
  changeLabel: string;
  change: string;
  accentChange?: boolean;
  explanation: string;
}

interface CoreBenefitDimension {
  index: string;
  title: string;
  subtitle: string;
  items: CoreBenefitItem[];
}

const coreBenefitDimensions: CoreBenefitDimension[] = [
  {
    index: "01",
    title: "降低成本",
    subtitle: "约 250w / 月",
    items: [
      {
        target: "系统出单",
        before: "50.4%",
        after: "65.0%",
        changeLabel: "占比增幅",
        change: "+29.0%",
        accentChange: true,
        explanation: "低风险秒级直出，[[占比净增 14.6pp]]（1-8 月均值 49.77%）。",
      },
      {
        target: "外包审单",
        before: "9.7%",
        after: "0%",
        changeLabel: "清退压降",
        change: "-100%",
        accentChange: true,
        explanation: "清退 133 名外包（0 人 0 订单），省本近 100w + 减损 50w+ = [[150w/月]]。",
      },
      {
        target: "总部人工",
        before: "40.0%",
        after: "35.0%",
        changeLabel: "占比压降",
        change: "-12.5%",
        accentChange: false,
        explanation: "减少 25w 单、释放约 30 人，理论降本[[约 100w/月]]。",
      },
    ],
  },
  {
    index: "02",
    title: "提升时效",
    subtitle: "单均 -1.17 分",
    items: [
      {
        target: "全盘均长",
        before: "4.13分",
        after: "2.96分",
        changeLabel: "总体提速",
        change: "+28.2%",
        accentChange: true,
        explanation: "500w 单加权停留由 4.13 分降至 [[2.96 分]]，净省 [[1.17 分钟]]。",
      },
      {
        target: "优质客户 (65%)",
        before: "原约 8 分",
        after: "系统自动",
        changeLabel: "放行耗时",
        change: "15秒内",
        accentChange: true,
        explanation: "新增释放 75w 与存量优质单（共 325w 单）[[秒级放行]]。",
      },
      {
        target: "风险玩家 (35%)",
        before: "混杂排查",
        after: "人工复核",
        changeLabel: "完结耗时",
        change: "10分内",
        accentChange: false,
        explanation: "系统预标风险点，[[专人集中复核]]，[[10 分钟内]]完结。",
      },
    ],
  },
  {
    index: "03",
    title: "提升质量",
    subtitle: "差错率 -48.9%",
    items: [
      {
        target: "系统自比",
        before: "0.141%",
        after: "0.072%",
        changeLabel: "质量提升",
        change: "1.96倍",
        accentChange: true,
        explanation: "放量同时质检差错率由 0.141% 降至 [[0.072%]]。",
      },
      {
        target: "对比外包",
        before: "1.910%",
        after: "0.072%",
        changeLabel: "质量领先",
        change: "26.5倍",
        accentChange: true,
        explanation: "彻底清退外包（[[0 人 0 订单]]），[[消除质量波动与内控隐患]]。",
      },
      {
        target: "对比总部",
        before: "0.840%",
        after: "0.072%",
        changeLabel: "质量领先",
        change: "11.6倍",
        accentChange: true,
        explanation: "[[释放总部人手]]专攻[[高危、复杂与大额订单]]。",
      },
    ],
  },
];

export const SystemAuditEvolutionSection: React.FC = () => {
  return (
    <div id="section-system-audit-evolution" className="report-chapter-content">
      {/* 顶层架构：云盾三层框架及体系细则（原 4.3 合并归入顶层架构下） */}
      <div id="section-cloud-shield-system" className="report-subsection-stack">
        <CloudShieldTopLevelFramework />
        <CloudShieldSystemDetails />
      </div>

      {/* 4.1 审单模式变化 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="4.1 审单模式变化" />

        <SummaryBox
          variant="module"
          lead="审单模式转向「[[系统自动为主、人工复核为辅]]」，在扩大自动放行同时明确 [[75%]] 为兼顾人效与资损安全的比例上限。"
        />

        {/* 统一四块视图：三柱同轴演进（过去 / 现在 / 目标）+ 大括号直连构成拆解 */}
        <div className="report-module-stack">
          {/* 桌面端（md+）：每阶段拆分为「系统」与「人工」窄柱紧邻并列对比，仅钴蓝提升空间引出开放式拆解 */}
          <div className="hidden md:block">
            <svg
              viewBox="0 0 960 296"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="审单模式双柱演进图：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标系统 75.0%（含 10.0% 钴蓝提升空间）与人工 25.0%，并通过水平直线将提升空间 10.0% 构成与人工底线 25.0% 留存合并拆解"
            >
              {/* 纵轴基准线（0% -> 100%，总高 220px，y=24..244，1% = 2.2px） */}
              <line x1="44" y1="24" x2="452" y2="24" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="134" x2="452" y2="134" stroke="#cfcbc2" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="244" x2="452" y2="244" stroke="#cfcbc2" strokeWidth="1.25" />

              <text x="38" y="28" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                100%
              </text>
              <text x="38" y="138" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                50%
              </text>
              <text x="38" y="248" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                0%
              </text>

              {/* 阶段 1：过去（基线）— 系统 50.0%（深墨灰）+ 人工 50.0%（浅暖灰） */}
              <g>
                <rect x="60" y="134" width="44" height="110" fill="#292524" />
                <text x="82" y="126" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  50.0%
                </text>
                <text x="82" y="261" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="108" y="134" width="44" height="110" fill="#cfcbc2" />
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
              <text x="175" y="286" textAnchor="middle" fill="#78716c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 2：现在（全量）— 系统 65.0%（深墨灰）+ 人工 35.0%（浅暖灰） */}
              <g>
                <rect x="198" y="101" width="44" height="143" fill="#292524" />
                <text x="220" y="93" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="220" y="261" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="246" y="167" width="44" height="77" fill="#cfcbc2" />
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
              <text x="313" y="286" textAnchor="middle" fill="#78716c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 3：目标（极限）— 系统 75.0%（65% 深墨灰 + 10% 钴蓝提升空间）+ 人工 25.0%（浅暖灰） */}
              <g>
                <rect x="336" y="79" width="44" height="22" fill="#1b3b82" />
                <line x1="336" y1="101" x2="380" y2="101" stroke="#faf9f6" strokeWidth="1" />
                <text x="358" y="94" textAnchor="middle" fill="#faf9f6" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  +10%
                </text>
                <rect x="336" y="101" width="44" height="143" fill="#292524" />
                <text x="358" y="177" textAnchor="middle" fill="#faf9f6" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="358" y="71" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  目标 75.0%
                </text>
                <text x="358" y="261" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="384" y="189" width="44" height="55" fill="#cfcbc2" />
                <text x="406" y="181" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  25.0%
                </text>
                <text x="406" y="261" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="382" y="286" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  目标（极限）
                </text>
              </g>

              {/* 唯一大括号：由「+10%」(y=80..100, 中点 y=90) 水平直线直连右侧开放式发丝构成表 */}
              <g>
                <path
                  d="M 384 80 Q 391 80 391 84 L 391 86 Q 391 90 398 90 Q 391 90 391 94 L 391 96 Q 391 100 384 100"
                  fill="none"
                  stroke="#1b3b82"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <line x1="398" y1="90" x2="480" y2="90" stroke="#1b3b82" strokeWidth="1.35" />
                <circle cx="480" cy="90" r="2.75" fill="#1b3b82" />

                <rect x="480" y="20" width="468" height="140" fill="#f3f1ec" fillOpacity="0.6" />
                <line x1="480" y1="20" x2="948" y2="20" stroke="#1b3b82" strokeWidth="2" />
                <line x1="480" y1="160" x2="948" y2="160" stroke="#cfcbc2" strokeWidth="1" />

                <text x="498" y="41" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  提升空间 10.0% 构成
                </text>
                <text x="930" y="41" textAnchor="end" fill="#57534e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  当前人工 35% ➔ 释放 10% · 留底 25%
                </text>
                <line x1="498" y1="50" x2="930" y2="50" stroke="#e5e2da" strokeWidth="1" />

                <text x="498" y="70" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  强关联多账号
                </text>
                <text x="588" y="70" fill="#292524" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  当前 10% ➔ 降到 5%，<tspan fill="#1b3b82" fontWeight="700">释放 5%</tspan>
                  <tspan fill="#78716c">（识别边界内极限优化）</tspan>
                </text>

                <text x="498" y="92" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  其他风险订单
                </text>
                <text x="588" y="92" fill="#292524" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  当前 10% ➔ 降到 5%，<tspan fill="#1b3b82" fontWeight="700">释放 5%</tspan>
                  <tspan fill="#78716c">（策略调优降低误拦）</tspan>
                </text>

                <text x="498" y="114" fill="#57534e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  存量风控标签
                </text>
                <text x="588" y="114" fill="#57534e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  当前 15% ➔ 维持 15%，释放 0%
                  <tspan fill="#78716c">（无优化空间全额兜底）</tspan>
                </text>

                <line x1="498" y1="128" x2="930" y2="128" stroke="#e5e2da" strokeWidth="1" />
                <text x="498" y="147" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  可释放提升空间：10.0%（5% + 5%）
                </text>
                <text x="930" y="147" textAnchor="end" fill="#57534e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工留底：25.0%（5% + 5% + 15%）
                </text>
              </g>
            </svg>
          </div>

          {/* 移动端（< md）：紧凑窄双柱并列对比图 + 开放式提升空间构成条 */}
          <div className="md:hidden space-y-5">
            <svg
              viewBox="0 0 540 278"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="审单模式双柱演进：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标系统 75.0%（钴蓝提升空间 10.0%）与人工 25.0%"
            >
              <line x1="44" y1="24" x2="496" y2="24" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="124" x2="496" y2="124" stroke="#cfcbc2" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="224" x2="496" y2="224" stroke="#cfcbc2" strokeWidth="1.25" />

              <text x="38" y="28" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">100%</text>
              <text x="38" y="128" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">50%</text>
              <text x="38" y="228" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">0%</text>

              {/* 过去（基线） */}
              <rect x="74" y="124" width="44" height="100" fill="#292524" />
              <text x="96" y="116" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
              <text x="96" y="241" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="122" y="124" width="44" height="100" fill="#cfcbc2" />
              <text x="144" y="116" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
              <text x="144" y="241" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="120" y="264" textAnchor="middle" fill="#57534e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">过去（基线）</text>

              <text x="194" y="264" textAnchor="middle" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 现在（全量） */}
              <rect x="222" y="94" width="44" height="130" fill="#292524" />
              <text x="244" y="86" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="244" y="241" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="270" y="154" width="44" height="70" fill="#cfcbc2" />
              <text x="292" y="146" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">35.0%</text>
              <text x="292" y="241" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="268" y="264" textAnchor="middle" fill="#57534e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">现在（全量）</text>

              <text x="342" y="264" textAnchor="middle" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 目标（极限） */}
              <rect x="370" y="74" width="44" height="20" fill="#1b3b82" />
              <line x1="370" y1="94" x2="414" y2="94" stroke="#faf9f6" strokeWidth="1" />
              <text x="392" y="87.5" textAnchor="middle" fill="#faf9f6" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">+10%</text>
              <rect x="370" y="94" width="44" height="130" fill="#292524" />
              <text x="392" y="162" textAnchor="middle" fill="#faf9f6" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="392" y="66" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标 75.0%</text>
              <text x="392" y="241" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="418" y="174" width="44" height="50" fill="#cfcbc2" />
              <text x="440" y="166" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">25.0%</text>
              <text x="440" y="241" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="416" y="264" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（极限）</text>
            </svg>

            <div className="border-t-[2px] border-t-[#1b3b82] border-b border-b-[#cfcbc2] bg-[#f3f1ec]/60 py-3.5 px-2.5 space-y-2.5 tabular-nums">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-[#e5e2da]">
                <span className="text-sm font-bold text-[#1b3b82]">提升空间 10.0% 构成</span>
                <span className="text-xs font-semibold text-[#57534e]">当前人工 35% ➔ 释放 10% · 留底 25%</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="text-[#292524]">
                  <span className="font-bold text-[#141413] mr-2">强关联多账号</span>
                  <span>当前 10% ➔ 降到 5%，<span className="font-bold text-[#1b3b82]">释放 5%</span><span className="text-[#78716c]">（识别边界内极限优化）</span></span>
                </div>
                <div className="text-[#292524]">
                  <span className="font-bold text-[#141413] mr-2">其他风险订单</span>
                  <span>当前 10% ➔ 降到 5%，<span className="font-bold text-[#1b3b82]">释放 5%</span><span className="text-[#78716c]">（策略调优降低误拦）</span></span>
                </div>
                <div className="text-[#57534e]">
                  <span className="font-bold mr-2">存量风控标签</span>
                  <span>当前 15% ➔ 维持 15%，释放 0%<span className="text-[#78716c]">（无优化空间全额兜底）</span></span>
                </div>
              </div>
              <div className="pt-1.5 border-t border-[#e5e2da] flex flex-wrap justify-between gap-2 text-xs">
                <span className="font-bold text-[#1b3b82]">可释放提升空间：10.0%（5% + 5%）</span>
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
          lead="系统放量没有牺牲风控质量，在[[成本压降、审单提速与准确率提升]]三项指标上同步改善。"
        />

        {/* 核心收益拆解（降本 · 提速 · 提质）：参照 0.2 年度核心目标完成情况的开放式大字号对照 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="核心收益拆解（降本 · 提速 · 提质）"
            rightContent={<span>三个维度过去与现在对照</span>}
          />

          <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2]">
            <div className="hidden lg:grid lg:grid-cols-[128px_128px_360px_minmax(0,1fr)] xl:grid-cols-[144px_140px_400px_minmax(0,1fr)] gap-x-6 xl:gap-x-8 py-2.5 text-[14px] font-semibold text-[#141413] border-b border-[#cfcbc2] whitespace-nowrap">
              <div>效果分类</div>
              <div>评估对象</div>
              <div>指标变化（过去 ➔ 现在）</div>
              <div>实际效果说明</div>
            </div>

            <div className="divide-y divide-[#e5e2da]">
              {coreBenefitDimensions.map((dim) => (
                <div
                  key={dim.index}
                  className="py-4.5 grid grid-cols-1 lg:grid-cols-[128px_minmax(0,1fr)] xl:grid-cols-[144px_minmax(0,1fr)] gap-x-6 xl:gap-x-8 gap-y-3 items-start"
                >
                  <div className="space-y-1 pt-0.5">
                    <div className="text-[19px] xl:text-[21px] font-bold text-[#141413] tracking-tight leading-none whitespace-nowrap">
                      <span className="text-[#1b3b82] mr-1.5 tabular-nums">{dim.index}</span>
                      {dim.title}
                    </div>
                    <div className="text-[13.5px] font-semibold text-[#1b3b82] tabular-nums">
                      {dim.subtitle}
                    </div>
                  </div>

                  <div className="divide-y divide-[#edeae2]">
                    {dim.items.map((item, idx) => (
                      <div
                        key={item.target}
                        className={`grid grid-cols-1 md:grid-cols-[112px_324px_minmax(0,1fr)] lg:grid-cols-[128px_360px_minmax(0,1fr)] xl:grid-cols-[140px_400px_minmax(0,1fr)] gap-x-5 lg:gap-x-6 xl:gap-x-8 gap-y-2.5 items-start ${
                          idx === 0
                            ? "pb-3.5"
                            : idx === dim.items.length - 1
                            ? "pt-3.5"
                            : "py-3.5"
                        }`}
                      >
                        <div className="font-bold text-[#141413] text-[15px] xl:text-base leading-snug pt-0.5">
                          {item.target}
                        </div>

                        <div className="grid grid-cols-[minmax(76px,auto)_14px_minmax(76px,auto)_minmax(66px,auto)] md:grid-cols-[88px_14px_88px_88px] lg:grid-cols-[96px_18px_96px_100px] xl:grid-cols-[108px_20px_108px_112px] gap-x-2.5 xl:gap-x-3 gap-y-1.5 items-baseline">
                          <div className="text-[13px] font-medium text-[#57534e] whitespace-nowrap">
                            过去
                          </div>
                          <div />
                          <div className="text-[13px] font-medium text-[#57534e] whitespace-nowrap">
                            现在
                          </div>
                          <div className="text-[13px] font-medium text-[#57534e] whitespace-nowrap">
                            {item.changeLabel}
                          </div>

                          <div className="text-[18px] sm:text-[20px] font-semibold text-[#78716c] tabular-nums tracking-tight leading-none whitespace-nowrap">
                            {item.before}
                          </div>
                          <div className="text-center text-sm text-[#78716c]">➔</div>
                          <div className="text-[18px] sm:text-[20px] font-bold text-[#141413] tabular-nums tracking-tight leading-none whitespace-nowrap">
                            {item.after}
                          </div>
                          <div
                            className={`text-[18px] sm:text-[20px] font-bold tabular-nums tracking-tight leading-none whitespace-nowrap ${
                              item.accentChange ? "text-[#1b3b82]" : "text-[#141413]"
                            }`}
                          >
                            {item.change}
                          </div>
                        </div>

                        <div className="text-sm text-[#57534e] leading-relaxed">
                          {highlightNumbers(item.explanation)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[13px] text-[#57534e] leading-relaxed tabular-nums">
            注：加权时效 = 系统放行 0.25 分 + 人工 8.0 分；系统占比由 50.0% 升至 65.0%，均长由 4.13 分降至 2.96 分（+28.2%）。
          </p>
        </div>

        {/* 按季质检质量变化、各角色订单结构演进与系统出单月度趋势图 */}
        <div className="flex flex-col gap-5 pt-1">
          <MonthlyQualityTrendChart />
          <SmartDispatchOrderStructure />
          <SystemAuditMonthlyTrendChart />
        </div>
      </div>
    </div>
  );
};

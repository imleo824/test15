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
import { InterceptionScissorValidation } from "./InterceptionScissorValidation";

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
    subtitle: "约 250 万 / 月",
    items: [
      {
        target: "系统出单",
        before: "50.4%",
        after: "65.0%",
        changeLabel: "占比增幅",
        change: "+29.0%",
        accentChange: true,
        explanation: "低风险秒级直出，[[占比净增 14.6pp]]（1–8 月均值 49.77%）。",
      },
      {
        target: "外包审单",
        before: "9.7%",
        after: "0%",
        changeLabel: "清退压降",
        change: "-100%",
        accentChange: true,
        explanation: "清退 133 名外包（0 人 0 订单），省本近 100 万 + 减损 50 万+ = [[150 万/月]]。",
      },
      {
        target: "总部人工",
        before: "40.0%",
        after: "35.0%",
        changeLabel: "占比压降",
        change: "-12.5%",
        accentChange: false,
        explanation: "减少 25 万单、释放约 30 人，理论降本[[约 100 万/月]]。",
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
        explanation: "500 万单加权停留由 4.13 分降至 [[2.96 分]]，净省 [[1.17 分钟]]。",
      },
      {
        target: "优质客户 (65%)",
        before: "原约 8 分",
        after: "系统自动",
        changeLabel: "放行耗时",
        change: "15秒内",
        accentChange: true,
        explanation: "新增释放 75 万与存量优质单（共 325 万单）[[秒级放行]]。",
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

      {/* 4.3 云盾体系：出单结构 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="4.3 云盾体系：出单结构"
          rightContent={<span className="tabular-nums">系统自动占比 50.0% ➔ 65.0% ➔ 近期 75.0% ➔ 极限 80.0%</span>}
        />

        <SummaryBox
          lead="审单转向「[[系统自动为主、人工复核为辅]]」，持续扩大自动放行：近期目标推向 [[75%]]（人工降至 25%），极限目标推向 [[80%]]（人工压降至 20%）。"
        />

        {/* 统一视图：四阶段同轴演进（过去 / 现在 / 目标（近期） / 目标（极限））+ 顶部折线直连构成拆解 */}
        <div className="report-module-stack">
          {/* 桌面端（md+）：四阶段双柱并列对比 + 目标（近期）+10% 构成拆解 */}
          <div className="hidden md:block">
            <svg
              viewBox="0 0 1040 304"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="审单模式双柱演进图：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标（近期）系统 75.0%（含 10.0% 钴蓝提升空间）与人工 25.0%，目标（极限）系统 80.0%（含 15.0% 钴蓝提升空间）与人工 20.0%，并通过顶部折线将近期提升空间 10.0% 构成与近期人工占比 25.0% 拆解展示"
            >
              {/* 纵轴基准线（0% -> 100%，总高 220px，y=30..250，1% = 2.2px） */}
              <line x1="46" y1="30" x2="516" y2="30" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="46" y1="140" x2="516" y2="140" stroke="#cfcbc2" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="46" y1="250" x2="516" y2="250" stroke="#cfcbc2" strokeWidth="1.25" />

              <text x="40" y="34" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                100%
              </text>
              <text x="40" y="144" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                50%
              </text>
              <text x="40" y="254" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                0%
              </text>

              {/* 阶段 1：过去（基线）— 系统 50.0%（深墨灰）+ 人工 50.0%（浅暖灰） */}
              <g>
                <rect x="58" y="140" width="38" height="110" fill="#292524" />
                <text x="77" y="132" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  50.0%
                </text>
                <text x="77" y="267" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="100" y="140" width="38" height="110" fill="#cfcbc2" />
                <text x="119" y="132" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  50.0%
                </text>
                <text x="119" y="267" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="98" y="292" textAnchor="middle" fill="#57534e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  过去（基线）
                </text>
              </g>

              {/* 阶段流向箭头 1 -> 2 */}
              <text x="157" y="292" textAnchor="middle" fill="#78716c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 2：现在（全量）— 系统 65.0%（深墨灰）+ 人工 35.0%（浅暖灰） */}
              <g>
                <rect x="176" y="107" width="38" height="143" fill="#292524" />
                <text x="195" y="99" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="195" y="267" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="218" y="173" width="38" height="77" fill="#cfcbc2" />
                <text x="237" y="165" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  35.0%
                </text>
                <text x="237" y="267" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="216" y="292" textAnchor="middle" fill="#57534e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  现在（全量）
                </text>
              </g>

              {/* 阶段流向箭头 2 -> 3 */}
              <text x="275" y="292" textAnchor="middle" fill="#78716c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 3：目标（近期）— 系统 75.0%（65% 深墨灰 + 10% 钴蓝提升空间）+ 人工 25.0%（浅暖灰） */}
              <g>
                <rect x="294" y="85" width="38" height="22" fill="#1b3b82" />
                <line x1="294" y1="107" x2="332" y2="107" stroke="#faf9f6" strokeWidth="1" />
                <text x="313" y="100.5" textAnchor="middle" fill="#faf9f6" fontSize="10.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  +10%
                </text>
                <rect x="294" y="107" width="38" height="143" fill="#292524" />
                <text x="313" y="183" textAnchor="middle" fill="#faf9f6" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="313" y="77" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  近期 75.0%
                </text>
                <text x="313" y="267" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="336" y="195" width="38" height="55" fill="#cfcbc2" />
                <text x="355" y="187" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  25.0%
                </text>
                <text x="355" y="267" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="334" y="292" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  目标（近期）
                </text>
              </g>

              {/* 阶段流向箭头 3 -> 4 */}
              <text x="393" y="292" textAnchor="middle" fill="#78716c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 4：目标（极限）— 系统 80.0%（65% 深墨灰 + 15% 钴蓝提升空间）+ 人工 20.0%（浅暖灰） */}
              <g>
                <rect x="412" y="74" width="38" height="33" fill="#1b3b82" />
                <line x1="412" y1="107" x2="450" y2="107" stroke="#faf9f6" strokeWidth="1" />
                <text x="431" y="94.5" textAnchor="middle" fill="#faf9f6" fontSize="10.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  +15%
                </text>
                <rect x="412" y="107" width="38" height="143" fill="#292524" />
                <text x="431" y="183" textAnchor="middle" fill="#faf9f6" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="431" y="66" textAnchor="middle" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  极限 80.0%
                </text>
                <text x="431" y="267" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="454" y="206" width="38" height="44" fill="#cfcbc2" />
                <text x="473" y="198" textAnchor="middle" fill="#57534e" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  20.0%
                </text>
                <text x="473" y="267" textAnchor="middle" fill="#78716c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="452" y="292" textAnchor="middle" fill="#1b3b82" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  目标（极限）
                </text>
              </g>

              {/* 顶部无交叉折线：由目标（近期）「+10%」(y=86..106, 中点 y=96) 经顶部空白区直连右侧构成表 */}
              <g>
                <path
                  d="M 335 86 Q 341 86 341 90 L 341 92 Q 341 96 347 96 Q 341 96 341 100 L 341 102 Q 341 106 335 106"
                  fill="none"
                  stroke="#1b3b82"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <polyline
                  points="347,96 359,96 359,14 576,14 576,26"
                  fill="none"
                  stroke="#1b3b82"
                  strokeWidth="1.35"
                />
                <circle cx="576" cy="26" r="2.75" fill="#1b3b82" />

                <rect x="548" y="26" width="480" height="142" fill="#f3f1ec" fillOpacity="0.6" />
                <line x1="548" y1="26" x2="1028" y2="26" stroke="#1b3b82" strokeWidth="2" />
                <line x1="548" y1="168" x2="1028" y2="168" stroke="#cfcbc2" strokeWidth="1" />

                <text x="566" y="47" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  近期提升空间 10.0% 构成
                </text>
                <text x="1010" y="47" textAnchor="end" fill="#57534e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  当前人工 35% ➔ 释放 10% · 降至 25%
                </text>
                <line x1="566" y1="56" x2="1010" y2="56" stroke="#e5e2da" strokeWidth="1" />

                <text x="566" y="77" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  强关联多账号
                </text>
                <text x="658" y="77" fill="#292524" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  当前 10% ➔ 降到 5%，<tspan fill="#1b3b82" fontWeight="700">释放 5%</tspan>
                  <tspan fill="#78716c">（识别边界内压缩优化）</tspan>
                </text>

                <text x="566" y="99" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  其他风险订单
                </text>
                <text x="658" y="99" fill="#292524" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  当前 10% ➔ 降到 5%，<tspan fill="#1b3b82" fontWeight="700">释放 5%</tspan>
                  <tspan fill="#78716c">（策略调优降低误拦）</tspan>
                </text>

                <text x="566" y="121" fill="#57534e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  存量风控标签
                </text>
                <text x="658" y="121" fill="#57534e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  当前 15% ➔ 维持 15%，释放 0%
                  <tspan fill="#78716c">（保留人工复核，近期不压缩）</tspan>
                </text>

                <line x1="566" y1="135" x2="1010" y2="135" stroke="#e5e2da" strokeWidth="1" />
                <text x="566" y="154" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  近期可释放空间：10.0%（5% + 5%）
                </text>
                <text x="1010" y="154" textAnchor="end" fill="#57534e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  近期人工占比：25.0%（5% + 5% + 15%）
                </text>

                <text x="548" y="190" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                  注：目标（近期）锚定 75.0% / 25.0%（释放 10%）；
                  <tspan fill="#1b3b82" fontWeight="700">目标（极限）</tspan>
                  进一步推向 80.0% / 20.0%（较当前合计释放 15%）。
                </text>
              </g>
            </svg>
          </div>

          {/* 移动端（< md）：四阶段紧凑双柱并列对比图 + 近期提升空间构成条 */}
          <div className="md:hidden space-y-5">
            <svg
              viewBox="0 0 580 282"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="审单模式双柱演进：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标（近期）系统 75.0%（钴蓝提升空间 10.0%）与人工 25.0%，目标（极限）系统 80.0%（钴蓝提升空间 15.0%）与人工 20.0%"
            >
              <line x1="44" y1="30" x2="554" y2="30" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="130" x2="554" y2="130" stroke="#cfcbc2" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="44" y1="230" x2="554" y2="230" stroke="#cfcbc2" strokeWidth="1.25" />

              <text x="38" y="34" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">100%</text>
              <text x="38" y="134" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">50%</text>
              <text x="38" y="234" textAnchor="end" fill="#78716c" fontSize="11" fontFamily="var(--font-sans, sans-serif)">0%</text>

              {/* 过去（基线） */}
              <rect x="64" y="130" width="38" height="100" fill="#292524" />
              <text x="83" y="122" textAnchor="middle" fill="#141413" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
              <text x="83" y="247" textAnchor="middle" fill="#292524" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="106" y="130" width="38" height="100" fill="#cfcbc2" />
              <text x="125" y="122" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
              <text x="125" y="247" textAnchor="middle" fill="#78716c" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="104" y="270" textAnchor="middle" fill="#57534e" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">过去（基线）</text>

              <text x="166" y="270" textAnchor="middle" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 现在（全量） */}
              <rect x="188" y="100" width="38" height="130" fill="#292524" />
              <text x="207" y="92" textAnchor="middle" fill="#141413" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="207" y="247" textAnchor="middle" fill="#292524" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="230" y="160" width="38" height="70" fill="#cfcbc2" />
              <text x="249" y="152" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">35.0%</text>
              <text x="249" y="247" textAnchor="middle" fill="#78716c" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="228" y="270" textAnchor="middle" fill="#57534e" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">现在（全量）</text>

              <text x="290" y="270" textAnchor="middle" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 目标（近期） */}
              <rect x="312" y="80" width="38" height="20" fill="#1b3b82" />
              <line x1="312" y1="100" x2="350" y2="100" stroke="#faf9f6" strokeWidth="1" />
              <text x="331" y="93.5" textAnchor="middle" fill="#faf9f6" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">+10%</text>
              <rect x="312" y="100" width="38" height="130" fill="#292524" />
              <text x="331" y="168" textAnchor="middle" fill="#faf9f6" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="331" y="72" textAnchor="middle" fill="#141413" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">近期 75.0%</text>
              <text x="331" y="247" textAnchor="middle" fill="#292524" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="354" y="180" width="38" height="50" fill="#cfcbc2" />
              <text x="373" y="172" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">25.0%</text>
              <text x="373" y="247" textAnchor="middle" fill="#78716c" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="352" y="270" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（近期）</text>

              <text x="414" y="270" textAnchor="middle" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 目标（极限） */}
              <rect x="436" y="70" width="38" height="30" fill="#1b3b82" />
              <line x1="436" y1="100" x2="474" y2="100" stroke="#faf9f6" strokeWidth="1" />
              <text x="455" y="88.5" textAnchor="middle" fill="#faf9f6" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">+15%</text>
              <rect x="436" y="100" width="38" height="130" fill="#292524" />
              <text x="455" y="168" textAnchor="middle" fill="#faf9f6" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="455" y="62" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">极限 80.0%</text>
              <text x="455" y="247" textAnchor="middle" fill="#292524" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="478" y="190" width="38" height="40" fill="#cfcbc2" />
              <text x="497" y="182" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">20.0%</text>
              <text x="497" y="247" textAnchor="middle" fill="#78716c" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="476" y="270" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（极限）</text>
            </svg>

            <div className="bg-[#f3f1ec] p-5 space-y-3 tabular-nums">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-bold text-[#1b3b82]">近期提升空间 10.0% 构成</span>
                <span className="text-xs font-semibold text-[#57534e]">当前人工 35% ➔ 释放 10% · 降至 25%</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="text-[#292524]">
                  <span className="font-bold text-[#141413] mr-2">强关联多账号</span>
                  <span>当前 10% ➔ 降到 5%，<span className="font-bold text-[#1b3b82]">释放 5%</span><span className="text-[#78716c]">（识别边界内压缩优化）</span></span>
                </div>
                <div className="text-[#292524]">
                  <span className="font-bold text-[#141413] mr-2">其他风险订单</span>
                  <span>当前 10% ➔ 降到 5%，<span className="font-bold text-[#1b3b82]">释放 5%</span><span className="text-[#78716c]">（策略调优降低误拦）</span></span>
                </div>
                <div className="text-[#57534e]">
                  <span className="font-bold mr-2">存量风控标签</span>
                  <span>当前 15% ➔ 维持 15%，释放 0%<span className="text-[#78716c]">（保留人工复核，近期不压缩）</span></span>
                </div>
              </div>
              <div className="pt-1 flex flex-wrap justify-between gap-2 text-xs">
                <span className="font-bold text-[#1b3b82]">近期可释放空间：10.0%（5% + 5%）</span>
                <span className="font-semibold text-[#57534e]">近期人工占比：25.0%（5% + 5% + 15%）</span>
              </div>
              <div className="pt-2 border-t border-[#e5e2da] text-xs text-[#57534e]">
                {highlightNumbers("目标（近期）锚定 75.0% / 25.0%（释放 10%）；目标（极限）进一步推向 [[80.0%]] / 20.0%（较当前合计释放 15%）。")}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4.4 云盾体系：既有收益 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="4.4 云盾体系：既有收益"
          rightContent={<span className="tabular-nums">月省约 250 万 · 单均 -1.17 分 · 差错率 -48.9%</span>}
        />

        {/* 核心收益拆解（降本 · 提速 · 提质）：参照 0.2 年度核心目标完成情况的开放式大字号对照 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader title="核心收益拆解（降本 · 提速 · 提质）" />

          <div>
            <div className="hidden lg:grid lg:grid-cols-[128px_128px_360px_minmax(0,1fr)] xl:grid-cols-[144px_140px_400px_minmax(0,1fr)] gap-x-6 xl:gap-x-8 px-4 sm:px-6 py-2.5 bg-[#f3f1ec] text-[13px] font-semibold text-[#57534e] whitespace-nowrap">
              <div>效果分类</div>
              <div>评估对象</div>
              <div>指标变化（过去 ➔ 现在）</div>
              <div>实际效果说明</div>
            </div>

            <div className="space-y-2 pt-2">
              {coreBenefitDimensions.map((dim, dimIdx) => (
                <div
                  key={dim.index}
                  className={`px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[128px_minmax(0,1fr)] xl:grid-cols-[144px_minmax(0,1fr)] gap-x-8 xl:gap-x-10 gap-y-4 items-start ${
                    dimIdx % 2 === 1 ? "bg-[#f3f1ec]/65" : ""
                  }`}
                >
                  <div className="space-y-1.5 pt-0.5">
                    <div className="text-[19px] xl:text-[21px] font-bold text-[#141413] tracking-tight leading-none whitespace-nowrap">
                      <span className="text-[#78716c] font-medium text-sm mr-1.5 tabular-nums">{dim.index}</span>
                      {dim.title}
                    </div>
                    <div className="text-[13.5px] font-semibold text-[#1b3b82] tabular-nums">
                      {dim.subtitle}
                    </div>
                  </div>

                  <div className="space-y-5">
                    {dim.items.map((item) => (
                      <div
                        key={item.target}
                        className="grid grid-cols-1 md:grid-cols-[112px_324px_minmax(0,1fr)] lg:grid-cols-[128px_360px_minmax(0,1fr)] xl:grid-cols-[140px_400px_minmax(0,1fr)] gap-x-6 lg:gap-x-8 gap-y-3 items-start"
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
            {highlightNumbers("注：全盘均长按系统 0.25 分（65%）、人工 8.0 分（35%）加权测算；系统占比由 50.0% 升至 65.0%，单均耗时由 4.13 分降至 2.96 分（+28.2%）；11–12 月收官实盘数据[[【待补充】]]。")}
          </p>
        </div>

        {/* 审单主体结构演进、系统出单与月度质检趋势、季度质检金额拆解、拦截金额与风控演进论证 */}
        <div className="flex flex-col gap-12 pt-4">
          <SmartDispatchOrderStructure />
          <SystemAuditMonthlyTrendChart />
          <MonthlyQualityTrendChart />
          <InterceptionScissorValidation />
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { SmartDispatchOrderStructure } from "./SmartDispatchOrderStructure";
import { MonthlyQualityTrendChart } from "./MonthlyQualityTrendChart";
import { SystemAuditMonthlyTrendChart } from "./SystemAuditMonthlyTrendChart";
import { CloudShieldTopLevelFramework } from "./CloudShieldTopLevelFramework";
import { CloudShieldAuditChallenges } from "./CloudShieldAuditChallenges";
import { CloudShieldSystemDetails } from "./CloudShieldSystemDetails";
import { CloudShieldLogicArchitecture } from "./CloudShieldLogicArchitecture";
import { SpecialProjectsSection } from "./SpecialProjectsSection";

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
  squeezeTag: string;
  items: CoreBenefitItem[];
}

const coreBenefitDimensions: CoreBenefitDimension[] = [
  {
    index: "01",
    title: "降低成本",
    squeezeTag: "剥离外包与低效手工单",
    items: [
      {
        target: "系统出单",
        before: "50.4%",
        after: "65.0%",
        changeLabel: "占比增幅",
        change: "+29.0%",
        accentChange: true,
        explanation: "低风险单秒级直出，[[持续替代重复性人工审核队列]]（占比净增 14.6pp）。",
      },
      {
        target: "外包审单",
        before: "9.7%",
        after: "0%",
        changeLabel: "清退压降",
        change: "-100%",
        accentChange: true,
        explanation: "清退 133 名高差错外包（0 人 0 订单），月均节约人力成本近 100 万并减少错漏损失 50 万+，预计合计 [[150 万/月]]。",
      },
      {
        target: "总部人工",
        before: "40.0%",
        after: "35.0%",
        changeLabel: "占比压降",
        change: "-12.5%",
        accentChange: false,
        explanation: "剥离 25 万低效手工单并释放约 30 个常规审核席位（对应人力成本[[约 100 万/月]]），主力全职聚焦高危疑难单。",
      },
    ],
  },
  {
    index: "02",
    title: "提升时效",
    squeezeTag: "系统直出替代人工等待",
    items: [
      {
        target: "全盘均长",
        before: "4.13分",
        after: "2.96分",
        changeLabel: "总体提速",
        change: "+28.2%",
        accentChange: true,
        explanation: "人力压降与时效提升同步实现：500 万单加权平均审核时长缩短 [[1.17 分钟]]。",
      },
      {
        target: "优质客户 (65%)",
        before: "原约 8 分",
        after: "系统自动",
        changeLabel: "放行耗时",
        change: "15秒内",
        accentChange: true,
        explanation: "优质订单无需进入人工审核队列，新增 75 万及存量优质单（共 325 万单）实现 [[15 秒内直出]]。",
      },
      {
        target: "风险玩家 (35%)",
        before: "混杂排查",
        after: "人工复核",
        changeLabel: "完结耗时",
        change: "10分内",
        accentChange: false,
        explanation: "系统预标记风险疑点并过滤低危干扰，[[专人集中复核]]，[[10 分钟内]]完成审结。",
      },
    ],
  },
  {
    index: "03",
    title: "提升质量",
    squeezeTag: "消除高差错外包与人工波动",
    items: [
      {
        target: "系统自比",
        before: "0.141%",
        after: "0.072%",
        changeLabel: "质量提升",
        change: "1.96倍",
        accentChange: true,
        explanation: "系统直出占比升至 65% 的同时审核标准未放松，差错率降至 [[0.072%]]（降幅近半）。",
      },
      {
        target: "对比外包",
        before: "1.910%",
        after: "0.072%",
        changeLabel: "质量领先",
        change: "26.5倍",
        accentChange: true,
        explanation: "清退差错率高达 1.910% 的外包人员（[[0 人 0 订单]]），[[清除了主要差错来源]]。",
      },
      {
        target: "对比总部",
        before: "0.840%",
        after: "0.072%",
        changeLabel: "质量领先",
        change: "11.6倍",
        accentChange: true,
        explanation: "以统一规则替代人工尺度波动，[[释放骨干人力]]专审[[高危、复杂与大额订单]]。",
      },
    ],
  },
];

const convergenceProofs = [
  {
    myth: "01 成本账：剥离外包与手工单",
    outcome: "降本减员",
    squeezed: "清退 133 名高差错外包并剥离 25 万低效手工单，系统直出升至 65.0%",
    tone: "blue",
  },
  {
    myth: "02 时效账：秒放拉低均长",
    outcome: "全盘提速 +28.2%",
    squeezed: "65% 常规单 15 秒内直出，带动 500 万单加权均长由 4.13 分降至 2.96 分",
    tone: "teal",
  },
  {
    myth: "03 质量账：去除外包波动",
    outcome: "差错率 0.072%",
    squeezed: "消除 1.910% 高差错外包与人工波动，系统差错较年初 0.141% 下降 48.9%",
    tone: "blue",
  },
] as const;

export const SystemAuditEvolutionSection: React.FC = () => {
  return (
    <div id="section-system-audit-evolution" className="report-chapter-content">
      {/* 3.0 底层运行架构图：底层数据治理 -> 中间策略制定 -> 顶层审核流程 */}
      <CloudShieldLogicArchitecture />

      {/* 3.1 问题梳理 -> 3.2 云盾审核流程 -> 3.3 审核策略 */}
      <div id="section-cloud-shield-system" className="report-subsection-stack">
        <CloudShieldAuditChallenges />
        <CloudShieldTopLevelFramework />
        <CloudShieldSystemDetails />
      </div>

      {/* 3.4 云盾体系：专项升级 */}
      <SpecialProjectsSection />

      {/* 3.5 云盾体系：因果验证与阶段收益 */}
      <section id="section-3.5" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="3.5 云盾体系：因果验证与阶段收益"
        />

        {/* 破除“减人必降质/降效”误区，验证系统放量到 65% 后的真实因果收益 */}
        <div className="report-module-stack">

          <div className="report-thesis-rule">
            {highlightNumbers(
              "分渠道拆账验证：当系统直出由前期基线 [[50.4%]] 升至 [[65.0%]]、清退 133 名高差错外包并剥离 25 万低效手工单后，对比「系统 vs 外包 vs 总部人工」的真实成本、时效与差错贡献，验证「精简不降标、放量不放水」。"
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#f3f1ec]/60 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da]">
            {convergenceProofs.map((proof) => (
              <div key={proof.myth} className="px-5 py-4 space-y-1.5 tabular-nums">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#57534e]">{proof.myth}</span>
                  <span
                    className={`text-sm font-bold ${
                      proof.tone === "teal" ? "text-[#0f766e]" : "text-[#1b3b82]"
                    }`}
                  >
                    {proof.outcome}
                  </span>
                </div>
                <div className="text-[13px] text-[#292524] leading-snug">
                  {highlightNumbers(proof.squeezed)}
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="hidden lg:grid lg:grid-cols-[128px_128px_360px_minmax(0,1fr)] xl:grid-cols-[144px_140px_400px_minmax(0,1fr)] gap-x-6 xl:gap-x-8 px-4 sm:px-6 py-2.5 bg-[#f3f1ec] text-[13px] font-semibold text-[#57534e] whitespace-nowrap">
              <div>效果分类</div>
              <div>评估对象</div>
              <div>指标变化（过去 ➔ 现在）</div>
              <div>剥离冗余与实际成效</div>
            </div>

            <div className="space-y-2 pt-2">
              {coreBenefitDimensions.map((dim, dimIdx) => (
                <div
                  key={dim.index}
                  className={`px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[128px_minmax(0,1fr)] xl:grid-cols-[144px_minmax(0,1fr)] gap-x-8 xl:gap-x-10 gap-y-4 items-start ${
                    dimIdx % 2 === 1 ? "bg-[#f3f1ec]/65" : ""
                  }`}
                >
                  <div className="pt-0.5 space-y-1.5">
                    <div className="text-[19px] xl:text-[21px] font-bold text-[#141413] tracking-tight leading-none whitespace-nowrap">
                      <span className="text-[#78716c] font-medium text-sm mr-1.5 tabular-nums">{dim.index}</span>
                      {dim.title}
                    </div>
                    <div className="text-xs font-semibold text-[#1b3b82] leading-snug">
                      {dim.squeezeTag}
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
        </div>

        {/* 审单主体结构演进、系统出单与月度质检趋势、季度质检金额拆解 */}
        <div className="flex flex-col gap-12 pt-4">
          <SmartDispatchOrderStructure />
          <SystemAuditMonthlyTrendChart />
          <MonthlyQualityTrendChart />
        </div>
      </section>

      {/* 3.6 云盾体系：出单结构（体系收官总结与新目标） */}
      <section id="section-3.6" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="3.6 云盾体系：出单结构"
          rightContent="当前收口 · 下一阶段目标"
        />

        <div className="report-thesis-rule">
          {highlightNumbers(
            "系统直出已由 [[50.0%]] 升至 [[65.0%]]，下一步看近期 [[75.0%]]、极限 [[80.0%]]（还有 [[10%–15%]] 空间）。自动化越往高处走，策略越复杂、漏放风险越大，必须在守住差错底线的前提下逐步调优，让骨干集中精力审高危单。"
          )}
        </div>

        {/* 统一视图：全宽放大四阶段双柱演进图 + 正上方对应位置直接引出 10% 构成说明 */}
        <div className="report-module-stack">
          {/* 桌面端（md+）：全宽大尺度双柱演进图 + 正上方锁定目标（近期）的 10% 构成说明 */}
          <div className="hidden md:block">
            <svg
              viewBox="0 0 1040 444"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="审单模式全宽放大双柱演进图：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标（近期）整体采用松石青碧色系展示系统 75.0%（含 10.0% 提升空间，并在其正上方直接引出 10% 构成说明）与人工 25.0%，目标（极限）系统 80.0%（含 15.0% 钴蓝提升空间）与人工 20.0%"
            >
              {/* 直接位于目标（近期）+10% 柱正上方的 10% 构成说明框（x=426..826，cx=626 对齐 +10% 柱心） */}
              <g>
                <rect x="426" y="6" width="400" height="112" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
                <line x1="426" y1="6" x2="826" y2="6" stroke="#0f766e" strokeWidth="2.5" />

                <text x="444" y="28" fill="#0f766e" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  近期提升空间 10.0% 构成
                </text>
                <text x="808" y="28" textAnchor="end" fill="#57534e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工 35.0% ➔ 25.0%
                </text>
                <line x1="444" y1="39" x2="808" y2="39" stroke="#d6d2c8" strokeWidth="1" />

                <text x="444" y="59" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  强关联多账号
                </text>
                <text x="546" y="59" fill="#57534e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  10% ➔ 5%（识别边界压缩）
                </text>
                <text x="808" y="59" textAnchor="end" fill="#0f766e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  释放 5%
                </text>

                <text x="444" y="82" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  其他风险订单
                </text>
                <text x="546" y="82" fill="#57534e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  10% ➔ 5%（策略调优降误拦）
                </text>
                <text x="808" y="82" textAnchor="end" fill="#0f766e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  释放 5%
                </text>

                <text x="444" y="105" fill="#57534e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  存量风控标签
                </text>
                <text x="546" y="105" fill="#78716c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                  15% ➔ 15%（维持人工复核）
                </text>
                <text x="808" y="105" textAnchor="end" fill="#78716c" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  释放 0%
                </text>
              </g>

              {/* 纵轴基准线（0% -> 100%，总高 230px，y=158..388，1% = 2.3px） */}
              <line x1="54" y1="158" x2="1014" y2="158" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="54" y1="273" x2="1014" y2="273" stroke="#cfcbc2" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="54" y1="388" x2="1014" y2="388" stroke="#cfcbc2" strokeWidth="1.25" />

              <text x="44" y="162" textAnchor="end" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                100%
              </text>
              <text x="44" y="277" textAnchor="end" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                50%
              </text>
              <text x="44" y="392" textAnchor="end" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                0%
              </text>

              {/* 阶段 1：过去（基线）— barWidth=72 */}
              <g>
                <rect x="84" y="273" width="72" height="115" fill="#292524" />
                <text x="120" y="261" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  50.0%
                </text>
                <text x="120" y="410" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="168" y="273" width="72" height="115" fill="#cfcbc2" />
                <text x="204" y="261" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  50.0%
                </text>
                <text x="204" y="410" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="162" y="436" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  过去（基线）
                </text>
              </g>

              <text x="288" y="436" textAnchor="middle" fill="#78716c" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 2：现在（全量）— barWidth=72 */}
              <g>
                <rect x="337" y="238.5" width="72" height="149.5" fill="#292524" />
                <text x="373" y="226.5" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="373" y="410" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="421" y="307.5" width="72" height="80.5" fill="#cfcbc2" />
                <text x="457" y="295.5" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  35.0%
                </text>
                <text x="457" y="410" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="415" y="436" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  现在（全量）
                </text>
              </g>

              <text x="541" y="436" textAnchor="middle" fill="#78716c" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 3：目标（近期）— 松石青碧色系，barWidth=72 */}
              <g>
                <rect x="590" y="215.5" width="72" height="23" fill="#0d9488" />
                <line x1="590" y1="238.5" x2="662" y2="238.5" stroke="#faf9f6" strokeWidth="1.25" />
                <text x="626" y="231.5" textAnchor="middle" fill="#faf9f6" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  +10%
                </text>
                <rect x="590" y="238.5" width="72" height="149.5" fill="#134e4a" />
                <text x="626" y="318" textAnchor="middle" fill="#faf9f6" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="626" y="203.5" textAnchor="middle" fill="#0f766e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  近期 75.0%
                </text>
                <text x="626" y="410" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect x="674" y="330.5" width="72" height="57.5" fill="#b8d4d0" />
                <text x="710" y="318.5" textAnchor="middle" fill="#0f766e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  25.0%
                </text>
                <text x="710" y="410" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="668" y="436" textAnchor="middle" fill="#0f766e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  目标（近期）
                </text>
              </g>

              {/* 垂直引线：由目标（近期）正上方说明框底中点直连近期 75.0% (+10%) */}
              <g>
                <circle cx="626" cy="118" r="2.5" fill="#0f766e" />
                <line
                  x1="626"
                  y1="118"
                  x2="626"
                  y2="184"
                  stroke="#0f766e"
                  strokeWidth="1.4"
                  strokeDasharray="3.5 3"
                />
                <polygon points="622.5,183 629.5,183 626,189" fill="#0f766e" />
              </g>

              <text x="794" y="436" textAnchor="middle" fill="#78716c" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                →
              </text>

              {/* 阶段 4：目标（极限）— 系统与人工柱体均采用虚线轮廓展示远期目标态 */}
              <g>
                <rect x="843.75" y="204.75" width="70.5" height="33.75" fill="rgba(27, 59, 130, 0.14)" />
                <rect x="843.75" y="238.5" width="70.5" height="148.75" fill="rgba(27, 59, 130, 0.05)" />
                <line x1="843.75" y1="238.5" x2="914.25" y2="238.5" stroke="#1b3b82" strokeWidth="1.2" strokeDasharray="3.5 3" />
                <rect
                  x="843.75"
                  y="204.75"
                  width="70.5"
                  height="182.5"
                  fill="none"
                  stroke="#1b3b82"
                  strokeWidth="1.8"
                  strokeDasharray="5 3.5"
                />
                <text x="879" y="226" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  +15%
                </text>
                <text x="879" y="318" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  65.0%
                </text>
                <text x="879" y="192" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  极限 80.0%
                </text>
                <text x="879" y="410" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  系统
                </text>

                <rect
                  x="927.75"
                  y="342.75"
                  width="70.5"
                  height="44.5"
                  fill="rgba(120, 113, 108, 0.1)"
                  stroke="#78716c"
                  strokeWidth="1.8"
                  strokeDasharray="5 3.5"
                />
                <text x="963" y="330" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  20.0%
                </text>
                <text x="963" y="410" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  人工
                </text>

                <text x="921" y="436" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  目标（极限）
                </text>
              </g>
            </svg>
          </div>

          {/* 移动端（< md）：紧凑说明置顶 + 全宽四阶段双柱图 */}
          <div className="md:hidden space-y-3">
            <div className="bg-[#f3f1ec]/75 border-t-2 border-t-[#0f766e] border-b border-b-[#cfcbc2] px-4 py-3.5 space-y-2 tabular-nums text-xs">
              <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-[#e5e2da]">
                <span className="font-bold text-[#0f766e] text-[13.5px]">近期提升空间 10.0% 构成</span>
                <span className="text-[#57534e] font-semibold">人工 35.0% ➔ 25.0%</span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[#141413]">强关联多账号（10% ➔ 5%）</span>
                <span className="font-bold text-[#0f766e]">释放 5%</span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[#141413]">其他风险订单（10% ➔ 5%）</span>
                <span className="font-bold text-[#0f766e]">释放 5%</span>
              </div>
              <div className="flex items-baseline justify-between gap-2 text-[#78716c]">
                <span className="font-medium">存量风控标签（15% ➔ 15%）</span>
                <span>释放 0%</span>
              </div>
            </div>

            <svg
              viewBox="0 0 580 282"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="审单模式双柱演进：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标（近期）整体松石青碧色系系统 75.0%（+10%）与人工 25.0%，目标（极限）系统 80.0%（+15% 钴蓝）与人工 20.0%"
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
              <rect x="312" y="80" width="38" height="20" fill="#0d9488" />
              <line x1="312" y1="100" x2="350" y2="100" stroke="#faf9f6" strokeWidth="1" />
              <text x="331" y="93.5" textAnchor="middle" fill="#faf9f6" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">+10%</text>
              <rect x="312" y="100" width="38" height="130" fill="#134e4a" />
              <text x="331" y="168" textAnchor="middle" fill="#faf9f6" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="331" y="72" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">近期 75.0%</text>
              <text x="331" y="247" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect x="354" y="180" width="38" height="50" fill="#b8d4d0" />
              <text x="373" y="172" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">25.0%</text>
              <text x="373" y="247" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="352" y="270" textAnchor="middle" fill="#0f766e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（近期）</text>

              <text x="414" y="270" textAnchor="middle" fill="#78716c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

              {/* 目标（极限）— 系统与人工均采用虚线轮廓 */}
              <rect x="436.6" y="70.6" width="36.8" height="29.4" fill="rgba(27, 59, 130, 0.14)" />
              <rect x="436.6" y="100" width="36.8" height="129.4" fill="rgba(27, 59, 130, 0.05)" />
              <line x1="436.6" y1="100" x2="473.4" y2="100" stroke="#1b3b82" strokeWidth="1" strokeDasharray="3 2.5" />
              <rect
                x="436.6"
                y="70.6"
                width="36.8"
                height="158.8"
                fill="none"
                stroke="#1b3b82"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text x="455" y="88.5" textAnchor="middle" fill="#1b3b82" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">+15%</text>
              <text x="455" y="168" textAnchor="middle" fill="#1b3b82" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
              <text x="455" y="62" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">极限 80.0%</text>
              <text x="455" y="247" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

              <rect
                x="478.6"
                y="190.6"
                width="36.8"
                height="38.8"
                fill="rgba(120, 113, 108, 0.1)"
                stroke="#78716c"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text x="497" y="182" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">20.0%</text>
              <text x="497" y="247" textAnchor="middle" fill="#78716c" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
              <text x="476" y="270" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（极限）</text>
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
};

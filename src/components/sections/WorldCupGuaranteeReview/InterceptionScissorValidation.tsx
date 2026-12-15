import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import { ReportChartCard, ReportChartLegend } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartBarRadius,
  chartColors,
  getChartLabelStyle,
  chartTooltipItemStyle,
  chartTooltipStyle,
} from "./chartStyles";

const quarterlyInterceptionData = [
  { label: "26 Q1", amount: 0, isPending: true, isQ3: false, displayLabel: "【待补充】" },
  { label: "26 Q2", amount: 2.724, isPending: false, isQ3: false, displayLabel: "2.724E" },
  { label: "26 Q3", amount: 2.977, isPending: false, isQ3: true, displayLabel: "2.98E" },
  { label: "26 Q4", amount: 0, isPending: true, isQ3: false, displayLabel: "【待补充】" },
];

const validationPoints = [
  {
    id: "01",
    title: "8 月冲高后 9 月回落",
    desc: "月度拦截由 8 月峰值 [[1.057E]] 回落至 9 月 [[0.882E]]（[[-16.6%]]），走势与演进图谱中「拦截峰值 ➔ 风险回落」拐点一致。",
  },
  {
    id: "02",
    title: "威慑成型压缩套利空间",
    desc: "云盾体系上线后质检差错率降至 [[0.072%]]，系统直出升至 [[65.00%]]，攻击成本抬升、黑产退散使可拦风险源头减少。",
  },
  {
    id: "03",
    title: "拦截下降 = 风控更健康",
    desc: "业务持续放量而拦截回落正构成良性「[[剪刀差]]」；不能单凭拦截总额高低论成败，差错率下行与正常玩家秒放才是核心印证。",
  },
];

export const InterceptionScissorValidation: React.FC = () => {
  const quarterlyValues = quarterlyInterceptionData
    .filter((d) => !d.isPending)
    .map((d) => d.amount);

  return (
    <ReportChartCard
      title="拦截金额（防范金）走势与风控演进论证"
      subtitle="季度拦截金额汇总（2.1 防范金数据，Q1–Q4）对照风控演变图谱 · 论证「拦截降低不是变差，而是进入更健康的成熟期」"
      value={<span className="text-[#1b3b82]">Q2 2.724E · Q3 2.98E</span>}
      description={highlightNumbers(
        "Q3 拦截总额随 8 月世界杯峰值冲高后（[[1.057E]]），9 月已明显回落至 [[0.882E]]（[[-16.6%]]）；结合演变图谱可知，随着云盾体系完善并形成威慑，[[拦截总额整体下降并非风控失守，而是步入成熟期“风险回落、剪刀差成型”的正向信号]]。"
      )}
      bodyHeight="h-auto"
      footnote="注：左图展示 2.1 拦截金额（防范金）Q1–Q4 季度汇总实盘数据（Q2 合计 2.724E，Q3 合计 2.98E，8 月峰值 1.057E ➔ 9 月回落至 0.882E；Q1 及 Q4 明细【待补充】）；右图为自绘风控演进图谱模型。"
    >
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 items-stretch pt-1">
        {/* 左栏：2.1 拦截金额（防范金）季度汇总柱状图 + Q1–Q4 刻度速览条 */}
        <div className="xl:col-span-5 flex flex-col justify-between bg-[#f3f1ec]/55 border border-[#e5e2da] p-4 sm:p-5 gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e2da] pb-2.5">
            <span className="text-[15px] font-bold text-[#141413]">
              拦截金额（防范金）· 季度汇总
            </span>
            <ReportChartLegend
              items={[
                { label: "Q2 合计 (2.724E)", color: "#cfcbc2", shape: "rect" },
                { label: "Q3 峰值 (2.98E)", color: chartColors.blue, shape: "rect" },
              ]}
            />
          </div>

          <div className="h-[260px] sm:h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={quarterlyInterceptionData}
                margin={{ top: 36, right: 20, left: 20, bottom: 6 }}
              >
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis
                  dataKey="label"
                  interval={0}
                  padding={{ left: 20, right: 20 }}
                  tick={{ ...chartAxisTick, fontSize: 13.5, fontFamily: "var(--font-sans, sans-serif)" }}
                  axisLine={{ stroke: chartColors.line }}
                  tickLine={false}
                />
                <YAxis hide domain={[0, 3.8]} />
                <Tooltip
                  cursor={{ fill: "rgba(250, 249, 246, 0.75)" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(_val: any, _name: string, item: any) => {
                    const payload = item?.payload;
                    if (payload?.isPending) return ["【待补充】", "季度拦截金额"];
                    return [`${payload?.displayLabel}`, "季度拦截总额"];
                  }}
                />
                <Bar
                  dataKey="amount"
                  radius={chartBarRadius.standard}
                  barSize={52}
                  isAnimationActive={false}
                  label={({ x, y, width, index }: any) => {
                    const item = quarterlyInterceptionData[index];
                    if (!item) return null;
                    if (item.isPending) {
                      return (
                        <text
                          x={x + width / 2}
                          y={y - 12}
                          textAnchor="middle"
                          fill="#78716c"
                          fontSize={12.5}
                          fontWeight={600}
                          fontFamily="var(--font-sans, sans-serif)"
                        >
                          {item.displayLabel}
                        </text>
                      );
                    }
                    return (
                      <text
                        x={x + width / 2}
                        y={y - 10}
                        textAnchor="middle"
                        {...getChartLabelStyle(item.amount, quarterlyValues, { highlight: "max" })}
                        fontSize={14}
                      >
                        {item.displayLabel}
                      </text>
                    );
                  }}
                >
                  {quarterlyInterceptionData.map((entry) => (
                    <Cell
                      key={entry.label}
                      fill={
                        entry.isPending
                          ? "#e5e2da"
                          : entry.isQ3
                          ? chartColors.blue
                          : "#cfcbc2"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Q1–Q4 季度刻度速览条 */}
          <div className="grid grid-cols-4 border border-[#e5e2da] bg-[#faf9f6] divide-x divide-[#e5e2da] text-center tabular-nums">
            {[
              { q: "26 Q1", val: "【待补充】", muted: true, accent: false },
              { q: "26 Q2", val: "2.724E", muted: false, accent: false },
              { q: "26 Q3", val: "2.98E", muted: false, accent: true },
              { q: "26 Q4", val: "【待补充】", muted: true, accent: false },
            ].map((item) => (
              <div key={item.q} className="px-2 py-2.5 flex flex-col gap-0.5">
                <span className="text-xs text-[#78716c] font-medium">{item.q}</span>
                <span
                  className={`text-sm font-bold ${
                    item.accent
                      ? "text-[#1b3b82]"
                      : item.muted
                      ? "text-[#78716c] font-medium text-xs"
                      : "text-[#141413]"
                  }`}
                >
                  {item.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 右栏：自绘《风控演变图谱》矢量图表 + 剪刀差论证三要点 */}
        <div className="xl:col-span-7 flex flex-col justify-between gap-4 bg-[#faf9f6] border border-[#e5e2da] p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e5e2da] pb-2.5">
            <span className="text-[15px] font-bold text-[#141413]">
              风控演变图谱：从「阵痛爬坡期」迈向「良性剪刀差」
            </span>
            <span className="text-xs text-[#57534e]">
              理论趋势模型（发展期 ➔ 成熟期 ➔ 稳定期）
            </span>
          </div>

          {/* 处境与趋势双栏导读 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#e5e2da] bg-[#f3f1ec]/55 divide-y sm:divide-y-0 sm:divide-x divide-[#e5e2da] text-xs leading-[1.6]">
            <div className="p-3 space-y-1">
              <div className="font-bold text-[#141413] flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#b91c1c] inline-block shrink-0" />
                <span>当前处境：阵痛爬坡期</span>
              </div>
              <p className="text-[#292524]">
                处于<span className="font-semibold text-[#b91c1c] mx-0.5">FK 发展期</span>阶段，客观套利空间（虚线）大于实际拦截（红线），中间缺口即为“风险漏斗”。
              </p>
            </div>
            <div className="p-3 space-y-1">
              <div className="font-bold text-[#141413] flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#1b3b82] inline-block shrink-0" />
                <span>未来趋势：剪刀差效应</span>
              </div>
              <p className="text-[#292524]">
                体系威慑抬升攻击成本，最终形成<span className="font-semibold text-[#1b3b82] mx-0.5">业务线（蓝）高位平滑</span>、<span className="font-semibold text-[#b91c1c] mx-0.5">风险线（红）逐步回落</span>的良性“剪刀差”。
              </p>
            </div>
          </div>

          {/* 矢量演变图谱 */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#292524] font-medium">
              <span className="font-semibold text-[#57534e]">演变图谱</span>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-[2.5px] bg-[#1b3b82] inline-block" />
                  <span>提款金额（业务规模）</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 border-t-[2px] border-dashed border-[#6d4c9f] inline-block" />
                  <span>客观套利（潜在风险）</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-[2.5px] bg-[#c82333] inline-block" />
                  <span>拦截金额（实际拦截）</span>
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 760 318"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="风控演变图谱：发展期经过当前阶段与套利峰值、拦截峰值进入成熟期和稳定期，提款金额业务规模持续上扬，客观套利与实际拦截金额逐步回落，形成良性剪刀差"
            >
              <defs>
                <linearGradient id="scissor-blue-wash" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1b3b82" stopOpacity="0.09" />
                  <stop offset="100%" stopColor="#1b3b82" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="scissor-red-wash" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c82333" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#c82333" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* 阶段纵向微分隔参考线 */}
              <line x1="258" y1="26" x2="258" y2="256" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 4" />
              <line x1="504" y1="26" x2="504" y2="256" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 4" />

              {/* 业务规模蓝色渐变底影 */}
              <path
                d="M 28 134 C 145 120, 240 74, 358 58 C 475 53, 605 52, 732 52 L 732 116 C 600 116, 470 118, 358 128 C 240 150, 130 160, 28 164 Z"
                fill="url(#scissor-blue-wash)"
              />

              {/* 拦截金额红色渐变底影 */}
              <path
                d="M 28 248 C 145 244, 240 216, 358 158 C 465 170, 575 222, 732 246 L 732 256 L 28 256 Z"
                fill="url(#scissor-red-wash)"
              />

              {/* 基线 */}
              <line x1="28" y1="256" x2="732" y2="256" stroke="#cfcbc2" strokeWidth="1.2" />

              {/* 曲线 1：提款金额（业务规模：发展期爬坡，峰值后高位平滑） */}
              <path
                d="M 28 134 C 145 120, 240 74, 358 58 C 475 53, 605 52, 732 52"
                fill="none"
                stroke="#1b3b82"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <text
                x="616"
                y="76"
                textAnchor="middle"
                fill="#1b3b82"
                fontSize="12"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                业务增长
              </text>

              {/* 曲线 2：客观套利（潜在风险 - 虚线） */}
              <path
                d="M 28 220 C 145 204, 245 148, 358 118 C 460 128, 560 202, 732 226"
                fill="none"
                stroke="#6d4c9f"
                strokeWidth="2.4"
                strokeDasharray="6 5"
                strokeLinecap="round"
              />

              {/* 曲线 3：拦截金额（实际拦截 - 实线） */}
              <path
                d="M 28 248 C 145 244, 240 216, 358 158 C 465 170, 575 222, 732 246"
                fill="none"
                stroke="#c82333"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <text
                x="616"
                y="246"
                textAnchor="middle"
                fill="#c82333"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                风险回落
              </text>

              {/* 当前阶段竖向参考线与顶标 */}
              <line x1="304" y1="32" x2="304" y2="256" stroke="#141413" strokeWidth="1.5" strokeDasharray="5 4" />
              <rect x="266" y="6" width="76" height="22" fill="#141413" />
              <polygon points="300,28 308,28 304,33" fill="#141413" />
              <text
                x="304"
                y="21"
                textAnchor="middle"
                fill="#faf9f6"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                当前阶段
              </text>

              {/* 套利峰值标记（x=358, y=118） */}
              <circle cx="358" cy="118" r="4" fill="#6d4c9f" stroke="#faf9f6" strokeWidth="1.5" />
              <rect x="322" y="86" width="72" height="20" fill="#faf9f6" stroke="#6d4c9f" strokeWidth="1" />
              <text
                x="358"
                y="100"
                textAnchor="middle"
                fill="#6d4c9f"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                套利峰值
              </text>

              {/* 拦截峰值标记（x=358, y=158） */}
              <circle cx="358" cy="158" r="4" fill="#c82333" stroke="#faf9f6" strokeWidth="1.5" />
              <rect x="322" y="170" width="72" height="20" fill="#faf9f6" stroke="#c82333" strokeWidth="1" />
              <text
                x="358"
                y="184"
                textAnchor="middle"
                fill="#c82333"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                拦截峰值
              </text>

              {/* 良性剪刀差垂直标注（x=684, y=60..220） */}
              <line x1="684" y1="66" x2="684" y2="214" stroke="#57534e" strokeWidth="1.25" strokeDasharray="4 3" />
              <polygon points="680.5,68 687.5,68 684,60" fill="#57534e" />
              <polygon points="680.5,212 687.5,212 684,220" fill="#57534e" />
              <rect x="652" y="128" width="64" height="24" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
              <text
                x="684"
                y="144"
                textAnchor="middle"
                fill="#141413"
                fontSize="12"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                剪刀差
              </text>

              {/* 底部三阶段标题与说明 */}
              <g>
                <text x="142" y="284" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  发展期
                </text>
                <text x="142" y="303" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                  对抗激烈，查缺补漏
                </text>

                <text x="380" y="284" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  成熟期
                </text>
                <text x="380" y="303" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                  体系完善，威慑形成
                </text>

                <text x="618" y="284" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  稳定期
                </text>
                <text x="618" y="303" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                  低风险运行，降本增效
                </text>
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1 border-t border-[#e5e2da]">
            {validationPoints.map((pt) => (
              <div key={pt.id} className="space-y-1 pt-2">
                <div className="text-[13.5px] font-bold text-[#141413] tabular-nums">
                  <span className="text-[#1b3b82] font-semibold mr-1.5">{pt.id}</span>
                  {pt.title}
                </div>
                <p className="text-xs sm:text-[13px] text-[#292524] leading-relaxed">
                  {highlightNumbers(pt.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ReportChartCard>
  );
};

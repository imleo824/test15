import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
import { HumanVsSystemErrorChart } from "./HumanVsSystemErrorChart";
import { highlightNumbers } from "./utils";

interface ChallengeItem {
  id: string;
  title: string;
  difficulty: "大" | "中" | "小";
  frequency: "高" | "低";
  status: string;
  detail: string;
}

const systemSpecificItems: ChallengeItem[] = [
  {
    id: "01",
    title: "无关联跨平台场馆对打",
    difficulty: "大",
    frequency: "高",
    status: "开发中",
    detail: "隐蔽型无关联及跨平台联合对打，现有单平台特征难以覆盖。",
  },
  {
    id: "02",
    title: "场馆多钱问题",
    difficulty: "大",
    frequency: "低",
    status: "开发中",
    detail: "场馆异常派彩或余额异常多出资金，现有接口尚难校验。",
  },
];

const manualSpecificItems: ChallengeItem[] = [
  {
    id: "01",
    title: "审核时长考核过重",
    difficulty: "小",
    frequency: "高",
    status: "待调整考核",
    detail: "转人工多为高危复杂单、需时更长，重压逼迫求快；且多数单已系统秒放，不拖累全盘均长。",
  },
  {
    id: "02",
    title: "审核质量追责不够严厉",
    difficulty: "中",
    frequency: "高",
    status: "待制度落地",
    detail: "质检出错后缺乏额外处罚乃至淘汰开除机制，追责偏轻难以形成刚性约束。",
  },
];

const sharedProblemItems: ChallengeItem[] = [
  {
    id: "01",
    title: "线下特殊规则太多",
    difficulty: "大",
    frequency: "高",
    status: "待规则清理",
    detail: "数十条口头、线下规则（额度代存部分情况算红利、人工额外制定流水规则、超额特殊红利规则等）系统无法识别，也会反过来限制人工审核效率，导致遗漏",
  },
  {
    id: "02",
    title: "系统流水计算错误",
    difficulty: "大",
    frequency: "高",
    status: "待技术解决",
    detail: "系统自动统计已完成流水存在明显偏差（提出一年余暂未根治），人工逐笔核算复杂易算错（不含流水后人工错误率由 0.880% 降至 0.190%）。",
  },
];

const ChallengeGroup: React.FC<{
  title: string;
  subtitle: string;
  accentColor: string;
  items: ChallengeItem[];
}> = ({ title, subtitle, accentColor, items }) => (
  <div className="pt-3 flex flex-col" style={{ borderTop: `2px solid ${accentColor}` }}>
    <div className="flex items-baseline justify-between gap-2 border-b border-[#e5e2da] pb-2 mb-1">
      <h5 className="text-[15px] font-bold" style={{ color: accentColor }}>
        {title}
      </h5>
      <span className="text-xs text-[#57534e]">{subtitle}</span>
    </div>

    <div className="divide-y divide-[#edeae2]">
      {items.map((row) => (
        <div key={row.id} className="py-2.5 first:pt-1.5 last:pb-0 space-y-1 text-[12.5px] sm:text-[13px] tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="font-bold text-[#141413] text-[13.5px]">
              <span className="text-[#78716c] font-semibold mr-1.5">{row.id}</span>
              {row.title}
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#57534e]">
                难度{" "}
                <strong className={row.difficulty === "大" ? "text-[#9a3412]" : "text-[#57534e]"}>
                  {row.difficulty}
                </strong>{" "}
                · 频率{" "}
                <strong className={row.frequency === "高" ? "text-[#9a3412]" : "text-[#57534e]"}>
                  {row.frequency}
                </strong>
              </span>
              <span className="text-[#cfcbc2]">|</span>
              <span className="text-[#292524]">{row.status}</span>
            </div>
          </div>
          <p className="text-[#57534e] leading-snug">{highlightNumbers(row.detail)}</p>
        </div>
      ))}
    </div>
  </div>
);

export const CloudShieldAuditChallenges: React.FC = () => {
  return (
    <section id="section-2.0-challenges" className="scroll-mt-6 report-module-stack">
      <ReportSectionHeader title="当前体系现状：仍存在的问题梳理" />

      <div className="report-thesis-rule">
        {highlightNumbers(
          "定位说明：云盾主干（2.1–2.6）已跑通常规分流与高危拦截，但以下 [[6 项底层短板]]仍在制约系统覆盖与人工审单精度，将在 4.2 集中清理。"
        )}
      </div>

      <div className="space-y-6">
        {/* 问题成因梳理矩阵卡片 */}
        <div className="bg-[#faf9f6] border border-[#e5e2da] p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#e5e2da]">
            <h4 className="text-[17px] sm:text-[19px] font-bold text-[#141413] leading-snug">
              问题成因梳理
            </h4>
            <span className="text-xs text-[#57534e]">系统 2 项 · 人工 2 项 · 共性 2 项</span>
          </div>

          {/* 3 列平铺网格：各列内部行高严格 flex-1 均分对齐 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {[
              {
                title: "01 系统审核",
                subtitle: "系统侧独有拦截盲区",
                accentColor: "#1b3b82",
                items: systemSpecificItems,
              },
              {
                title: "02 人工审核",
                subtitle: "主因时长倒逼与追责偏轻",
                accentColor: "#9a3412",
                items: manualSpecificItems,
              },
              {
                title: "03 共性问题",
                subtitle: "制约系统与人工的瓶颈",
                accentColor: "#0f766e",
                items: sharedProblemItems,
              },
            ].map((col) => (
              <div
                key={col.title}
                className="flex flex-col bg-[#f3f1ec]/65 border border-[#e5e2da]"
                style={{ borderTop: `2.5px solid ${col.accentColor}` }}
              >
                {/* 列头 */}
                <div className="px-4 py-3 border-b border-[#e5e2da] bg-[#faf9f6] flex items-baseline justify-between gap-2">
                  <h5 className="text-[15px] font-bold" style={{ color: col.accentColor }}>
                    {col.title}
                  </h5>
                  <span className="text-xs text-[#57534e]">{col.subtitle}</span>
                </div>

                {/* 两行问题项：每项使用 flex-1 填满均分高度，确保各列同序号行绝对齐平 */}
                <div className="flex-1 flex flex-col divide-y divide-[#e5e2da]">
                  {col.items.map((row) => (
                    <div key={row.id} className="flex-1 p-4 flex flex-col justify-between space-y-2 tabular-nums">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="font-bold text-[#141413] text-[13.5px]">
                            <span className="text-[#78716c] font-semibold mr-1.5">{row.id}</span>
                            {row.title}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs whitespace-nowrap">
                            <span className="text-[#57534e]">
                              难度{" "}
                              <strong className={row.difficulty === "大" ? "text-[#9a3412]" : "text-[#57534e]"}>
                                {row.difficulty}
                              </strong>{" "}
                              · 频率{" "}
                              <strong className={row.frequency === "高" ? "text-[#9a3412]" : "text-[#57534e]"}>
                                {row.frequency}
                              </strong>
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-[#292524] font-medium">{row.status}</div>
                      </div>
                      <p className="text-[13px] text-[#57534e] leading-relaxed">
                        {highlightNumbers(row.detail)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 下方：质检错误率对比图 */}
        <div className="report-chart-card">
          <HumanVsSystemErrorChart />
        </div>
      </div>
    </section>
  );
};

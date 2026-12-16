import React from "react";
import { ReportSectionHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface ActionPlanRow {
  track: string;
  task: string;
  status: string;
  statusTone: "active" | "pending";
  action: string;
  closureTarget: string;
  milestone: string;
}

const actionPlanRows: ActionPlanRow[] = [
  {
    track: "01 会员云盾深化",
    task: "每周校准规则与阈值",
    status: "持续优化",
    statusTone: "active",
    action: "每周拿 500+ 线上样本复查，重点收紧强关联与误拦边界，再腾出 10.0% 人工审单空间。",
    closureTarget: "把系统直出从 [[65.0%]] 推到 [[75.0%]] 近期目标（人工降到 25%），配合 Q4 编制降到 288 人。",
    milestone: "每周固定更新 · Q4 数据【待补充】",
  },
  {
    track: "02 代理云盾落地",
    task: "修稳初期线上问题",
    status: "整改推进中",
    statusTone: "pending",
    action: "补齐代理专属特征，把佣金审核、打负盈利识别和质量评分并入同一个风控引擎。",
    closureTarget: "先把上线初期的规则误报和字段问题改完；当前待修线上问题数 [[【待补充】]]。",
    milestone: "问题清零日期【待补充】",
  },
  {
    track: "02 代理云盾落地",
    task: "全面切到随机派单",
    status: "待全量推开",
    statusTone: "pending",
    action: "切断代理线和审核员之间的固定对接，堵住固定人情与廉洁风险。",
    closureTarget: "代理高敏业务与核心站点全部切到随机派单。",
    milestone: "全量上线日期【待补充】",
  },
];

export const FuturePlansSection: React.FC = () => {
  return (
    <div id="section-future-plans" className="report-chapter-content">
      {/* 6.1 近期重点：会员深化与代理落地 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="6.1 近期重点：会员深化与代理落地"
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr>
                <th className="w-[15%]">主线方向</th>
                <th className="w-[17%]">核心动作</th>
                <th className="w-[11%]">当前状态</th>
                <th className="w-[26%]">具体做法</th>
                <th className="w-[18%]">落地目标</th>
                <th className="w-[13%]">时间 / 缺口</th>
              </tr>
            </thead>
            <tbody className="text-sm tabular-nums">
              {actionPlanRows.map((row) => (
                <tr key={row.task}>
                  <td className="font-semibold text-[#141413] align-top whitespace-nowrap">
                    {row.track}
                  </td>
                  <td className="font-semibold text-[#141413] align-top">
                    {row.task}
                  </td>
                  <td className="align-top whitespace-nowrap">
                    <span
                      className={`font-semibold ${
                        row.statusTone === "active" ? "text-[#1b3b82]" : "text-[#9a3412]"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="text-[#292524] leading-relaxed align-top">
                    {highlightNumbers(row.action)}
                  </td>
                  <td className="text-[#141413] leading-relaxed align-top">
                    {highlightNumbers(row.closureTarget)}
                  </td>
                  <td className="text-[#57534e] leading-relaxed align-top">
                    {highlightNumbers(row.milestone)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 6.2 推进前提与待补指标 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="6.2 推进前提与待补指标"
        />

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da] tabular-nums">
          <div className="py-5 md:pr-6 space-y-2">
            <div className="text-[12.5px] font-semibold text-[#1b3b82]">前提 01 · 先腾空间再减人</div>
            <div className="text-[16px] font-bold text-[#141413] leading-snug">
              系统直出 75% ➔ 编制降到 288 人
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              {highlightNumbers("只有把强关联误拦压下来、腾出 10% 人工空间，Q4 编制才能在不拖慢审核速度的前提下继续往下减；当前 Q4 期末实际人数[[【待补充】]]。")}
            </p>
          </div>

          <div className="py-5 md:px-6 space-y-2">
            <div className="text-[12.5px] font-semibold text-[#9a3412]">前提 02 · 提速不误伤正常玩家</div>
            <div className="text-[16px] font-bold text-[#141413] leading-snug">
              扩面提速必须以不误拦正常玩家为前提
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              {highlightNumbers(
                "每周调规则必须压低差错、保住正常玩家秒放率；目前正常玩家误拦率与 11–12 月收官差错率均[[【待补充】]]，需在周复盘里补齐。"
              )}
            </p>
          </div>

          <div className="py-5 md:pl-6 space-y-2">
            <div className="text-[12.5px] font-semibold text-[#141413]">前提 03 · 代理云盾先稳后推</div>
            <div className="text-[16px] font-bold text-[#141413] leading-snug">
              先修稳初期误报，再全面切随机派单
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              {highlightNumbers("随机派单能切断固定人情对接，但必须先把代理云盾上线初期的误报和规则问题修稳；待修问题数与全面切换时间[[【待补充】]]。")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

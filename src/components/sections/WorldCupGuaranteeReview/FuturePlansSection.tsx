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
    action: "每周抽取 500+ 线上样本开展策略复核，收紧强关联与误拦边界，进一步释放 10.0% 人工审核空间。",
    closureTarget: "将系统直出占比由 [[65.0%]] 提升至 [[75.0%]] 近期目标（人工占比降至 25%），支撑 Q4 编制压降至 288 人。",
    milestone: "每周固定更新 · Q4 数据【待补充】",
  },
  {
    track: "02 代理云盾落地",
    task: "完成初期线上问题整改",
    status: "整改推进中",
    statusTone: "pending",
    action: "补齐代理专属特征维度，将佣金审核、打负盈利识别与质量评分统一纳入风控引擎。",
    closureTarget: "完成上线初期规则误报及字段异常问题整改；当前待整改线上问题数 [[【待补充】]]。",
    milestone: "问题清零日期【待补充】",
  },
  {
    track: "02 代理云盾落地",
    task: "全面切换至随机派单",
    status: "待全量推开",
    statusTone: "pending",
    action: "阻断代理线与审核人员之间的固定对接关系，消除关联人情与廉洁风险。",
    closureTarget: "代理高敏业务与核心站点全面切换至随机派单机制。",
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
            <div className="text-[12.5px] font-semibold text-[#1b3b82]">前提 01 · 释放空间后再压编制</div>
            <div className="text-[16px] font-bold text-[#141413] leading-snug">
              系统直出 75% ➔ 编制降至 288 人
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              {highlightNumbers("唯有压降强关联误拦并释放 10% 人工审核空间，方可在保障审核时效的前提下推进 Q4 编制压降；当前 Q4 期末实际人数[[【待补充】]]。")}
            </p>
          </div>

          <div className="py-5 md:px-6 space-y-2">
            <div className="text-[12.5px] font-semibold text-[#9a3412]">前提 02 · 提速不误伤正常用户</div>
            <div className="text-[16px] font-bold text-[#141413] leading-snug">
              扩面提速须以不误拦正常用户为前提
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              {highlightNumbers(
                "每周策略校准须以压降差错、保障正常用户秒放率为前提；目前正常用户误拦率与 11–12 月收官差错率均[[【待补充】]]，须在周度复盘中补齐。"
              )}
            </p>
          </div>

          <div className="py-5 md:pl-6 space-y-2">
            <div className="text-[12.5px] font-semibold text-[#141413]">前提 03 · 代理云盾先稳后推</div>
            <div className="text-[16px] font-bold text-[#141413] leading-snug">
              完成初期误报整改后，全面切换随机派单
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              {highlightNumbers("随机派单可阻断固定对接关系，但须先完成代理云盾上线初期的误报与规则异常整改；待整改问题数与全面切换时间[[【待补充】]]。")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

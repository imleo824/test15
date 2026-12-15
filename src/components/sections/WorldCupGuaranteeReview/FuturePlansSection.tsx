import React from "react";
import { ReportSectionHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers, SummaryBox } from "./utils";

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
    task: "规则周度校准与阈值推优",
    status: "持续优化",
    statusTone: "active",
    action: "依托每周 500+ 实盘样本回溯按周校准特征与权重，围绕强关联与误拦边界释放 10.0% 人工空间。",
    closureTarget: "系统直出由 [[65.0%]] 推向 [[75.0%]] 近期目标（人工压降至 25%），支撑 Q4 编制降至 288 人。",
    milestone: "每周常态迭代 · Q4 终局实盘【待补充】",
  },
  {
    track: "02 代理云盾落地",
    task: "线上初期问题修复",
    status: "整改推进中",
    statusTone: "pending",
    action: "梳理代理专属特征集，将佣金审核、打负盈利识别与质量分数并入统一风控引擎。",
    closureTarget: "彻底解决上线初期规则与数据适配问题；当前未闭环线上问题数 [[【待补充】]]。",
    milestone: "预计修复清零节点【待补充】",
  },
  {
    track: "02 代理云盾落地",
    task: "全面推行动态随机派单",
    status: "待全量推开",
    statusTone: "pending",
    action: "切断代理线与审核员之间的固定对接链路，消除固定人情与廉洁摩擦风险。",
    closureTarget: "代理高敏业务与核心站点全面覆盖动态随机派单机制。",
    milestone: "全量上线时间节点【待补充】",
  },
];

export const FuturePlansSection: React.FC = () => {
  return (
    <div id="section-future-plans" className="report-chapter-content">
      {/* 6.1 近期重点：执行收口清单 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="6.1 近期重点：会员深化与代理落地"
          rightContent={
            <a
              href="#section-0.1-concept-2"
              className="text-xs sm:text-sm font-medium text-[#1b3b82] hover:underline underline-offset-4 whitespace-nowrap"
            >
              长期底层理念详见 0.1 理念 02 ↗
            </a>
          }
        />

        <SummaryBox
          lead="下一阶段锁定两条实盘硬任务：会员侧持续向 [[75%]] 近期自动目标推进（人工复核压降至 25%）；代理侧优先清零「代理云盾」线上初期问题并全量落地动态随机派单，具体问题数与验收节点[[【待补充】]]。"
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr>
                <th className="w-[15%]">主线方向</th>
                <th className="w-[17%]">核心动作</th>
                <th className="w-[11%]">当前状态</th>
                <th className="w-[26%]">实施路径</th>
                <th className="w-[18%]">收口落点</th>
                <th className="w-[13%]">节点 / 缺失项</th>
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

      {/* 6.2 Q4 目标收口与全篇闭环 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="6.2 Q4 目标收口与全篇闭环"
          rightContent={
            <a
              href="#section-0.2"
              className="text-xs sm:text-sm font-medium text-[#1b3b82] hover:underline underline-offset-4 whitespace-nowrap"
            >
              回扣 0.2 年度核心目标 ↗
            </a>
          }
        />

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da] tabular-nums">
          <div className="py-5 md:pr-6 space-y-1.5">
            <div className="text-[12.5px] font-semibold text-[#57534e]">组织编制收口</div>
            <div className="text-[20px] sm:text-[22px] font-bold text-[#141413] tracking-tight">
              524 ➔ 356 ➔ 288 人
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              {highlightNumbers("外包全清零后依托云盾继续净压降，锚定 Q4 288 人目标（较年初 -45.0%）；Q4 期末实盘人员[[【待补充】]]。")}
            </p>
          </div>

          <div className="py-5 md:px-6 space-y-1.5">
            <div className="text-[12.5px] font-semibold text-[#1b3b82]">系统直出梯次递进</div>
            <div className="text-[20px] sm:text-[22px] font-bold text-[#1b3b82] tracking-tight">
              50.0% ➔ 65.0% ➔ 75.0%（极限 80%）
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              规则按周校准与阈值调优并行，近期人工复核压降至 25%（极限 20%），误拦截率持续控在 &lt; 0.1%。
            </p>
          </div>

          <div className="py-5 md:pl-6 space-y-1.5">
            <div className="text-[12.5px] font-semibold text-[#57534e]">代理风控全量闭环</div>
            <div className="text-[20px] sm:text-[22px] font-bold text-[#141413] tracking-tight">
              代理云盾 + 随机派单
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              {highlightNumbers("优先解决上线初期线上问题，并全面落地动态随机派单，消除固定对接廉洁风险；11–12 月收官数据[[【待补充】]]。")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { ReportSectionHeader, ReportTableFrame, SectionTrail } from "../../ReportSections";
import { highlightNumbers, FUTURE_PLAN_NODES } from "./utils";
import { InterceptionScissorValidation } from "./InterceptionScissorValidation";
import { SystemDirectReleaseEvolution } from "./SystemDirectReleaseEvolution";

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
    task: "校准规则并补盲区",
    status: "持续优化",
    statusTone: "active",
    action: "[[每周抽查 500+ 线上单子]]微调规则，减少强关联误拦，同时上线[[无关联跨平台对打]]和场馆多钱规则。",
    closureTarget: "近期把系统直出从 [[65.0%]] 稳步提到 [[75.0%]]（远期往 [[80.0%]] 走），继续减少人工重复审单。",
    milestone: "每周固定校准 · 持续推进",
  },
  {
    track: "02 代理云盾深化",
    task: "自动佣金审核迭代与对齐",
    status: "1.0 已上线 · 迭代中",
    statusTone: "active",
    action: "已完成随机派单、线下数据全量上云及自动审核 1.0 上线；下阶段持续迭代佣金审核策略并交叉比对人工审核，[[详见 3.0]]。",
    closureTarget: "系统自动审核与人工标准[[达到一致]]，减少人力依赖并及时发现人的违规审核。",
    milestone: "待会员云盾稳定后接入结果",
  },
  {
    track: "03 底层清理与考核",
    task: "修准流水并清理线下规则",
    status: "待技术/规则清理",
    statusTone: "pending",
    action: "和研发一起修准系统「已完成流水」的计算偏差（历史遗留问题），同时清理[[口头/线下特殊规则]]（如代存算红利、额外流水等）。",
    closureTarget: "不再因为流水算错造成无效人工核对和误判（11 月人工不算流水差错率只有 [[0.171%]]，算上流水是 [[0.764%]]）。",
    milestone: "[[27 Q1]] 落地",
  },
  {
    track: "03 底层清理与考核",
    task: "调整人工考核与追责",
    status: "待制度落地",
    statusTone: "pending",
    action: "取消高危单硬性卡时间的要求，改为[[重点看质检无差错率]]；同时落实差错处罚和[[淘汰开除机制]]。",
    closureTarget: "不再为了赶时间匆忙放单，真正把[[质量追责]]执行下去。",
    milestone: "[[27 年 1 月]]施行",
  },
  {
    track: "04 安全合规加固",
    task: "扩开 L0 权限与统一 L1 字段",
    status: "试点跑通 · 待扩面",
    statusTone: "pending",
    action: "把 L0 [[「绑定关系权限」]]从维护部（WH）试点推到全部沟通岗，并上线[[「凭单查询」]]；和财务中台等独立系统一起把敏感字段盘清，[[统一管理标准]]。",
    closureTarget: "做到[[「按绑定、按单开权限、审完就收回」]]，不留跨系统漏管死角。",
    milestone: "WH 已跑通 · [[27 Q1]] 扩面",
  },
  {
    track: "04 安全合规加固",
    task: "关停低敏群与加上红利校验",
    status: "待技术/协同落地",
    statusTone: "pending",
    action: "等对接方工单上线后关停[[低敏咨询群]]，修准提款流水展示；同时加上[[红利流水派发前的二次校验]]。",
    closureTarget: "关掉所有低敏群并减少约 [[30%]] 无效咨询单，压住红利流水错派（Q4 已降 [[28.2%]] 到 [[12.30 万]]）。",
    milestone: "[[27 年 1 月]]起陆续上线",
  },
];

export const FuturePlansSection: React.FC = () => {
  return (
    <div id="section-future-plans" className="report-chapter-content">
      {/* 5.1 状态：当前所处风控阶段 */}
      <div id="section-5.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.1 状态：当前所处风控阶段"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={0} />}
        />
        <InterceptionScissorValidation />
      </div>

      {/* 5.2 提升系统出单 */}
      <div id="section-5.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.2 提升系统出单"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={1} />}
        />
        <SystemDirectReleaseEvolution />
      </div>

      {/* 5.3 近期重点：会员/代理云盾、底层短板与安全加固 */}
      <div id="section-5.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.3 近期重点：云盾深化、短板清理与安全加固"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={2} />}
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
            <tbody className="tabular-nums">
              {actionPlanRows.map((row, idx) => {
                const isFirstInTrack = idx === 0 || actionPlanRows[idx - 1].track !== row.track;
                let trackSpan = 1;
                if (isFirstInTrack) {
                  for (let j = idx + 1; j < actionPlanRows.length && actionPlanRows[j].track === row.track; j++) {
                    trackSpan += 1;
                  }
                }
                return (
                  <tr key={row.task}>
                    {isFirstInTrack && (
                      <td
                        rowSpan={trackSpan}
                        className="font-semibold text-[#141413] align-top pr-3 whitespace-nowrap"
                      >
                        {row.track}
                      </td>
                    )}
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
                    <td className="text-[#423e3a] leading-relaxed align-top">
                      {highlightNumbers(row.milestone)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

    </div>
  );
};

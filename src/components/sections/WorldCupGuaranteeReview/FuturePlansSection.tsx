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
    track: "02 代理云盾落地",
    task: "改完上线初期的问题",
    status: "整改推进中",
    statusTone: "pending",
    action: "补齐代理专属的识别条件，把[[佣金核对、异常刷负和质量评分]]都放进代理风控里。",
    closureTarget: "修完代理云盾上线初期的误报和字段异常；目前还剩 [[12 项]]线上问题待改。",
    milestone: "[[27 年 1 月]]清零",
  },
  {
    track: "02 代理云盾落地",
    task: "改成随机派单",
    status: "待全量推开",
    statusTone: "pending",
    action: "打断代理线和审核员之间的[[固定对接]]，避免熟人关系带来的廉洁隐患。",
    closureTarget: "代理高敏业务和核心站点全部改用[[随机派单]]。",
    milestone: "[[27 年 2 月]]上线",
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
      {/* 4.1 状态：当前所处风控阶段 */}
      <div id="section-4.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="4.1 状态：当前所处风控阶段"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={0} />}
        />
        <InterceptionScissorValidation />
      </div>

      {/* 4.2 提升系统出单 */}
      <div id="section-4.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="4.2 提升系统出单"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={1} />}
        />
        <SystemDirectReleaseEvolution />
      </div>

      {/* 4.3 近期重点：会员/代理云盾、底层短板与安全加固 */}
      <div id="section-4.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="4.3 近期重点：云盾深化、短板清理与安全加固"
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

      {/* 4.4 推进前提与管理约束 */}
      <div id="section-4.4" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="4.4 推进前提与管理约束"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={3} />}
        />

        <div className="bg-[#faf9f6] border-t border-b border-[#d9d2c5] grid grid-cols-1 md:grid-cols-2 tabular-nums">
          {[
            {
              index: "01",
              tag: "编制联动",
              accent: "text-[#1b3b82]",
              title: "先腾出人手，再调编制",
              trigger: "系统直出稳步升到 75%（少约 10pp 人工单量）",
              control: "先改好强关联误拦、清掉线下特殊规则，确认人工压力真降下来再调人数，避免提前减人拖慢审核。",
            },
            {
              index: "02",
              tag: "质量底线",
              accent: "text-[#9a3412]",
              title: "追责和防误伤一起抓",
              trigger: "直出率每升 1pp，都同步核查秒放和误放率",
              control: "把流水修准、红利加上发前校验、差错按规追责，既压低人工错单，也不误伤正常用户提款。",
            },
            {
              index: "03",
              tag: "灰度切换",
              accent: "text-[#141413]",
              title: "代理云盾先修稳再全推",
              trigger: "上线初期 12 项误报和字段异常全部修完",
              control: "随机派单能避免固定对接，但要先修完异常再全面切过来，别耽误正常代理结算佣金。",
            },
            {
              index: "04",
              tag: "跨部配合",
              accent: "text-[#0f766e]",
              title: "跨部门排期先定死",
              trigger: "27 Q1 前正式废止口头规则并确定排期",
              control: "协同财务中台统一敏感字段，把提款流水修复和红利二次校验排到优先开发名单里。",
            },
          ].map((item, idx) => (
            <div
              key={item.index}
              className={`p-5 sm:p-6 flex flex-col gap-3.5 ${
                idx % 2 === 1 ? "md:border-l md:border-[#e5dfd4]" : ""
              } ${idx >= 2 ? "border-t border-[#e5dfd4]" : idx === 1 ? "border-t md:border-t-0 border-[#e5dfd4]" : ""}`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-2.5 min-w-0">
                  <span className={`text-[14px] font-bold tabular-nums ${item.accent}`}>
                    {item.index}
                  </span>
                  <h4 className="text-[17px] font-bold text-[#141413] leading-snug">
                    {item.title}
                  </h4>
                </div>
                <span className={`text-[13.5px] font-semibold whitespace-nowrap shrink-0 ${item.accent}`}>
                  {item.tag}
                </span>
              </div>

              <div className="grid grid-cols-[68px_1fr] gap-x-3 gap-y-2 text-[14.5px] sm:text-[15px] leading-[1.68] border-t border-[#e5dfd4]/80 pt-3">
                <span className="text-[13.5px] font-semibold text-[#4f4a45] pt-0.5">触发前提</span>
                <p className="text-[#141413] font-medium">{highlightNumbers(item.trigger)}</p>
                <span className="text-[13.5px] font-semibold text-[#4f4a45] pt-0.5">管控动作</span>
                <p className="text-[#292524]">{highlightNumbers(item.control)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

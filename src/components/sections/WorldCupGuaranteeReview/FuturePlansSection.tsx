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
    action: "[[每周抽取 500+ 线上样本]]校准，收紧强关联误拦，同步推进[[无关联跨平台对打]]与场馆多钱规则上线。",
    closureTarget: "近期将系统直出由 [[65.0%]] 稳步提至 [[75.0%]]（远期向 [[80.0%]] 演进），持续降低重复人工依赖。",
    milestone: "每周固定校准 · 持续推进",
  },
  {
    track: "02 代理云盾落地",
    task: "完成初期线上问题整改",
    status: "整改推进中",
    statusTone: "pending",
    action: "补齐代理专属特征维度，将[[佣金核验、异常刷负与质量评分]]统一纳入代理风控引擎。",
    closureTarget: "完成上线初期规则误报及字段异常问题整改；当前待整改线上问题数 [[12 项]]。",
    milestone: "[[27 年 1 月]]清零",
  },
  {
    track: "02 代理云盾落地",
    task: "全面切换至随机派单",
    status: "待全量推开",
    statusTone: "pending",
    action: "阻断代理线与审核人员之间的[[固定对接关系]]，消除关联人情与廉洁风险。",
    closureTarget: "代理高敏业务与核心站点全面切换至[[随机派单]]机制。",
    milestone: "[[27 年 2 月]]上线",
  },
  {
    track: "03 底层清理与考核",
    task: "修准流水并清理线下规则",
    status: "待技术/规则清理",
    statusTone: "pending",
    action: "联合技术根治系统已完成流水计算错误（历史遗留口径问题），并梳理清退[[口头/线下特殊规则]]（代存算红利、额外流水等）。",
    closureTarget: "消除流水口径偏差导致的无效人工核对与误判（人工不含流水净错误率仅 [[0.190%]]，含流水为 [[0.880%]]）。",
    milestone: "[[27 Q1]] 落地",
  },
  {
    track: "03 底层清理与考核",
    task: "调整人工考核与追责",
    status: "待制度落地",
    statusTone: "pending",
    action: "取消高危单硬性时长压迫、改为[[重点盯质量准确率]]，同时落地质检差错额外处罚与[[淘汰开除机制]]。",
    closureTarget: "避免时长倒逼匆忙出单，建立[[刚性质量追责]]约束。",
    milestone: "[[27 年 1 月]]施行",
  },
  {
    track: "04 安全合规加固",
    task: "补齐 L0/L1 收口、关停低敏群与红利校验",
    status: "试点跑通 · 待扩面",
    statusTone: "pending",
    action: "推动 L0 [[「绑定关系权限」]]由维护部（WH）试点向全沟通角色扩面并上线[[「凭单查询」]]、统一 L1 财务中台等跨体系字段口径、落地低敏群迁出关停，并针对红利流水派错反弹上线[[前置二次校验]]。",
    closureTarget: "落实[[「按绑定、按单授权、审完即销」]]与线下群彻底清零，减少跨系统漏管并遏制红利流水错派（Q3 环比 +152%、Q4 已回落 [[28%]]）。",
    milestone: "维护部已跑通 · [[27 Q1]] 分批扩面",
  },
];

export const FuturePlansSection: React.FC = () => {
  return (
    <div id="section-future-plans" className="report-chapter-content">
      {/* 4.1 状态：当前所处风控阶段 */}
      <div id="section-4.1" className="report-module-stack scroll-mt-16">
        <ReportSectionHeader
          title="4.1 状态：当前所处风控阶段"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={0} />}
        />
        <InterceptionScissorValidation />
      </div>

      {/* 4.2 提升系统出单 */}
      <div id="section-4.2" className="report-module-stack scroll-mt-16">
        <ReportSectionHeader
          title="4.2 提升系统出单"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={1} />}
        />
        <SystemDirectReleaseEvolution />
      </div>

      {/* 4.3 近期重点：会员/代理云盾、底层短板与安全加固 */}
      <div id="section-4.3" className="report-module-stack scroll-mt-16">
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
                        className="font-semibold text-[#141413] align-middle pr-3 whitespace-nowrap"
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
                    <td className="text-[#57534e] leading-relaxed align-top">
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
      <div id="section-4.4" className="report-module-stack scroll-mt-16">
        <ReportSectionHeader
          title="4.4 推进前提与管理约束"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={3} />}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 tabular-nums">
          <div className="bg-[#f3f1ec]/65 p-5 sm:p-6 space-y-2.5">
            <div className="text-[13.5px] font-semibold text-[#1b3b82]">前提 01 · 先释放空间，再调编制</div>
            <div className="text-[16.5px] sm:text-[17px] font-bold text-[#141413] leading-snug">
              系统直出升至 75% 后，再同步精简人工队列
            </div>
            <p className="text-[14.5px] text-[#292524] leading-[1.72]">
              {highlightNumbers("先压降强关联误拦并清理线下特殊规则、[[释放 10% 人工空间]]，再调优团队规模，确保不因减人影响时效。")}
            </p>
          </div>

          <div className="bg-[#f3f1ec]/65 p-5 sm:p-6 space-y-2.5">
            <div className="text-[13.5px] font-semibold text-[#9a3412]">前提 02 · 质量追责与不误伤并重</div>
            <div className="text-[16.5px] sm:text-[17px] font-bold text-[#141413] leading-snug">
              修准流水 + 严格质量追责 + 守住正常户体验
            </div>
            <p className="text-[14.5px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "每周调参守住[[低风险秒放率]]，人工端用修准流水、红利前置校验与[[刚性质量追责]]压降差错，避免误拦正常用户。"
              )}
            </p>
          </div>

          <div className="bg-[#f3f1ec]/65 p-5 sm:p-6 space-y-2.5">
            <div className="text-[13.5px] font-semibold text-[#141413]">前提 03 · 代理云盾先稳后推</div>
            <div className="text-[16.5px] sm:text-[17px] font-bold text-[#141413] leading-snug">
              完成初期误报整改后，全面切换随机派单
            </div>
            <p className="text-[14.5px] text-[#292524] leading-[1.72]">
              {highlightNumbers("随机派单可阻断固定对接，但须[[先清零代理云盾初期误报]]与规则异常，防止影响正常代理结算体验。")}
            </p>
          </div>

          <div className="bg-[#f3f1ec]/65 p-5 sm:p-6 space-y-2.5">
            <div className="text-[13.5px] font-semibold text-[#0f766e]">前提 04 · 跨部门协同与资源拍板</div>
            <div className="text-[16.5px] sm:text-[17px] font-bold text-[#141413] leading-snug">
              财务中台收口字段 + 发文废止口头规则 + 优先排期
            </div>
            <p className="text-[14.5px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "协调业务线[[正式发文废止线下口头规则]]、推动财务中台等独立体系统一敏感字段收口，并将流水修复、红利前置校验与低敏工单切换列为 [[27 Q1]] [[技术高优排期]]。"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

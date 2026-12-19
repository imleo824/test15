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
    action: "补齐代理专属特征维度，将[[佣金核验、异常刷负与质量评分]]统一纳入代理风控体系。",
    closureTarget: "完成上线初期规则误报及字段异常问题整改；当前待整改线上问题数 [[12 项]]。",
    milestone: "[[27 年 1 月]]清零",
  },
  {
    track: "02 代理云盾落地",
    task: "切换至随机派单",
    status: "待全量推开",
    statusTone: "pending",
    action: "阻断代理线与审核人员之间的[[固定对接关系]]，消除关联人情与廉洁风险。",
    closureTarget: "代理高敏业务与核心站点切换至[[随机派单]]机制。",
    milestone: "[[27 年 2 月]]上线",
  },
  {
    track: "03 底层清理与考核",
    task: "修准流水并清理线下规则",
    status: "待技术/规则清理",
    statusTone: "pending",
    action: "联合技术根治系统「已完成流水」口径偏差（历史遗留问题），并梳理清退[[口头/线下特殊规则]]（代存算红利、额外流水等）。",
    closureTarget: "消除流水口径偏差导致的无效人工核对与误判（11 月人工不含流水净差错率仅 [[0.171%]]，含流水为 [[0.764%]]）。",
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
    task: "L0 扩面与 L1 跨体系收口",
    status: "试点跑通 · 待扩面",
    statusTone: "pending",
    action: "推动 L0 [[「绑定关系权限」]]由维护部（WH）试点向全沟通角色扩面并上线[[「凭单查询」]]；协同财务中台等独立体系盘清敏感字段、[[统一字段与权限口径收口]]。",
    closureTarget: "落实[[「按绑定、按单授权、审完即销」]]与最小必要查看权，消除跨体系敏感信息漏管盲区。",
    milestone: "WH 已跑通 · [[27 Q1]] 扩面",
  },
  {
    track: "04 安全合规加固",
    task: "L2 低敏销群与 L3 红利校验",
    status: "待技术/协同落地",
    statusTone: "pending",
    action: "协同对接方上线工单后迁出关停[[低敏咨询群]]、修准提款流水口径透传；补齐[[红利流水错派前置二次校验]]。",
    closureTarget: "低敏群全部关停并压降约 [[30%]] 无效咨询单，遏制红利流水错派反弹（Q4 已回落 [[28.2%]] 至 [[12.30 万]]）。",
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

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 items-stretch tabular-nums">
          <div className="bg-[#efece4] p-5 sm:p-6 flex flex-col gap-2.5">
            <div className="text-[14px] font-semibold text-[#1b3b82]">前提 01 · 先释放空间，再调编制</div>
            <div className="text-[17px] font-bold text-[#141413] leading-snug">
              系统直出升至 75% 后，再同步调优人工编制
            </div>
            <p className="text-[15px] text-[#292524] leading-[1.72]">
              {highlightNumbers("先压降强关联误拦并清理线下特殊规则，释放 [[10%]] 人工空间后再调规模，确保不因减人影响时效。")}
            </p>
          </div>

          <div className="bg-[#efece4] p-5 sm:p-6 flex flex-col gap-2.5">
            <div className="text-[14px] font-semibold text-[#9a3412]">前提 02 · 质量追责与不误伤并重</div>
            <div className="text-[17px] font-bold text-[#141413] leading-snug">
              修准流水、压实追责与守住正常户体验
            </div>
            <p className="text-[15px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "每周调参守住[[低风险秒放率]]，人工端依托修准流水、红利前置校验与[[刚性追责]]，压降差错并防误伤。"
              )}
            </p>
          </div>

          <div className="bg-[#efece4] p-5 sm:p-6 flex flex-col gap-2.5">
            <div className="text-[14px] font-semibold text-[#141413]">前提 03 · 代理云盾先稳后推</div>
            <div className="text-[17px] font-bold text-[#141413] leading-snug">
              先清零代理云盾误报，再推行随机派单
            </div>
            <p className="text-[15px] text-[#292524] leading-[1.72]">
              {highlightNumbers("随机派单可阻断固定对接，但须[[先清零代理云盾误报]]与规则异常，避免集中切换影响正常代理结算。")}
            </p>
          </div>

          <div className="bg-[#efece4] p-5 sm:p-6 flex flex-col gap-2.5">
            <div className="text-[14px] font-semibold text-[#0f766e]">前提 04 · 跨部门协同与资源拍板</div>
            <div className="text-[17px] font-bold text-[#141413] leading-snug">
              收口中台字段、废止口头规则与高优排期
            </div>
            <p className="text-[15px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "协同[[发文废止口头规则]]、推动财务中台字段收口，将流水修复与前置校验列为 [[27 Q1]] [[高优排期]]。"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

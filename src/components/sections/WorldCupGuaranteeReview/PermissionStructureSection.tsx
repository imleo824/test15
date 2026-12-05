import React from "react";
import { highlightNumbers, SummaryBox } from "./utils";
import { ReportTableFrame } from "../../ReportSections";

interface PermissionItem {
  id: number;
  name: string;
  status: string;
  statusTone: "green" | "amber";
  tag: string;
  applicableScope: string;
  rule: string;
  controlMeasure: string;
}

const permissionItems: PermissionItem[] = [
  {
    id: 1,
    name: "长期权限",
    status: "已支持",
    statusTone: "green",
    tag: "少数专岗配置",
    applicableScope: "日常核心工作需要（如风控）",
    rule: "仅针对特定少数核心工种配置常态化查询权限；全量操作实施 100% [[独立审计留痕与行为巡检]]。",
    controlMeasure: "全量日志留痕 + 异常预警",
  },
  {
    id: 2,
    name: "临时权限",
    status: "待支持",
    statusTone: "amber",
    tag: "限时审批生效",
    applicableScope: "专项排查、跨部门短期支持",
    rule: "线上发起限时临时权限申请，明确指定[[有效时间窗口]]（如 2 小时或当日）；到期系统自动回收。",
    controlMeasure: "到期自动失效、无历史残留",
  },
  {
    id: 3,
    name: "凭单查询",
    status: "待支持",
    statusTone: "amber",
    tag: "任务动态解锁",
    applicableScope: "一线客服、常规审核、业务经办",
    rule: "日常无独立主动查询入口；仅当系统派单或承接有效工单时，动态解锁该工单涉及的玩家特定信息，[[单结权销]]。",
    controlMeasure: "以单定权、单结权销",
  },
];

export const PermissionStructureSection: React.FC = () => {
  return (
    <div id="section-permission-structure" className="report-module-stack">
      {/* L0 权限模式升级 章节核心导语 */}
      <SummaryBox
        variant="module"
        lead={highlightNumbers(
          "推进「长期特权 - 临时限时 - 凭单查询」三级权限架构，一线业务无独立主动查询入口，落实[[以任务定权限、动态解锁、单结权销]]。"
        )}
      />

      {/* 三级权限架构运转规范明细表 */}
      <ReportTableFrame>
        <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
              <th className="py-3 px-3.5 w-[18%]">权限模式</th>
              <th className="py-3 px-3.5 w-[11%]">支持状态</th>
              <th className="py-3 px-3.5 w-[20%]">适用场景</th>
              <th className="py-3 px-3.5 w-[35%]">运转逻辑与规则</th>
              <th className="py-3 px-3.5 w-[16%]">管控机制</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-base">
            {permissionItems.map((item) => (
              <tr key={item.id} className="bg-white">
                <td className="py-3.5 px-3.5 align-top">
                  <div className="space-y-0.5">
                    <span className="font-semibold text-slate-950 text-base sm:text-[17px] block tabular-nums">
                      <span className="text-[#1e40af] mr-1.5">0{item.id}</span>{item.name}
                    </span>
                    <span className="text-sm text-slate-600 block">
                      {item.tag}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-3.5 align-top">
                  <span
                    className={`text-sm sm:text-base whitespace-nowrap ${
                      item.statusTone === "green"
                        ? "text-[#1e40af] font-semibold"
                        : "text-slate-600 font-medium"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 text-base leading-relaxed align-top">
                  {item.applicableScope}
                </td>
                <td className="py-3.5 px-3.5 text-slate-800 text-base leading-relaxed align-top">
                  {highlightNumbers(item.rule)}
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 text-sm sm:text-base leading-relaxed align-top">
                  {highlightNumbers(item.controlMeasure)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ReportTableFrame>
    </div>
  );
};

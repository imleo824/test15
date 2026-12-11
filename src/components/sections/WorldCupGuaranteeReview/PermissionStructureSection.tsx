import React from "react";
import { ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface PermissionItem {
  id: number;
  name: string;
  status: string;
  isSupported: boolean;
  applicableScope: string;
  rule: string;
  controlMeasure: string;
}

const permissionItems: PermissionItem[] = [
  {
    id: 1,
    name: "长期权限",
    status: "已支持",
    isSupported: true,
    applicableScope: "日常核心工作需要（如风控）",
    rule: "仅针对少数核心专岗配置日常查询权限；所有操作 100% [[独立留痕并每天巡检]]。",
    controlMeasure: "全量日志留痕 + 异常预警",
  },
  {
    id: 2,
    name: "临时权限",
    status: "待支持",
    isSupported: false,
    applicableScope: "专项排查、跨部门短期支持",
    rule: "线上发起限时临时权限申请，明确指定[[有效时间窗口]]（如 2 小时或当日）；到期系统自动回收。",
    controlMeasure: "到期自动失效、无历史残留",
  },
  {
    id: 3,
    name: "凭单查询",
    status: "待支持",
    isSupported: false,
    applicableScope: "一线客服、常规审核、业务经办",
    rule: "平时无主动查询入口；仅系统派单或接单时临时放开该笔单涉及的玩家信息，[[单结权销]]。",
    controlMeasure: "以单定权、单结权销",
  },
];

export const PermissionStructureSection: React.FC = () => {
  return (
    <div id="section-permission-structure" className="report-module-stack">
      <ReportTableFrame>
        <table className="report-standard-table w-full text-left border-collapse min-w-[760px]">
          <thead>
            <tr>
              <th className="w-[15%]">权限档位</th>
              <th className="w-[10%] text-center">状态</th>
              <th className="w-[22%]">适用范围</th>
              <th className="w-[33%]">核心授权规则</th>
              <th className="w-[20%]">收回与管理方式</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5e2da] tabular-nums">
            {permissionItems.map((item) => (
              <tr key={item.id}>
                <td className="font-semibold text-[#141413] align-top">
                  <span className="text-[#1b3b82] mr-1.5">0{item.id}</span>
                  {item.name}
                </td>
                <td className="text-center align-top whitespace-nowrap">
                  <span className={item.isSupported ? "font-semibold text-[#1b3b82]" : "font-medium text-[#57534e]"}>
                    {item.status}
                  </span>
                </td>
                <td className="text-[#57534e] align-top">{item.applicableScope}</td>
                <td className="text-[#292524] leading-relaxed align-top">
                  {highlightNumbers(item.rule)}
                </td>
                <td className="font-medium text-[#141413] align-top">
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

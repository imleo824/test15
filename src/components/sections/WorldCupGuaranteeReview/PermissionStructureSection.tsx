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
    applicableScope: "核心专岗日常工作（如风控）",
    rule: "仅面向少数专岗开放；全量操作 100% [[独立留痕并每日巡检]]。",
    controlMeasure: "全量留痕 + 异常预警",
  },
  {
    id: 2,
    name: "临时权限",
    status: "待支持",
    isSupported: false,
    applicableScope: "专项排查、跨部短期支援",
    rule: "线上申请并指定[[有效窗口]]（如 2 小时或当日），到期自动回收。",
    controlMeasure: "到期自动失效、无残留",
  },
  {
    id: 3,
    name: "凭单查询",
    status: "待支持",
    isSupported: false,
    applicableScope: "一线客服、常规审核、经办",
    rule: "平时无查询入口；仅派单时临时放开该笔单关联信息，[[单结权销]]。",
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
              <th className="w-[10%]">状态</th>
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
                <td className="align-top whitespace-nowrap">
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

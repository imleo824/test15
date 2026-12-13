import React from "react";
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
    rule: "仅限少数专岗开放；全量操作 100% [[独立留痕、每日巡检]]。",
    controlMeasure: "全量留痕 + 异常预警",
  },
  {
    id: 2,
    name: "临时权限",
    status: "待支持",
    isSupported: false,
    applicableScope: "专项排查、跨部短期支援",
    rule: "线上申请并设定[[有效窗口]]（如 2 小时/当日），到期自动回收。",
    controlMeasure: "到期自动失效、无残留",
  },
  {
    id: 3,
    name: "凭单查询",
    status: "待支持",
    isSupported: false,
    applicableScope: "一线客服、常规审核、经办",
    rule: "平时无查询入口；派单时仅放开该笔单关联信息，[[单结权销]]。",
    controlMeasure: "以单定权、单结权销",
  },
];

export const PermissionStructureSection: React.FC = () => {
  return (
    <div id="section-permission-structure" className="report-module-stack">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
        {permissionItems.map((item) => (
          <div
            key={item.id}
            className="bg-[#f3f1ec] p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-base font-bold text-[#141413] tabular-nums">
                  <span className="text-[#78716c] font-medium text-sm mr-1.5">0{item.id}</span>
                  {item.name}
                </div>
                <span
                  className={`text-xs font-semibold shrink-0 ${
                    item.isSupported ? "text-[#1b3b82]" : "text-[#57534e]"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <div className="text-xs font-medium text-[#57534e]">
                适用：{item.applicableScope}
              </div>

              <p className="text-sm text-[#292524] leading-[1.72]">
                {highlightNumbers(item.rule)}
              </p>
            </div>

            <div className="pt-1 text-xs font-semibold text-[#141413]">
              回收机制：<span className="text-[#57534e] font-medium">{highlightNumbers(item.controlMeasure)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

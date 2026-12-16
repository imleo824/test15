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
    rule: "只给少数专岗开；每次查看与操作 100% [[记日志、每天巡检]]。",
    controlMeasure: "操作全记账 + 异常立刻告警",
  },
  {
    id: 2,
    name: "临时权限",
    status: "待支持（上线排期【待补充】）",
    isSupported: false,
    applicableScope: "专项排查、跨部短期支援",
    rule: "线上申请时写明[[有效时长]]（如 2 小时或当天），到点自动收回。",
    controlMeasure: "到点自动失效、不留死角",
  },
  {
    id: 3,
    name: "凭单查询",
    status: "待支持（上线排期【待补充】）",
    isSupported: false,
    applicableScope: "一线客服、常规审核、经办",
    rule: "平时看不到客户敏感信息；接到工单时只看该笔单关联资料，[[审完即收回]]。",
    controlMeasure: "按单授权、审完收回",
  },
];

export const PermissionStructureSection: React.FC = () => {
  return (
    <div id="section-permission-structure" className="report-module-stack">
      <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da]">
        {permissionItems.map((item) => (
          <div
            key={item.id}
            className="py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#e5e2da]">
                <div className="text-base font-bold text-[#141413] tabular-nums">
                  <span className="text-[#78716c] font-semibold text-xs mr-1.5">0{item.id}</span>
                  {item.name}
                </div>
                <span
                  className={`text-xs font-semibold shrink-0 ${
                    item.isSupported ? "text-[#1b3b82]" : "text-[#9a3412]"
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

            <div className="pt-2 border-t border-[#f0ede6] text-xs font-semibold text-[#141413]">
              回收机制：<span className="text-[#57534e] font-medium">{highlightNumbers(item.controlMeasure)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import React from "react";
import { highlightNumbers } from "./utils";

interface PermissionItem {
  id: number;
  name: string;
  status: string;
  isSupported: boolean;
  applicableScope: string;
  rule: string;
}

const permissionItems: PermissionItem[] = [
  {
    id: 1,
    name: "长期权限",
    status: "已支持",
    isSupported: true,
    applicableScope: "核心专岗日常工作（如风控）",
    rule: "仅向少数专岗开放；每次查看与操作 [[100% 记日志并纳入日巡告警]]。",
  },
  {
    id: 2,
    name: "绑定关系权限",
    status: "待支持（排期 27 Q1）",
    isSupported: false,
    applicableScope: "仅负责特定客户沟通支持的角色",
    rule: "保留基础查询权限，但[[仅可查看存在绑定关系的客户]]，非绑定客户一律不可调阅。",
  },
  {
    id: 3,
    name: "凭单查询",
    status: "待支持（排期 27 Q1）",
    isSupported: false,
    applicableScope: "一线客服、常规审核、经办",
    rule: "平时无敏感查看权；仅在受理具体工单时开放关联资料，[[审完即收回]]。",
  },
];

export const PermissionStructureSection: React.FC = () => {
  return (
    <div id="section-permission-structure" className="report-module-stack">
      <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da]">
        {permissionItems.map((item) => (
          <div key={item.id} className="p-4 sm:p-5 flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#e5e2da]">
              <div className="text-[15.5px] font-bold text-[#141413] tabular-nums">
                <span className="text-[#635e59] font-semibold text-xs mr-1.5">0{item.id}</span>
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

            <div className="text-xs font-semibold text-[#57534e]">
              适用范围：{item.applicableScope}
            </div>

            <p className="text-[13.5px] text-[#292524] leading-[1.66]">
              {highlightNumbers(item.rule)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

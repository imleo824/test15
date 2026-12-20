import React from "react";
import { ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface SecurityMatrixRow {
  categoryKey: string;
  categoryTitle: string;
  name: string;
  status: string;
  risk: string;
  measure: string;
}

const securityMatrixRows: SecurityMatrixRow[] = [
  {
    categoryKey: "maintenance",
    categoryTitle: "01 跨系统字段统一",
    name: "不同模块页面分散",
    status: "待处理",
    risk: "敏感字段[[分散在多个业务页面]]，统一管控易遗漏，维护成本高。",
    measure: "盘清字段分布、下线冗余页面，将敏感信息[[集中统一管控]]。",
  },
  {
    categoryKey: "maintenance",
    categoryTitle: "01 跨系统字段统一",
    name: "独立系统（财务中台等）脱节",
    status: "待处理",
    risk: "部分敏感字段位于[[财务中台等独立系统]]，分开维护易出现口径偏差与漏管。",
    measure: "统一业务模块与财务中台等独立系统的[[字段标准与同步机制]]。",
  },
  {
    categoryKey: "permission",
    categoryTitle: "02 敏感信息权限收紧",
    name: "非必要岗位查看权回收",
    status: "执行中",
    risk: "较多非核心岗位持有高敏字段查看权，可跨页面及独立系统直接查询。",
    measure: "回收非必要岗位的[[高敏查看权限]]，仅保留核心专岗，并全程记录日志。",
  },
  {
    categoryKey: "permission",
    categoryTitle: "02 敏感信息权限收紧",
    name: "跨系统权限标准统一",
    status: "待处理",
    risk: "各模块与财务中台分别授权，标准松紧不一，易出现过度授权或回收滞后。",
    measure: "按[[职责需要]]收紧查看范围，同步清理冗余授权与闲置账号。",
  },
];

export const SecurityUpgradeSection: React.FC = () => {
  const categorySpans: Record<string, number> = {
    maintenance: 2,
    permission: 2,
  };

  return (
    <div id="section-security-upgrade" className="report-module-stack">
      <ReportTableFrame>
        <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[740px]">
          <thead>
            <tr>
              <th className="w-[18%]">治理维度</th>
              <th className="w-[19%] pl-3.5">具体场景</th>
              <th className="w-[9%]">状态</th>
              <th className="w-[27%]">存在问题</th>
              <th className="w-[27%]">治理措施</th>
            </tr>
          </thead>
          <tbody>
            {securityMatrixRows.map((row, idx) => {
              const isFirstInGroup =
                idx === 0 || securityMatrixRows[idx - 1].categoryKey !== row.categoryKey;
              return (
                <tr
                  key={row.name}
                  className={row.categoryKey === "permission" ? "bg-[#efece4]/55" : ""}
                >
                  {isFirstInGroup && (
                    <td
                      rowSpan={categorySpans[row.categoryKey]}
                      className="align-middle pr-4 font-semibold text-[#141413]"
                    >
                      {row.categoryTitle}
                    </td>
                  )}
                  <td className="pl-3.5 font-semibold text-[#141413] align-top">
                    {row.name}
                  </td>
                  <td
                    className={`align-top whitespace-nowrap font-semibold ${
                      row.status === "执行中" ? "text-[#1b3b82]" : "text-[#9a3412]"
                    }`}
                  >
                    {row.status}
                  </td>
                  <td className="text-[#423e3a] leading-relaxed align-top">
                    {highlightNumbers(row.risk)}
                  </td>
                  <td className="text-[#292524] leading-relaxed align-top">
                    {highlightNumbers(row.measure)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </ReportTableFrame>
    </div>
  );
};

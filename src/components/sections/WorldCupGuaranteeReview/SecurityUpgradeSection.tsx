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
    risk: "敏感字段[[散在各个业务页面]]，统一管容易漏，维护也费力。",
    measure: "盘清字段都在哪、关掉多余页面，把敏感信息[[集中起来统一管]]。",
  },
  {
    categoryKey: "maintenance",
    categoryTitle: "01 跨系统字段统一",
    name: "独立系统（财务中台等）脱节",
    status: "待处理",
    risk: "部分敏感字段放在[[财务中台等独立系统]]，分开维护容易对不上、漏管。",
    measure: "把业务模块和财务中台等独立系统的[[字段标准和同步方式统一起来]]。",
  },
  {
    categoryKey: "permission",
    categoryTitle: "02 敏感信息权限收紧",
    name: "非必要岗位查看权回收",
    status: "执行中",
    risk: "不少非核心岗位也有高敏字段查看权，跨页面和独立系统都能直接查。",
    measure: "收回非必要岗位的[[高敏查看权限]]，只留核心专岗，并全程记日志。",
  },
  {
    categoryKey: "permission",
    categoryTitle: "02 敏感信息权限收紧",
    name: "跨系统权限标准统一",
    status: "待处理",
    risk: "各模块和财务中台分开授权，松紧不一，容易给多了或收得慢。",
    measure: "按[[实际需要]]收紧查看范围，顺手清掉多余授权和闲置账号。",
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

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
    categoryTitle: "01 跨体系信息收口",
    name: "不同模块页面分散",
    status: "可优化",
    risk: "敏感字段[[分散在各模块页面]]，统一管容易漏且维护成本高。",
    measure: "盘清字段分布并关掉多余页面，把敏感信息[[统一收口管理]]。",
  },
  {
    categoryKey: "maintenance",
    categoryTitle: "01 跨体系信息收口",
    name: "独立体系（财务中台等）脱节",
    status: "可优化",
    risk: "部分敏感字段在[[财务中台等独立系统]]，两边各自维护容易口径不一致或漏管。",
    measure: "统一业务模块与财务中台等独立系统的[[字段口径与同步方式]]，减少漏管。",
  },
  {
    categoryKey: "permission",
    categoryTitle: "02 敏感信息权限收紧",
    name: "非必要岗位查看权回收",
    status: "执行中",
    risk: "业务及非核心岗位持有过多高敏字段查看权限，跨页面与独立体系均可直接调阅。",
    measure: "收回非必要岗位的[[高敏查看权限]]，只留给核心专岗并全部记日志。",
  },
  {
    categoryKey: "permission",
    categoryTitle: "02 敏感信息权限收紧",
    name: "跨体系权限口径收敛",
    status: "可优化",
    risk: "各模块与财务中台各自管权限、松紧不一，容易出现权限放太宽或回收不及时。",
    measure: "按[[最小必要原则]]统一收紧查看范围，同步清掉多余授权和闲置账号。",
  },
];

export const SecurityUpgradeSection: React.FC = () => {
  const categorySpans: Record<string, number> = {
    maintenance: 2,
    permission: 2,
  };

  return (
    <div id="section-security-upgrade" className="report-module-stack">
      <div className="report-thesis-rule">
        {highlightNumbers(
          "核心问题：敏感字段[[分散在各模块页面和财务中台等独立系统]]中，统一管容易漏且成本高；重点推进[[信息集中收口]]与[[查看权限收紧]]。"
        )}
      </div>

      <ReportTableFrame>
        <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[740px]">
          <thead>
            <tr>
              <th className="w-[18%]">治理维度</th>
              <th className="w-[19%] pl-3.5!">具体场景</th>
              <th className="w-[9%]">状态</th>
              <th className="w-[27%]">存在问题</th>
              <th className="w-[27%]">治理措施</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {securityMatrixRows.map((row, idx) => {
              const isFirstInGroup =
                idx === 0 || securityMatrixRows[idx - 1].categoryKey !== row.categoryKey;
              return (
                <tr
                  key={row.name}
                  className={row.categoryKey === "permission" ? "bg-[#f3f1ec]/45" : ""}
                >
                  {isFirstInGroup && (
                    <td
                      rowSpan={categorySpans[row.categoryKey]}
                      className="align-middle pr-4 font-semibold text-[#141413]"
                    >
                      {row.categoryTitle}
                    </td>
                  )}
                  <td className="pl-3.5! font-semibold text-[#141413] align-top">
                    {row.name}
                  </td>
                  <td
                    className={`align-top whitespace-nowrap font-semibold ${
                      row.status === "执行中" ? "text-[#1b3b82]" : "text-[#9a3412]"
                    }`}
                  >
                    {row.status}
                  </td>
                  <td className="text-[#57534e] leading-relaxed align-top">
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

import React from "react";
import { ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface SecurityMatrixRow {
  index: string;
  categoryTitle: string;
  name: string;
  status: "已完成" | "开发中";
  risk: string;
  measure: string;
}

const securityMatrixRows: SecurityMatrixRow[] = [
  {
    index: "01",
    categoryTitle: "敏感信息隔离",
    name: "敏感信息与普通业务混放",
    status: "已完成",
    risk: "风控等核心敏感信息与普通业务混在一起，[[非相关岗位容易直接接触查看]]。",
    measure: "推进[[敏感信息隔离]]，[[风控等核心敏感信息已完成隔离]]，与普通业务查看范围明确分开。",
  },
  {
    index: "02",
    categoryTitle: "分散页面梳理与调权",
    name: "多模块页面分散且权限乱",
    status: "已完成",
    risk: "敏感信息散落在不同模块与页面，既[[漏配必要权限]]，又[[残留不少多余查看权]]。",
    measure: "已完成分散页面梳理优化，[[补充缺失权限并收回多余查看权]]，保留专岗全程记日志。",
  },
  {
    index: "03",
    categoryTitle: "独立系统统一",
    name: "财务中台等独立系统脱节",
    status: "开发中",
    risk: "财务中台等独立系统[[分开维护]]、[[各自授权]]，标准不一且容易漏管。",
    measure: "统一业务模块与财务中台等独立系统的[[字段标准与授权规则]]，清理闲置授权。",
  },
];

export const SecurityUpgradeSection: React.FC = () => {

  return (
    <div id="section-security-upgrade" className="report-module-stack">
      <ReportTableFrame>
        <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[740px]">
          <thead>
            <tr>
              <th className="w-[18%]">问题类别</th>
              <th className="w-[19%] pl-3.5">具体场景</th>
              <th className="w-[9%]">状态</th>
              <th className="w-[27%]">面临问题</th>
              <th className="w-[27%]">解决措施与结果</th>
            </tr>
          </thead>
          <tbody>
            {securityMatrixRows.map((row) => (
              <tr key={row.index}>
                <td className="align-top pr-4 font-semibold text-[#141413] whitespace-nowrap">
                  <span className="text-[#66635e] font-semibold text-[13px] mr-1.5 tabular-nums">{row.index}</span>
                  {row.categoryTitle}
                </td>
                <td className="pl-3.5 font-semibold text-[#141413] align-top">
                  {row.name}
                </td>
                <td
                  className={`align-top whitespace-nowrap font-semibold ${
                    row.status === "已完成" ? "text-[#1a365d]" : "text-[#52504c]"
                  }`}
                >
                  {row.status}
                </td>
                <td className="text-[#52504c] leading-[1.64] align-top">
                  {highlightNumbers(row.risk)}
                </td>
                <td className="text-[#262523] leading-[1.64] align-top">
                  {highlightNumbers(row.measure)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ReportTableFrame>
    </div>
  );
};

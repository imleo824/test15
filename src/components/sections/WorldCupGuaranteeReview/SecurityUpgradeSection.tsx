import React from "react";
import { ReportSubmoduleHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface SecurityMatrixRow {
  subIndex: string;
  dimension?: string;
  isFirstInGroup?: boolean;
  isGroupBoundary?: boolean;
  scenario: string;
  status: "已完成" | "开发中";
  risk: string;
  measure: string;
}

const securityMatrixRows: SecurityMatrixRow[] = [
  {
    subIndex: "01-1",
    dimension: "01 信息分散多处",
    isFirstInGroup: true,
    scenario: "敏感信息与普通业务混放",
    status: "已完成",
    risk: "风控等核心信息与普通业务混放，[[非相关岗位易直接查看]]。",
    measure: "推进[[敏感信息隔离]]（风控已隔离），明确区分查看范围。",
  },
  {
    subIndex: "01-2",
    dimension: "01 信息分散多处",
    scenario: "敏感信息分散在不同页面",
    status: "已完成",
    risk: "同类敏感信息散落在多个业务页面，入口分散且易漏管。",
    measure: "梳理并汇总全部展示页面，[[统一纳入敏感信息管控范围]]。",
  },
  {
    subIndex: "01-3",
    dimension: "01 信息分散多处",
    scenario: "财务等独立系统脱节",
    status: "开发中",
    risk: "独立系统分开维护、各自授权，标准不一且易漏管。",
    measure: "统一业务与财务中台的[[字段标准与授权规则]]，清理闲置授权。",
  },
  {
    subIndex: "02-1",
    dimension: "02 页面权限调整",
    isFirstInGroup: true,
    isGroupBoundary: true,
    scenario: "页面权限配置失当",
    status: "已完成",
    risk: "既有必要权限漏配影响效率，又残留多余查看权增加泄露风险。",
    measure: "完成页面[[权限调整（补缺失、收多余）]]，保留专岗全程记日志。",
  },
  {
    subIndex: "03-1",
    dimension: "03 敏感信息半脱敏",
    isFirstInGroup: true,
    isGroupBoundary: true,
    scenario: "风控/手机/卡号/姓名半脱敏",
    status: "已完成",
    risk: "仅暴露前几位或后几位，结合其他线索仍易被「开盒」拼凑还原身份。",
    measure: "收紧[[半脱敏展示]]，非授权场景停止局部位数回显。",
  },
];

export const SecurityUpgradeSection: React.FC = () => {
  return (
    <div id="section-security-upgrade" className="report-module-stack">
      <ReportSubmoduleHeader
        title="表 4.2 · L1 信息管理三维治理对照"
        rightContent="01 信息分散（3 项）· 02 权限调整（1 项）· 03 半脱敏收紧（1 项）"
      />

      <ReportTableFrame>
        <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr>
              <th className="w-[19%]">问题维度</th>
              <th className="w-[18%]">具体场景</th>
              <th className="w-[8%]">状态</th>
              <th className="w-[27%]">面临问题</th>
              <th className="w-[28%]">解决措施与结果</th>
            </tr>
          </thead>
          <tbody>
            {securityMatrixRows.map((row) => (
              <tr
                key={row.subIndex}
                className={row.isGroupBoundary ? "border-t border-t-[#141413]" : undefined}
              >
                <td className="align-top pr-3 whitespace-nowrap">
                  {row.isFirstInGroup ? (
                    <span className="font-bold text-[#141413] tabular-nums">
                      <span className="text-[#1a365d] mr-1.5">
                        {row.dimension?.slice(0, 2)}
                      </span>
                      {row.dimension?.slice(3)}
                    </span>
                  ) : (
                    <span className="text-[12.5px] text-[#66635e] tabular-nums pl-5">
                      ↳ {row.subIndex}
                    </span>
                  )}
                </td>
                <td className="font-semibold text-[#141413] align-top">
                  {row.scenario}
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

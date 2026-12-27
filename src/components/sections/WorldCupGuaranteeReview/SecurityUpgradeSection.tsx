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
    dimension: "01 信息分散在很多地方",
    isFirstInGroup: true,
    scenario: "敏感信息与普通业务混放",
    status: "已完成",
    risk: "风控等核心敏感信息与普通业务混在一起，[[非相关岗位容易直接接触查看]]。",
    measure: "推进[[敏感信息隔离]]（风控信息已完成隔离），与普通业务查看范围明确分开。",
  },
  {
    subIndex: "01-2",
    dimension: "01 信息分散在很多地方",
    scenario: "多模块页面权限散落",
    status: "已完成",
    risk: "敏感信息散落在不同模块与页面，既[[漏配必要权限]]，又[[残留不少多余查看权]]。",
    measure: "已完成分散页面梳理调权，[[补充缺失权限并收回多余查看权]]，保留专岗全程记日志。",
  },
  {
    subIndex: "01-3",
    dimension: "01 信息分散在很多地方",
    scenario: "财务中台等独立系统脱节",
    status: "开发中",
    risk: "财务中台等独立系统[[分开维护]]、[[各自授权]]，标准不一且容易漏管。",
    measure: "统一业务模块与财务中台等独立系统的[[字段标准与授权规则]]，清理闲置授权。",
  },
  {
    subIndex: "02-1",
    dimension: "02 部分敏感信息半脱敏",
    isFirstInGroup: true,
    isGroupBoundary: true,
    scenario: "风控/手机/卡号/姓名半脱敏",
    status: "已完成",
    risk: "风控信息、手机、卡号、姓名等局部半脱敏外露；[[即使只知道前几位或后几位]]，结合其他信息后仍有类似「[[开盒]]」的服务可拼凑出完整个人身份。",
    measure: "对[[风控信息、手机、卡号、姓名及半脱敏展示全面收紧]]，非授权场景停止局部位数回显，阻断拼凑还原。",
  },
];

export const SecurityUpgradeSection: React.FC = () => {
  return (
    <div id="section-security-upgrade" className="report-module-stack">
      <ReportSubmoduleHeader
        title="表 4.2 · L1 信息管理二维治理对照"
        rightContent="01 信息分散（3 项）· 02 半脱敏收紧（1 项）"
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

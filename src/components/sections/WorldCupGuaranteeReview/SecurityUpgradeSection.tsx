import React from "react";
import { ReportSubmoduleHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface SecurityItem {
  subIndex: string;
  scenario: string;
  status: "已完成" | "开发中";
  risk: string;
  measure: string;
}

interface SecurityGroup {
  code: string;
  title: string;
  summary: string;
  items: SecurityItem[];
}

const securityGroups: SecurityGroup[] = [
  {
    code: "01",
    title: "信息分散多处",
    summary: "2 项已完成 · 1 项开发中",
    items: [
      {
        subIndex: "01-1",
        scenario: "敏感信息与普通业务混放",
        status: "已完成",
        risk: "风控等核心信息与普通业务混放，[[非相关岗位易直接查看]]。",
        measure: "推进[[敏感信息隔离]]（风控已隔离），明确区分查看范围。",
      },
      {
        subIndex: "01-2",
        scenario: "敏感信息分散在不同页面",
        status: "已完成",
        risk: "同类敏感信息散落在多个业务页面，入口分散且易漏管。",
        measure: "梳理并汇总全部展示页面，[[统一纳入敏感信息管控范围]]。",
      },
      {
        subIndex: "01-3",
        scenario: "财务等独立系统脱节",
        status: "开发中",
        risk: "独立系统分开维护、各自授权，标准不一且易漏管。",
        measure: "统一业务与财务中台的[[字段标准与授权规则]]，清理闲置授权。",
      },
    ],
  },
  {
    code: "02",
    title: "页面权限调整",
    summary: "已完成",
    items: [
      {
        subIndex: "02-1",
        scenario: "页面权限配置失当",
        status: "已完成",
        risk: "既有必要权限漏配影响效率，又残留多余查看权增加泄露风险。",
        measure: "完成页面[[权限调整]]（补缺失、收多余），保留专岗全程记日志。",
      },
    ],
  },
  {
    code: "03",
    title: "敏感信息半脱敏",
    summary: "已完成",
    items: [
      {
        subIndex: "03-1",
        scenario: "风控/手机/卡号/姓名半脱敏",
        status: "已完成",
        risk: "暴露前几位或后几位，结合其他线索仍可能拼凑还原身份。",
        measure: "收紧[[半脱敏展示]]，非授权场景停止局部位数回显。",
      },
    ],
  },
];

export const SecurityUpgradeSection: React.FC = () => {
  return (
    <div id="section-security-upgrade" className="report-module-stack">
      <ReportSubmoduleHeader
        title="表 4.2 · L1 信息管理三维治理对照"
        rightContent="01 信息分散（3 项）· 02 权限调整（1 项）· 03 半脱敏收紧（1 项）"
      />

      <div className="border-t border-t-[#141413] border-b border-b-[#141413] divide-y divide-[#d6d3cc] bg-[#fcfcfb] tabular-nums">
        {securityGroups.map((group) => (
          <div
            key={group.code}
            className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,1fr)] lg:divide-x divide-[#ebe8e1]"
          >
            {/* 左列：维度锚点与完成进度 */}
            <div className="py-4 lg:py-5 lg:pr-5 flex lg:flex-col items-baseline lg:items-start justify-between gap-1.5 border-b border-[#ebe8e1] lg:border-b-0">
              <div className="text-[15px] font-bold text-[#141413]">
                <span className="text-[#1a365d] mr-1.5">{group.code}</span>
                {group.title}
              </div>
              <div className="text-[12.5px] font-semibold text-[#52504c] whitespace-nowrap">
                {group.summary}
              </div>
            </div>

            {/* 右列：具体场景与治理对照 */}
            <div className="lg:pl-6 divide-y divide-[#eeebe4]">
              {group.items.map((item) => (
                <div
                  key={item.subIndex}
                  className="py-4 grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)_minmax(0,1fr)] gap-y-1.5 md:gap-x-5 items-baseline"
                >
                  <div className="flex items-baseline justify-between md:flex-col md:items-start gap-1">
                    <span className="text-[14px] font-semibold text-[#141413]">
                      {item.scenario}
                    </span>
                    <span
                      className={`text-[12px] font-semibold whitespace-nowrap ${
                        item.status === "已完成" ? "text-[#1a365d]" : "text-[#52504c]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#52504c] leading-[1.6]">
                    <span className="font-semibold text-[#66635e] md:hidden mr-1">问题：</span>
                    {highlightNumbers(item.risk)}
                  </p>
                  <p className="text-[13.5px] text-[#262523] leading-[1.6]">
                    <span className="font-semibold text-[#1a365d] md:hidden mr-1">措施：</span>
                    {highlightNumbers(item.measure)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

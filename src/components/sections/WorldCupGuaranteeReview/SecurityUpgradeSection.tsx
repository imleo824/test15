import React from "react";
import { ReportSubmoduleHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface SecurityMatrixRow {
  categoryKey: string;
  categoryTitle: string;
  name: string;
  status: string;
  statusTone: "ready" | "pending";
  risk: string;
  measure: string;
}

const securityMatrixRows: SecurityMatrixRow[] = [
  {
    categoryKey: "maintenance",
    categoryTitle: "01 敏感信息维护",
    name: "多模块分散维护",
    status: "可优化",
    statusTone: "ready",
    risk: "手机、银行、邮箱、姓名等[[散落旧页面]]，缺统一治理。",
    measure: "非必要一律关停，必需字段实施[[全掩码脱敏]]与代号替换。",
  },
  {
    categoryKey: "maintenance",
    categoryTitle: "01 敏感信息维护",
    name: "多子系统更新脱节",
    status: "可优化",
    statusTone: "ready",
    risk: "独立子系统版本不同步，脱敏与管控[[未同步生效]]。",
    measure: "全平台及独立子后台[[统一同步上线]]，消除版本盲区。",
  },
  {
    categoryKey: "ops",
    categoryTitle: "02 敏感异常操作",
    name: "报表批量导出",
    status: "可优化",
    statusTone: "ready",
    risk: "一键批量导出名单与流水，基础岗日常无需该权限。",
    measure: "按工种收权，保留导出须[[单独申请]]并写明场景。",
  },
  {
    categoryKey: "ops",
    categoryTitle: "02 敏感异常操作",
    name: "高频与批量查询",
    status: "可优化",
    statusTone: "ready",
    risk: "短时高频调阅、连续翻页或异常时段查敏无预警。",
    measure: "设调阅预警阈值，触发高频或跨时段即告警并[[中断会话]]。",
  },
  {
    categoryKey: "ops",
    categoryTitle: "02 敏感异常操作",
    name: "界面划选与复制",
    status: "待支持",
    statusTone: "pending",
    risk: "大面积划选与全选复制，绕过导出审计。",
    measure: "代码级[[禁用划选与全选]]，高频复制实时预警并全量审计。",
  },
  {
    categoryKey: "modify",
    categoryTitle: "03 敏感信息修改",
    name: "手机号 · 邮箱 · 提款账户",
    status: "待支持",
    statusTone: "pending",
    risk: "单人可直改，缺交叉核验与冷却保护。",
    measure: "取消单人直改，走工单[[双人复核]]并执行 [[【待补充】]] 小时提款冷却。",
  },
  {
    categoryKey: "modify",
    categoryTitle: "03 敏感信息修改",
    name: "姓名 · 黑白名单",
    status: "待支持",
    statusTone: "pending",
    risk: "单人可直接改实名或风控名单，缺乏留痕。",
    measure: "走线上[[双人复核审批]]（姓名联动实名接口核验），全程留痕。",
  },
  {
    categoryKey: "modify",
    categoryTitle: "03 敏感信息修改",
    name: "登录 / 资金密码",
    status: "待支持",
    statusTone: "pending",
    risk: "有权限人员可直接重置，存在单点作案隐患。",
    measure: "禁止人工重置，改走系统自动鉴权或审批，落实[[人工零接触]]。",
  },
];

const traceSteps = [
  {
    id: "01",
    title: "提取关联数据",
    gap: "缺防线：未禁划选复制",
    desc: "筛选高额会员后，在关联页把明文数据[[手动复制至 Excel]]筛选。",
  },
  {
    id: "02",
    title: "核对敏感信息",
    gap: "缺防线：跨模块明文透出",
    desc: "跨模块进入会员管理，批量补全[[姓名、手机、生日、地区、银行卡]]。",
  },
  {
    id: "03",
    title: "传输与清理",
    gap: "缺防线：私聊发图避查",
    desc: "将表格[[截图发给冒充内部人员的私人通讯号]]，随即删本地原件避查。",
  },
  {
    id: "04",
    title: "外部非法数据扩散",
    gap: "高危后果：资产外流",
    isFinal: true,
    desc: "外部团伙拿到基础资料后[[补全身份]]，定向挖角高价值用户。",
  },
];

export const SecurityUpgradeSection: React.FC = () => {
  const categorySpans: Record<string, number> = {
    maintenance: 2,
    ops: 3,
    modify: 3,
  };

  return (
    <div id="section-security-upgrade" className="report-subsection-stack">
      {/* 1. 敏感操作三大管控规范（结论与管控矩阵先行） */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="敏感操作三大管控规范"
          rightContent={<span className="tabular-nums">4 项可优化 · 4 项待支持（上线排期【待补充】）</span>}
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr>
                <th className="w-[17%]">管控大类</th>
                <th className="w-[17%] pl-3.5!">防护场景</th>
                <th className="w-[10%]">支持状态</th>
                <th className="w-[26%]">存在隐患</th>
                <th className="w-[30%]">升级管控规范</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {securityMatrixRows.map((row, idx) => {
                const isFirstInGroup =
                  idx === 0 || securityMatrixRows[idx - 1].categoryKey !== row.categoryKey;
                return (
                  <tr
                    key={row.name}
                    className={row.categoryKey === "ops" ? "bg-[#f3f1ec]/45" : ""}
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
                    <td className="align-top whitespace-nowrap">
                      <span
                        className={
                          row.statusTone === "pending"
                            ? "text-[#57534e] font-medium"
                            : "text-[#1b3b82] font-semibold"
                        }
                      >
                        {row.status}
                      </span>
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

      {/* 2. 实证案例还原（4 步升级链路图：为何必须限制导出与复制） */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="实证还原：敏感数据外泄 4 步路径"
          rightContent={<span>每一步均对应 L1 必堵技术盲区</span>}
        />

        <div className="bg-[#f3f1ec]/65 border-y border-[#e5e2da] px-5 sm:px-6 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 items-stretch">
            {traceSteps.map((step, idx) => (
              <div key={step.id} className="relative flex flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 text-xs font-bold tabular-nums shrink-0 ${
                        step.isFinal
                          ? "bg-[#9a3412] text-[#faf9f6]"
                          : "bg-[#141413] text-[#faf9f6]"
                      }`}
                    >
                      {step.id}
                    </span>
                    <div className="flex-1 h-[1.5px] bg-[#cfcbc2] hidden lg:block relative">
                      {idx < traceSteps.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute -right-1.5 -top-[9px] text-xs text-[#78716c]"
                        >
                          ▶
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className={`bg-[#faf9f6] border p-4 space-y-2 h-full ${
                      step.isFinal ? "border-[#9a3412]/50" : "border-[#e5e2da]"
                    }`}
                  >
                    <div className="font-bold text-[#141413] text-[15px]">
                      {step.title}
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        step.isFinal ? "text-[#9a3412]" : "text-[#1b3b82]"
                      }`}
                    >
                      {step.gap}
                    </div>
                    <p className="text-[13px] text-[#292524] leading-[1.68]">
                      {highlightNumbers(step.desc)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

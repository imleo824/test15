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
    risk: "手机、银行卡、邮箱、姓名[[散在旧页面]]，没有统一收口。",
    measure: "不用的页面直接关停，必需字段[[全部打码隐藏]]并用代号替代。",
  },
  {
    categoryKey: "maintenance",
    categoryTitle: "01 敏感信息维护",
    name: "多子系统更新脱节",
    status: "可优化",
    statusTone: "ready",
    risk: "独立子后台版本没跟上，主站打码后[[子系统还能看见明文]]。",
    measure: "所有主站与子后台[[同步更新上线]]，不留漏网页面。",
  },
  {
    categoryKey: "ops",
    categoryTitle: "02 敏感异常操作",
    name: "报表批量导出",
    status: "可优化",
    statusTone: "ready",
    risk: "能一键导出整批会员名单和流水，普通岗位日常根本用不到。",
    measure: "按岗位收掉导出权限，确需导出的必须[[逐次申请并写明用途]]。",
  },
  {
    categoryKey: "ops",
    categoryTitle: "02 敏感异常操作",
    name: "高频与批量查询",
    status: "可优化",
    statusTone: "ready",
    risk: "短时间连续查号、连续翻页或半夜查敏没有拦截。",
    measure: "设查询上限，触发高频或异常时段查号立刻告警并[[直接踢下线]]。",
  },
  {
    categoryKey: "ops",
    categoryTitle: "02 敏感异常操作",
    name: "界面划选与复制",
    status: "待支持",
    statusTone: "pending",
    risk: "人员直接框选页面文字复制导出，绕过报表导出监控。",
    measure: "页面上[[禁用框选与全选复制]]，高频复制动作实时告警并记入日志。",
  },
  {
    categoryKey: "modify",
    categoryTitle: "03 敏感信息修改",
    name: "手机号 · 邮箱 · 提款账户",
    status: "待支持",
    statusTone: "pending",
    risk: "单人点一下就能改，没有他人复核也没有提款保护期。",
    measure: "取消单人直改，改走工单[[双人复核]]并锁定 [[【待补充】]] 小时暂不放款。",
  },
  {
    categoryKey: "modify",
    categoryTitle: "03 敏感信息修改",
    name: "姓名 · 黑白名单",
    status: "待支持",
    statusTone: "pending",
    risk: "单人可直接改实名或风控黑白名单，事后难查谁改的。",
    measure: "全部走线上[[双人审批]]（改实名须校验实名接口），全程留痕。",
  },
  {
    categoryKey: "modify",
    categoryTitle: "03 敏感信息修改",
    name: "登录 / 资金密码",
    status: "待支持",
    statusTone: "pending",
    risk: "有权限的人可以直接帮客户重设密码，容易单人作案。",
    measure: "禁止人工重设密码，改由系统自动核验或走审批，做到[[不经人手]]。",
  },
];

const traceSteps = [
  {
    id: "01",
    title: "复制高客名单",
    gap: "漏洞：页面能直接复制",
    desc: "筛出高额会员后，在关联页面把明文账号[[直接复制到 Excel]]里。",
  },
  {
    id: "02",
    title: "拼齐个人资料",
    gap: "漏洞：跨页面看到明文",
    desc: "点进会员管理页，逐个补齐[[姓名、手机、生日、地区和银行卡]]。",
  },
  {
    id: "03",
    title: "私发截图并删档",
    gap: "漏洞：私聊发图避开监控",
    desc: "把整理好的表格[[截图发给外部人员的私人账号]]，随后删掉本地文件。",
  },
  {
    id: "04",
    title: "客户被外部定向挖走",
    gap: "后果：高价值客户流失",
    isFinal: true,
    desc: "外部团伙拿到资料后[[补全身份信息]]，专门联系高价值玩家拉去其他平台。",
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
        <p className="text-xs text-[#57534e] tabular-nums">
          注：待支持项上线排期【待补充】。
        </p>
      </div>

      {/* 2. 实证案例还原（4 步升级链路图：为何必须限制导出与复制） */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="实证还原：敏感数据外泄 4 步路径"
        />

        <div className="bg-[#f3f1ec]/65 border-y border-[#e5e2da] px-5 sm:px-6 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 items-stretch">
            {traceSteps.map((step, idx) => (
              <div key={step.id} className="flex flex-col gap-3">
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
                  className={`border-t-2 pt-3 space-y-1.5 flex-1 ${
                    step.isFinal ? "border-[#9a3412]" : "border-[#141413]"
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
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

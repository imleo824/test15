import React from "react";
import { ReportSubmoduleHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface SecurityMatrixRow {
  categoryKey: string;
  categoryTitle: string;
  categoryTag: string;
  name: string;
  status: string;
  statusTone: "blue" | "amber";
  risk: string;
  measure: string;
}

const securityMatrixRows: SecurityMatrixRow[] = [
  {
    categoryKey: "maintenance",
    categoryTitle: "01 敏感信息维护",
    categoryTag: "防散落遗漏",
    name: "多模块分散维护",
    status: "可优化",
    statusTone: "blue",
    risk: "手机、银行、邮箱、姓名、微信、支付宝等[[敏感字段散落在历史旧页面]]，缺乏统一收口。",
    measure: "清理散落展示入口，非必要一律关闭；必须展示的实施[[全掩码脱敏]]与内部代号替换。",
  },
  {
    categoryKey: "maintenance",
    categoryTitle: "01 敏感信息维护",
    categoryTag: "防散落遗漏",
    name: "多子系统更新脱节",
    status: "可优化",
    statusTone: "blue",
    risk: "多个独立子系统版本不同步，导致脱敏与访问控制[[未同步生效]]，遗留安全盲区。",
    measure: "脱敏与权限改造覆盖全平台及独立子后台，执行[[全平台统一上线]]，消除版本差异。",
  },
  {
    categoryKey: "ops",
    categoryTitle: "02 敏感异常操作",
    categoryTag: "按工种控制",
    name: "报表批量导出",
    status: "可优化",
    statusTone: "blue",
    risk: "一键大批量导出客户名单与流水，多数基础工种日常无需导出权限。",
    measure: "按工种全量梳理现有权限，需保留导出须[[重新单独申请]]并说明业务场景。",
  },
  {
    categoryKey: "ops",
    categoryTitle: "02 敏感异常操作",
    categoryTag: "按工种控制",
    name: "高频与批量查询",
    status: "可优化",
    statusTone: "blue",
    risk: "短时间高频调阅、连续批量翻页或异常时段查询提取敏感数据，缺乏预警。",
    measure: "设定异常调阅预警规则，触发高频或跨时段调阅立即告警并执行[[会话中断]]。",
  },
  {
    categoryKey: "ops",
    categoryTitle: "02 敏感异常操作",
    categoryTag: "按工种控制",
    name: "界面划选与复制",
    status: "待支持",
    statusTone: "amber",
    risk: "大面积划选与全选快捷键批量复制数据，规避导出审计。",
    measure: "代码级[[禁用批量划选与右键全选]]，对高频连续复制实施预警与全程审计。",
  },
  {
    categoryKey: "modify",
    categoryTitle: "03 敏感信息修改",
    categoryTag: "防单人作案",
    name: "手机号 · 邮箱 · 提款账户",
    status: "待支持",
    statusTone: "amber",
    risk: "有权限的单人即可直接修改，缺乏双人交叉核验与冷却保护。",
    measure: "取消单人直改，提交线上工单走[[双人复核审批]]，生效后执行 xx 小时提款冷却。",
  },
  {
    categoryKey: "modify",
    categoryTitle: "03 敏感信息修改",
    categoryTag: "防单人作案",
    name: "姓名 · 黑白名单",
    status: "待支持",
    statusTone: "amber",
    risk: "单人可直接修改核心实名或风控名单状态，缺乏多人审批留痕。",
    measure: "提交线上审批流走[[双人复核审批]]（姓名结合实名接口核验），全程留痕可查。",
  },
  {
    categoryKey: "modify",
    categoryTitle: "03 敏感信息修改",
    categoryTag: "防单人作案",
    name: "登录 / 资金密码",
    status: "待支持",
    statusTone: "amber",
    risk: "有权限人员可直接协助重置，存在内部单点违规隐患。",
    measure: "禁止人工单人重置，走系统自动鉴权或线上审批流，落实[[人工零接触]]。",
  },
];

const traceSteps = [
  {
    id: "01",
    title: "提取关联数据",
    desc: "投注管理筛选高额会员后，在关联关系查询页面将明文显示的数据[[手动复制并粘贴至 Excel 表格]]进行筛选。",
  },
  {
    id: "02",
    title: "核对敏感信息",
    desc: "逐个跨模块至会员管理页面，批量调阅并补全[[用户姓名、手机号、出生日期、所在地、银行卡号]]等核心隐私信息。",
  },
  {
    id: "03",
    title: "传输与清理",
    desc: "将表格数据[[截图发送至冒充公司人员的私人即时通讯账号]]，随后删除本地原始数据，企图规避稽查留痕。",
  },
  {
    id: "04",
    title: "外部非法数据扩散",
    desc: "外部非法团伙获取基础资料后，[[进一步补全用户身份信息]]，对用户实施定向定位与拉拢，损害平台安全。",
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
      {/* 1. 稽查案例还原（4 步横向时序还原） */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader title="稽查案例还原（数据如何泄露）" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5 pt-1">
          {traceSteps.map((step, idx) => (
            <div
              key={step.id}
              className={`pt-3 border-t space-y-1.5 ${
                idx === traceSteps.length - 1 ? "border-t-[#1b3b82]" : "border-t-[#cfcbc2]"
              }`}
            >
              <div className="font-semibold text-[#141413] text-base tabular-nums">
                <span className="text-[#1b3b82] mr-1.5">{step.id}</span>
                {step.title}
              </div>
              <p className="text-sm text-[#292524] leading-relaxed">
                {highlightNumbers(step.desc)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. 敏感操作三大管控规范 */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader title="敏感操作三大管控规范" />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr>
                <th className="py-3 px-3.5 w-[17%]">管控大类</th>
                <th className="py-3 px-3.5 w-[17%]">防护场景</th>
                <th className="py-3 px-3.5 w-[10%] text-center">支持状态</th>
                <th className="py-3 px-3.5 w-[26%]">存在隐患</th>
                <th className="py-3 px-3.5 w-[30%]">升级管控规范</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2da] text-sm sm:text-base">
              {securityMatrixRows.map((row, idx) => {
                const isFirstInGroup =
                  idx === 0 || securityMatrixRows[idx - 1].categoryKey !== row.categoryKey;
                return (
                  <tr key={row.name}>
                    {isFirstInGroup && (
                      <td
                        rowSpan={categorySpans[row.categoryKey]}
                        className="py-3.5 px-3.5 align-middle border-r border-[#e5e2da] font-semibold text-[#141413]"
                      >
                        {row.categoryTitle}
                      </td>
                    )}
                    <td className="py-3.5 px-3.5 font-semibold text-[#141413] align-top">
                      {row.name}
                    </td>
                    <td className="py-3.5 px-3.5 text-center align-top whitespace-nowrap">
                      <span
                        className={`text-sm sm:text-base ${
                          row.statusTone === "amber"
                            ? "text-[#57534e] font-medium"
                            : "text-[#1b3b82] font-semibold"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-3.5 text-[#57534e] leading-relaxed align-top">
                      {highlightNumbers(row.risk)}
                    </td>
                    <td className="py-3.5 px-3.5 text-[#292524] leading-relaxed align-top">
                      {highlightNumbers(row.measure)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

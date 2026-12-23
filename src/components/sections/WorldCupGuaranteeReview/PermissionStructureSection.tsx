import React from "react";
import { EyeOff, Lock, XCircle } from "lucide-react";
import { ReportSubsectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface PermissionItem {
  id: number;
  name: string;
  status: string;
  statusTone: "supported" | "pilot" | "pending";
  applicableScope: string;
  rule: string;
}

const permissionItems: PermissionItem[] = [
  {
    id: 1,
    name: "长期权限",
    status: "已支持",
    statusTone: "supported",
    applicableScope: "核心专岗日常工作（风控）",
    rule: "仅向少数专岗开放；每次查看与操作 [[100% 记日志并纳入日巡告警]]。",
  },
  {
    id: 2,
    name: "绑定关系权限",
    status: "试点已上线（WH）",
    statusTone: "pilot",
    applicableScope: "维护部（WH）及特定沟通岗",
    rule: "配置鉴权标签并启用后[[仅可查绑定玩家]]，非绑定会员系统直接拦截不予调阅。",
  },
  {
    id: 3,
    name: "凭单查询",
    status: "待支持（27 Q1）",
    statusTone: "pending",
    applicableScope: "一线客服、常规审核、经办",
    rule: "平时无敏感查看权；仅在受理具体工单时开放关联资料，[[审完即收回]]。",
  },
];

interface MockAuthRow {
  account: string;
  role: string;
  tags: string;
  enabled: boolean;
  highlight?: boolean;
}

const MOCK_AUTH_ROWS: MockAuthRow[] = [
  { account: "wh_01", role: "维护专员", tags: "WH1011", enabled: true, highlight: true },
  { account: "wh_02", role: "维护专员", tags: "WH3075", enabled: true },
  { account: "wh_03", role: "维护组长", tags: "WH1011、WH3075", enabled: true },
  { account: "risk_01", role: "风控组长", tags: "WH1011", enabled: false },
  { account: "risk_02", role: "风控专员", tags: "—", enabled: false },
];

const STATUS_TONE_CLASS: Record<PermissionItem["statusTone"], string> = {
  supported: "text-[#1b3b82]",
  pilot: "text-[#0f766e]",
  pending: "text-[#9a3412]",
};

export const PermissionStructureSection: React.FC = () => {
  return (
    <div id="section-permission-structure" className="report-module-stack">
      {/* 权限收窄递进带：从全站核心专岗逐步收窄至单张工单 */}
      <div className="bg-[#efece4] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1 border-b border-[#d9d2c5]">
          <span className="text-[15.5px] font-bold text-[#141413]">
            三档权限范围递进收窄
          </span>
          <span className="text-[13.5px] text-[#423e3a]">
            长期权限（全站） → 绑定关系（归属玩家） → 凭单查询（单笔工单）
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] gap-4 md:gap-3 items-stretch">
          {permissionItems.map((item, idx) => {
            const scopeBarClass =
              idx === 0
                ? "w-full bg-[#1b3b82]"
                : idx === 1
                  ? "w-3/5 bg-[#0f766e]"
                  : "w-1/4 bg-[#9a3412]";
            const scopeLabel =
              idx === 0
                ? "范围：全站（少数专岗）"
                : idx === 1
                  ? "范围：仅绑定玩家"
                  : "范围：仅单张工单";
            const topAccentClass =
              idx === 0
                ? "border-t-2 border-t-[#1b3b82]"
                : idx === 1
                  ? "border-t-2 border-t-[#0f766e]"
                  : "border-t-2 border-t-[#9a3412]";
            return (
              <React.Fragment key={item.id}>
                <div
                  className={`bg-[#faf9f6] ${topAccentClass} p-4 sm:p-5 flex flex-col justify-between gap-3`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="text-[16px] font-bold text-[#141413] tabular-nums">
                        <span className="text-[#4f4a45] font-semibold text-[13.5px] mr-1.5">0{item.id}</span>
                        {item.name}
                      </div>
                      <span className={`text-[13px] font-semibold shrink-0 ${STATUS_TONE_CLASS[item.statusTone]}`}>
                        {item.status}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="h-1.5 w-full bg-[#e5dfd4]">
                        <div className={`h-full ${scopeBarClass}`} />
                      </div>
                      <div className="text-[12.5px] font-medium text-[#423e3a]">
                        {scopeLabel}
                      </div>
                    </div>

                    <div className="text-[13.5px] font-semibold text-[#423e3a]">
                      适用范围：{item.applicableScope}
                    </div>
                  </div>

                  <p className="text-[14.5px] text-[#292524] leading-[1.68] pt-2 border-t border-[#e5dfd4]">
                    {highlightNumbers(item.rule)}
                  </p>
                </div>

                {idx < permissionItems.length - 1 && (
                  <div
                    className="hidden md:flex items-center justify-center text-[#6e675e] font-bold text-[16px] select-none px-0.5"
                    aria-hidden="true"
                  >
                    →
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* 首个试点示意图：维护部门用户维度鉴权（WH） */}
      <div id="section-4.1-pilot" className="scroll-mt-18 space-y-3.5">
        <ReportSubsectionHeader
          title="试点示意 · 维护部门（WH）绑定关系鉴权"
          rightContent="打标绑定 + 查询拦截"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 tabular-nums">
          {/* 左：用户维度鉴权配置示意 */}
          <div className="bg-[#efece4] p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[16px] font-bold text-[#141413]">
                01 用户维度鉴权配置
              </span>
              <span className="text-[13.5px] text-[#423e3a]">绑标签 + 启用状态生效</span>
            </div>

            <div className="bg-[#faf9f6] overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-[#f3f0e8] border-b border-[#d9d2c5] text-[#423e3a]">
                    <th className="py-2.5 px-3 font-semibold">账号</th>
                    <th className="py-2.5 px-3 font-semibold">角色</th>
                    <th className="py-2.5 px-3 font-semibold">鉴权标签</th>
                    <th className="py-2.5 px-3 font-semibold text-right">鉴权状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5dfd4]">
                  {MOCK_AUTH_ROWS.map((row) => (
                    <tr
                      key={row.account}
                      className="bg-[#faf9f6]"
                    >
                      <td className="py-2.5 px-3 text-[#141413] font-medium">
                        {row.account}
                      </td>
                      <td className="py-2.5 px-3 text-[#423e3a]">{row.role}</td>
                      <td className="py-2.5 px-3">
                        {row.tags === "—" ? (
                          <span className="text-[#4f4a45]">—</span>
                        ) : (
                          <span className="font-semibold text-[#1b3b82]">
                            {row.tags}
                          </span>
                        )}
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-bold ${
                          row.enabled ? "text-[#0f766e]" : "text-[#9a3412]"
                        }`}
                      >
                        {row.enabled ? "是" : "否"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 右：会员列表查询校验示意 */}
          <div className="bg-[#efece4] p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[16px] font-bold text-[#141413]">
                02 会员列表查询校验
              </span>
              <span className="text-[13.5px] text-[#9a3412]">查非绑定会员直接拦截</span>
            </div>

            <div className="bg-[#faf9f6] flex flex-col flex-1">
              <div className="px-3.5 py-2.5 border-b border-[#d9d2c5] bg-[#f3f0e8] flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
                <span className="text-[#141413]">
                  当前账号：<strong>wh_01</strong>（WH1011）
                </span>
                <span className="text-[#423e3a]">
                  查询：player_02（无 WH1011）
                </span>
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                <div className="border-b border-[#d9d2c5] pb-2.5 flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-[#9a3412] shrink-0" />
                  <div className="text-[14.5px] font-bold text-[#9a3412]">
                    无权限查询该会员
                    <span className="font-normal text-[#423e3a] ml-2 text-[13.5px]">
                      （未绑定 WH1011 标签，直接阻断）
                    </span>
                  </div>
                </div>

                <div className="bg-[#faf9f6] border border-[#d9d2c5] overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[13.5px]">
                    <thead>
                      <tr className="bg-[#f3f0e8] border-b border-[#d9d2c5] text-[#423e3a]">
                        <th className="py-2 px-3 font-semibold">会员账号</th>
                        <th className="py-2 px-3 font-semibold">
                          <span className="inline-flex items-center gap-1">
                            账户信息
                            <EyeOff className="w-3.5 h-3.5 text-[#4f4a45]" />
                          </span>
                        </th>
                        <th className="py-2 px-3 font-semibold">绑定标签</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan={3} className="py-3.5 px-3 text-center text-[#4f4a45]">
                          <span className="inline-flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5 text-[#9a3412]" />
                            <span>无数据返回</span>
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

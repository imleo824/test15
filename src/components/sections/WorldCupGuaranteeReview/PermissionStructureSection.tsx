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
    applicableScope: "核心专岗日常工作（如风控）",
    rule: "仅向少数专岗开放；每次查看与操作 [[100% 记日志并纳入日巡告警]]。",
  },
  {
    id: 2,
    name: "绑定关系权限",
    status: "首个试点已跑通（维护部）",
    statusTone: "pilot",
    applicableScope: "维护部门（WH）及特定客户沟通角色",
    rule: "按账号配置鉴权标签（如 WH1011、WH3075）并启用后，[[仅可查询自己绑定维护的玩家]]，无对应标签会员直接拦截不可查。",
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
      <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da]">
        {permissionItems.map((item) => (
          <div key={item.id} className="p-4 sm:p-5 flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#e5e2da]">
              <div className="text-[15.5px] font-bold text-[#141413] tabular-nums">
                <span className="text-[#635e59] font-semibold text-xs mr-1.5">0{item.id}</span>
                {item.name}
              </div>
              <span className={`text-xs font-semibold shrink-0 ${STATUS_TONE_CLASS[item.statusTone]}`}>
                {item.status}
              </span>
            </div>

            <div className="text-xs font-semibold text-[#57534e]">
              适用范围：{item.applicableScope}
            </div>

            <p className="text-[13.5px] text-[#292524] leading-[1.66]">
              {highlightNumbers(item.rule)}
            </p>
          </div>
        ))}
      </div>

      {/* 首个试点示意图：维护部门用维鉴权（WH） */}
      <div id="section-3.1-pilot" className="scroll-mt-16 space-y-3">
        <ReportSubsectionHeader
          title="试点示意 · 维护部门（WH）绑定关系鉴权"
          rightContent="打标绑定 + 查询拦截闭环"
        />

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6] grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#e5e2da] tabular-nums">
          {/* 左：用维鉴权配置示意 */}
          <div className="p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[13.5px] font-bold text-[#141413]">
                01 用维鉴权配置
              </span>
              <span className="text-xs text-[#57534e]">绑标签 + 启用状态生效</span>
            </div>

            <div className="border border-[#cfcbc2] bg-white overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-[#f3f1ec] border-b border-[#dcd8ce] text-[#57534e]">
                    <th className="py-2 px-3 font-semibold">账号</th>
                    <th className="py-2 px-3 font-semibold">角色</th>
                    <th className="py-2 px-3 font-semibold">鉴权标签</th>
                    <th className="py-2 px-3 font-semibold text-right">鉴权状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e2da]">
                  {MOCK_AUTH_ROWS.map((row) => (
                    <tr
                      key={row.account}
                      className={row.highlight ? "bg-[#0f766e]/[0.06]" : "bg-white"}
                    >
                      <td className="py-2 px-3 font-mono text-[#141413] font-medium">
                        {row.account}
                      </td>
                      <td className="py-2 px-3 text-[#57534e]">{row.role}</td>
                      <td className="py-2 px-3">
                        {row.tags === "—" ? (
                          <span className="text-[#a8a29e]">—</span>
                        ) : (
                          <span className="font-mono font-semibold text-[#1b3b82]">
                            {row.tags}
                          </span>
                        )}
                      </td>
                      <td
                        className={`py-2 px-3 text-right font-bold ${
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
          <div className="p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[13.5px] font-bold text-[#141413]">
                02 会员列表查询校验
              </span>
              <span className="text-xs text-[#9a3412]">查非绑定会员直接拦截</span>
            </div>

            <div className="border border-[#cfcbc2] bg-white flex flex-col flex-1">
              <div className="px-3 py-2 border-b border-[#e5e2da] bg-[#f3f1ec] flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                <span className="font-mono text-[#141413]">
                  当前账号：<strong>wh_01</strong> (WH1011)
                </span>
                <span className="font-mono text-[#57534e]">
                  查询：player_02（无 WH1011）
                </span>
              </div>

              <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                <div className="border border-[#9a3412]/50 bg-[#9a3412]/[0.04] px-3 py-2.5 flex items-center gap-2.5">
                  <XCircle className="w-4 h-4 text-[#9a3412] shrink-0" />
                  <div className="text-[12.5px] font-bold text-[#9a3412]">
                    无权限查询该会员
                    <span className="font-normal text-[#57534e] ml-2 text-[11.5px]">
                      （未绑定 WH1011 标签，直接阻断）
                    </span>
                  </div>
                </div>

                <div className="border border-[#e5e2da] overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[11.5px]">
                    <thead>
                      <tr className="bg-[#faf9f6] border-b border-[#dcd8ce] text-[#57534e]">
                        <th className="py-1.5 px-2.5 font-semibold">会员账号</th>
                        <th className="py-1.5 px-2.5 font-semibold">
                          <span className="inline-flex items-center gap-1">
                            账户信息
                            <EyeOff className="w-3 h-3 text-[#635e59]" />
                          </span>
                        </th>
                        <th className="py-1.5 px-2.5 font-semibold">绑定标签</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan={3} className="py-3 px-2.5 text-center text-[#635e59]">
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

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
    rule: "仅向少数专岗开放；每次查看与操作 [[100% 记日志]] 并纳入日巡。",
  },
  {
    id: 2,
    name: "绑定关系权限",
    status: "试点已上线（WH）",
    statusTone: "pilot",
    applicableScope: "维护部（WH）及特定沟通岗",
    rule: "配置标签并启用后[[仅查绑定玩家]]，非绑定会员系统直接拦截。",
  },
  {
    id: 3,
    name: "凭单查询",
    status: "待支持（27 Q1）",
    statusTone: "pending",
    applicableScope: "一线客服、常规审核、经办",
    rule: "平时无查看权；仅受理具体工单时临时开放，[[完结即收回]]。",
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
  supported: "text-[#1a365d]",
  pilot: "text-[#1a365d]",
  pending: "text-[#52504c]",
};

export const PermissionStructureSection: React.FC = () => {
  return (
    <div id="section-permission-structure" className="report-module-stack">
      {/* 权限收窄递进带：独立模块标题 + 三档递进细线分栏 */}
      <div className="space-y-3.5">
        <ReportSubsectionHeader
          title="三档权限范围递进收窄"
          rightContent="长期权限（全站） → 绑定关系（归属玩家） → 凭单查询（单笔工单）"
        />

        <div className="border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
          {permissionItems.map((item, idx) => {
            const scopeBarClass =
              idx === 0
                ? "w-full bg-[#1a365d]"
                : idx === 1
                  ? "w-3/5 bg-[#1a365d]"
                  : "w-1/4 bg-[#52504c]";
            const scopeLabel =
              idx === 0
                ? "范围：全站（少数专岗）"
                : idx === 1
                  ? "范围：仅绑定玩家"
                  : "范围：仅单张工单";
            return (
              <div
                key={item.id}
                className="py-4 sm:py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="text-[16px] font-bold text-[#141413] tabular-nums">
                      <span className="text-[#52504c] font-semibold text-[13.5px] mr-1.5">0{item.id}</span>
                      {item.name}
                    </div>
                    <span className={`text-[13px] font-semibold shrink-0 ${STATUS_TONE_CLASS[item.statusTone]}`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="h-1.5 w-full bg-[#eeebe4]">
                      <div className={`h-full ${scopeBarClass}`} />
                    </div>
                    <div className="text-[12.5px] font-medium text-[#52504c]">
                      {scopeLabel}
                    </div>
                  </div>

                  <div className="text-[13.5px] font-semibold text-[#52504c]">
                    适用范围：{item.applicableScope}
                  </div>
                </div>

                <p className="text-[14.5px] text-[#262523] leading-[1.68] pt-2.5 border-t border-[#f0ede6]">
                  {highlightNumbers(item.rule)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 首个试点示意图：维护部门用户维度鉴权（WH）——核心突破专项说明 + 双账本对照 */}
      <div id="section-4.1-pilot" className="scroll-mt-18 space-y-4">
        <ReportSubsectionHeader
          title="试点示意 · 维护部门（WH）绑定关系鉴权"
          rightContent="核心突破 · 从「控模块」跨入「控对象（能查谁）」"
        />

        {/* 核心突破说明带：解释为何绑定关系鉴权是从 0 到 1 的架构突破 */}
        <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start tabular-nums">
          <div className="lg:col-span-4 lg:pr-6 lg:border-r lg:border-[#ebe8e1] space-y-2">
            <div className="text-[12.5px] font-bold text-[#1a365d] tracking-wide">
              核心突破 · 数据行级鉴权闭环
            </div>
            <div className="text-[18px] sm:text-[19.5px] font-bold text-[#141413] leading-snug">
              补齐「能查谁」的归属校验
            </div>
            <p className="text-[13.5px] text-[#52504c] leading-[1.68]">
              {highlightNumbers(
                "以往权限仅能控制功能菜单与字段可见性；WH 试点首次在后台查询链路引入[[账号标签 ↔ 会员归属标签]]强制比对，实现从「控功能」向「控对象」的底层跃迁。"
              )}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#ebe8e1]">
            <div className="pt-3 sm:pt-0 first:pt-0 sm:pr-4 space-y-1.5">
              <div className="text-[13px] font-bold text-[#141413]">
                <span className="text-[#1a365d] mr-1.5">01</span>范式切换
              </div>
              <p className="text-[13.5px] text-[#262523] leading-[1.64]">
                旧模式开通列表即查全站；新模式在模块权限之上叠加<strong className="font-semibold text-[#141413]">归属标签鉴权</strong>，未绑定一律拒查。
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-4 space-y-1.5">
              <div className="text-[13px] font-bold text-[#141413]">
                <span className="text-[#1a365d] mr-1.5">02</span>实时阻断机制
              </div>
              <p className="text-[13.5px] text-[#262523] leading-[1.64]">
                账号启用鉴权后（如 <span className="font-semibold text-[#1a365d]">WH1011</span>），查询非绑定会员直接<strong className="font-semibold text-[#141413]">阻断并置空返回</strong>，不暴露任何字段。
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:pl-4 space-y-1.5">
              <div className="text-[13px] font-bold text-[#141413]">
                <span className="text-[#1a365d] mr-1.5">03</span>全站复用底座
              </div>
              <p className="text-[13.5px] text-[#262523] leading-[1.64]">
                跑通「打标绑定 + 实时拦截」能力后，27 Q1 可平滑复用至<strong className="font-semibold text-[#141413]">全部沟通岗与凭单查询</strong>，无需逐页重改。
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#ebe8e1] tabular-nums">
          {/* 左：用户维度鉴权配置示意 */}
          <div className="py-4 sm:py-2 lg:pr-8 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[15.5px] font-bold text-[#141413]">
                01 用户维度鉴权配置
              </span>
              <span className="text-[13px] text-[#52504c]">绑标签 + 启用状态生效</span>
            </div>

            <div className="border-t border-[#141413] border-b border-[#141413] overflow-x-auto flex-1 flex flex-col justify-between">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-transparent border-b border-[#141413] text-[#52504c]">
                    <th className="py-2.5 pl-0 pr-3 font-semibold">账号</th>
                    <th className="py-2.5 px-3 font-semibold">角色</th>
                    <th className="py-2.5 px-3 font-semibold">鉴权标签</th>
                    <th className="py-2.5 pl-3 pr-0 font-semibold text-right">鉴权状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eeebe4]">
                  {MOCK_AUTH_ROWS.map((row) => (
                    <tr key={row.account}>
                      <td className="py-2.5 pl-0 pr-3 text-[#141413] font-medium">
                        {row.account}
                      </td>
                      <td className="py-2.5 px-3 text-[#52504c]">{row.role}</td>
                      <td className="py-2.5 px-3">
                        {row.tags === "—" ? (
                          <span className="text-[#52504c]">—</span>
                        ) : (
                          <span className="font-semibold text-[#1a365d]">
                            {row.tags}
                          </span>
                        )}
                      </td>
                      <td
                        className={`py-2.5 pl-3 pr-0 text-right font-bold ${
                          row.enabled ? "text-[#1a365d]" : "text-[#52504c]"
                        }`}
                      >
                        {row.enabled ? "是" : "否"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="py-2.5 border-t border-[#ebe8e1] text-[12.5px] text-[#52504c] leading-[1.6]">
                配置规则：启用状态为「是」的维护账号仅可查询所绑标签对应会员（如 wh_03 可查两组）；风控专岗账号（否）走 01 长期权限并全量记日志。
              </p>
            </div>
          </div>

          {/* 右：会员列表查询校验示意 */}
          <div className="py-4 sm:py-2 lg:pl-8 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[15.5px] font-bold text-[#141413]">
                02 会员列表查询校验
              </span>
              <span className="text-[13px] font-semibold text-[#1a365d]">命中放行 · 越权即拦</span>
            </div>

            <div className="border-t border-[#141413] border-b border-[#141413] flex flex-col flex-1 justify-between">
              <div>
                <div className="py-2.5 border-b border-[#ebe8e1] bg-transparent flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
                  <span className="text-[#141413]">
                    当前操作账号：<strong className="text-[#1a365d]">wh_01</strong>（绑定标签：WH1011 · 已启用）
                  </span>
                  <span className="text-[#52504c]">
                    同一列表模块执行查询
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[13.5px]">
                    <thead>
                      <tr className="border-b border-[#141413] text-[#52504c]">
                        <th className="py-2.5 pl-0 pr-3 font-semibold">查询目标</th>
                        <th className="py-2.5 px-3 font-semibold">目标标签</th>
                        <th className="py-2.5 px-3 font-semibold">
                          <span className="inline-flex items-center gap-1">
                            返回结果
                            <EyeOff className="w-3.5 h-3.5 text-[#52504c]" />
                          </span>
                        </th>
                        <th className="py-2.5 pl-3 pr-0 font-semibold text-right">鉴权判定</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eeebe4]">
                      <tr>
                        <td className="py-3 pl-0 pr-3 font-medium text-[#141413]">player_01</td>
                        <td className="py-3 px-3 font-semibold text-[#1a365d]">WH1011</td>
                        <td className="py-3 px-3 text-[#262523]">正常展示受控字段</td>
                        <td className="py-3 pl-3 pr-0 text-right font-semibold text-[#1a365d] whitespace-nowrap">
                          标签匹配 · 放行
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 pl-0 pr-3 font-medium text-[#141413]">player_02</td>
                        <td className="py-3 px-3 text-[#52504c]">WH3075（非 WH1011）</td>
                        <td className="py-3 px-3 text-[#52504c]">
                          <span className="inline-flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5 text-[#52504c]" />
                            <span>无数据返回</span>
                          </span>
                        </td>
                        <td className="py-3 pl-3 pr-0 text-right font-bold text-[#141413] whitespace-nowrap">
                          <span className="inline-flex items-center justify-end gap-1">
                            <XCircle className="w-3.5 h-3.5 text-[#141413]" />
                            <span>未绑定 · 拦截</span>
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="py-2.5 border-t border-[#ebe8e1] text-[12.5px] text-[#52504c] leading-[1.6]">
                阻断效果：系统提示「无权限查询该会员」并清空列表回显，彻底杜绝同一页面内的跨客户越权查询。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

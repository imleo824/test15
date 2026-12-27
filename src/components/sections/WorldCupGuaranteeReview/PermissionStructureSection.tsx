import React, { useState } from "react";
import { Lock, Search } from "lucide-react";
import { ReportSubsectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface PermissionItem {
  id: number;
  name: string;
  status: string;
  statusTone: "supported" | "pilot" | "pending";
  rule: string;
}

const permissionItems: PermissionItem[] = [
  {
    id: 1,
    name: "绑定关系权限",
    status: "维护试点已上线",
    statusTone: "pilot",
    rule: "配置标签并启用后[[仅查绑定玩家]]，[[非绑定会员系统直接拦截]]。",
  },
  {
    id: 2,
    name: "凭单查询",
    status: "待工单全面运行后支持",
    statusTone: "pending",
    rule: "[[平时无查看权]]；仅受理具体工单时临时开放，[[完结即收回]]。",
  },
];

interface ConfigExampleRow {
  account: string;
  role: string;
  tag: string;
  enabled: boolean;
  note: string;
}

const CONFIG_EXAMPLE_ROWS: ConfigExampleRow[] = [
  { account: "wh_01", role: "维护专员", tag: "WH1011", enabled: true, note: "仅查本组" },
  { account: "wh_03", role: "维护组长", tag: "WH1011、WH3075", enabled: true, note: "可查两组" },
  { account: "risk_01", role: "风控专岗", tag: "不限", enabled: false, note: "留痕全查" },
];

const BACKEND_MOCK_ROWS = [
  { member: "player_02", tag: "WH3075", name: "张*明", phone: "138****9021", status: "正常" },
  { member: "player_05", tag: "WH3075", name: "李*华", phone: "139****4418", status: "正常" },
  { member: "player_09", tag: "WH2080", name: "王*强", phone: "136****7720", status: "锁定" },
  { member: "player_14", tag: "WH1011", name: "陈*宇", phone: "137****6109", status: "正常" },
  { member: "player_19", tag: "WH3075", name: "周*琳", phone: "135****8834", status: "正常" },
];

interface DeptAssessmentRow {
  roleGroup: string;
  scope: string;
  linkKey: string;
  mode: string;
  status: string;
}

const DEPT_ASSESSMENT_ROWS: DeptAssessmentRow[] = [
  {
    roleGroup: "客服角色",
    scope: "如客服 001 接到玩家 A 的工单，只能查玩家 A，其他玩家查不了",
    linkKey: "工单 ↔ 玩家账号（临时开权，完结收回）",
    mode: "凭单查询",
    status: "待工单全面运行后",
  },
  {
    roleGroup: "其他角色",
    scope: "如账号 001 只负责 V0–V3 玩家，就只能查这个等级玩家，其他查不了",
    linkKey: "账号范围 ↔ VIP 等级（具体规则待业务确认）",
    mode: "绑定关系",
    status: "待梳理评估",
  },
];

const STATUS_TONE_CLASS: Record<PermissionItem["statusTone"], string> = {
  supported: "text-[#1a365d]",
  pilot: "text-[#1a365d]",
  pending: "text-[#52504c]",
};

export const PermissionStructureSection: React.FC = () => {
  const [queryMode, setQueryMode] = useState<"blocked" | "allowed">("blocked");
  const isBlocked = queryMode === "blocked";

  return (
    <div id="section-permission-structure" className="report-module-stack">
      {/* 权限模式升级带：独立模块标题 + 两档递进收窄细线分栏 */}
      <div className="space-y-3.5">
        <ReportSubsectionHeader
          title="权限模式升级（从「控信息模块」增加源头「控能查谁」）"
        />

        <div className="border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
          {permissionItems.map((item, idx) => {
            const scopeBarClass =
              idx === 0 ? "w-3/5 bg-[#1a365d]" : "w-1/4 bg-[#52504c]";
            const scopeLabel =
              idx === 0 ? "范围：仅绑定归属玩家" : "范围：仅单张工单期间";
            return (
              <div
                key={item.id}
                className="py-4 sm:py-5 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-3.5"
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

                </div>

                <p className="text-[14.5px] text-[#262523] leading-[1.68] pt-1">
                  {highlightNumbers(item.rule)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 首个试点示意图：以「虚化后台 + 暂无权限弹窗」为核心，引出简洁的绑定与生效说明 */}
      <div id="section-4.1-pilot" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="试点示意 · 维护部门绑定关系鉴权"
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium tabular-nums">
            {highlightNumbers(
              "优先选取维护部门试点：过往稽查记录中维护岗违规人员占比达【待补充】；先解决维护部门的信息安全问题，即相当于解决了 [[90% 以上]]的问题。"
            )}
          </p>
        </div>

        <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] py-7 grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_auto_minmax(0,0.9fr)] gap-y-5 lg:gap-y-0 items-center tabular-nums">
          {/* 左：核心视觉 — 模拟后台会员列表 + 虚化背景 + 居中「暂无权限」弹窗 */}
          <div className="min-w-0">
            <div className="border border-[#d6d3cc] bg-[#fcfcfb] overflow-hidden">
              {/* 简化后台顶栏 */}
              <div className="px-4 py-2.5 border-b border-[#ebe8e1] bg-[#f5f3ef] flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                <div className="flex items-center gap-2 text-[#52504c]">
                  <span className="font-semibold text-[#141413]">会员列表</span>
                  <span className="text-[#d6d3cc]">|</span>
                  <span>
                    当前账号 <strong className="text-[#1a365d]">wh_01</strong>（WH1011）
                  </span>
                </div>

                <div className="flex items-center gap-3 text-[12px]">
                  <button
                    type="button"
                    onClick={() => setQueryMode("blocked")}
                    className={`cursor-pointer transition-colors pb-0.5 border-b ${
                      isBlocked
                        ? "border-[#141413] font-semibold text-[#141413]"
                        : "border-transparent text-[#66635e] hover:text-[#141413]"
                    }`}
                  >
                    查 player_02（非绑定）
                  </button>
                  <button
                    type="button"
                    onClick={() => setQueryMode("allowed")}
                    className={`cursor-pointer transition-colors pb-0.5 border-b ${
                      !isBlocked
                        ? "border-[#1a365d] font-semibold text-[#1a365d]"
                        : "border-transparent text-[#66635e] hover:text-[#1a365d]"
                    }`}
                  >
                    查 player_01（已绑定）
                  </button>
                </div>
              </div>

              {/* 后台主体视口 */}
              <div className="relative min-h-[280px] bg-[#f5f3ef] overflow-hidden flex items-center justify-center p-4 sm:p-5">
                {/* 后台内容层：未绑定时绝对定位虚化作背景，已绑定时清晰展示放行结果 */}
                <div
                  aria-hidden={isBlocked}
                  className={`flex flex-col gap-3.5 transition-all duration-200 ${
                    isBlocked
                      ? "absolute inset-0 p-4 sm:p-5 justify-center blur-[2.5px] opacity-40 select-none pointer-events-none"
                      : "relative w-full opacity-100"
                  }`}
                >
                  {/* 简化查询栏 */}
                  <div className="flex items-center gap-2 text-[12.5px]">
                    <div className="flex items-center gap-2 border border-[#d6d3cc] bg-[#fcfcfb] px-3 py-1.5 w-44 text-[#262523]">
                      <Search className="w-3.5 h-3.5 text-[#66635e] shrink-0" />
                      <span>{isBlocked ? "player_02" : "player_01"}</span>
                    </div>
                    <div className="border border-[#d6d3cc] bg-[#f5f3ef] px-3 py-1.5 text-[#52504c] font-medium">
                      查询
                    </div>
                    <div className="hidden sm:block ml-auto text-[12px] text-[#52504c]">
                      {isBlocked ? "共 0 条可见数据" : "标签匹配 · 正常放行"}
                    </div>
                  </div>

                  {/* 简化后台会员列表 */}
                  <div className="border-t border-[#141413] border-b border-[#d6d3cc] bg-[#fcfcfb]">
                    <table className="w-full text-left border-collapse text-[12.5px]">
                      <thead>
                        <tr className="border-b border-[#d6d3cc] text-[#52504c]">
                          <th className="py-2 pl-3 pr-2 font-semibold">会员账号</th>
                          <th className="py-2 px-2 font-semibold">归属标签</th>
                          <th className="py-2 px-2 font-semibold">姓名</th>
                          <th className="py-2 px-2 font-semibold hidden sm:table-cell">手机号</th>
                          <th className="py-2 pl-2 pr-3 font-semibold text-right">状态</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#eeebe4] text-[#262523]">
                        {isBlocked ? (
                          BACKEND_MOCK_ROWS.map((row) => (
                            <tr key={row.member}>
                              <td className="py-2 pl-3 pr-2 font-medium">{row.member}</td>
                              <td className="py-2 px-2 text-[#52504c]">{row.tag}</td>
                              <td className="py-2 px-2">{row.name}</td>
                              <td className="py-2 px-2 hidden sm:table-cell text-[#66635e]">{row.phone}</td>
                              <td className="py-2 pl-2 pr-3 text-right text-[#52504c]">{row.status}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td className="py-3 pl-3 pr-2 font-semibold text-[#141413]">player_01</td>
                            <td className="py-3 px-2 font-semibold text-[#1a365d]">WH1011</td>
                            <td className="py-3 px-2">陈*宇</td>
                            <td className="py-3 px-2 hidden sm:table-cell text-[#52504c]">137****6109</td>
                            <td className="py-3 pl-2 pr-3 text-right font-semibold text-[#1a365d]">正常展示</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 居中「暂无权限」弹窗 */}
                {isBlocked && (
                  <div
                    role="dialog"
                    aria-label="暂无权限提示弹窗"
                    className="relative z-10 w-full max-w-[288px] bg-[#fcfcfb] border border-[#141413] px-6 py-5 text-center"
                  >
                    <div className="mx-auto w-9 h-9 border border-[#d6d3cc] bg-[#f5f3ef] flex items-center justify-center mb-3">
                      <Lock className="w-4 h-4 text-[#141413]" />
                    </div>
                    <div className="text-[20px] font-bold text-[#141413] tracking-tight leading-none">
                      暂无权限
                    </div>
                    <div className="mt-3.5">
                      <span className="inline-block w-full py-1.5 bg-[#141413] text-[#fcfcfb] text-[12.5px] font-semibold tracking-wide">
                        我知道了
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 连接线：从弹窗引出右侧说明 */}
          <div className="flex lg:flex-col items-center justify-center lg:px-4" aria-hidden="true">
            {/* 桌面端横向引线 */}
            <div className="hidden lg:flex items-center">
              <span className="w-2 h-2 bg-[#1a365d] shrink-0" />
              <span className="w-8 h-px bg-[#1a365d]" />
              <span className="w-1.5 h-1.5 border-t border-r border-[#1a365d] rotate-45 -ml-1.5" />
            </div>
            {/* 移动端纵向引线 */}
            <div className="flex lg:hidden flex-col items-center">
              <span className="w-2 h-2 bg-[#1a365d]" />
              <span className="w-px h-5 bg-[#1a365d]" />
              <span className="w-1.5 h-1.5 border-b border-r border-[#1a365d] rotate-45 -mt-1.5" />
            </div>
          </div>

          {/* 右：弹窗引出的简洁绑定与生效说明 */}
          <div className="min-w-0 space-y-4">
            <div className="text-[15px] font-bold text-[#141413]">
              怎么绑定与生效？
            </div>

            <div className="divide-y divide-[#ebe8e1] text-[13.5px] leading-[1.6]">
              <div className="pb-2.5 flex items-baseline gap-2.5">
                <span className="text-[12.5px] font-bold text-[#1a365d] shrink-0">01</span>
                <p className="text-[#262523]">
                  <strong className="font-bold text-[#141413]">绑定标签：</strong>
                  给账号配置负责的归属标签，并<strong className="font-bold text-[#141413]">开启鉴权开关</strong>。
                </p>
              </div>
              <div className="py-2.5 flex items-baseline gap-2.5">
                <span className="text-[12.5px] font-bold text-[#1a365d] shrink-0">02</span>
                <p className="text-[#262523]">
                  <strong className="font-bold text-[#141413]">实时核对：</strong>
                  查询时自动比对<strong className="font-bold text-[#141413]">「账号标签」</strong>与<strong className="font-bold text-[#141413]">「会员标签」</strong>。
                </p>
              </div>
              <div className="pt-2.5 flex items-baseline gap-2.5">
                <span className="text-[12.5px] font-bold text-[#1a365d] shrink-0">03</span>
                <p className="text-[#262523]">
                  <strong className="font-bold text-[#141413]">生效结果：</strong>
                  <strong className="font-bold text-[#141413]">相同放行</strong>；不同直接弹窗<span className="text-[#141413] font-bold">「暂无权限」</span>并清空返回。
                </p>
              </div>
            </div>

            {/* 极简 3 行配置示例 */}
            <div className="pt-1 overflow-x-auto">
              <div className="text-[12px] font-semibold text-[#52504c] mb-1.5">
                绑定示例
              </div>
              <table className="w-full min-w-[300px] text-left border-collapse border-t border-[#141413] border-b border-[#d6d3cc] text-[12.5px]">
                <tbody className="divide-y divide-[#eeebe4]">
                  {CONFIG_EXAMPLE_ROWS.map((row) => (
                    <tr key={row.account}>
                      <td className="py-2 pl-0 pr-2 font-medium text-[#141413] whitespace-nowrap">{row.account}</td>
                      <td className="py-2 px-2 text-[#52504c] whitespace-nowrap">{row.role}</td>
                      <td className={`py-2 px-2 font-semibold whitespace-nowrap ${row.enabled ? "text-[#1a365d]" : "text-[#66635e]"}`}>
                        {row.tag}
                      </td>
                      <td className="py-2 pl-2 pr-0 text-right text-[#52504c] whitespace-nowrap">
                        {row.enabled ? "已开启" : "关闭"} · {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* 并列模块：其他部门适用角色梳理与推广评估 */}
      <div id="section-4.1-rollout" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="推广评估 · 其他部门适用角色梳理"
          rightContent="仅作示意举例 · 具体范围待各部门逐一确认"
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
            {highlightNumbers(
              "除维护部门外，其他所有部门均需按同一思路评估：凡是「[[有查询权限]]、但[[日常只需查部分人]]」的角色，均可套用此模式。以下两类仅为[[示意举例]]，实际关联方式按各部门业务核实。"
            )}
          </p>
        </div>

        <div className="overflow-x-auto border-t border-t-[#141413] border-b border-b-[#d6d3cc] tabular-nums">
          <table className="w-full min-w-[700px] text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="border-b border-[#141413] text-[#52504c] text-[12.5px]">
                <th className="py-2.5 pl-0 pr-3 font-semibold w-[17%]">角色类别（举例）</th>
                <th className="py-2.5 px-3 font-semibold w-[28%]">实际只需查谁（示意）</th>
                <th className="py-2.5 px-3 font-semibold w-[29%]">关联 / 识别方式（示意）</th>
                <th className="py-2.5 px-3 font-semibold w-[11%]">套用模式</th>
                <th className="py-2.5 pl-3 pr-0 font-semibold text-right w-[15%]">当前状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebe8e1]">
              {DEPT_ASSESSMENT_ROWS.map((row) => (
                <tr key={row.roleGroup}>
                  <td className="py-3.5 pl-0 pr-3 font-bold text-[#141413] whitespace-nowrap">
                    {row.roleGroup}
                    <span className="ml-1.5 text-[12px] font-normal text-[#66635e]">
                      · 示意
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-[#262523]">{row.scope}</td>
                  <td className="py-3.5 px-3 text-[#1a365d] font-medium">{row.linkKey}</td>
                  <td className="py-3.5 px-3 font-semibold text-[#141413] whitespace-nowrap">
                    {row.mode}
                  </td>
                  <td className="py-3.5 pl-3 pr-0 text-right font-semibold text-[#52504c] whitespace-nowrap">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[12.5px] text-[#52504c] leading-[1.6]">
          {highlightNumbers("说明：以上「客服工单」与「不同 VIP 等级」[[仅用于说明绑定思路]]，[[并不代表最终上线方案]]；[[风控稽查]]、[[信息安全]]等确需全站排查的专岗[[不套用此限制]]，[[保留权限并全程记日志]]、[[纳入每日巡检]]。")}
        </p>
      </div>
    </div>
  );
};

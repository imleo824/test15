import React from "react";
import { Lock, Search, X } from "lucide-react";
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
    name: "长期绑定权限",
    status: "维护试点已上线",
    statusTone: "pilot",
    rule: "按岗位服务范围建立固定绑定（如维护部按「[[维护标签]]」、其他角色按「[[会员等级]]」），仅查职责内会员，[[非绑定会员直接拦截]]。",
  },
  {
    id: 2,
    name: "凭单临时绑定",
    status: "待工单稳定后评估可行性",
    statusTone: "pending",
    rule: "平时无查看权；仅名下存在待处理工单时，才可按「[[我的工单 ↔ 会员账号]]」查询对应会员，[[无工单或完结即收回]]。",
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
];

const BACKEND_MOCK_ROWS = [
  { member: "player_02", tag: "WH1234", name: "张*明", phone: "138****9021", status: "正常" },
  { member: "player_05", tag: "WH3075", name: "李*华", phone: "139****4418", status: "正常" },
  { member: "player_09", tag: "WH2080", name: "王*强", phone: "136****7720", status: "锁定" },
  { member: "player_14", tag: "WH1011", name: "陈*宇", phone: "137****6109", status: "正常" },
  { member: "player_19", tag: "WH3075", name: "周*琳", phone: "135****8834", status: "正常" },
];

interface DeptAssessmentRow {
  roleGroup: string;
  scope: string;
  bindingRelation: string;
  status: string;
}

const DEPT_ASSESSMENT_ROWS: DeptAssessmentRow[] = [
  {
    roleGroup: "客服角色",
    scope: "仅可查询本人名下待处理工单对应的会员（如手头有会员 A 工单即可查 A）；无对应工单的其他会员一律不可查，完结即收回",
    bindingRelation: "我的工单 ↔ 会员账号",
    status: "待工单稳定后评估可行性",
  },
  {
    roleGroup: "其他角色",
    scope: "限定该后台角色仅服务指定会员等级（如仅服务 V0–V3 会员，则系统仅开放对应等级查询，其余等级拦截）",
    bindingRelation: "服务范围 ↔ 会员等级",
    status: "待梳理评估",
  },
];

const STATUS_TONE_CLASS: Record<PermissionItem["statusTone"], string> = {
  supported: "text-[#1a365d]",
  pilot: "text-[#1a365d]",
  pending: "text-[#52504c]",
};

export const PermissionModeStrategyBlock: React.FC = () => (
  <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1] tabular-nums">
    {permissionItems.map((item, idx) => {
      const isPilot = item.statusTone === "pilot";
      const scopeLabel =
        idx === 0
          ? "权限边界：按岗位服务范围长期绑定（如维护标签、会员等级）"
          : "权限边界：仅限名下待处理工单关联的会员";
      return (
        <div
          key={item.id}
          className={`py-4 flex flex-col justify-between gap-2 ${
            idx === 0 ? "md:pr-7" : "md:pl-7"
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[15px] font-bold text-[#141413]">
                <span className={`font-semibold text-[13px] mr-1.5 ${isPilot ? "text-[#1a365d]" : "text-[#66635e]"}`}>
                  0{item.id}
                </span>
                {item.name}
              </div>
              <span className={`text-[13px] font-semibold shrink-0 ${STATUS_TONE_CLASS[item.statusTone]}`}>
                {item.status}
              </span>
            </div>

            <div className={`text-[13px] font-semibold ${isPilot ? "text-[#1a365d]" : "text-[#66635e]"}`}>
              {scopeLabel}
            </div>
          </div>

          <p className="text-[13.5px] text-[#262523] leading-[1.62]">
            {highlightNumbers(item.rule)}
          </p>
        </div>
      );
    })}
  </div>
);

export const PermissionStructureSection: React.FC = () => {
  return (
    <div id="section-permission-structure" className="report-module-stack scroll-mt-18">
      {/* 首个试点示意图：以「虚化后台 + 暂无权限弹窗」为核心，引出简洁的绑定与生效说明 */}
      <div id="section-4.1-pilot" className="report-module-stack scroll-mt-18">
        <ReportSubsectionHeader
          title="试点示意 · 维护部（WH）维护标签绑定鉴权"
        />

        <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] py-7 grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_auto_minmax(0,0.9fr)] gap-y-5 lg:gap-y-0 items-center tabular-nums">
          {/* 左：核心视觉 — 模拟后台会员列表 + 虚化背景 + 居中「暂无权限」弹窗 */}
          <div className="min-w-0">
            <div className="border border-[#d6d3cc] bg-[#fcfcfb] overflow-hidden">
              {/* 简化后台顶栏 */}
              <div className="px-4 py-2.5 border-b border-[#ebe8e1] bg-[#f5f3ef] flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-[13px]">
                <div className="flex items-center gap-2 text-[#52504c]">
                  <span className="font-semibold text-[#141413]">会员列表</span>
                  <span className="text-[#d6d3cc]" aria-hidden="true">|</span>
                  <span>
                    后台账号 <strong className="text-[#1a365d]">wh_01</strong>（WH1011）
                  </span>
                </div>

                <div
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-[#141413] bg-[#fcfcfb] text-[#141413]"
                  aria-label="标签不匹配"
                >
                  <X className="w-5 h-5 text-[#141413] shrink-0" strokeWidth={3} aria-hidden="true" />
                  <span className="text-[13px] font-bold leading-none whitespace-nowrap">标签不匹配</span>
                </div>

                <div className="text-[13px] font-medium text-[#52504c]">
                  查询会员 <span className="font-semibold text-[#141413]">player_02</span>（WH1234）
                </div>
              </div>

              {/* 后台主体视口 */}
              <div className="relative min-h-[332px] bg-[#f5f3ef] overflow-hidden flex items-center justify-center p-4 sm:p-5">
                {/* 后台内容层：非绑定查询时虚化作为背景 */}
                <div
                  aria-hidden="true"
                  className="flex flex-col gap-3.5 absolute inset-0 p-4 sm:p-5 justify-end blur-[2.5px] opacity-35 select-none pointer-events-none"
                >
                  {/* 简化后台会员列表 */}
                  <div className="border-t border-[#141413] border-b border-[#d6d3cc] bg-[#fcfcfb]">
                    <table className="w-full text-left border-collapse text-[13px]">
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
                        {BACKEND_MOCK_ROWS.map((row) => (
                          <tr key={row.member}>
                            <td className="py-2 pl-3 pr-2 font-medium">{row.member}</td>
                            <td className="py-2 px-2 text-[#52504c]">{row.tag}</td>
                            <td className="py-2 px-2">{row.name}</td>
                            <td className="py-2 px-2 hidden sm:table-cell text-[#66635e]">{row.phone}</td>
                            <td className="py-2 pl-2 pr-3 text-right text-[#52504c]">{row.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 前景静态示意：查询栏（非交互）── 箭头指向 ──►「暂无权限」弹窗 */}
                <div className="relative z-10 w-full max-w-[348px] flex flex-col items-stretch select-none pointer-events-none">
                  {/* 静态查询输入栏 + 查询按钮 */}
                  <div className="flex items-stretch border border-[#141413] bg-[#fcfcfb] text-[13px]">
                    <div className="flex-1 min-w-0 flex items-center gap-2 px-3 py-2 text-[#262523]">
                      <Search className="w-3.5 h-3.5 text-[#66635e] shrink-0" />
                      <span className="font-medium truncate">player_02</span>
                      <span className="text-[13px] text-[#52504c] shrink-0">WH1234</span>
                    </div>
                    <div className="w-[76px] shrink-0 bg-[#1a365d] text-[#fcfcfb] border-l border-[#141413] flex items-center justify-center font-semibold tracking-wide">
                      查询
                    </div>
                  </div>

                  {/* 静态引线：从「查询」按钮底部折线指向弹窗顶部 */}
                  <div className="relative h-10 w-full" aria-hidden="true">
                    {/* 起点锚点（对齐查询按钮中心：right-[38px]） */}
                    <span className="absolute top-0 right-[38px] w-[7px] h-[7px] translate-x-1/2 -translate-y-1/2 bg-[#1a365d]" />
                    {/* 起点垂直下引 */}
                    <span className="absolute top-0 right-[38px] h-[16px] w-px translate-x-1/2 bg-[#1a365d]" />
                    {/* 横向连接至弹窗中线 */}
                    <span className="absolute top-[16px] right-[38px] left-1/2 h-px -translate-y-1/2 bg-[#1a365d]" />
                    {/* 横线上的简洁示意标签（自适应任意宽度居中） */}
                    <div className="absolute top-[16px] left-1/2 right-[38px] -translate-y-1/2 flex items-center justify-center">
                      <span className="bg-[#f5f3ef]/95 px-1.5 text-[13px] font-semibold text-[#1a365d] whitespace-nowrap leading-none">
                        触发拦截
                      </span>
                    </div>
                    {/* 中线垂直下引至弹窗顶边 */}
                    <span className="absolute top-[16px] left-1/2 -translate-x-1/2 bottom-[2px] w-px bg-[#1a365d]" />
                    {/* 箭头（尖端贴合弹窗上边） */}
                    <span className="absolute bottom-[1px] left-1/2 -translate-x-1/2 w-2 h-2 border-b border-r border-[#1a365d] rotate-45" />
                  </div>

                  {/* 「暂无权限」弹窗（静态示意） */}
                  <div
                    aria-hidden="true"
                    className="w-full bg-[#fcfcfb] border border-[#141413] px-6 py-5 text-center"
                  >
                    <div className="mx-auto w-9 h-9 border border-[#d6d3cc] bg-[#f5f3ef] flex items-center justify-center mb-3">
                      <Lock className="w-4 h-4 text-[#141413]" />
                    </div>
                    <div className="text-[20px] font-bold text-[#141413] tracking-tight leading-none">
                      暂无权限
                    </div>
                    <p className="mt-2.5 text-[13px] text-[#52504c] leading-[1.55]">
                      账号标签 <strong className="font-semibold text-[#1a365d]">WH1011</strong> 与会员标签{" "}
                      <strong className="font-semibold text-[#141413]">WH1234</strong> 不匹配
                    </p>
                    <div className="mt-3.5 py-1.5 bg-[#141413] text-[#fcfcfb] text-[13px] font-semibold tracking-wide">
                      我知道了
                    </div>
                  </div>
                </div>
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
              绑定与生效机制（以 WH「维护标签」为例）
            </div>

            <div className="divide-y divide-[#ebe8e1] text-[13.5px] leading-[1.6]">
              <div className="pb-2.5 flex items-baseline gap-2.5">
                <span className="text-[13px] font-semibold text-[#1a365d] shrink-0">01</span>
                <p className="text-[#262523]">
                  <strong className="font-semibold text-[#141413]">绑定维护标签：</strong>
                  维护部以「维护标签 ↔ 会员账号」建立绑定，为账号配置负责标签并开启鉴权。
                </p>
              </div>
              <div className="py-2.5 flex items-baseline gap-2.5">
                <span className="text-[13px] font-semibold text-[#1a365d] shrink-0">02</span>
                <p className="text-[#262523]">
                  <strong className="font-semibold text-[#141413]">实时核对：</strong>
                  查询时自动比对「账号维护标签」与「会员归属标签」。
                </p>
              </div>
              <div className="pt-2.5 flex items-baseline gap-2.5">
                <span className="text-[13px] font-semibold text-[#1a365d] shrink-0">03</span>
                <p className="text-[#262523]">
                  <strong className="font-semibold text-[#141413]">生效结果：</strong>
                  标签匹配即放行；不匹配（如 WH1011 ≠ WH1234）则弹出<strong className="font-semibold text-[#141413]">「暂无权限」</strong>并拦截数据返回。
                </p>
              </div>
            </div>

            {/* 极简 3 行配置示例 */}
            <div className="pt-1 overflow-x-auto">
              <div className="text-[13px] font-semibold text-[#52504c] mb-1.5">
                绑定示例
              </div>
              <table className="w-full min-w-[300px] text-left border-collapse border-t border-[#141413] border-b border-[#141413] text-[13px]">
                <thead>
                  <tr className="border-b border-[#d6d3cc] text-[13px] font-semibold text-[#66635e]">
                    <th className="py-1.5 pl-0 pr-2">账号</th>
                    <th className="py-1.5 px-2">角色</th>
                    <th className="py-1.5 px-2">维护标签</th>
                    <th className="py-1.5 pl-2 pr-0 text-right">鉴权策略</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eeebe4]">
                  {CONFIG_EXAMPLE_ROWS.map((row) => (
                    <tr key={row.account}>
                      <td className="py-2 pl-0 pr-2 font-medium text-[#141413] whitespace-nowrap">{row.account}</td>
                      <td className="py-2 px-2 text-[#52504c] whitespace-nowrap">{row.role}</td>
                      <td className={`py-2 px-2 font-semibold whitespace-nowrap ${row.enabled ? "text-[#1a365d]" : "text-[#66635e]"}`}>
                        {row.tag}
                      </td>
                      <td className="py-2 pl-2 pr-0 text-right text-[#52504c] whitespace-nowrap">
                        {row.enabled ? "已开启" : "未开启"} · {row.note}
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
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
            {highlightNumbers(
              "WH 维护部仅以「[[维护标签]]」作试点示范；其他部门无需照搬标签，凡「[[只需服务或查询部分会员]]」的岗位，均可按实际业务关系建立绑定。"
            )}
          </p>
        </div>

        <div className="overflow-x-auto border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] tabular-nums">
          <table className="w-full min-w-[780px] text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="border-b border-[#141413] text-[#52504c] text-[13px]">
                <th className="py-2.5 pl-0 pr-3 font-semibold w-[11%] whitespace-nowrap">角色类别</th>
                <th className="py-2.5 px-3 font-semibold w-[47%] whitespace-nowrap">日常查询范围</th>
                <th className="py-2.5 px-3 font-semibold w-[20%] whitespace-nowrap">绑定关系</th>
                <th className="py-2.5 pl-3 pr-0 font-semibold text-right w-[22%] whitespace-nowrap">当前状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebe8e1]">
              {DEPT_ASSESSMENT_ROWS.map((row) => (
                <tr key={row.roleGroup}>
                  <td className="py-3.5 pl-0 pr-3 font-bold text-[#141413] whitespace-nowrap">
                    {row.roleGroup}
                  </td>
                  <td className="py-3.5 px-3 text-[#262523] leading-[1.55]">{row.scope}</td>
                  <td className="py-3.5 px-3 text-[#1a365d] font-semibold whitespace-nowrap">
                    {row.bindingRelation}
                  </td>
                  <td className="py-3.5 pl-3 pr-0 text-right font-semibold text-[#52504c] whitespace-nowrap">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[13px] text-[#66635e] leading-[1.6]">
          注：WH 维护部采用「维护标签 ↔ 会员账号」绑定；上表「我的工单 ↔ 会员账号」与「服务范围 ↔ 会员等级」仅作同类绑定示意，推广前需结合各部门实际职责与系统字段核定。
        </p>
      </div>
    </div>
  );
};

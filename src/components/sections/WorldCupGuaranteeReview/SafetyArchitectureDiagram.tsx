import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
import { SummaryBox } from "./utils";

interface ArchTier {
  level: string;
  name: string;
  corePrinciple: string;
  status: "执行中" | "可加强";
  line1: string;
  line2: string;
}

const frontlineTiers: ArchTier[] = [
  {
    level: "L0",
    name: "源头控制",
    corePrinciple: "权限模式升级",
    status: "可加强",
    line1: "拆分长期（专岗）、临时（限期回收）",
    line2: "与凭单（单结权销）三档限时权限",
  },
  {
    level: "L1",
    name: "行为防线",
    corePrinciple: "敏感操作限制",
    status: "可加强",
    line1: "敏感字段全掩码遮蔽 · 限导出与高频熔断",
    line2: "改卡 / 改密走双人复核 + 提款冷却",
  },
  {
    level: "L2",
    name: "流转管控",
    corePrinciple: "风控工单治理",
    status: "执行中",
    line1: "关停 20+ 非受控群聊，消除线下核对",
    line2: "11 项高风险流转全量迁入后台工单留痕",
  },
];

export const SafetyArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full report-module-stack">
      <ReportSectionHeader
        title="顶层架构：四道安全防线（L0 ➔ L3）"
        rightContent={
          <div className="flex flex-wrap items-center gap-3">
            <span>L0–L1 持续加固 · L2–L3 已入日常巡检</span>
            <a
              href="#section-5.2"
              className="font-medium text-[#1b3b82] hover:underline underline-offset-4 whitespace-nowrap"
            >
              5.2 详见 L0–L2 改造 ↗
            </a>
          </div>
        }
      />

      <SummaryBox
        lead="[[结论：将安全治理从单点事后抽查升级为“L0 权限收口 ➔ L1 操作脱敏熔断 ➔ L2 工单流转留痕 ➔ L3 独立日巡稽查”四道纵深防线]]，把风险挡在越靠前的一层；当前 L2–L3 已常态运行，L0–L1 正按图谱持续加固。"
      />

      {/* 桌面端：四层纵深防御架构图谱 */}
      <div className="hidden lg:block bg-[#f3f1ec]/55 border-y border-[#e5e2da] px-5 py-4">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#e5e2da] text-xs">
          <span className="font-bold text-[#141413] text-sm">
            全平台四道纵深防线拦截逻辑（前置系统闸门 + 底层独立稽查）
          </span>
          <div className="flex items-center gap-5 text-[#57534e] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-[2.5px] bg-[#9a3412] inline-block" />
              <span className="text-[#9a3412]">可加强（持续加固中）</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-[2.5px] bg-[#1b3b82] inline-block" />
              <span className="text-[#1b3b82]">执行中（常态运行）</span>
            </span>
          </div>
        </div>

        <svg
          viewBox="0 0 1120 272"
          className="w-full h-auto select-none block pt-2"
          role="img"
          aria-label="四道安全防线架构图：业务访问与操作请求依次经过 L0 源头控制权限分级、L1 行为防线脱敏熔断、L2 流转管控工单留痕三道前置闸门，全过程同步汇入底部 L3 独立监督专职巡检追责"
        >
          {/* 起点：操作请求入口 */}
          <rect x="16" y="48" width="108" height="82" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
          <line x1="16" y1="48" x2="124" y2="48" stroke="#57534e" strokeWidth="2.5" />
          <text
            x="70"
            y="84"
            textAnchor="middle"
            fill="#141413"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            业务操作
          </text>
          <text
            x="70"
            y="105"
            textAnchor="middle"
            fill="#57534e"
            fontSize="12"
            fontFamily="var(--font-sans, sans-serif)"
          >
            敏感访问流
          </text>

          {/* 入口 -> L0 */}
          <line x1="124" y1="89" x2="152" y2="89" stroke="#57534e" strokeWidth="1.4" />
          <polygon points="151,85.5 159,89 151,92.5" fill="#57534e" />

          {/* L0 源头控制 */}
          <g>
            <rect x="160" y="22" width="268" height="132" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
            <line x1="160" y1="22" x2="428" y2="22" stroke="#9a3412" strokeWidth="3" />
            <text x="178" y="50" fill="#78716c" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              L0
            </text>
            <text x="200" y="50" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              源头控制
            </text>
            <text x="410" y="50" textAnchor="end" fill="#9a3412" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              可加强
            </text>
            <line x1="178" y1="62" x2="410" y2="62" stroke="#e5e2da" strokeWidth="1" />
            <text x="178" y="85" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              权限模式升级
            </text>
            <text x="178" y="110" fill="#292524" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
              拆分为长期（专岗）、临时（限期回收）
            </text>
            <text x="178" y="130" fill="#292524" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
              与凭单（单结权销）三档权限
            </text>
          </g>

          {/* L0 -> L1 */}
          <line x1="428" y1="89" x2="460" y2="89" stroke="#57534e" strokeWidth="1.4" />
          <polygon points="459,85.5 467,89 459,92.5" fill="#57534e" />

          {/* L1 行为防线 */}
          <g>
            <rect x="468" y="22" width="276" height="132" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
            <line x1="468" y1="22" x2="744" y2="22" stroke="#9a3412" strokeWidth="3" />
            <text x="486" y="50" fill="#78716c" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              L1
            </text>
            <text x="508" y="50" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              行为防线
            </text>
            <text x="726" y="50" textAnchor="end" fill="#9a3412" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              可加强
            </text>
            <line x1="486" y1="62" x2="726" y2="62" stroke="#e5e2da" strokeWidth="1" />
            <text x="486" y="85" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              敏感操作限制
            </text>
            <text x="486" y="110" fill="#292524" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
              敏感字段全掩码 · 限导出与高频熔断
            </text>
            <text x="486" y="130" fill="#292524" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
              改卡 / 改密走双人复核 + 提款冷却
            </text>
          </g>

          {/* L1 -> L2 */}
          <line x1="744" y1="89" x2="776" y2="89" stroke="#57534e" strokeWidth="1.4" />
          <polygon points="775,85.5 783,89 775,92.5" fill="#57534e" />

          {/* L2 流转管控 */}
          <g>
            <rect x="784" y="22" width="320" height="132" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.2" />
            <line x1="784" y1="22" x2="1104" y2="22" stroke="#1b3b82" strokeWidth="3" />
            <text x="802" y="50" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              L2
            </text>
            <text x="824" y="50" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              流转管控
            </text>
            <text x="1086" y="50" textAnchor="end" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              执行中
            </text>
            <line x1="802" y1="62" x2="1086" y2="62" stroke="#e5e2da" strokeWidth="1" />
            <text x="802" y="85" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              风控工单治理
            </text>
            <text x="802" y="110" fill="#292524" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
              关停 20+ 非受控群聊，消除线下核对
            </text>
            <text x="802" y="130" fill="#292524" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
              11 项高风险流转迁入后台工单全程留痕
            </text>
          </g>

          {/* L0 / L1 / L2 全程日志注入 L3 独立监督轨 */}
          {[294, 606, 944].map((cx) => (
            <g key={cx}>
              <line
                x1={cx}
                y1="154"
                x2={cx}
                y2="184"
                stroke="#1b3b82"
                strokeWidth="1.2"
                strokeDasharray="3.5 3"
              />
              <polygon points={`${cx - 3.5},183 ${cx + 3.5},183 ${cx},190`} fill="#1b3b82" />
            </g>
          ))}

          {/* 底部通栏：L3 独立监督轨 */}
          <g>
            <rect x="16" y="191" width="1088" height="68" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.2" />
            <line x1="16" y1="191" x2="1104" y2="191" stroke="#1b3b82" strokeWidth="2.5" />
            <text x="36" y="219" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              L3
            </text>
            <text x="58" y="219" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              独立监督 · 专职角色巡检
            </text>
            <rect x="256" y="203" width="54" height="20" fill="#eef2f7" />
            <text x="283" y="217" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              执行中
            </text>
            <text x="36" y="243" fill="#292524" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              全量操作日志独立审计：日巡明文回显、红利派错、参数修改、异常登录、导出及 IM 外发风险
            </text>
            <text
              x="1084"
              y="222"
              textAnchor="end"
              fill="#1b3b82"
              fontSize="16"
              fontWeight="700"
              fontFamily="var(--font-sans, sans-serif)"
            >
              追责 192 人 · 挽损 63,423 U
            </text>
            <text
              x="1084"
              y="243"
              textAnchor="end"
              fill="#57534e"
              fontSize="12"
              fontFamily="var(--font-sans, sans-serif)"
            >
              敏感组 + 稽查组日清闭环
            </text>
          </g>
        </svg>
      </div>

      {/* 移动端：四道纵深防线纵向递进卡片 */}
      <div className="lg:hidden space-y-3">
        {frontlineTiers.map((tier) => {
          const isActive = tier.status === "执行中";
          return (
            <div
              key={tier.level}
              className={`bg-[#f3f1ec] p-4 border-t-[2.5px] space-y-1.5 ${
                isActive ? "border-t-[#1b3b82]" : "border-t-[#9a3412]"
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <div className="font-bold text-[#141413] text-[15px] tabular-nums">
                  <span className="text-[#78716c] font-semibold text-xs mr-1.5">{tier.level}</span>
                  {tier.name} · {tier.corePrinciple}
                </div>
                <span className={`text-xs font-semibold ${isActive ? "text-[#1b3b82]" : "text-[#9a3412]"}`}>
                  {tier.status}
                </span>
              </div>
              <p className="text-[13px] text-[#292524] leading-relaxed">
                {tier.line1}；{tier.line2}。
              </p>
            </div>
          );
        })}

        <div className="bg-[#eef2f7]/80 p-4 border-t-[2.5px] border-t-[#1b3b82] space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <div className="font-bold text-[#141413] text-[15px] tabular-nums">
              <span className="text-[#1b3b82] font-semibold text-xs mr-1.5">L3</span>
              独立监督 · 专职角色巡检
            </div>
            <span className="text-xs font-semibold text-[#1b3b82]">执行中</span>
          </div>
          <p className="text-[13px] text-[#292524] leading-relaxed">
            全量操作日志独立审计，日巡明文、红利、改参、登录及 IM 外发风险，累计追责 192 人 · 挽损罚没 63,423 U。
          </p>
        </div>
      </div>
    </div>
  );
};

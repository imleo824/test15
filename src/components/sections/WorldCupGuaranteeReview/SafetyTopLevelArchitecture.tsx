import React from "react";
import { ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";

const defenseLayers = [
  {
    id: "01",
    tier: "L0 源头控制",
    title: "权限模式升级",
    anchor: "#section-5.2-l0",
    before: "一线随时能查敏感资料，离岗或换手后权限还在",
    upgrade: "拆成「长期 / 临时 / 凭单」三档限时开放",
    outcome: "审完即销、到期自动收回，堵住越权查账号",
  },
  {
    id: "02",
    tier: "L1 行为防线",
    title: "敏感操作限制",
    anchor: "#section-5.2-l1",
    accent: true,
    before: "敏感字段散在各个页面，可批量导出、单人直接修改",
    upgrade: "全打码隐藏 + 高频查敏熔断 + 双人复核冷却",
    outcome: "拦住批量复制和单人偷改，改卡改密不经人手",
  },
  {
    id: "03",
    tier: "L2 流转管控",
    title: "风控工单治理",
    anchor: "#section-5.2-l2",
    before: "线下群明文报单（同一账号跨年搜出 9 条），群内乱核对",
    upgrade: "关停多余群 20+ · 11 项高风险业务转线上工单",
    outcome: "源头减掉 15%–30% 无效咨询，全流程留痕可查",
  },
];

export const SafetyTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack">
      <ReportSubsectionHeader title="顶层架构：L0–L3 分层控制与职责分工" />

      <div className="space-y-6 pt-1">
        {/* 第一至三层：L0-L2 系统前置防线改造对照 */}
        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr>
                <th className="w-[21%]">防线层级 · 定位</th>
                <th className="w-[24%]">改造前问题</th>
                <th className="w-[27%]">升级举措</th>
                <th className="w-[28%]">防护效果</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {defenseLayers.map((layer) => (
                <tr key={layer.id}>
                  <td className="align-top">
                    <a
                      href={layer.anchor}
                      className="group inline-flex flex-col gap-0.5 hover:underline underline-offset-4"
                    >
                      <span className="text-[14px] font-semibold text-[#141413]">
                        <span className="text-[#78716c] font-medium text-xs mr-1.5">{layer.id}</span>
                        {layer.tier}
                      </span>
                      <span
                        className={`text-xs ${
                          layer.accent ? "font-semibold text-[#1b3b82]" : "text-[#57534e]"
                        }`}
                      >
                        {layer.title} ↓
                      </span>
                    </a>
                  </td>
                  <td className="text-[#57534e] align-top leading-relaxed">{layer.before}</td>
                  <td className="font-medium text-[#141413] align-top leading-relaxed">
                    {layer.upgrade}
                  </td>
                  <td
                    className={`align-top leading-relaxed ${
                      layer.accent ? "font-semibold text-[#1b3b82]" : "text-[#141413]"
                    }`}
                  >
                    {layer.outcome}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>

        {/* 第四层：专职人员复核防线（L3） */}
        <div className="bg-[#f3f1ec] px-6 sm:px-7 py-5 sm:py-6 space-y-4">
          <div className="text-[15.5px] font-semibold text-[#141413]">
            <span className="text-[#78716c] font-medium text-xs mr-1.5 tabular-nums">04</span>
            <span className="text-[#1b3b82] mr-2">L3 独立监督</span>
            敏感组 & 稽查组当天核清
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
            <div className="space-y-1">
              <div className="text-[14.5px] font-semibold text-[#141413]">敏感组</div>
              <div className="text-sm text-[#57534e] leading-relaxed">
                每天核清后台明文查看、红利派发、改参数、异常登录与导出记录
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[14.5px] font-semibold text-[#141413]">稽查组</div>
              <div className="text-sm text-[#57534e] leading-relaxed">
                VM/IM 聊天监控 · 内部忠诚度测试 · 外部钓鱼排查
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


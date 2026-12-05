import React from "react";
import { ReportTableFrame } from "../../ReportSections";
import { highlightNumbers, SummaryBox } from "./utils";

interface ArchTier {
  level: string;
  name: string;
  corePrinciple: string;
  status: "执行中" | "可加强";
  summary: string;
  keyPoints: string[];
}

const tiers: ArchTier[] = [
  {
    level: "L0",
    name: "源头控制",
    corePrinciple: "权限模式升级",
    status: "可加强",
    summary: "坚持[[最小必要原则]]推进权限模式升级，以任务定权限、单结权销，从源头消除权限冗余与越权隐患。",
    keyPoints: [
      "长期权限：仅限少数核心专岗人员配置，常态化审计留痕",
      "临时权限：专项任务审批限时生效，到期系统自动收回",
      "凭单权限：一线业务随工单动态解锁，任务办结[[单结权销]]",
    ],
  },
  {
    level: "L1",
    name: "行为防线",
    corePrinciple: "敏感操作限制",
    status: "可加强",
    summary: "对已授权操作持续监控，落实[[敏感操作限制]]，拦截越权调阅、批量导出与单人擅改。",
    keyPoints: [
      "清理收口：散落在不同模块和平台的敏感信息进行[[集中清理]]",
      "调阅管控：批量查询与导出按工种控制，高频调阅实行[[异常自动熔断]]",
      "修改保护：敏感信息修改取消单人直改，实行[[双人复核审批]]与提款冷却",
    ],
  },
  {
    level: "L2",
    name: "流转管控",
    corePrinciple: "风控工单治理",
    status: "执行中",
    summary: "跨部门敏感业务流转收拢至[[风控工单统一流转]]，停用线下群聊，阻断业务数据外泄扩散。",
    keyPoints: [
      "源头消除：系统自动化解决高频诉求，从源头减少无效流转",
      "关停群聊：关停线下非受控群聊，业务对接迁入风控工单",
      "线上存证：审核处置与跨组协同线上完结，全流程[[存证可溯源]]",
    ],
  },
  {
    level: "L3",
    name: "独立监督",
    corePrinciple: "专职角色巡检",
    status: "执行中",
    summary: "设立专职角色常态化巡检全量操作日志，落实[[敏感行为即时预警]]与线索稽查追责。",
    keyPoints: [
      "常态巡检：全量操作日志独立留痕，对明文回显、敏感修改等实施常态复核",
      "即时预警：红利派发、平台参数变动与异常登录等高风险操作[[拦截预警]]",
      "问责处理：外部线索核查、违规责任人依规追责与[[资产止损挽回]]",
    ],
  },
];

export const SafetyArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full report-module-stack">
      {/* 3.0 章节核心要点总结 */}
      <SummaryBox
        variant="chapter"
        lead={highlightNumbers(
          "构建「[[L0 源头控制 - L1 行为防线 - L2 流转管控 - L3 独立监督]]」四层防御体系：本章重点展示 L3 独立监督，L0–L2 专项治理详参 5.2 安全。"
        )}
      />

      {/* 架构主体：标准审计风格表格 */}
      <ReportTableFrame>
        <table className="report-standard-table safety-architecture-table w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-300 text-left">
              <th className="py-3.5 px-4 text-sm sm:text-base font-semibold text-slate-950 text-left w-[15%]">
                防御层级
              </th>
              <th className="py-3.5 px-4 text-sm sm:text-base font-semibold text-slate-950 text-left w-[19%]">
                核心定位
              </th>
              <th className="py-3.5 px-4 text-sm sm:text-base font-semibold text-slate-950 text-left w-[11%]">
                治理状态
              </th>
              <th className="py-3.5 px-4 text-sm sm:text-base font-semibold text-slate-950 text-left w-[55%]">
                核心举措
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-800 text-base text-left">
            {tiers.map((tier) => (
              <tr key={tier.level} className="bg-white text-left">
                {/* 1. 防御层级 */}
                <td className="py-4 px-4 align-top text-left">
                  <span className="text-base sm:text-[17px] font-semibold text-slate-950 tracking-tight tabular-nums">
                    {tier.level} {tier.name}
                  </span>
                </td>

                {/* 2. 管控场景与核心定位 */}
                <td className="py-4 px-4 align-top text-left">
                  <span className="text-base sm:text-[17px] font-semibold text-slate-900 block">
                    {tier.corePrinciple}
                  </span>
                </td>

                {/* 3. 治理状态 */}
                <td className="py-4 px-4 align-top text-left">
                  <span
                    className={`text-sm sm:text-base whitespace-nowrap ${
                      tier.status === "执行中"
                        ? "text-[#1e40af] font-semibold"
                        : "text-slate-600 font-medium"
                    }`}
                  >
                    {tier.status}
                  </span>
                </td>

                {/* 4. 核心防护举措 */}
                <td className="py-4 px-4 align-top text-left">
                  <div className="space-y-2.5 text-left">
                    <p className="text-base font-medium text-slate-950 leading-relaxed text-left">
                      {highlightNumbers(tier.summary)}
                    </p>

                    <ul className="space-y-1.5 text-sm sm:text-base text-slate-700 text-left pt-1">
                      {tier.keyPoints.map((pt, pIdx) => {
                        const parts = pt.split("：");
                        const hasPrefix = parts.length > 1 && parts[0].length <= 6;
                        return (
                          <li key={pIdx} className="flex items-start justify-start gap-2.5 text-left">
                            <span className="text-slate-400 font-bold shrink-0 leading-relaxed">·</span>
                            <span className="leading-relaxed font-normal text-left">
                              {hasPrefix && (
                                <strong className="text-slate-950 font-semibold">{parts[0]}：</strong>
                              )}
                              {highlightNumbers(hasPrefix ? parts.slice(1).join("：") : pt)}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ReportTableFrame>
    </div>
  );
};

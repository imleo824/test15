import React from "react";
import { ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface DispatchDimension {
  index: string;
  name: string;
  weightNote: string;
  rule: string;
}

interface DispatchRouteRow {
  scene: string;
  trigger: string;
  targetQueue: string;
  dispatchRule: string;
  controlConstraint: string;
  emphasis?: boolean;
}

const dispatchDimensions: DispatchDimension[] = [
  {
    index: "01",
    name: "金额分层",
    weightNote: "权重占比【待补充】",
    rule: "按提款金额分档设定处理等级，大额提款自动向高阶组或资深专员倾斜，低额常规风险归入高效池。",
  },
  {
    index: "02",
    name: "风险分档",
    weightNote: "权重占比【待补充】",
    rule: "依据 02 审核算分结果与组合标签区分高危、疑难与一般风险，高危单禁止下沉至初级或低权限队列。",
  },
  {
    index: "03",
    name: "专长定向",
    weightNote: "体育/电竞 100% 专审",
    rule: "识别到体育、电竞盘口异动或代理线复杂套利特征时，优先定向路由至对应专审组，压降跨品类误判返工。",
  },
  {
    index: "04",
    name: "实时负载",
    weightNote: "单人并发上限【待补充】",
    rule: "实时感知各组与个人在途积压单量，在同资质池内动态随机派审并均衡水位，防止单点拥堵与超时。",
  },
];

const dispatchRouteRows: DispatchRouteRow[] = [
  {
    scene: "低危常规提款",
    trigger: "02 审核未超线且无高危组合标签",
    targetQueue: "系统自动直出池",
    dispatchRule: "直接秒级放行（[[15 秒内]]），不占用人工队列；当前承接占比 [[65.0%]]。",
    controlConstraint: "出款后统一进入 [[05 违规策略]] 持续扫描",
    emphasis: true,
  },
  {
    scene: "体育 / 电竞高危单",
    trigger: "命中体育/电竞异常或 C+B 融合定分转审",
    targetQueue: "体育专审组（TY 一审 20 人）",
    dispatchRule: "[[100%]] 归口专审，按考核分组与实时负载组内动态随机分配，不流向常规混审池。",
    controlConstraint: "[[10 分钟内]]完结，超标流转二审（[[10 人]]）",
    emphasis: true,
  },
  {
    scene: "一般高危与强关联单",
    trigger: "50+ 策略算分超线、强关联或骗分嫌疑",
    targetQueue: "总部在编全职（S 职场主力等）",
    dispatchRule: "彻底清退外包（[[0 人 0 订单]]）后，由总部全职按金额、风险、专长、负载四维动态随机派审。",
    controlConstraint: "联动 L0 [[凭单查询]]（仅看当笔，单结权销）",
  },
  {
    scene: "代理 / 敏感高危单",
    trigger: "代理佣金异动、AB 线打负或敏感站点提款",
    targetQueue: "代理风控专岗",
    dispatchRule: "逐步全面切换[[动态随机派单]]，切断代理线与固定审核员之间的长期对接链路。",
    controlConstraint: "消除固定人情与廉洁风险；全量切流节点[[【待补充】]]",
  },
];

export const CloudShieldDispatchStrategy: React.FC = () => {
  return (
    <section id="section-4.2.2" className="scroll-mt-6 report-module-stack">
      <ReportSubsectionHeader
        title="4.2.2 云盾体系：派单策略"
        rightContent="清退外包 · 资格隔离 · 四维动态随机"
      />

      <div className="report-thesis-rule">
        {highlightNumbers(
          "废除“外包混审 + 机械轮询”的均摊派单，改以[[资格隔离 + 专长定向 + 四维动态随机]]路由机制，确保高危专人审、负载自动均衡且切断固定人情对接。"
        )}
      </div>

      {/* 机制升级对比与四维路由因子 */}
      <div className="bg-[#f3f1ec]/65 border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] p-5 sm:p-6 space-y-5">
        {/* 机制演进对照条 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-4 border-b border-[#e5e2da] text-sm">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#78716c]">原来做法 · 机械均摊与混审敞口</div>
            <p className="text-[#57534e] leading-relaxed">
              {highlightNumbers(
                "按顺序机械轮询平均分单，[[133 名]]外包与总部混审且高低危权限无隔离；体育、代理等复杂单易落入非专岗引发误判，固定对接存在人情与泄密敞口。"
              )}
            </p>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#1b3b82]">现在机制 · 隔离前置与四维随机派审</div>
            <p className="text-[#141413] leading-relaxed">
              {highlightNumbers(
                "先清退全部外包与远程链路（[[0 人 0 订单]]）并实施 L0 凭单隔离，再由系统按[[金额、风险、专长、负载]]四维动态随机匹配至总部全职及专审队列。"
              )}
            </p>
          </div>
        </div>

        {/* 四维动态派审核心因子 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 tabular-nums">
          {dispatchDimensions.map((dim) => (
            <div key={dim.index} className="bg-[#faf9f6] border-t-2 border-t-[#1b3b82] px-4 py-3.5 space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[15px] font-bold text-[#141413]">
                  <span className="text-[#1b3b82] text-xs font-semibold mr-1.5">{dim.index}</span>
                  {dim.name}
                </div>
                <span className="text-xs text-[#57534e] font-medium shrink-0">
                  {highlightNumbers(dim.weightNote)}
                </span>
              </div>
              <p className="text-[13px] text-[#292524] leading-[1.65]">
                {highlightNumbers(dim.rule)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 分场景派单路由矩阵表 */}
      <ReportTableFrame>
        <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr>
              <th className="w-[15%]">订单分层</th>
              <th className="w-[22%]">触发判定边界</th>
              <th className="w-[17%]">目标处理队列</th>
              <th className="w-[26%]">派单路由规则</th>
              <th className="w-[20%]">隔离与时效约束</th>
            </tr>
          </thead>
          <tbody className="tabular-nums text-[13.5px]">
            {dispatchRouteRows.map((row) => (
              <tr key={row.scene}>
                <td className={`font-bold align-top whitespace-nowrap ${row.emphasis ? "text-[#1b3b82]" : "text-[#141413]"}`}>
                  {row.scene}
                </td>
                <td className="text-[#57534e] align-top leading-snug">
                  {highlightNumbers(row.trigger)}
                </td>
                <td className="font-semibold text-[#141413] align-top leading-snug">
                  {highlightNumbers(row.targetQueue)}
                </td>
                <td className="text-[#292524] align-top leading-snug">
                  {highlightNumbers(row.dispatchRule)}
                </td>
                <td className="text-[#57534e] align-top leading-snug">
                  {highlightNumbers(row.controlConstraint)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ReportTableFrame>
    </section>
  );
};

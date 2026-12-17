import React from "react";
import { ReportSectionHeader, ReportSubmoduleHeader, ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface SystemDefectRow {
  id: string;
  category: string;
  difficulty: "大" | "中" | "小";
  frequency: "高" | "低";
  status: string;
  resolvability: string;
  resolvableTone: "high" | "process" | "limit";
  detail: string;
}

const systemDefectRows: SystemDefectRow[] = [
  {
    id: "01",
    category: "无关联跨平台对打",
    difficulty: "大",
    frequency: "高",
    status: "开发中",
    resolvability: "可解决 ≥90%",
    resolvableTone: "high",
    detail: "隐蔽型无关联及跨平台联合对打套利，待跨平台比对维度与新特征规则分批上线拦截。",
  },
  {
    id: "02",
    category: "场馆多钱问题",
    difficulty: "大",
    frequency: "低",
    status: "开发中",
    resolvability: "可解决 ≥90%",
    resolvableTone: "high",
    detail: "场馆异常派彩或余额异常多出资金的场景，待接口校验需求落地。",
  },
  {
    id: "03",
    category: "非结构化线下规则",
    difficulty: "大",
    frequency: "高",
    status: "待人工解决",
    resolvability: "需系统录入或取消特殊规则",
    resolvableTone: "process",
    detail: "部分规则仅线下记录（如额度代存计入红利、流水倍数及超额要求），系统无法识别。",
  },
  {
    id: "04",
    category: "系统流水计算错误",
    difficulty: "大",
    frequency: "高",
    status: "待技术解决",
    resolvability: "技术问题暂无法解决",
    resolvableTone: "limit",
    detail: "系统自动统计已完成流水存在明显偏差，提出一年余暂无法根治，仍需人工核算。",
  },
];

interface ManualRootCauseRow {
  id: string;
  cause: string;
  difficulty: "大" | "中" | "小";
  frequency: "高" | "低";
  status: string;
  resolvability: string;
  resolvableTone: "high" | "process" | "limit";
  analysis: string;
  solution: string;
}

const rootCauseRows: ManualRootCauseRow[] = [
  {
    id: "01",
    cause: "审核时长考核过重",
    difficulty: "小",
    frequency: "高",
    status: "待调整考核",
    resolvability: "可调整考核解决",
    resolvableTone: "high",
    analysis:
      "时长压力迫使审核员优先求快，赌“订单恰好无误或质检漏抽”。转人工订单本就风险高、需时更长，且大部分单已由系统秒放，人工耗时增加并不会拖累全盘均长。",
    solution:
      "[[降低时长考核权重]]；考核口径改为按系统与人工合并的[[全盘整体平均时长]]计算，释放高危单深度排查时间。",
  },
  {
    id: "02",
    cause: "审核单量考核不当",
    difficulty: "小",
    frequency: "高",
    status: "待调整考核",
    resolvability: "可调整考核解决",
    resolvableTone: "high",
    analysis:
      "单量考核进一步诱导追求处理速度而牺牲核查质量；实际上人工订单主要由系统派单决定，审核员并无完全自主控单权。",
    solution:
      "[[降低单量考核权重]]，消除因冲单量导致的草率放行激励。",
  },
  {
    id: "03",
    cause: "审核质量约束不足",
    difficulty: "中",
    frequency: "高",
    status: "待制度落地",
    resolvability: "可制度化解决",
    resolvableTone: "high",
    analysis:
      "质量指标表面权重最高，但缺乏刚性的优胜劣汰与末位淘汰门槛，对漏看系统弹窗提醒等低级失误约束乏力。",
    solution:
      "[[提高质检权重并设红线门槛]]：① 错漏超标停发当月[[全部报酬]]（含底薪与绩效），连续两月不达标[[直接淘汰]]；② 低级错误额外重扣；③ 全面启用[[动态派单匹配策略]]（绩效 × 空闲度）。",
  },
  {
    id: "04",
    cause: "线下人肉规则过于复杂",
    difficulty: "中",
    frequency: "高",
    status: "待规则清理",
    resolvability: "需清理规则并尽量系统化",
    resolvableTone: "process",
    analysis:
      "长期累积数十条口头/线下特殊规则（如额度代存计红利、先发后扣、8 倍改按 16 倍审），严审需 [[15–20 分钟]]根本难以落实，管理与质检陷入自我设限。",
    solution:
      "[[清理老规则、严控新规则]]：① 全面清理不合理规则并极简保留项；② 严禁随意新增线下人肉规则，确需新增须经[[多方评审通过]]后方可执行并尽量系统化。",
  },
  {
    id: "05",
    cause: "复杂流水人工计算易错",
    difficulty: "大",
    frequency: "高",
    status: "待技术解决",
    resolvability: "技术问题暂无法解决",
    resolvableTone: "limit",
    analysis:
      "受系统流水计算不准确影响，仍需人工逐笔核算流水；但计算过程复杂、耗时，极易产生大量计算与审核差错。",
    solution:
      "相关系统需求已提出一年多、技术侧暂无法根治，当前仍须由人工严格核算把关，通过复核校验减少算错。",
  },
];

export const CloudShieldAuditChallenges: React.FC = () => {
  return (
    <section id="section-4.2" className="scroll-mt-6 report-subsection-stack">
      <div className="report-module-stack">
        <ReportSectionHeader title="4.2 当前体系现状：仍存在的问题梳理" />
      </div>

      {/* 一、系统审核：当前 4 类缺陷与应对路径 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="01 系统审核：当前 4 类主要缺陷与解决路径"
        />

        <div className="report-thesis-rule">
          {highlightNumbers(
            "系统侧现存 4 类主要缺陷：[[无关联跨平台对打]]与[[场馆多钱问题]]已在开发中预计可解决 ≥90%，[[非结构化线下规则]]待清理录入，[[系统流水计算错误]]受技术限制仍需人工核对兜底。"
          )}
        </div>

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[860px]">
            <thead>
              <tr>
                <th className="w-[6%]">序号</th>
                <th className="w-[16%]">缺陷类型</th>
                <th className="w-[7%]">难度</th>
                <th className="w-[7%]">频率</th>
                <th className="w-[14%]">当前状态</th>
                <th className="w-[20%]">能否解决</th>
                <th className="w-[30%]">关键说明</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-[13px]">
              {systemDefectRows.map((row) => {
                const difficultyColor =
                  row.difficulty === "大"
                    ? "text-[#9a3412] font-bold"
                    : row.difficulty === "中"
                      ? "text-[#1b3b82] font-semibold"
                      : "text-[#57534e] font-medium";
                const frequencyColor =
                  row.frequency === "高"
                    ? "text-[#9a3412] font-semibold"
                    : "text-[#57534e] font-medium";
                const solveColor =
                  row.resolvableTone === "high"
                    ? "text-[#1b3b82] font-semibold"
                    : row.resolvableTone === "process"
                      ? "text-[#0f766e] font-semibold"
                      : "text-[#78716c] font-medium";

                return (
                  <tr key={row.id}>
                    <td className="font-semibold text-[#78716c] align-top">{row.id}</td>
                    <td className="font-bold text-[#141413] align-top whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className={`align-top whitespace-nowrap ${difficultyColor}`}>
                      {row.difficulty}
                    </td>
                    <td className={`align-top whitespace-nowrap ${frequencyColor}`}>
                      {row.frequency}
                    </td>
                    <td className="text-[#292524] align-top whitespace-nowrap">
                      {row.status}
                    </td>
                    <td className={`align-top ${solveColor}`}>
                      {highlightNumbers(row.resolvability)}
                    </td>
                    <td className="text-[#57534e] align-top leading-relaxed">
                      {highlightNumbers(row.detail)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 二、人工审核：根因剖析与解决思路 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="02 人工审核：根因剖析与解决思路"
        />

        <div className="report-thesis-rule">
          {highlightNumbers(
            "质检归因结论：常见错误类型早已反复宣贯，[[仅极少部分源于方法不熟]]；绝大多数反复出错，源于[[时长/单量考核导向偏差]]、[[质量考核约束缺位]]、[[复杂流水人工计算易错]]及[[线下规则过载]]。"
          )}
        </div>

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr>
                <th className="w-[6%]">序号</th>
                <th className="w-[17%]">根因类型</th>
                <th className="w-[7%]">难度</th>
                <th className="w-[7%]">频率</th>
                <th className="w-[13%]">当前状态</th>
                <th className="w-[19%]">能否解决</th>
                <th className="w-[31%]">关键说明</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-[13px]">
              {rootCauseRows.map((row) => {
                const difficultyColor =
                  row.difficulty === "大"
                    ? "text-[#9a3412] font-bold"
                    : row.difficulty === "中"
                      ? "text-[#1b3b82] font-semibold"
                      : "text-[#57534e] font-medium";
                const frequencyColor =
                  row.frequency === "高"
                    ? "text-[#9a3412] font-semibold"
                    : "text-[#57534e] font-medium";
                const solveColor =
                  row.resolvableTone === "high"
                    ? "text-[#1b3b82] font-semibold"
                    : row.resolvableTone === "process"
                      ? "text-[#0f766e] font-semibold"
                      : "text-[#78716c] font-medium";

                return (
                  <tr key={row.id}>
                    <td className="font-semibold text-[#78716c] align-top">{row.id}</td>
                    <td className="font-bold text-[#141413] align-top whitespace-nowrap">
                      {row.cause}
                    </td>
                    <td className={`align-top whitespace-nowrap ${difficultyColor}`}>
                      {row.difficulty}
                    </td>
                    <td className={`align-top whitespace-nowrap ${frequencyColor}`}>
                      {row.frequency}
                    </td>
                    <td className="text-[#292524] align-top whitespace-nowrap">
                      {row.status}
                    </td>
                    <td className={`align-top ${solveColor}`}>
                      {highlightNumbers(row.resolvability)}
                    </td>
                    <td className="text-[#57534e] align-top leading-relaxed space-y-1">
                      <div>
                        <span className="font-semibold text-[#292524]">剖析：</span>
                        {highlightNumbers(row.analysis)}
                      </div>
                      <div className="text-[#141413]">
                        <span className="font-semibold text-[#1b3b82]">思路：</span>
                        {highlightNumbers(row.solution)}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>
    </section>
  );
};

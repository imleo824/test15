import React, { useState } from "react";
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import {
  chartAxisTick,
  chartBarRadius,
  chartColors,
  chartTooltipStyle,
  chartTooltipItemStyle,
} from "./chartStyles";
import {
  ReportChartCard,
  ReportChartLegend,
  ReportKeyMetrics,
  ReportSectionHeader,
  ReportStepPipeline,
  ReportSubmoduleHeader,
  ReportSubsectionHeader,
  ReportTableFrame
} from "../../ReportSections";
import { highlightNumbers, SummaryBox } from "./utils";
import { SmartDispatchOrderStructure } from "./SmartDispatchOrderStructure";
import { SystemAuditMonthlyTrendChart } from "./SystemAuditMonthlyTrendChart";

const maskStrategyName = (name: string): string => {
  if (name === "……") return "……";
  if (name.startsWith("标签")) return name;
  if (name.length <= 2) return `${name[0]}**`;
  if (name.length === 3) return `${name[0]}**${name[2]}`;
  if (name.length === 4) return `${name[0]}**${name[3]}`;
  if (name.length <= 6) return `${name[0]}**${name.slice(2, 4)}**${name[name.length - 1]}`;
  const len = name.length;
  const p1 = name[0];
  const p2 = name.slice(Math.floor(len / 3), Math.floor(len / 3) + 2);
  const p3 = name[len - 1];
  return `${p1}**${p2}**${p3}`;
};

const abnormalScanItems = [
  { category: "账户", seq: 5, name: "命中高危险标签", score: "+25分" },
  { category: "环境", seq: 9, name: "使用新设备IP首提", score: "+15分" },
  { category: "内控", seq: 16, name: "短时提款次数过多", score: "+15分" },
  { category: "红利", seq: 21, name: "领取特邀红利超额", score: "+30分" },
  { category: "行为", seq: 31, name: "快进快出", score: "+20分" },
];

export const SystemAuditEvolutionSection: React.FC = () => {
  const [showAllScanRows, setShowAllScanRows] = useState(false);
  const [showWeeklyTuningDetail, setShowWeeklyTuningDetail] = useState(false);

  return (
    <div id="section-system-audit-evolution" className="report-chapter-content">
      {/* 4.1 审单模式演进 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="4.1 审单模式演进" />

        <SummaryBox
          variant="module"
          lead="9 月 30 日全量上线后，系统审核占比由 50.0% 提升至 [[65.0%]]（+15.0pp），人工审核压降至 35.0%（逐步接近 75% / 25% 安全边界）。"
        >
          {highlightNumbers(
            "从 2025 年开始历经多轮迭代后，在 2026 年 9 月开展灰度验证并于 9 月 30 日正式全量上线，全面确立[[系统自动为主、人工复核为辅]]的审单格局。"
          )}
        </SummaryBox>

        <ReportKeyMetrics
          columns={3}
          items={[
            {
              label: "原来（基线） · 系统 / 人工",
              value: "50.0% / 50.0%",
              note: "系统与人工均等分担审单压力",
            },
            {
              label: "现在（9.30全量） · 系统 / 人工",
              value: "65.0% / 35.0%",
              note: "系统占比 +15.0pp ↑ · 人工占比 -15.0pp ↓",
              emphasis: true,
            },
            {
              label: "安全边界（上限） · 系统 / 人工",
              value: "75.0% / 25.0%",
              note: "距系统上限剩余空间 +10.0pp ↑",
            },
          ]}
        />

        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="系统出单安全边界（75% 上限拆解）"
            rightContent={<span>多账号高危关联约 15% + 历史带标存量约 10% = 25% 人工防线</span>}
          />

          <ReportTableFrame>
            <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr>
                  <th className="w-[24%]">订单结构层级（100%）</th>
                  <th className="w-[20%] text-right">占比区间</th>
                  <th className="w-[56%]">成因与风控处置逻辑</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200 tabular-nums">
                <tr>
                  <td className="font-semibold text-slate-950 align-top">
                    <div>人工防线</div>
                    <div className="text-sm font-normal text-slate-600 mt-0.5">固定人工复核比例</div>
                  </td>
                  <td className="text-right font-semibold text-slate-900 align-top">
                    <div>25%</div>
                    <div className="text-sm font-normal text-slate-600 mt-0.5">约 25% · 安全边界</div>
                  </td>
                  <td className="text-slate-700 leading-relaxed align-top">
                    {highlightNumbers(
                      "平台多账号关联占比达 80% 左右，经策略规则识别后高风险关联占 [[约 15%]]（须转人工资产核验）；历史带标存量经多轮去重清理后仍占 [[约 10%]]（触发标签仍需人工复核）。两项合计约 25%，必须由人工复核把关以防范风险漏过。"
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold text-slate-950 align-top">
                    <div>剩余空间</div>
                    <div className="text-sm font-normal text-slate-600 mt-0.5">逼近系统出单上限</div>
                  </td>
                  <td className="text-right font-semibold text-slate-900 align-top">
                    10% ~ 15%
                  </td>
                  <td className="text-slate-700 leading-relaxed align-top">
                    {highlightNumbers(
                      "距系统出单安全边界（75%）仅存 [[10% ~ 15%]] 的理论提升空间。"
                    )}
                  </td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="font-semibold text-slate-950 align-top">
                    <div className="text-[#1e40af]">阶段数据</div>
                    <div className="text-sm font-normal text-slate-600 mt-0.5">当前系统运行水平</div>
                  </td>
                  <td className="text-right font-bold text-[#1e40af] align-top">
                    60% ~ 65%
                  </td>
                  <td className="text-slate-800 leading-relaxed align-top">
                    {highlightNumbers(
                      "低风险订单自动秒级放行，覆盖大部分常态业务场景，已释放理论自动化空间的 [[约 85%]]。"
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </ReportTableFrame>
        </div>
      </div>

      {/* 4.2 带来核心收益 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="4.2 带来核心收益" />

        <SummaryBox
          variant="module"
          lead="系统出单规模净增 75w 单（[[250w ➔ 325w 单，+30.0%]]），全盘平均时效缩短至 [[2.96 分钟]]（提速 +28.2%），外包差错压降至近零，月度综合收益 [[约 250w / 月]]。"
        />

        <ReportKeyMetrics
          columns={3}
          items={[
            {
              label: "自动审单扩容（500w 总单量测算）",
              value: "250w ➔ 325w 单",
              note: "系统占比 50.0% ➔ 65.0%，净增 75w 单 (+30.0%)",
              emphasis: true,
            },
            {
              label: "审核时效提速（加权平均停留）",
              value: "4.13分 ➔ 2.96分",
              note: "全盘平均缩短 1.17 分钟，提速 +28.2%",
            },
            {
              label: "综合降本止损（月度经济价值）",
              value: "约 250w / 月",
              note: "外包省本近 100w + 止损 50w+ + 总部理论降本约 100w",
              emphasis: true,
            },
          ]}
        />

        {/* 统一核心收益拆解表（降本 · 提速 · 提质） */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="核心收益拆解（降本 · 提速 · 提质）"
            rightContent={<span>1–9 月均值 / 原基线 ➔ 9.30 全量节点</span>}
          />

          <ReportTableFrame>
            <table className="report-standard-table w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
                  <th className="py-3 px-3.5 w-[16%]">收益维度</th>
                  <th className="py-3 px-3.5 w-[16%]">评估对象</th>
                  <th className="py-3 px-3.5 w-[14%] text-right">基线 / 参照</th>
                  <th className="py-3 px-3.5 w-[13%] text-right bg-slate-100/80">9.30 节点</th>
                  <th className="py-3 px-3.5 w-[12%] text-right">变化幅度</th>
                  <th className="py-3 px-3.5 w-[29%]">核心价值与业务解读</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200 tabular-nums text-sm sm:text-base">
                {/* 01 降本 */}
                <tr>
                  <td rowSpan={3} className="py-3.5 px-3.5 align-middle bg-slate-50/50 border-r border-slate-200">
                    <div className="font-semibold text-slate-950">
                      <span className="text-[#1e40af] mr-1.5">01</span>降低成本
                    </div>
                    <div className="text-sm text-slate-600 mt-0.5">约 250w / 月</div>
                  </td>
                  <td className="py-3 px-3.5 font-semibold text-slate-950 align-top">系统出单</td>
                  <td className="py-3 px-3.5 text-right text-slate-600 align-top">50.4%</td>
                  <td className="py-3 px-3.5 text-right font-bold text-[#1e40af] bg-slate-50/70 align-top">65.0%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1e40af] align-top">+29.0%</td>
                  <td className="py-3 px-3.5 text-slate-700 leading-relaxed align-top">
                    {highlightNumbers("低风险订单秒级直出，[[占比净增 14.6pp]]（1-8 月均值 49.77%）。")}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-slate-950 align-top">外包审单</td>
                  <td className="py-3 px-3.5 text-right text-slate-600 align-top">9.7%</td>
                  <td className="py-3 px-3.5 text-right font-bold text-[#1e40af] bg-slate-50/70 align-top">0.6%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1e40af] align-top">-93.8%</td>
                  <td className="py-3 px-3.5 text-slate-700 leading-relaxed align-top">
                    {highlightNumbers("释放 100+ 人力，省本近 100w/月 + 减损 50w+/月 = [[150w/月]]。")}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-slate-950 align-top">总部人工</td>
                  <td className="py-3 px-3.5 text-right text-slate-600 align-top">40.0%</td>
                  <td className="py-3 px-3.5 text-right font-bold text-slate-950 bg-slate-50/70 align-top">34.4%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-slate-950 align-top">-14.0%</td>
                  <td className="py-3 px-3.5 text-slate-700 leading-relaxed align-top">
                    {highlightNumbers("减少 25w+ 单、释放约 30 人工作量，理论降本[[约 100w/月]]。")}
                  </td>
                </tr>

                {/* 02 提速 */}
                <tr>
                  <td rowSpan={3} className="py-3.5 px-3.5 align-middle bg-slate-50/50 border-r border-slate-200">
                    <div className="font-semibold text-slate-950">
                      <span className="text-[#1e40af] mr-1.5">02</span>提升时效
                    </div>
                    <div className="text-sm text-slate-600 mt-0.5">单均 -1.17 分</div>
                  </td>
                  <td className="py-3 px-3.5 font-semibold text-slate-950 align-top">全盘均长</td>
                  <td className="py-3 px-3.5 text-right text-slate-600 align-top">4.13分</td>
                  <td className="py-3 px-3.5 text-right font-bold text-[#1e40af] bg-slate-50/70 align-top">2.96分</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1e40af] align-top">+28.2%</td>
                  <td className="py-3 px-3.5 text-slate-700 leading-relaxed align-top">
                    500w 单测算加权停留由 4.13 分降至 2.96 分，净省 1.17 分钟。
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-slate-950 align-top">优质客户 (65%)</td>
                  <td className="py-3 px-3.5 text-right text-slate-600 align-top">原约 8 分</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-slate-950 bg-slate-50/70 align-top">系统自动</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1e40af] align-top">15秒内</td>
                  <td className="py-3 px-3.5 text-slate-700 leading-relaxed align-top">
                    {highlightNumbers("新增释放的 75w 单与存量优质单（共 325w 单）[[秒级放行]]。")}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-slate-950 align-top">风险玩家 (35%)</td>
                  <td className="py-3 px-3.5 text-right text-slate-600 align-top">混杂排查</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-slate-950 bg-slate-50/70 align-top">多维复核</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-slate-950 align-top">10分内</td>
                  <td className="py-3 px-3.5 text-slate-700 leading-relaxed align-top">
                    系统预审输出清晰风险提示，专业人工聚焦复核 10 分钟内闭环。
                  </td>
                </tr>

                {/* 03 提质 */}
                <tr>
                  <td rowSpan={3} className="py-3.5 px-3.5 align-middle bg-slate-50/50 border-r border-slate-200">
                    <div className="font-semibold text-slate-950">
                      <span className="text-[#1e40af] mr-1.5">03</span>提升质量
                    </div>
                    <div className="text-sm text-slate-600 mt-0.5">差错率 -48.9%</div>
                  </td>
                  <td className="py-3 px-3.5 font-semibold text-slate-950 align-top">系统自比</td>
                  <td className="py-3 px-3.5 text-right text-slate-600 align-top">0.141%</td>
                  <td className="py-3 px-3.5 text-right font-bold text-[#1e40af] bg-slate-50/70 align-top">0.072%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1e40af] align-top">+1.96倍</td>
                  <td className="py-3 px-3.5 text-slate-700 leading-relaxed align-top">
                    {highlightNumbers("系统规模扩大的同时，自身质检差错率由 0.141% 降至 [[0.072%]]。")}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-slate-950 align-top">对比外包</td>
                  <td className="py-3 px-3.5 text-right text-slate-600 align-top">1.910%</td>
                  <td className="py-3 px-3.5 text-right font-bold text-[#1e40af] bg-slate-50/70 align-top">0.072%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1e40af] align-top">+26.5倍</td>
                  <td className="py-3 px-3.5 text-slate-700 leading-relaxed align-top">
                    基本清零高差错外包审核，消除外包质量波动与内控隐患。
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3.5 font-semibold text-slate-950 align-top">对比总部</td>
                  <td className="py-3 px-3.5 text-right text-slate-600 align-top">0.840%</td>
                  <td className="py-3 px-3.5 text-right font-bold text-[#1e40af] bg-slate-50/70 align-top">0.072%</td>
                  <td className="py-3 px-3.5 text-right font-semibold text-[#1e40af] align-top">+11.6倍</td>
                  <td className="py-3 px-3.5 text-slate-700 leading-relaxed align-top">
                    系统稳定性优于一般人审，释放总部人力专注高危复杂大额单。
                  </td>
                </tr>
              </tbody>
            </table>
          </ReportTableFrame>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed tabular-nums">
            注：加权时效口径 = 系统放行（平均 15 秒 = 0.25 分钟）+ 人工审核（平均 8.0 分钟）；原时效 50.0%×0.25 + 50.0%×8.0 = 4.13 分钟，现时效 65.0%×0.25 + 35.0%×8.0 = 2.96 分钟，综合提速 (4.13 - 2.96) / 4.13 = +28.2%。
          </p>
        </div>

        {/* 各角色订单结构演进与系统出单月度趋势图 */}
        <div className="flex flex-col gap-6 pt-1">
          <SmartDispatchOrderStructure />
          <SystemAuditMonthlyTrendChart />
        </div>
      </div>

      {/* 4.3 智能风控体系架构 */}
      <div id="section-cloud-shield-system" className="report-subsection-stack">
        {/* 4.3 标题与全局一句话总结 */}
        <div className="report-module-stack">
          <ReportSectionHeader title="4.3 云盾风控体系" />
          <SummaryBox
            variant="module"
            lead="围绕规则策略、数据对接、风险评分、动态派单、跨站关联与审核辅助工具六大能力建设[[云盾风控体系]]，界定系统自动放行与人工复审边界。"
          />
        </div>

        {/* 4.3.1 关键机制优化前后对比 */}
        <div className="report-module-stack">
          <ReportSubsectionHeader
            title="4.3.1 云盾体系 · 关键优化对比"
            rightContent={
              <p className="text-sm sm:text-base text-slate-600 font-normal tabular-nums">
                从 <span className="font-semibold text-slate-900">2025 年四季度</span>规划至 <span className="font-semibold text-slate-900">2026 年三季度</span>完成机制优化
              </p>
            }
          />

          <ReportTableFrame>
            <table className="report-standard-table w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr>
                  <th className="w-[18%]">优化维度</th>
                  <th className="w-[16%]">治理前基线</th>
                  <th className="w-[15%]">升级举措</th>
                  <th className="w-[15%]">治理后能力</th>
                  <th className="w-[36%]">业务场景与成效</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {[
                  {
                    dimension: "变化 1：补充套利识别规则",
                    tag: "规则策略",
                    before: "无套利策略 (仅粗放额度判定)",
                    upgrade: "+29 项套利规则",
                    after: "补充专项套利规则",
                    scenario: "原来大额盈利一律转人工，误拦截率较高；现在系统[[自动识别全包、对打、打水、关联、快进快出、租卖号]]等套利行为并拦截异常，正常玩家自动放行。",
                  },
                  {
                    dimension: "变化 2：外部数据直连",
                    tag: "数据对接",
                    before: "无系统接口直连",
                    upgrade: "秒级 API 接口直连",
                    after: "三方场馆数据互通",
                    scenario: "原来专员需手动登录三方场馆逐笔查单；现在核心场馆已实现[[接口秒级直连]]，实时共享风控注单与实时数据。",
                  },
                  {
                    dimension: "变化 3：智能决策模型",
                    tag: "风险评分",
                    before: "无风险评分体系",
                    upgrade: "模型量化分级",
                    after: "引入动态风险评分",
                    scenario: "原来凭专员经验主观判定，尺度易漂移；现在结合行为特征[[实时计算动态风险分]]，低风险秒级放行，高风险自动触发人工复核。",
                  },
                  {
                    dimension: "变化 4：智能派单机制",
                    tag: "动态派单",
                    before: "简单机械轮询",
                    upgrade: "多因子匹配算法",
                    after: "多因子智能派单",
                    scenario: "原来工单机械轮询派单；现在根据[[风险等级、业务类型与审核员专长智能派单]]（复杂套利单派资深专家，基础单派普通专员）。",
                  },
                  {
                    dimension: "变化 5：跨站关联识别",
                    tag: "跨站关联",
                    before: "无跨站关联分析能力",
                    upgrade: "跨站关联打通",
                    after: "跨站关联即时识别",
                    scenario: "历史拦截高危单 70%+ 存在关联，过去为主要盲区；现在自动放行前实时识别比对跨站设备、手机、地址等特征，[[完善跨站关联识别]]。",
                  },
                  {
                    dimension: "变化 6：风控工具支持",
                    tag: "审核工具",
                    before: "传统人工手工核查",
                    upgrade: "集中化工具集成",
                    after: "引入审核辅助工具",
                    scenario: "原来排查关联需跨系统人工比对；现在[[一键生成关联图谱]]并由系统自动标识异常，辅助人工高效准确决策。",
                  },
                ].map((row, idx) => (
                  <tr key={idx}>
                    <td className="align-top">
                      <div className="font-semibold text-slate-950">{row.dimension}</div>
                      <div className="text-sm text-slate-600 mt-0.5">{row.tag}</div>
                    </td>
                    <td className="text-slate-600 align-top">{row.before}</td>
                    <td className="font-semibold text-[#1e40af] align-top">{row.upgrade}</td>
                    <td className="font-semibold text-slate-950 align-top">{row.after}</td>
                    <td className="text-slate-700 leading-relaxed align-top">
                      {highlightNumbers(row.scenario)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ReportTableFrame>
        </div>

        {/* 4.3.2 云盾体系 · 运行流程 */}
        <div className="report-module-stack">
          <ReportSubsectionHeader
            title="4.3.2 云盾体系 · 运行流程"
          />

          {/* 框架说明 */}
          <SummaryBox
            variant="module"
            lead="云盾按「[[策略扫描 ➔ 风险评分 ➔ 动态派单 ➔ 复盘校准]]」四步闭环运转；阶段 4 质检与处置样本每周回流至阶段 1 策略库持续校准（[[4 ➔ 1 反馈校准]]）。"
          />

          <ReportStepPipeline
            columns={4}
            steps={[
              { index: 1, title: "提款策略扫描", subtitle: "50+ 项规则校验", status: "分值 + 组合触发", statusType: "neutral" },
              { index: 2, title: "计算风险分数", subtitle: "分值累加 + 策略组合", status: "量化判定放行线", statusType: "neutral" },
              { index: 3, title: "派单动态匹配", subtitle: "系统直出 / 人工专审", status: "双向精准派发", statusType: "neutral" },
              { index: 4, title: "复盘反馈校准", subtitle: "复核样本回流校准", status: "4 ➔ 1 反馈校准", statusType: "success" },
            ]}
          />

            {/* 4 大核心阶段：各阶段详细内容 */}
            <div className="report-subsection-stack">
              {/* 阶段 1：对应上方【1. 提款策略扫描】 */}
              <div className="report-module-stack">
                <ReportSubmoduleHeader title="阶段一 · 提款策略扫描" />

                    {/* 双重转人工触发机制（规范三线表，消除嵌套子框） */}
                    <ReportTableFrame>
                      <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
                        <thead>
                          <tr>
                            <th className="w-[24%]">触发逻辑</th>
                            <th className="w-[54%]">计算口径与规则配置</th>
                            <th className="w-[22%] text-right">触发门槛</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                          <tr>
                            <td className="align-top">
                              <div className="font-semibold text-slate-950">逻辑一：风险分值累加</div>
                              <div className="text-sm text-slate-600 mt-0.5">策略分 + 标签分</div>
                            </td>
                            <td className="text-slate-700 leading-relaxed align-top">
                              {highlightNumbers(
                                "∑ 综合风险总分 = 策略规则得分（50+ 项动态策略实时扫描计分） + 标签配置得分（每个风控标签独立配分，命中自动累加）。"
                              )}
                            </td>
                            <td className="text-right font-semibold text-[#1e40af] tabular-nums align-top">
                              ≥ xx分（如 ≥ 60分）自动转人工
                            </td>
                          </tr>
                          <tr>
                            <td className="align-top">
                              <div className="font-semibold text-slate-950">逻辑二：特定策略组合强转</div>
                              <div className="text-sm text-slate-600 mt-0.5 tabular-nums">VIP差异化 · 30+组合/级</div>
                            </td>
                            <td className="text-slate-700 leading-relaxed align-top">
                              {highlightNumbers(
                                "即使[[总风险分数不高（未达门槛）]]，只要命中高危特定策略组合（如：特殊类型上分 + 快进快出），按 VIP 等级差异化配置（每级 30+ 项高危组合）防止低分高风险漏检。"
                              )}
                            </td>
                            <td className="text-right font-semibold text-[#1e40af] align-top">
                              命中组合即刻转人工
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </ReportTableFrame>

                    {/* 策略与标签扫描明细 标题 */}
                    <div className="report-module-stack pt-2">
                      <ReportSubmoduleHeader
                        title="策略与标签扫描释义"
                        rightContent={
                          <div className="flex flex-wrap items-center gap-3">
                            <span>50+ 规则 / 100+ 特征 · 示例累计 105 分（&gt; 60 分门槛阻断）</span>
                            <button
                              type="button"
                              onClick={() => setShowAllScanRows((prev) => !prev)}
                              className="print:hidden border border-slate-300 bg-white px-2.5 py-1 text-sm font-medium text-slate-800 hover:border-slate-500 hover:text-slate-950 transition-colors cursor-pointer"
                            >
                              {showAllScanRows ? "仅看异常命中项 (5 项)" : "展开全部 41 项扫描示意"}
                            </button>
                          </div>
                        }
                      />
                    </div>

                    {/* 5列策略扫描结果表格：默认聚焦 5 项异常加分项，可一键展开全量 41 项扫描示意 */}
                    <ReportTableFrame>
                      <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 text-slate-900 font-semibold border-b border-slate-300">
                            <th className="w-[14%] text-center">分类</th>
                            <th className="w-[8%] text-center">序号</th>
                            <th className="w-[46%] text-left">名称</th>
                            <th className="w-[16%] text-center">扫描结果</th>
                            <th className="w-[16%] text-right">风险分数</th>
                          </tr>
                        </thead>
                        {!showAllScanRows ? (
                          <tbody className="divide-y divide-slate-100 text-sm sm:text-base tabular-nums">
                            {abnormalScanItems.map((item) => (
                              <tr key={item.seq} className="bg-slate-50/80">
                                <td className="py-2 px-3 font-semibold text-slate-900 bg-slate-50 text-center border-r border-slate-200">
                                  {item.category}
                                </td>
                                <td className="py-2 px-3 text-center text-sm text-slate-600 font-medium">
                                  {item.seq}
                                </td>
                                <td className="py-2 px-3 text-left text-slate-950 font-semibold">
                                  <div className="flex items-center justify-start gap-1.5 text-left w-full">
                                    <span className="font-medium text-sm text-slate-600 shrink-0">
                                      【{item.category}】
                                    </span>
                                    <span className="tracking-tight text-left">
                                      {maskStrategyName(item.name)}
                                    </span>
                                  </div>
                                </td>
                                <td className="py-2 px-3 text-center">
                                  <span className="font-bold text-[#1e40af] text-sm">异常</span>
                                </td>
                                <td className="py-2 px-3 text-right text-sm font-bold text-[#1e40af]">
                                  {item.score}
                                </td>
                              </tr>
                            ))}
                            <tr className="bg-white text-slate-600">
                              <td className="py-2 px-3 text-center font-medium border-r border-slate-200">其他 9 类</td>
                              <td className="py-2 px-3 text-center text-sm">其余</td>
                              <td className="py-2 px-3 text-left text-sm">
                                账户、环境、内控、红利、新手、行为、盈利、游戏、标签其余 36 项示意均呈正常（0分），已默认折叠以聚焦命中项
                              </td>
                              <td className="py-2 px-3 text-center text-sm">正常</td>
                              <td className="py-2 px-3 text-right text-sm font-semibold text-slate-950">累计 105 分</td>
                            </tr>
                          </tbody>
                        ) : (
                        <tbody className="divide-y divide-slate-100 text-sm sm:text-base">
                          {(() => {
                            let globalIndex = 0;
                            return [
                              {
                                category: "账户",
                                items: [
                                  { name: "存在关联账号", score: "0分", isError: false },
                                  { name: "新绑提款账户后首提", score: "0分", isError: false },
                                  { name: "命中高危险标签审核挂起", score: "0分", isError: false },
                                  { name: "敏感资料变更后首提", score: "0分", isError: false },
                                  { name: "命中高危险标签", score: "+25分", isError: true },
                                  { name: "白名单", score: "0分", isError: false },
                                  { name: "场馆钱包负数", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "环境",
                                items: [
                                  { name: "使用新设备IP首提", score: "+15分", isError: true },
                                  { name: "银行卡为海南地区", score: "0分", isError: false },
                                  { name: "提款IP为海南地区", score: "0分", isError: false },
                                  { name: "模拟器登录特征", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "内控",
                                items: [
                                  { name: "特殊上分类型", score: "0分", isError: false },
                                  { name: "N次提款未过人工审核", score: "0分", isError: false },
                                  { name: "短时提款次数过多", score: "+15分", isError: true },
                                  { name: "流水不达标", score: "0分", isError: false },
                                  { name: "N天内的首次提款", score: "0分", isError: false },
                                  { name: "场馆转账失败退回", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "红利",
                                items: [
                                  { name: "领取特邀红利超额", score: "+30分", isError: true },
                                  { name: "高红利占比", score: "0分", isError: false },
                                  { name: "领取红利后首提", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "新手",
                                items: [
                                  { name: "前N次提款", score: "0分", isError: false },
                                  { name: "红利超过限定额度", score: "0分", isError: false },
                                  { name: "大额提款", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "行为",
                                items: [
                                  { name: "命中多个套利特征", score: "0分", isError: false },
                                  { name: "睡眠账号", score: "0分", isError: false },
                                  { name: "租卖号", score: "0分", isError: false },
                                  { name: "快进快出", score: "+20分", isError: true },
                                  { name: "机器下注", score: "0分", isError: false },
                                  { name: "单人单线", score: "0分", isError: false },
                                  { name: "批量打水", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "盈利",
                                items: [
                                  { name: "高盈利率", score: "0分", isError: false },
                                  { name: "高盈利审核挂起", score: "0分", isError: false },
                                  { name: "短时提款金额过大", score: "0分", isError: false },
                                  { name: "高盈利倍数", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "游戏",
                                items: [
                                  { tag: "体育", name: "低赔率注单占比高", score: "0分", isError: false },
                                  { tag: "体育", name: "有二次结算注单", score: "0分", isError: false },
                                  { tag: "体育", name: "B端-下注行为异常", score: "0分", isError: false },
                                  { tag: "真人", name: "B端-下注行为异常", score: "0分", isError: false },
                                  { tag: "棋牌", name: "命中多个套利特征", score: "0分", isError: false },
                                  { tag: "棋牌", name: "全包", score: "0分", isError: false },
                                  { tag: "彩票", name: "全包", score: "0分", isError: false },
                                  { tag: "彩票", name: "高盈利额", score: "0分", isError: false },
                                  { tag: "电子", name: "卡免费", score: "0分", isError: false },
                                  { tag: "电子", name: "B端-下注行为异常", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              },
                              {
                                category: "标签",
                                items: [
                                  { name: "标签1", score: "0分", isError: false },
                                  { name: "标签2", score: "0分", isError: false },
                                  { name: "标签3", score: "0分", isError: false },
                                  { name: "……", score: "-", isError: false }
                                ]
                              }
                            ].map((group, groupIdx) => (
                              <React.Fragment key={groupIdx}>
                                {group.items.map((sub: any, itemIdx) => {
                                  globalIndex += 1;
                                  const currentSeq = globalIndex;
                                  const gameBgClass = sub.isError
                                    ? "bg-slate-50/80"
                                    : "bg-white";

                                  const displayTag = sub.tag || group.category;

                                  return (
                                    <tr
                                      key={itemIdx}
                                      className={gameBgClass}
                                    >
                                      {itemIdx === 0 && (
                                        <td
                                          rowSpan={group.items.length}
                                          className="py-2 px-3 font-semibold text-slate-900 bg-slate-50 align-middle text-center border-r border-slate-200"
                                        >
                                          {group.category}
                                        </td>
                                      )}
                                      <td className="py-1.5 px-3 text-center text-sm text-slate-600 font-medium tabular-nums">
                                        {currentSeq}
                                      </td>
                                      <td className={`py-1.5 px-3 text-left ${
                                        sub.name === "……"
                                          ? "text-slate-500 text-sm"
                                          : sub.isError
                                          ? "text-slate-950 font-semibold"
                                          : "text-slate-800 font-medium"
                                      }`}>
                                        <div className="flex items-center justify-start gap-1.5 text-left w-full">
                                          {sub.name !== "……" && (
                                            <span className="font-medium text-sm text-slate-600 shrink-0">
                                              【{displayTag}】
                                            </span>
                                          )}
                                          <span className="tracking-tight text-left">
                                            {maskStrategyName(sub.name)}
                                          </span>
                                        </div>
                                      </td>
                                      <td className="py-1.5 px-3 text-center">
                                        {sub.isError ? (
                                          <span className="font-bold text-[#1e40af] text-sm">
                                            异常
                                          </span>
                                        ) : (
                                          <span className={`font-medium text-slate-600 text-sm ${sub.name === "……" ? "opacity-75" : ""}`}>
                                            正常
                                          </span>
                                        )}
                                      </td>
                                      <td className="py-1.5 px-3 text-right text-sm tabular-nums">
                                        {sub.isError ? (
                                          <span className="font-bold text-[#1e40af]">
                                            {sub.score}
                                          </span>
                                        ) : sub.name === "……" ? (
                                          <span className="text-slate-500">{sub.score}</span>
                                        ) : (
                                          <span className="text-slate-600 font-medium">{sub.score}</span>
                                        )}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </React.Fragment>
                            ));
                          })()}
                        </tbody>
                        )}
                      </table>
                    </ReportTableFrame>
                  </div>

                {/* 阶段 2：对应上方【2. 计算风险分数】 */}
                <div className="report-module-stack">
                  <ReportSubmoduleHeader
                    title="阶段二 · 计算风险分数"
                    rightContent={<span>4 步处理流程示意</span>}
                  />

                  <ReportTableFrame>
                    <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
                      <thead>
                        <tr>
                          <th className="w-[22%]">判定步骤</th>
                          <th className="w-[50%]">核心处理机制</th>
                          <th className="w-[28%] text-right">判例说明</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-slate-200 tabular-nums">
                        <tr>
                          <td className="font-semibold text-slate-950 align-top">
                            <span className="text-[#1e40af] mr-1.5">01</span>计算分数
                          </td>
                          <td className="text-slate-700 leading-relaxed align-top">
                            {highlightNumbers(
                              "依据阶段一策略特征校验，逐项计算各风险特征加权分值（如：命中高危标签 +25分、快进快出 +20分）。"
                            )}
                          </td>
                          <td className="text-right text-slate-600 align-top">特征因子加权计分</td>
                        </tr>
                        <tr>
                          <td className="font-semibold text-slate-950 align-top">
                            <span className="text-[#1e40af] mr-1.5">02</span>总分汇总
                          </td>
                          <td className="text-slate-700 leading-relaxed align-top">
                            多项风险特征评分加权汇总，输出当前提款申请单的总风险分值。
                          </td>
                          <td className="text-right font-semibold text-slate-950 align-top">累计得分 105 分</td>
                        </tr>
                        <tr>
                          <td className="font-semibold text-slate-950 align-top">
                            <span className="text-[#1e40af] mr-1.5">03</span>比较参数
                          </td>
                          <td className="text-slate-700 leading-relaxed align-top">
                            比对风控安全放行线阈值参数（如：规则放行线 60 分），或比对高危特定策略组合命中状态。
                          </td>
                          <td className="text-right font-semibold text-slate-900 align-top">105 分 ≥ 60 分 / 组合命中</td>
                        </tr>
                        <tr className="bg-slate-50/70">
                          <td className="font-semibold text-slate-950 align-top">
                            <span className="text-[#1e40af] mr-1.5">04</span>判定放行或转人工
                          </td>
                          <td className="text-slate-800 leading-relaxed align-top">
                            {highlightNumbers(
                              "超出放行安全分值（≥ 60 分）或命中高危特定组合（低分强转），均[[直接转人工复审]]；未超线且未中组合则放行。"
                            )}
                          </td>
                          <td className="text-right font-bold text-[#1e40af] align-top">➔ 阻断转人工复审</td>
                        </tr>
                      </tbody>
                    </table>
                  </ReportTableFrame>
                </div>

                {/* 阶段 3：对应上方【3. 派单动态匹配】 */}
                <div className="report-module-stack">
                  <ReportSubmoduleHeader
                    title="阶段三 · 派单动态匹配"
                    rightContent={<span className="font-semibold text-slate-700">订单特征 × 审核员能力 · 双向加权匹配</span>}
                  />

                  <ReportTableFrame>
                    <table className="report-standard-table w-full text-left border-collapse min-w-[700px]">
                      <thead>
                        <tr>
                          <th className="w-[18%]">匹配维度</th>
                          <th className="w-[26%]">订单特征输入</th>
                          <th className="w-[26%]">审核员能力供给</th>
                          <th className="w-[30%]">派发决策与实盘成效</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-slate-200 tabular-nums">
                        <tr>
                          <td className="font-semibold text-slate-950 align-top">
                            <span className="text-[#1e40af] mr-1.5">01</span>业务与专长
                          </td>
                          <td className="text-slate-700 align-top">场馆及游戏类型（体育 / 真人 / 综合）</td>
                          <td className="text-slate-700 align-top">擅长业务领域（体育组 vs 真人组）</td>
                          <td className="text-slate-700 leading-relaxed align-top">
                            <span className="font-semibold text-[#1e40af] mr-1.5">➔ 专长对口</span>
                            {highlightNumbers("体育订单约 80% 分流至体育专精组，提升研判准确度。")}
                          </td>
                        </tr>
                        <tr>
                          <td className="font-semibold text-slate-950 align-top">
                            <span className="text-[#1e40af] mr-1.5">02</span>风险与质量
                          </td>
                          <td className="text-slate-700 align-top">S/A/B 级动态风险量化评分 / 复审单</td>
                          <td className="text-slate-700 align-top">{highlightNumbers("历史审核准确率（99%+ 资深 vs 常规）")}</td>
                          <td className="text-slate-700 leading-relaxed align-top">
                            <span className="font-semibold text-[#1e40af] mr-1.5">➔ 质量优先</span>
                            高危与复审单优先指派高绩效资深审核员把关。
                          </td>
                        </tr>
                        <tr>
                          <td className="font-semibold text-slate-950 align-top">
                            <span className="text-[#1e40af] mr-1.5">03</span>金额与负载
                          </td>
                          <td className="text-slate-700 align-top">提款金额大小与并发笔数（大/中/小额）</td>
                          <td className="text-slate-700 align-top">权限组隔离（资深组 vs 普通组）与在审队列</td>
                          <td className="text-slate-700 leading-relaxed align-top">
                            <span className="font-semibold text-[#1e40af] mr-1.5">➔ 权限与均载</span>
                            严格权限校验并均衡负载，防范高额单漏判风险。
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </ReportTableFrame>
                </div>

                {/* 阶段 4：对应上方【4. 复盘反馈校准】 */}
                <div className="report-module-stack">
                  <ReportSubmoduleHeader
                    title="阶段四 · 复盘反馈校准"
                    rightContent={<span>每周抽取 500+ 实盘样本复核 · 按周校准权重</span>}
                  />

                  <ReportTableFrame>
                    <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
                      <thead>
                        <tr>
                          <th className="w-[24%]">校准支柱</th>
                          <th className="w-[22%]">执行标准</th>
                          <th className="w-[54%]">闭环校准机制</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-slate-200 tabular-nums">
                        <tr>
                          <td className="font-semibold text-slate-950 align-top">
                            <span className="text-[#1e40af] mr-1.5">01</span>样本回溯排查
                          </td>
                          <td className="font-semibold text-slate-900 align-top">500+ 实盘案例/周</td>
                          <td className="text-slate-700 leading-relaxed align-top">
                            {highlightNumbers(
                              "每周抽取 500+ 笔重点案例开展[[专人逐笔复盘]]，逆向追踪漏检注单与新型异常样本特征，及时填补策略盲区，减少异常尝试扩散。"
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td className="font-semibold text-slate-950 align-top">
                            <span className="text-[#1e40af] mr-1.5">02</span>规则阈值微调
                          </td>
                          <td className="font-semibold text-slate-900 align-top">误拦截率 &lt; 0.1%</td>
                          <td className="text-slate-700 leading-relaxed align-top">
                            {highlightNumbers(
                              "根据各业务场馆与时段波动，按周微调规则评分权重与触发阈值，将[[误拦截率控制在千分级以下]]，保障合规优质会员秒级出款。"
                            )}
                          </td>
                        </tr>
                        <tr>
                          <td className="font-semibold text-slate-950 align-top">
                            <span className="text-[#1e40af] mr-1.5">03</span>异常手法持续跟进
                          </td>
                          <td className="font-semibold text-slate-900 align-top">周度规则更新</td>
                          <td className="text-slate-700 leading-relaxed align-top">
                            {highlightNumbers(
                              "持续监控外部套利变化（如频次伪装、多账户碰撞等），每周结合实盘样本[[更新策略规则]]，保持风控拦截有效性。"
                            )}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </ReportTableFrame>

                  {/* 26年9月每周数据变化动态调优监控图表 */}
                  <div className="pt-2 report-module-stack">
                    <ReportChartCard
                      title="9 月每周规则调优监测（实盘数据）"
                      subtitle="单位：出单比例（%） / 质检率（%） · 2026 年 9 月第 1 周 — 第 4 周"
                      badge={
                        <span className="text-sm sm:text-base font-semibold text-[#1e40af] tabular-nums">
                          出单 50.83% ➔ 61.21%（+20.42%） · 质检 0.0731% ➔ 0.0605%（-17.24%）
                        </span>
                      }
                      description={highlightNumbers(
                        "9 月按周常态化开展策略与权重调优，推动系统出单比例提升至 61.21%，同时质检差错率压降至 0.0605%，实现[[提效与降错同步达成]]。"
                      )}
                      legend={
                        <ReportChartLegend
                          items={[
                            { label: "系统出单比例 (%)", color: "#1e40af", shape: "rect" },
                            { label: "实际周度质检率 (%)", color: "#b91c1c", shape: "line" },
                          ]}
                        />
                      }
                      bodyHeight="h-[380px] sm:h-[400px]"
                      footnote="注：左 Y 轴展示系统自动出单比例（%），右 Y 轴展示系统质检差错率（%），虚线标示第 1 周至第 4 周线性变化趋势。"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          data={[
                            {
                              name: "9月第1周",
                              ratio: 50.83,
                              errorRate: 0.0731,
                              linearRatio: 50.83,
                              linearErrorRate: 0.0731,
                            },
                            {
                              name: "9月第2周",
                              ratio: 57.71,
                              errorRate: 0.0598,
                              linearRatio: +(50.83 + (61.21 - 50.83) * (1 / 3)).toFixed(2),
                              linearErrorRate: +(0.0731 + (0.0605 - 0.0731) * (1 / 3)).toFixed(4),
                            },
                            {
                              name: "9月第3周",
                              ratio: 55.39,
                              errorRate: 0.0644,
                              linearRatio: +(50.83 + (61.21 - 50.83) * (2 / 3)).toFixed(2),
                              linearErrorRate: +(0.0731 + (0.0605 - 0.0731) * (2 / 3)).toFixed(4),
                            },
                            {
                              name: "9月第4周",
                              ratio: 61.21,
                              errorRate: 0.0605,
                              linearRatio: 61.21,
                              linearErrorRate: 0.0605,
                            },
                          ]}
                          margin={{ top: 42, right: 20, left: 10, bottom: 8 }}
                        >
                          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                          <XAxis
                            dataKey="name"
                            tick={{ ...chartAxisTick, fontSize: 14, fontFamily: "var(--font-sans, sans-serif)" }}
                            axisLine={{ stroke: chartColors.line }}
                            tickLine={false}
                          />
                          {/* 左 Y 轴：出单比例（3 段与右轴 1:1 对齐网格线） */}
                          <YAxis
                            yAxisId="left"
                            width={56}
                            domain={[40, 70]}
                            ticks={[40, 50, 60, 70]}
                            tickFormatter={(val) => `${val}%`}
                            tick={{ ...chartAxisTick, fontSize: 14, fill: "#1e40af", fontFamily: "var(--font-sans, sans-serif)" }}
                            axisLine={false}
                            tickLine={false}
                          />
                          {/* 右 Y 轴：质检差错率 */}
                          <YAxis
                            yAxisId="right"
                            orientation="right"
                            width={68}
                            domain={[0.050, 0.080]}
                            ticks={[0.050, 0.060, 0.070, 0.080]}
                            tickFormatter={(val) => `${Number(val).toFixed(3)}%`}
                            tick={{ ...chartAxisTick, fontSize: 14, fill: "#b91c1c", fontFamily: "var(--font-sans, sans-serif)" }}
                            axisLine={false}
                            tickLine={false}
                          />

                          <Tooltip
                            contentStyle={chartTooltipStyle}
                            itemStyle={chartTooltipItemStyle}
                            labelFormatter={(label) => `${label}`}
                            formatter={(val: any, name: string) => {
                              if (name.includes("出单比例")) return [`${Number(val).toFixed(2)}%`, name];
                              if (name.includes("质检")) return [`${Number(val).toFixed(4)}%`, name];
                              return [val, name];
                            }}
                          />

                          {/* 柱状图：出单比例 */}
                          <Bar
                            yAxisId="left"
                            dataKey="ratio"
                            name="系统出单比例 (%)"
                            fill="#1e40af"
                            radius={chartBarRadius.standard}
                            barSize={52}
                            isAnimationActive={false}
                            label={({ x, y, width, value }: any) => (
                              <text
                                x={x + width / 2}
                                y={y - 10}
                                textAnchor="middle"
                                fill="#1e40af"
                                fontSize={14}
                                fontFamily="var(--font-sans, sans-serif)"
                                fontWeight={700}
                                stroke="#ffffff"
                                strokeWidth={4}
                                paintOrder="stroke fill"
                                strokeLinejoin="round"
                              >
                                {Number(value).toFixed(2)}%
                              </text>
                            )}
                          />

                          {/* 连线 1：第1周 ➔ 第4周 出单比例演进直连线 */}
                          <Line
                            yAxisId="left"
                            type="linear"
                            dataKey="linearRatio"
                            name="出单比例趋势 (50.83% ➔ 61.21%)"
                            stroke="#1e40af"
                            strokeWidth={2}
                            strokeDasharray="4 3"
                            isAnimationActive={false}
                            dot={(props: any) => {
                              const { cx, cy, index } = props;
                              if (typeof cx !== "number" || typeof cy !== "number" || (index !== 0 && index !== 3)) {
                                return <g key={`dot-ratio-empty-${index}`} />;
                              }
                              return (
                                <circle
                                  key={`dot-ratio-${index}`}
                                  cx={cx}
                                  cy={cy}
                                  r={4.5}
                                  fill="#1e40af"
                                  stroke="#ffffff"
                                  strokeWidth={1.5}
                                />
                              );
                            }}
                          />

                          {/* 连线 2：第1周 ➔ 第4周 质检差错率变化直连线 */}
                          <Line
                            yAxisId="right"
                            type="linear"
                            dataKey="linearErrorRate"
                            name="质检率趋势 (0.0731% ➔ 0.0605%)"
                            stroke="#64748b"
                            strokeWidth={2}
                            strokeDasharray="4 3"
                            isAnimationActive={false}
                            dot={(props: any) => {
                              const { cx, cy, index } = props;
                              if (typeof cx !== "number" || typeof cy !== "number" || (index !== 0 && index !== 3)) {
                                return <g key={`dot-error-empty-${index}`} />;
                              }
                              return (
                                <circle
                                  key={`dot-error-${index}`}
                                  cx={cx}
                                  cy={cy}
                                  r={4.5}
                                  fill="#64748b"
                                  stroke="#ffffff"
                                  strokeWidth={1.5}
                                />
                              );
                            }}
                          />

                          {/* 折线图：实际周度质检差错率（第2/3/4周标签下置于点下方，规避第3周与柱顶标签重叠） */}
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="errorRate"
                            name="实际周度质检率 (%)"
                            stroke="#b91c1c"
                            strokeWidth={2.5}
                            isAnimationActive={false}
                            dot={{ r: 5, fill: "#ffffff", stroke: "#b91c1c", strokeWidth: 2.5 }}
                            label={({ x, y, value, index }: any) => {
                              const labelY = index === 0 ? y - 14 : y + 24;
                              return (
                                <text
                                  x={x}
                                  y={labelY}
                                  textAnchor="middle"
                                  fill="#b91c1c"
                                  fontSize={14}
                                  fontFamily="var(--font-sans, sans-serif)"
                                  fontWeight={700}
                                  stroke="#ffffff"
                                  strokeWidth={4}
                                  paintOrder="stroke fill"
                                  strokeLinejoin="round"
                                >
                                  {Number(value).toFixed(4)}%
                                </text>
                              );
                            }}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </ReportChartCard>

                    {/* 26年9月每周策略迭代动作明细：标准表格（默认折叠，聚焦主图） */}
                    <div className="mt-2 pt-1 report-module-stack">
                      <ReportSubmoduleHeader
                        title="9 月周度规则调优明细"
                        rightContent={
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="tabular-nums">共 4 轮迭代周期 · 20 项规则演进</span>
                            <button
                              type="button"
                              onClick={() => setShowWeeklyTuningDetail((prev) => !prev)}
                              className="print:hidden border border-slate-300 bg-white px-2.5 py-1 text-sm font-medium text-slate-800 hover:border-slate-500 hover:text-slate-950 transition-colors cursor-pointer"
                            >
                              {showWeeklyTuningDetail ? "收起 20 项周度调优明细" : "展开 20 项周度调优明细"}
                            </button>
                          </div>
                        }
                      />

                      <div className={showWeeklyTuningDetail ? "block" : "hidden print:block"}>
                        <ReportTableFrame>
                          <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
                          <thead>
                            <tr>
                              <th className="w-[22%]">周度周期</th>
                              <th className="w-[10%] text-right">调整项数</th>
                              <th className="w-[68%]">规则调优明细（共 20 项）</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-slate-200 tabular-nums">
                            <tr>
                              <td className="font-semibold text-slate-950 align-top">第 1 周 (09/01-09/07)</td>
                              <td className="text-right font-semibold text-slate-700 align-top">2 项</td>
                              <td className="text-slate-700 align-top leading-relaxed">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                                  <span><strong className="text-slate-900">参数</strong> 调整彩**策略参数 (09-01)</span>
                                  <span><strong className="text-slate-900">彩票</strong> 全**级 (09-01 · <span className="text-[#1e40af] font-medium">策略首发上线</span>)</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td className="font-semibold text-slate-950 align-top">第 2 周 (09/08-09/14)</td>
                              <td className="text-right font-semibold text-[#1e40af] align-top">8 项</td>
                              <td className="text-slate-700 align-top leading-relaxed">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                                  <span><strong className="text-slate-900">参数</strong> 调整套**策略参数 (09-08)</span>
                                  <span><strong className="text-slate-900">策略</strong> 策**命中**级 (09-08)</span>
                                  <span><strong className="text-slate-900">行为</strong> 快**快出**期 (09-11)</span>
                                  <span><strong className="text-slate-900">彩票</strong> 全**级 (09-11 · <span className="text-[#1e40af] font-medium">迭代升级</span>)</span>
                                  <span><strong className="text-slate-900">策略</strong> 转人**判断**级 (09-09)</span>
                                  <span><strong className="text-slate-900">体育</strong> B**下注**常 (09-09)</span>
                                  <span><strong className="text-slate-900">策略</strong> 转人**判断**级 (09-10)</span>
                                  <span><strong className="text-slate-900">真人</strong> B**下注**常 (09-10)</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td className="font-semibold text-slate-950 align-top">第 3 周 (09/15-09/21)</td>
                              <td className="text-right font-semibold text-slate-700 align-top">5 项</td>
                              <td className="text-slate-700 align-top leading-relaxed">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                                  <span><strong className="text-slate-900">参数</strong> 调整单**策略参数 (09-15)</span>
                                  <span><strong className="text-slate-900">行为</strong> 单**线 (09-16)</span>
                                  <span><strong className="text-slate-900">账户</strong> 存**关联**号 (09-16)</span>
                                  <span><strong className="text-slate-900">策略</strong> 转人**判断**级 (09-22)</span>
                                  <span><strong className="text-slate-900">账户</strong> 存**关联**号 (09-22)</span>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td className="font-semibold text-slate-950 align-top">第 4 周 (09/22-09/30)</td>
                              <td className="text-right font-semibold text-slate-700 align-top">5 项</td>
                              <td className="text-slate-700 align-top leading-relaxed">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                                  <span><strong className="text-slate-900">参数</strong> 调整提**策略参数 (09-22)</span>
                                  <span><strong className="text-slate-900">账户</strong> 睡**号 (09-28)</span>
                                  <span><strong className="text-slate-900">账户</strong> 新**款账**提 (09-28)</span>
                                  <span><strong className="text-slate-900">环境</strong> 使**设备**提 (09-28)</span>
                                  <span><strong className="text-slate-900">体育</strong> B**下注**常 (09-28)</span>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </ReportTableFrame>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          {/* 4.3.3 云盾体系 · 保密机制防护 */}
          <div className="report-module-stack">
            <ReportSubsectionHeader
              title="4.3.3 云盾体系 · 保密机制防护"
            />

            {/* 保密机制说明 */}
            <SummaryBox
              variant="module"
              lead="通过「[[最小知晓范围、多环节隔离、百项特征周调、每周复盘校准]]」四道防线，防止底层风控规则被外部试探摸底。"
            />

            <ReportTableFrame>
              <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr>
                    <th className="w-[22%]">保密防线</th>
                    <th className="w-[56%]">核心保密措施</th>
                    <th className="w-[22%] text-right">管控原则与频率</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200 tabular-nums">
                  {[
                    {
                      id: "01",
                      title: "最小知晓与定期归档",
                      desc: "底层风控规则、策略参数及评分权重严格执行[[“最小知晓范围”]]，禁止扩散；规则与参数定期归档离线管理，防止策略外泄。",
                      tag: "原则 · 按需授权 · 定期归档",
                    },
                    {
                      id: "02",
                      title: "多环节组合受控",
                      desc: "体系由特征提取、规则校验、风险评分、动态路由等多环节组合构成，[[单一模块无法获悉整体执行逻辑]]，避免依据单点推导全局风控规则。",
                      tag: "机制 · 环节拆分 · 权限隔离",
                    },
                    {
                      id: "03",
                      title: "上百特征周级调参",
                      desc: "涵盖 100+ 特征及核心权重参数；风控策略组结合实盘样本执行[[周级例行指标校准与动态调参]]，避免规则固化，保持防御有效性。",
                      tag: "频率 · 百项特征 · 周级校准",
                    },
                    {
                      id: "04",
                      title: "定期复盘与更新",
                      desc: "针对外部套利手法的变化，依托[[样本回溯与命中率周度检查]]，及时调整并更新策略规则，保持防御效果。",
                      tag: "迭代 · 案例复盘 · 持续校准",
                    },
                  ].map((item) => (
                    <tr key={item.id}>
                      <td className="font-semibold text-slate-950 align-top">
                        <span className="text-[#1e40af] mr-1.5">{item.id}</span>
                        {item.title}
                      </td>
                      <td className="text-slate-700 leading-relaxed align-top">
                        {highlightNumbers(item.desc)}
                      </td>
                      <td className="text-right font-semibold text-slate-900 align-top">
                        {item.tag}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ReportTableFrame>
          </div>
        </div>
      </div>
  );
};

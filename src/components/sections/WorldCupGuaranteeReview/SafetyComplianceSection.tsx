import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, SAFETY_COMPLIANCE_NODES } from "./utils";
import { SafetyArchitectureDiagram } from "./SafetyArchitectureDiagram";
import { PermissionStructureSection } from "./PermissionStructureSection";
import { SecurityUpgradeSection } from "./SecurityUpgradeSection";
import { TgGovernanceSection } from "./TgGovernanceSection";
import { InternalControlSection } from "./InternalControlSection";
import { SafetyComplianceChallenges } from "./SafetyComplianceChallenges";
import { QuarterlyTrendChart, QuarterlyTrendConfig } from "./QuarterlyTrendChart";
import {
  ChapterStructuredIntro,
  ChapterNextFocusSection,
  SubsectionBriefStrip,
  ConciseStageBlock,
  OutcomeMetricRow,
  METRIC_SUBGRID_CLASS,
  METRIC_OUTER_GRID_CLASS,
} from "./ChapterStructuredIntro";

const safetyProblems: ConciseStageBlock = {
  summary:
    "只管审核部门自己还不够，过去安全做法零散、多是出事后再补，[[全平台有不少盲区]]。",
  points: [
    {
      label: "敏感字段分散",
      text: "敏感字段散在各个业务页面和财务中台等独立系统里，[[缺少统一管理]]，容易漏管。",
    },
    {
      label: "群里传敏感图难管",
      text: "跨部门靠群聊发资料截图，不走线上工单，[[很容易外泄]]，出了事也难查来源。",
    },
    {
      label: "缺少日常检查",
      text: "[[没有独立的日常巡检]]和异常拦截，越权查数、违规操作常常出事后才发现。",
    },
  ],
};

const safetyStrategies: ConciseStageBlock = {
  summary:
    "按[[「L0 源头权限 — L1 信息管理 — L2 工单流转 — L3 独立巡检」]]四层推进，把分散的信息和流程统一管起来。",
  points: [
    {
      label: "权限分层、字段统一",
      text: "把 [[L0 权限拆成三档]]（长期/绑定/凭单），收回非核心岗位查看权，统一跨系统敏感字段。",
    },
    {
      label: "关群走单、源头减单",
      text: "关掉[[非必要对接群]]，高敏业务全部改走后台工单留记录，并从源头减少无效咨询单。",
    },
    {
      label: "专人巡检、违纪必究",
      text: "设立[[专职敏感组和稽查组]]每天排查日志、聊天记录和钓鱼风险，查实违规就处理。",
    },
  ],
};

const safetyOutcomes: ConciseStageBlock = {
  summary:
    "[[「L0–L3 四层安全防线」]]已搭好框架（L2/L3 已日常运行，L0/L1 按计划推进），明文查看、操作差错和违规都能及时压住。",
  points: [
    {
      label: "机制与流程落地",
      text: "把 [[11 项]]线下流程搬到线上（含 [[7 项]]高敏后台工单），日常巡检和违规处理制度已经跑起来。",
    },
    {
      label: "实际效果",
      text: "收回高敏查看权、关停 [[20+]] 个冗余群并每天巡检后，明文查看降到日均 [[0–2 条]]，导出量下降且[[未发现泄露]]。",
    },
  ],
};

interface SafetyOutcomeItem {
  target: string;
  before: string;
  after: string;
  delta: string;
  change: string;
  accentChange?: boolean;
  milestoneMode?: boolean;
}

interface SafetyOutcomeDimension {
  index: string;
  title: string;
  items: SafetyOutcomeItem[];
  quarterlyTrend: QuarterlyTrendConfig;
}

const safetyOutcomeDimensions: SafetyOutcomeDimension[] = [
  {
    index: "01",
    title: "信息防护",
    items: [
      {
        target: "明文回显",
        before: "9,020次",
        after: "0–2条/日",
        delta: "日均-98%+",
        change: "100%复核",
        accentChange: true,
        milestoneMode: true,
      },
      {
        target: "数据导出",
        before: "55,017次",
        after: "38,400次",
        delta: "-16,617",
        change: "-30.2%",
        accentChange: true,
      },
      {
        target: "信息错漏",
        before: "248条",
        after: "192条",
        delta: "-56条",
        change: "-22.6%",
        accentChange: false,
      },
    ],
    quarterlyTrend: {
      unit: "次",
      chartType: "bar",
      seriesLabel: "全站后台数据导出频次（未发现泄露）",
      yDomain: [0, 68000],
      data: [
        { quarter: "26 Q2", value: 55017, displayValue: "55,017次" },
        { quarter: "26 Q3", value: 43087, displayValue: "43,087次" },
        { quarter: "26 Q4", value: 38400, displayValue: "38,400次" },
      ],
    },
  },
  {
    index: "02",
    title: "操作纠偏",
    items: [
      {
        target: "红利类型错派",
        before: "36.69万",
        after: "2.65万",
        delta: "-34.04万",
        change: "-92.8%",
        accentChange: true,
      },
      {
        target: "红利流水错派",
        before: "17.13万",
        after: "12.30万",
        delta: "-4.83万",
        change: "-28.2%",
        accentChange: false,
      },
      {
        target: "高敏转工单",
        before: "线下群",
        after: "11项线上",
        delta: "全部迁入",
        change: "100%留痕",
        accentChange: true,
        milestoneMode: true,
      },
    ],
    quarterlyTrend: {
      unit: "万元",
      chartType: "barLine",
      seriesLabels: ["红利类型错派(万)", "红利流水错派(万)"],
      yDomain: [0, 82],
      secondaryYDomain: [-18, 22],
      data: [
        { quarter: "26 Q2", value: 36.69, displayValue: "36.69万", secondaryValue: 6.79, secondaryDisplayValue: "6.79万" },
        { quarter: "26 Q3", value: 3.73, displayValue: "3.73万", secondaryValue: 17.13, secondaryDisplayValue: "17.13万" },
        { quarter: "26 Q4", value: 2.65, displayValue: "2.65万", secondaryValue: 12.3, secondaryDisplayValue: "12.30万" },
      ],
    },
  },
  {
    index: "03",
    title: "独立稽查",
    items: [
      {
        target: "稽查总计",
        before: "全年192人",
        after: "63,423 U",
        delta: "100%",
        change: "常态止损",
        accentChange: true,
        milestoneMode: true,
      },
      {
        target: "严重违规",
        before: "追损16人",
        after: "32,799 U",
        delta: "占51.7%",
        change: "清退追回",
        accentChange: true,
        milestoneMode: true,
      },
      {
        target: "纪律惩戒",
        before: "罚没176人",
        after: "30,624 U",
        delta: "占48.3%",
        change: "依规罚没",
        accentChange: false,
        milestoneMode: true,
      },
    ],
    quarterlyTrend: {
      unit: "U",
      chartType: "bar",
      seriesLabel: "L3 稽查处置挽损构成（U）",
      yDomain: [0, 78000],
      data: [
        { quarter: "严重违规(16人)", value: 32799, displayValue: "32,799 U" },
        { quarter: "纪律罚没(176人)", value: 30624, displayValue: "30,624 U" },
        { quarter: "合计挽损(192人)", value: 63423, displayValue: "63,423 U" },
      ],
    },
  },
];

export const SafetyComplianceSection: React.FC = () => {
  return (
    <div id="section-safety-compliance" className="report-chapter-content">
      {/* 3.0 章节开头结构：01 面临问题 ➔ 02 解决策略 ➔ 03 阶段成果 ➔ 04 详细说明 */}
      <ChapterStructuredIntro
        sectionIdPrefix="3.0"
        problems={safetyProblems}
        strategies={safetyStrategies}
        outcomes={safetyOutcomes}
        outcomeChildren={
          <section id="section-3.0-outcomes-proof" className="scroll-mt-18 report-module-stack">
            {/* 参照 0.2 与 2.0 结构 —— 左数右图对照 */}
            <div className="bg-[#faf9f6]">
              <div
                className={`hidden lg:grid ${METRIC_OUTER_GRID_CLASS} px-4 sm:px-6 py-3.5 bg-[#efece4] text-[14.5px] font-semibold text-[#423e3a] items-center`}
              >
                <div className={`grid ${METRIC_SUBGRID_CLASS} items-center`}>
                  <div>指标</div>
                  <div className="text-right">过去</div>
                  <div className="text-right">现在</div>
                  <div className="text-right">变化</div>
                  <div className="text-right">幅度</div>
                </div>
                <div className="lg:pl-6 xl:pl-7">走势</div>
              </div>

              <div className="divide-y divide-[#e5dfd4]">
                {safetyOutcomeDimensions.map((dim, idx) => (
                  <div
                    key={dim.index}
                    className={`py-5 lg:py-5.5 px-4 sm:px-6 grid grid-cols-1 ${METRIC_OUTER_GRID_CLASS} gap-y-4 items-start ${
                      idx % 2 === 1 ? "bg-[#efece4]/60" : ""
                    }`}
                  >
                    <div>
                      <div className="text-[17.5px] xl:text-[19px] font-bold text-[#141413] tracking-tight leading-none mb-4.5 flex items-baseline">
                        <span className="text-[#1b3b82] font-bold text-[14px] mr-2 tabular-nums">
                          {dim.index}
                        </span>
                        <span>{dim.title}</span>
                      </div>
                      {dim.items.map((item, itemIdx) => (
                        <OutcomeMetricRow
                          key={`${dim.index}-${item.target}`}
                          item={item}
                          isSecondary={itemIdx > 0}
                        />
                      ))}
                    </div>

                    <div className="min-w-0 pt-3.5 lg:pt-0 lg:pl-6 xl:pl-7">
                      <QuarterlyTrendChart
                        config={dim.quarterlyTrend}
                        heightClass="h-[164px] sm:h-[172px]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="report-no-underline text-[14px] text-[#423e3a] leading-relaxed tabular-nums">
              {highlightNumbers(
                "口径说明：信息防护中明文回显以 26 Q3 基准（季度 9,020 次，约 98 次/日）对比 26 Q4（日均 [[0–2 条]]，日均降幅约 [[98%+]]），数据导出以 26 Q2（55,017 次）对比 26 Q4（[[38,400 次]]），信息错漏为 Q2（248 条）对比 Q3 复核（192 条）；操作纠偏中红利类型错派以 Q2（36.69 万）对比 Q4（[[2.65 万]]），红利流水错派以 Q3 反弹峰值（17.13 万）对比 Q4（12.30 万）；独立稽查为 2026 全年累计挽损与罚没构成（192 人 / [[63,423 U]]，按平台内控审计 U 计价口径，独立于业务 RMB 拦截金额）。"
              )}
            </p>
          </section>
        }
        detailLinks={[
          { label: "3.1 L0 源头控制", href: "#section-3.1" },
          { label: "3.2 L1 信息治理", href: "#section-3.2" },
          { label: "3.3 L2 流转管控", href: "#section-3.3" },
          { label: "3.4 L3 独立监督", href: "#section-3.4" },
        ]}
        detailSummary="按[[「L0 源头控制 — L1 信息治理 — L2 流转管控 — L3 独立监督」]]四层架构对照，展开全平台安全防线总览与 3.1–3.4 落地明细。"
        detailChildren={<SafetyArchitectureDiagram />}
      />

      {/* 3.1 L0 源头控制 · 权限模式升级 */}
      <section id="section-3.1" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="3.1 L0 源头控制 · 权限模式升级"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={0} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "过去给的是[[长期固定的大权限]]，一线和沟通岗位能看到很多与自己无关的客户信息。",
            points: [
              { label: "权限给得太宽", text: "客服、常规审核和对接岗位长期能查全站客户，不相关的也能看。" },
              { label: "出事难定位", text: "一旦信息外泄或被乱查，因为能看的人太多，很难马上查清是谁。" },
            ],
          }}
          strategies={{
            summary: "把长期固定权限拆成[[「长期专岗 / 绑定关系 / 按单临时查」]]三档。",
            points: [
              { label: "三档分开给权", text: "长期权限只留少数专岗；对接岗位只查绑定客户；一线审核[[接单才临时开权限]]。" },
              { label: "查看全部留记录", text: "专岗每次查看和操作 [[100%]] 记日志，每天检查异常。" },
            ],
          }}
          outcomes={{
            summary: "专岗日志留痕和维护部（WH）[[绑定试点已跑通]]，其余岗位 [[27 Q1]] 跟进。",
            points: [
              { label: "专岗留痕已上线", text: "[[01 长期权限]]已运行，专岗每次查看和操作都 100% 记日志并接受日巡。" },
              {
                label: "绑定试点跑通",
                text: "[[02 绑定关系]]已在维护部（WH）跑通：只能查自己绑定的玩家，非绑定直接拦住。",
              },
            ],
          }}
        />

        <PermissionStructureSection />
      </section>

      {/* 3.2 L1 敏感信息治理 · 跨体系收口与权限收紧 */}
      <section id="section-3.2" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="3.2 L1 敏感信息管理 · 统一字段与收紧权限"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={1} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "敏感字段散在各个业务页面和财务中台等独立系统里，[[统一管容易漏]]，各处权限松紧也不一样。",
            points: [
              { label: "字段太分散", text: "敏感字段分散在多模块和[[财务中台等独立系统]]，各处分开维护，口径容易对不上。" },
              { label: "多余权限多", text: "非核心岗位也能看不少高敏字段，跨页面和独立系统都能直接查。" },
            ],
          }}
          strategies={{
            summary: "重点做两件事：[[「统一管好各系统敏感字段」]]和[[「按实际需要收回多余权限」]]。",
            points: [
              { label: "跨系统统一管理", text: "盘清字段放在哪、关掉多余页面，把业务模块和财务中台的字段标准统一起来。" },
              { label: "收回多余权限", text: "把非必要岗位的高敏查看权收回来，只留核心专岗，并清掉闲置账号。" },
            ],
          }}
          outcomes={{
            summary: "全站姓名明文查看降到日均 [[0–2 条]]，多余查看权限也在按计划回收并每天查日志。",
            points: [
              { label: "明文查看明显减少", text: "全站高敏姓名明文查看先降到日均 0–4 条，26 Q4 复核继续降到日均 [[0–2 条]]。" },
              { label: "权限集中到专岗", text: "非必要岗位查看权正在回收，保留的核心专岗操作全部[[记日志并接受日巡]]。" },
            ],
          }}
        />

        <SecurityUpgradeSection />
      </section>

      {/* 3.3 L2 流转管控 · 风控工单治理 */}
      <section id="section-3.3" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="3.3 L2 流转管理 · 群聊与工单规范"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={2} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "很多敏感修改、封号和红利核查以前靠 TG 等[[线下群发图报单]]，容易泄密也没记录。",
            points: [
              { label: "群里发图不安全", text: "审核、加锁和实名流程在外部群传图，信息外发和私下操作都不好管。" },
              { label: "源头问题转成群单", text: "高敏人工加锁、流水算不准、群太多，平白多了很多没必要的群聊工单。" },
            ],
          }}
          strategies={{
            summary: "按[[「群聊分类清理 + 源头修问题 + 11 项搬线上」]]三步，把流程收回后台。",
            points: [
              { label: "分类清理外部群", text: "多余对接群 [[100%]] 关掉，需要核对的转去后台或系统处理。" },
              { label: "从源头减少工单", text: "高敏改由系统直接加锁，[[11 项]]线下流程分别用系统替代、自动解锁或后台审批。" },
            ],
          }}
          outcomes={{
            summary: "[[11 项]]线下流程都改成系统处理或后台工单留记录，减少群聊里直接传图。",
            points: [
              { label: "高敏流程有记录", text: "实名、绑卡、红利和禁封 [[7 项流程]]搬进后台工单，关停 [[20+]] 个冗余群。" },
              { label: "无效咨询减少", text: "自动解锁已经减少无效单；流水修准后预计还能再减约 [[30%]] 无效单。" },
            ],
          }}
        />

        <TgGovernanceSection />
      </section>

      {/* 3.4 L3 独立监督 · 专职角色巡检 */}
      <section id="section-3.4" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="3.4 L3 独立监督 · 专人日常巡检"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={3} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "光有权限和线上流程还不够，还要防住[[内部违规、外部钓鱼和高危操作反弹]]。",
            points: [
              { label: "内部操作难自查", text: "虚拟机办公、聊天软件外发文件和外部钓鱼，光靠业务部门自己查很难发现。" },
              { label: "错派和导出需紧盯", text: "红利流水错派曾经反弹（Q3 涉 [[17.13 万]]，+152%），高频导出也需要天天盯。" },
            ],
          }}
          strategies={{
            summary: "设立独立内控团队，每天同时做[[「敏感操作检查 + 违规稽查处理」]]。",
            points: [
              { label: "7 项敏感日巡", text: "每天核查明文查看、红利错派、参数修改、异常 IP 和数据导出。" },
              { label: "5 项稽查与追责", text: "加上忠诚度测试和聊天敏感词告警共 [[5 项稽查]]，查实就按规清退追损。" },
            ],
          }}
          outcomes={{
            summary: "敏感操作有[[专人天天查]]，数据导出[[未发现泄露]]，查实违规也追回了实际损失。",
            points: [
              { label: "各项风险在回落", text: "26 Q4 明文降到日均 [[0–2 条]]、导出 [[38,400 次]]无泄露、类型错派降 [[92.8%]]。" },
              { label: "稽查挽损 6.34万U", text: "全年处分 [[192 人]]、追损罚没 [[63,423 U]]（严重违规 16 人 + 纪律处分 176 人）。" },
            ],
          }}
        />

        <InternalControlSection />
      </section>

      {/* 05 后续重点（现存问题与下阶段收口重点） */}
      <ChapterNextFocusSection
        sectionId="section-3.0-next-focus"
        summary="L0–L3 防线已经把明显风险压住了，下面梳理剩下的 [[6 项短板]]（L0 权限、L1 信息、L2/L3 校验），统一放进 4.3 排期解决。"
      >
        <SafetyComplianceChallenges />
      </ChapterNextFocusSection>
    </div>
  );
};

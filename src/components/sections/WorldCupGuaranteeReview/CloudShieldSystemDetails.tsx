import React, { useState } from "react";
import {
  ReportStepPipeline,
  ReportSubmoduleHeader,
  ReportSubsectionHeader,
  ReportTableFrame,
} from "../../ReportSections";
import { highlightNumbers, SummaryBox } from "./utils";
import { CloudShieldCoverageMatrix } from "./CloudShieldCoverageMatrix";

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

export const CloudShieldSystemDetails: React.FC = () => {
  const [showAllScanRows, setShowAllScanRows] = useState(false);

  return (
    <div className="report-subsection-stack">
      {/* 关键优化对比 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="云盾体系 · 关键优化对比"
          rightContent={
            <span className="text-sm text-[#57534e] tabular-nums">
              2025 Q4 – 2026 Q3
            </span>
          }
        />

        <SummaryBox
          lead="围绕[[上标、审核、派单、复审、违规]]五环节重梳规则，划清前置打标、自动放行、人工复核与事后追责边界。"
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[880px]">
            <thead>
              <tr>
                <th className="w-[12%]">环节分类</th>
                <th className="w-[15%] pl-3!">优化项目</th>
                <th className="w-[16%]">原来做法</th>
                <th className="w-[16%]">改动动作</th>
                <th className="w-[41%]">详细说明与实际效果</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {[
                {
                  categoryId: "01",
                  categoryName: "上标",
                  categoryRole: "提款前高危打标",
                  items: [
                    {
                      dimension: "自动前置上标",
                      before: "提款触发额度才临时排查",
                      upgrade: "提款前自动扫描打标",
                      scenario:
                        "围绕账户风险、特殊上分、红利超额与赛前预警，提款前自动打上[[高危风控标签]]并挂起拦截，无需等提款才识别。",
                    },
                    {
                      dimension: "跨站关联标出",
                      before: "无跨站自动比对能力",
                      upgrade: "跨站设备/账户实时比对",
                      scenario:
                        "高危单超 70% 涉关联作弊；提款前比对跨站设备、手机、银行卡与虚拟币址并[[自动标出同伙]]，消除单站漏判。",
                    },
                    {
                      dimension: "上下标工单化",
                      before: "线下聊天群报备上标下标",
                      upgrade: "迁入后台工单审批流",
                      scenario:
                        "原群内手工报备全部转为[[后台工单审批]]，审批通过系统自动生效、全程留痕，堵住私下改标漏洞。",
                    },
                  ],
                },
                {
                  categoryId: "02",
                  categoryName: "审核",
                  categoryRole: "算分直连与查单",
                  items: [
                    {
                      dimension: "补充套利规则",
                      before: "粗放额度判定（一律转人）",
                      upgrade: "+29 项套利规则",
                      scenario:
                        "大额盈利不再一律转人，系统按 50+ 策略 / 100+ 特征[[自动识别全包、对打、打水、关联、快进快出、租卖号]]并直放正常玩家。",
                    },
                    {
                      dimension: "风险评分判定",
                      before: "无评分体系、人工尺度波动",
                      upgrade: "单特征算分 + 组合强转",
                      scenario:
                        "总风险分 = 规则分 + 标签分，达 [[≥ 60 分门槛]]或命中 VIP 高危组合（每级 30+ 组合）转初审，低风险秒放，消除主观偏差。",
                    },
                    {
                      dimension: "外部数据直连",
                      before: "人工登录三方后台逐笔查单",
                      upgrade: "核心场馆 API 秒级直连",
                      scenario:
                        "核心场馆[[接口秒级直连]]，自动同步实时注单、赔率偏差（百家赔 3–5 秒）与危险球窗口数据，替代人工跨系统查单。",
                    },
                    {
                      dimension: "审核辅助图谱",
                      before: "跨系统截图、手工比对",
                      upgrade: "审核页集成一键图谱",
                      scenario:
                        "初审页[[一键生成关联图谱]]并高亮异常点与高危标签，人工核验压缩至 [[10 分钟内]]完结。",
                    },
                  ],
                },
                {
                  categoryId: "03",
                  categoryName: "派单",
                  categoryRole: "转人工动态匹配",
                  items: [
                    {
                      dimension: "多因子动态派单",
                      before: "机械轮询平均分单",
                      upgrade: "四维因子动态匹配",
                      scenario:
                        "按金额、S/A/B 风险等级、专长（体育约 [[80%]] 进体育专审组）、历史准确率（99%+ 资深接高危单）与队列负载精准派发。",
                    },
                    {
                      dimension: "权限隔离与随机派单",
                      before: "外包混审、高低危无隔离",
                      upgrade: "清退外包 + 隔离 + 随机派",
                      scenario:
                        "清退外包（[[0 人 0 订单]]），隔离资深与普通组权限；敏感审核推行[[动态随机派单]]，防范固定对接廉洁隐患。",
                    },
                  ],
                },
                {
                  categoryId: "04",
                  categoryName: "复审",
                  categoryRole: "二次核验与校准",
                  items: [
                    {
                      dimension: "规则与抽检双触发",
                      before: "靠群内喊复审或经验抽查",
                      upgrade: "复审策略网关自动分流",
                      scenario:
                        "初审通过后经复审策略判定：命中高危规则（大额盈利、高危标签等）或落入抽检池自动转 [[04 复审]]，其余放行。",
                    },
                    {
                      dimension: "复审流转线上留痕",
                      before: "群内报单复审、难追溯",
                      upgrade: "100% 迁入后台复审工单",
                      scenario:
                        "出款复审全部走后台流程并记录初复审意见，[[100% 留痕可查]]，防止误放、私放无人担责。",
                    },
                    {
                      dimension: "抽查回溯补回策略",
                      before: "单次静态配置、发现滞后",
                      upgrade: "每周 500+ 样本 4 ➔ 1 校准",
                      scenario:
                        "每周抽取 [[500+]] 实盘样本复查偏差，将新套利手法写回上标与审核规则，误拦截压在 [[< 0.1%]]。",
                    },
                  ],
                },
                {
                  categoryId: "05",
                  categoryName: "违规",
                  categoryRole: "放行后监测处置",
                  items: [
                    {
                      dimension: "放行后违规预警",
                      before: "出款完成即脱离监测",
                      upgrade: "通过后接入违规策略扫描",
                      scenario:
                        "放行后继续经[[违规策略]]复扫异常放行、高危漏放与操作偏差，命中即触发[[违规预警]]，及时挽损并倒查责任。",
                    },
                    {
                      dimension: "分级处置与拒绝机制",
                      before: "群内口头报单、罚则缺留档",
                      upgrade: "警告记档 + 后台接口扣款",
                      scenario:
                        "一般偏差下发[[警告]]留档纳入考核；确认套利或违规放行则由工单接口自动[[扣款 / 扣盈利 / 禁用]]，严禁群内报单。",
                    },
                  ],
                },
              ].map((group, groupIdx) => (
                <React.Fragment key={group.categoryId}>
                  {group.items.map((row, itemIdx) => (
                    <tr
                      key={`${group.categoryId}-${row.dimension}`}
                      className={groupIdx % 2 === 1 ? "bg-[#f3f1ec]/45" : ""}
                    >
                      {itemIdx === 0 && (
                        <td
                          rowSpan={group.items.length}
                          className="align-middle pr-4"
                        >
                          <div className="text-[15px] font-bold text-[#141413] tabular-nums whitespace-nowrap">
                            <span className="text-[#78716c] font-medium text-xs mr-1.5">{group.categoryId}</span>
                            {group.categoryName}
                          </div>
                          <div className="text-[12.5px] text-[#57534e] mt-0.5 whitespace-nowrap">
                            {group.categoryRole}
                          </div>
                        </td>
                      )}
                      <td className="align-top pl-3! font-semibold text-[#141413]">
                        {row.dimension}
                      </td>
                      <td className="text-[#57534e] align-top">{row.before}</td>
                      <td className="font-medium text-[#141413] align-top">{row.upgrade}</td>
                      <td className="text-[#292524] leading-relaxed align-top">
                        {highlightNumbers(row.scenario)}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 运行流程 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="云盾体系 · 运行流程" />

        <ReportStepPipeline
          columns={4}
          steps={[
            {
              index: 1,
              title: "提款策略扫描",
              subtitle: "50+ 项规则校验",
              status: "分值 + 组合触发",
              statusType: "neutral",
            },
            {
              index: 2,
              title: "计算风险分数",
              subtitle: "分值累加 + 策略组合",
              status: "量化判定放行线",
              statusType: "neutral",
            },
            {
              index: 3,
              title: "派单动态匹配",
              subtitle: "系统直出 / 人工专审",
              status: "双向精准派发",
              statusType: "neutral",
            },
            {
              index: 4,
              title: "复查补回校准",
              subtitle: "抽查问题补回策略",
              status: "4 ➔ 1 补回校准",
              statusType: "success",
            },
          ]}
        />

        <div className="report-subsection-stack">
          {/* 阶段 1 */}
          <div className="report-module-stack">
            <ReportSubmoduleHeader title="阶段一 · 提款策略扫描" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1 pb-2 items-stretch">
              <div className="bg-[#f3f1ec] p-5 sm:p-6 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <span className="font-semibold text-[#141413] text-[15px]">
                    逻辑一 · 风险分值累加
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#1b3b82] tabular-nums whitespace-nowrap">
                    ≥ 60 分转人工
                  </span>
                </div>
                <p className="text-sm text-[#292524] leading-[1.72]">
                  {highlightNumbers(
                    "总风险分 = 策略分（50+ 项） + 标签分（命中自动累加）。"
                  )}
                </p>
              </div>

              <div className="bg-[#f3f1ec] p-5 sm:p-6 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <span className="font-semibold text-[#141413] text-[15px]">
                    逻辑二 · 特定策略组合强转
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#1b3b82] whitespace-nowrap">
                    命中组合即转人工
                  </span>
                </div>
                <p className="text-sm text-[#292524] leading-[1.72]">
                  {highlightNumbers(
                    "即使[[总分未达门槛]]，命中高危组合（如特殊上分 + 快进快出）也按 VIP 等级配置（每级 30+ 组合）直转人工。"
                  )}
                </p>
              </div>
            </div>

            <div className="report-module-stack">
              <ReportSubmoduleHeader
                title="策略与标签扫描释义"
                rightContent={
                  <button
                    type="button"
                    onClick={() => setShowAllScanRows((prev) => !prev)}
                    className="print:hidden bg-[#f3f1ec] hover:bg-[#e7e4dc] px-3 py-1 text-[13px] font-medium text-[#141413] transition-colors cursor-pointer"
                  >
                    {showAllScanRows ? "只看异常命中 (5 项)" : "展开全部 41 项"}
                  </button>
                }
              />

              <ReportTableFrame>
                <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="w-[14%]">分类</th>
                      <th className="w-[8%] pl-3!">序号</th>
                      <th className="w-[46%]">名称</th>
                      <th className="w-[16%]">扫描结果</th>
                      <th className="w-[16%] text-right">风险分数</th>
                    </tr>
                  </thead>
                  {!showAllScanRows ? (
                    <tbody className="tabular-nums">
                      {abnormalScanItems.map((item) => (
                        <tr key={item.seq}>
                          <td className="font-semibold text-[#141413] pr-4">
                            {item.category}
                          </td>
                          <td className="pl-3! text-[#57534e] font-medium">{item.seq}</td>
                          <td className="text-left text-[#141413] font-semibold">
                            <span className="tracking-tight text-left">
                              {maskStrategyName(item.name)}
                            </span>
                          </td>
                          <td>
                            <span className="font-semibold text-[#1b3b82]">异常</span>
                          </td>
                          <td className="text-right font-semibold text-[#1b3b82]">
                            {item.score}
                          </td>
                        </tr>
                      ))}
                      <tr className="text-[#57534e] bg-[#f3f1ec]/55">
                        <td className="font-medium pr-4">其他 9 类</td>
                        <td className="pl-3!">其余</td>
                        <td className="text-left">
                          其余 36 项均正常（0分），点击右上角可展开全部 41 项
                        </td>
                        <td>正常</td>
                        <td className="text-right font-semibold text-[#141413]">累计 105 分</td>
                      </tr>
                    </tbody>
                  ) : (
                    <tbody className="text-sm sm:text-base">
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
                              { name: "……", score: "-", isError: false },
                            ],
                          },
                          {
                            category: "环境",
                            items: [
                              { name: "使用新设备IP首提", score: "+15分", isError: true },
                              { name: "银行卡为海南地区", score: "0分", isError: false },
                              { name: "提款IP为海南地区", score: "0分", isError: false },
                              { name: "模拟器登录特征", score: "0分", isError: false },
                              { name: "……", score: "-", isError: false },
                            ],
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
                              { name: "……", score: "-", isError: false },
                            ],
                          },
                          {
                            category: "红利",
                            items: [
                              { name: "领取特邀红利超额", score: "+30分", isError: true },
                              { name: "高红利占比", score: "0分", isError: false },
                              { name: "领取红利后首提", score: "0分", isError: false },
                              { name: "……", score: "-", isError: false },
                            ],
                          },
                          {
                            category: "新手",
                            items: [
                              { name: "前N次提款", score: "0分", isError: false },
                              { name: "红利超过限定额度", score: "0分", isError: false },
                              { name: "大额提款", score: "0分", isError: false },
                              { name: "……", score: "-", isError: false },
                            ],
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
                              { name: "……", score: "-", isError: false },
                            ],
                          },
                          {
                            category: "盈利",
                            items: [
                              { name: "高盈利率", score: "0分", isError: false },
                              { name: "高盈利审核挂起", score: "0分", isError: false },
                              { name: "短时提款金额过大", score: "0分", isError: false },
                              { name: "高盈利倍数", score: "0分", isError: false },
                              { name: "……", score: "-", isError: false },
                            ],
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
                              { name: "……", score: "-", isError: false },
                            ],
                          },
                          {
                            category: "标签",
                            items: [
                              { name: "标签1", score: "0分", isError: false },
                              { name: "标签2", score: "0分", isError: false },
                              { name: "标签3", score: "0分", isError: false },
                              { name: "……", score: "-", isError: false },
                            ],
                          },
                        ].map((group, groupIdx) => (
                          <React.Fragment key={groupIdx}>
                            {group.items.map((sub: any, itemIdx) => {
                              globalIndex += 1;
                              const currentSeq = globalIndex;

                              return (
                                <tr key={itemIdx}>
                                  {itemIdx === 0 && (
                                    <td
                                      rowSpan={group.items.length}
                                      className="font-semibold text-[#141413] align-middle pr-4"
                                    >
                                      {group.category}
                                    </td>
                                  )}
                                  <td className="pl-3! text-[#57534e] font-medium tabular-nums">
                                    {currentSeq}
                                  </td>
                                  <td
                                    className={`text-left ${
                                      sub.name === "……"
                                        ? "text-[#78716c]"
                                        : sub.isError
                                        ? "text-[#141413] font-semibold"
                                        : "text-[#292524] font-medium"
                                    }`}
                                  >
                                    <span className="tracking-tight text-left">
                                      {sub.tag
                                        ? `${sub.tag} · ${maskStrategyName(sub.name)}`
                                        : maskStrategyName(sub.name)}
                                    </span>
                                  </td>
                                  <td>
                                    {sub.isError ? (
                                      <span className="font-semibold text-[#1b3b82]">异常</span>
                                    ) : (
                                      <span
                                        className={`font-medium text-[#57534e] ${
                                          sub.name === "……" ? "opacity-75" : ""
                                        }`}
                                      >
                                        正常
                                      </span>
                                    )}
                                  </td>
                                  <td className="text-right tabular-nums">
                                    {sub.isError ? (
                                      <span className="font-semibold text-[#1b3b82]">
                                        {sub.score}
                                      </span>
                                    ) : sub.name === "……" ? (
                                      <span className="text-[#78716c]">{sub.score}</span>
                                    ) : (
                                      <span className="text-[#57534e] font-medium">
                                        {sub.score}
                                      </span>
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
          </div>

          {/* 阶段 2：无框算式门槛流 */}
          <div className="report-module-stack">
            <ReportSubmoduleHeader title="阶段二 · 计算风险分数与放行线判定" />

            <div className="border-t border-b border-[#e5e2da] bg-[#f3f1ec]/65 px-6 sm:px-8 py-5">
              <div className="grid grid-cols-1 md:grid-cols-[1.2fr_auto_0.9fr_auto_1.2fr_auto_1.1fr] gap-y-4 md:gap-x-5 items-center tabular-nums">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#57534e]">01 异常特征算分</div>
                  <div className="text-[14px] font-semibold text-[#141413]">
                    25 + 15 + 15 + 30 + 20
                  </div>
                  <div className="text-xs text-[#78716c]">标签 + 环境 + 内控 + 红利 + 行为</div>
                </div>

                <div className="hidden md:block text-[#78716c] font-bold text-lg">=</div>

                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#57534e]">02 累计总风险分</div>
                  <div className="text-2xl sm:text-[26px] font-bold text-[#141413] leading-none">
                    105 分
                  </div>
                  <div className="text-xs text-[#78716c]">或命中强转策略组合</div>
                </div>

                <div className="hidden md:block text-[#1b3b82] font-bold text-base">≥</div>

                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#57534e]">03 比对安全阈值</div>
                  <div className="text-[15px] font-bold text-[#1b3b82]">
                    60 分人工复核门槛
                  </div>
                  <div className="text-xs text-[#57534e]">低于阈值且无强转组合 ➔ 秒级直放</div>
                </div>

                <div className="hidden md:block w-px h-10 bg-[#cfcbc2]" aria-hidden="true" />

                <div className="border-t md:border-t-0 pt-3 md:pt-0 space-y-1">
                  <div className="text-xs font-semibold text-[#1b3b82]">04 算分结论</div>
                  <div className="text-sm font-semibold text-[#141413] leading-snug">
                    本单超线触发转人工，进入阶段三专精派单
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 阶段 3 */}
          <div className="report-module-stack">
            <ReportSubmoduleHeader title="阶段三 · 派单动态匹配" />

            <ReportTableFrame>
              <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr>
                    <th className="w-[18%]">匹配维度</th>
                    <th className="w-[27%]">订单特征</th>
                    <th className="w-[27%]">审核员专长与权限</th>
                    <th className="w-[28%]">派发规则与效果</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  <tr>
                    <td className="font-semibold text-[#141413]">
                      <span className="text-[#78716c] font-medium text-xs mr-1.5">01</span>业务与专长
                    </td>
                    <td className="text-[#292524]">场馆及游戏类型（体育 / 真人 / 综合）</td>
                    <td className="text-[#292524]">擅长业务领域（体育组 vs 真人组）</td>
                    <td className="text-[#141413]">
                      体育订单约 <span className="font-semibold text-[#1b3b82]">80%</span>{" "}
                      分流至体育专精组
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-[#141413]">
                      <span className="text-[#78716c] font-medium text-xs mr-1.5">02</span>风险与质量
                    </td>
                    <td className="text-[#292524]">S/A/B 级风险量化分 / 复审单</td>
                    <td className="text-[#292524]">历史审核准确率（99%+ 资深 vs 常规）</td>
                    <td className="text-[#141413]">高危与复审单优先指派资深专员</td>
                  </tr>
                  <tr>
                    <td className="font-semibold text-[#141413]">
                      <span className="text-[#78716c] font-medium text-xs mr-1.5">03</span>金额与负载
                    </td>
                    <td className="text-[#292524]">提款金额大小与并发笔数</td>
                    <td className="text-[#292524]">权限组隔离（资深组 vs 普通组）与在审队列</td>
                    <td className="text-[#141413]">严守权限隔离并均衡负载，防止高额漏判</td>
                  </tr>
                </tbody>
              </table>
            </ReportTableFrame>
          </div>

          {/* 阶段 4：开放式三列闭环基线带 */}
          <div className="report-module-stack">
            <ReportSubmoduleHeader title="阶段四 · 复查补回校准（4 ➔ 1 闭环）" />

            <div className="border-t border-b border-[#e5e2da] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e5e2da] tabular-nums">
              <div className="py-5 lg:pr-7 space-y-2">
                <div className="text-xs font-medium text-[#57534e]">01 样本回溯 · 周度复查</div>
                <div className="text-2xl font-bold text-[#141413] leading-none">500+ 实盘 / 周</div>
                <p className="text-sm text-[#57534e] leading-[1.7] pt-0.5">
                  专人每周逐笔复查重点订单，倒查漏网注单并把漏洞补入规则库。
                </p>
              </div>

              <div className="py-5 lg:px-7 space-y-2">
                <div className="text-xs font-medium text-[#1b3b82]">02 阈值微调 · 精准守门</div>
                <div className="text-2xl font-bold text-[#1b3b82] leading-none">误拦截 &lt; 0.1%</div>
                <p className="text-sm text-[#57534e] leading-[1.7] pt-0.5">
                  随场馆与时段波动按周微调权重阈值，保障优质会员秒级出款。
                </p>
              </div>

              <div className="py-5 lg:pl-7 space-y-2">
                <div className="text-xs font-medium text-[#57534e]">03 手法跟进 · 策略更新</div>
                <div className="text-2xl font-bold text-[#141413] leading-none">按周迭代规则</div>
                <p className="text-sm text-[#57534e] leading-[1.7] pt-0.5">
                  紧盯频次伪装、多账户碰撞等新套利手法，按周更新策略。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 审核能力覆盖范围矩阵（独立模块，与 云盾体系 · 运行流程 同级） */}
      <CloudShieldCoverageMatrix />

      {/* 规则保密防护：开放式 2×2 细线台账，避免连续卡片疲劳 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="云盾体系 · 规则保密防护" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 pt-1">
          {[
            {
              id: "01",
              title: "最小知晓与定期归档",
              desc: "规则、参数与权重执行[[“最小知晓范围”]]，禁止扩散并定期离线归档。",
            },
            {
              id: "02",
              title: "多环节分段受控",
              desc: "拆分为特征提取、规则校验、风险评分、动态路由四段受控，[[单环节不见全局]]。",
            },
            {
              id: "03",
              title: "上百特征每周调参",
              desc: "覆盖 100+ 特征与核心参数，结合实盘样本[[每周动态校准]]，防止规则固化。",
            },
            {
              id: "04",
              title: "定期复查与更新",
              desc: "针对新套利手法演进，通过[[样本回溯与命中率周检]]及时更新规则。",
            },
          ].map((item) => (
            <div
              key={item.id}
              className="border-t border-[#e5e2da] pt-4 pb-1 space-y-1.5"
            >
              <div className="text-[15.5px] font-bold text-[#141413] tabular-nums">
                <span className="text-[#1b3b82] font-semibold text-sm mr-2">{item.id}</span>
                {item.title}
              </div>
              <p className="text-sm text-[#292524] leading-[1.72]">
                {highlightNumbers(item.desc)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
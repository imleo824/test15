import React from "react";
import { ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";
import { SummaryBox, highlightNumbers } from "./utils";

const relationDimensions = [
  {
    id: "01",
    title: "强关联要素识别",
    desc: "基于同设备指纹、同收款银行卡、同虚拟币地址、同手机号等硬性特征，识别跨站点关联账号。",
  },
  {
    id: "02",
    title: "弱关联要素辅助",
    desc: "结合同 IP 网段、相似登录时段与注册环境轨迹，补充识别使用改机、换卡规避手段的隐蔽团伙。",
  },
  {
    id: "03",
    title: "多层关联关系延伸",
    desc: "由单一风险点向外多层延伸，自动归集主控账号、下注分身与资金归集节点，明确团伙范围。",
  },
];

const bettingStrategies = [
  {
    id: "01",
    title: "对打识别",
    subtitle: "双向对冲 · 无风险套利",
    desc: "识别关联账号在同一赛事、局号或盘口下同时反向投注（如跨站大小球、让球或庄闲双向对压），结合下单时间差与水位差异，精准捕捉套利与洗水行为。",
    signals: "同局反向投注 · 跨站时间差同步 · 净敞口趋近于零",
  },
  {
    id: "02",
    title: "全包识别",
    subtitle: "多号协同 · 结果全覆盖",
    desc: "识别多账号协同覆盖同一玩法的全部或绝大多数赛果组合（如彩票包号、高覆盖率投注），核算集团总投入与返奖率结构，拦截批量刷流水与套红利行为。",
    signals: "组合覆盖率异常 · 多号互补下注 · 红利/返水导向",
  },
  {
    id: "03",
    title: "移分识别",
    subtitle: "定向输赢 · 资金暗度转移",
    desc: "识别关联账号在低流动性盘口、冷门场馆或特定对冲局中，故意呈现“一方持续输分、另一方定向赢分”的资金转移模式，阻断异常归集与黑灰产洗分。",
    signals: "冷门局定向对倒 · 资金单向净流出 · 胜率极端分化",
  },
];

export const SyndicateSpecialSection: React.FC = () => {
  return (
    <div id="section-syndicate-special" className="report-subsection-stack">
      {/* 5.3 团伙导语 */}
      <SummaryBox
        variant="module"
        lead={highlightNumbers(
          "确立「[[网状关系 + 投注行为识别]]」联合策略：先跨站点多维要素成网，再叠加对打、全包、移分行为识别，实现整网同步拦截。"
        )}
      >
        针对团伙作弊与跨站套利场景，改变单账号、单站点孤立排查方式，打通跨站点关联要素与盘口异常行为的联合判定链路。
      </SummaryBox>

      {/* 5.3.1 跨站点关联网状 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="5.3.1 跨站点关联网状"
          rightContent={
            <span className="text-sm text-slate-600">
              多维要素关联 · 跨站成网识别
            </span>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* 左侧：跨站关联网状示意图 SVG（投屏清晰字号 14px-16px） */}
          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between bg-slate-50/70 border border-slate-200">
            <div className="pb-2 flex items-baseline justify-between">
              <span className="text-base font-semibold text-slate-950">
                跨站点多维关联网状示意图
              </span>
              <span className="text-sm text-slate-600">跨站关联归集</span>
            </div>

            <div className="py-4 flex items-center justify-center flex-1">
              <svg
                viewBox="0 0 540 310"
                className="w-full max-w-[520px] h-auto select-none"
                role="img"
                aria-label="跨站点关联网状示意图"
              >
                {/* 网状连线 */}
                <line x1="270" y1="155" x2="94" y2="55" stroke="#1e40af" strokeWidth="1.75" />
                <line x1="270" y1="155" x2="446" y2="55" stroke="#1e40af" strokeWidth="1.75" />
                <line x1="270" y1="155" x2="94" y2="255" stroke="#1e40af" strokeWidth="1.75" />
                <line x1="270" y1="155" x2="446" y2="255" stroke="#1e40af" strokeWidth="1.75" />
                <line x1="94" y1="55" x2="94" y2="255" stroke="#94A3B8" strokeWidth="1.25" strokeDasharray="4 4" />
                <line x1="446" y1="55" x2="446" y2="255" stroke="#94A3B8" strokeWidth="1.25" strokeDasharray="4 4" />
                <line x1="94" y1="55" x2="446" y2="55" stroke="#94A3B8" strokeWidth="1.25" strokeDasharray="4 4" />
                <line x1="94" y1="255" x2="446" y2="255" stroke="#94A3B8" strokeWidth="1.25" strokeDasharray="4 4" />

                {/* 关联维标注 */}
                <rect x="132" y="92" width="76" height="26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                <text x="170" y="110" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">设备指纹</text>

                <rect x="332" y="92" width="76" height="26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                <text x="370" y="110" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">IP 网段</text>

                <rect x="132" y="192" width="76" height="26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                <text x="170" y="210" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">虚拟币址</text>

                <rect x="332" y="192" width="76" height="26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                <text x="370" y="210" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">收款卡号</text>

                {/* 四周跨站点账号节点 */}
                <g>
                  <rect x="20" y="26" width="148" height="58" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <text x="94" y="51" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">站点 A · 账号 1</text>
                  <text x="94" y="72" textAnchor="middle" fill="#475569" fontSize="14" fontFamily="var(--font-sans, sans-serif)">下注账号</text>
                </g>

                <g>
                  <rect x="372" y="26" width="148" height="58" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <text x="446" y="51" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">站点 B · 账号 2</text>
                  <text x="446" y="72" textAnchor="middle" fill="#475569" fontSize="14" fontFamily="var(--font-sans, sans-serif)">跨站对冲</text>
                </g>

                <g>
                  <rect x="20" y="226" width="148" height="58" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <text x="94" y="251" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">站点 C · 账号 3</text>
                  <text x="94" y="272" textAnchor="middle" fill="#475569" fontSize="14" fontFamily="var(--font-sans, sans-serif)">协同全包</text>
                </g>

                <g>
                  <rect x="372" y="226" width="148" height="58" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <text x="446" y="251" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">站点 D · 账号 4</text>
                  <text x="446" y="272" textAnchor="middle" fill="#475569" fontSize="14" fontFamily="var(--font-sans, sans-serif)">资金归集</text>
                </g>

                {/* 中心关联网络枢纽 */}
                <circle cx="270" cy="155" r="46" fill="#0F172A" stroke="#1e40af" strokeWidth="2.5" />
                <text x="270" y="150" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">跨站关联</text>
                <text x="270" y="172" textAnchor="middle" fill="#E2E8F0" fontSize="14" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">账号集群</text>
              </svg>
            </div>

            <div className="pt-2 text-sm text-slate-600">
              从“单站单号孤立核查”升级为“跨站多维网状归集”，还原团伙真实控制边界。
            </div>
          </div>

          {/* 右侧：关联网状核心维度（统一分割容器） */}
          <div className="lg:col-span-7 bg-white border border-slate-200 divide-y divide-slate-200 flex flex-col justify-between">
            {relationDimensions.map((item) => (
              <div
                key={item.id}
                className="flex-1 flex flex-col justify-center p-5 sm:p-6"
              >
                <h5 className="text-base sm:text-lg font-semibold text-slate-950 tabular-nums mb-1.5">
                  <span className="text-[#1e40af] mr-1.5">{item.id}</span>
                  {item.title}
                </h5>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5.3.2 投注行为识别 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="5.3.2 投注行为识别"
          rightContent={
            <span className="text-sm text-slate-600">
              对打 · 全包 · 移分等典型团伙识别策略
            </span>
          }
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
                <th className="py-3 px-3.5 w-[16%]">识别策略</th>
                <th className="py-3 px-3.5 w-[20%]">核心定位</th>
                <th className="py-3 px-3.5 w-[38%]">行为识别逻辑</th>
                <th className="py-3 px-3.5 w-[26%]">关键特征信号</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-sm sm:text-base tabular-nums">
              {bettingStrategies.map((strategy) => (
                <tr key={strategy.id}>
                  <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                    <span className="text-[#1e40af] mr-1.5">{strategy.id}</span>
                    {strategy.title}
                  </td>
                  <td className="py-3.5 px-3.5 font-medium text-slate-900 align-top">
                    {strategy.subtitle}
                  </td>
                  <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                    {strategy.desc}
                  </td>
                  <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                    {strategy.signals}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 5.3.3 联合判定：网状关系 + 投注行为识别 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader
          title="5.3.3 联合判定：网状关系 + 投注行为识别"
          rightContent={
            <span className="text-sm text-slate-600">
              双维交叉核验 · 兼顾识别覆盖与准确率
            </span>
          }
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
                <th className="py-3 px-3.5 w-[16%]">判定阶段</th>
                <th className="py-3 px-3.5 w-[26%]">阶段任务</th>
                <th className="py-3 px-3.5 w-[58%]">核心判定与处置逻辑</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-sm sm:text-base tabular-nums">
              <tr>
                <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                  <span className="text-[#1e40af] mr-1.5">01</span>关系定群
                </td>
                <td className="py-3.5 px-3.5 font-semibold text-slate-900 align-top">
                  网状关系锁定团伙范围
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  通过跨站点设备、IP、银行卡与虚拟币等要素归集关联账号，解决团伙分散多号、跨站隐藏的发现难题。
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                  <span className="text-[#1e40af] mr-1.5">02</span>行为定性
                </td>
                <td className="py-3.5 px-3.5 font-semibold text-slate-900 align-top">
                  投注行为识别作弊意图
                </td>
                <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed align-top">
                  叠加对打、全包、移分及同秒协同等盘口行为特征，区分正常熟人共用设备与恶意套利团伙，避免单一关联误伤。
                </td>
              </tr>
              <tr className="bg-slate-50/70">
                <td className="py-3.5 px-3.5 font-semibold text-[#1e40af] align-top">
                  <span className="mr-1.5">03</span>联合拦截
                </td>
                <td className="py-3.5 px-3.5 font-semibold text-slate-950 align-top">
                  网状关系 + 投注行为交叉命中
                </td>
                <td className="py-3.5 px-3.5 text-slate-800 leading-relaxed align-top">
                  {highlightNumbers(
                    "双维度交叉命中后直接定性团伙作弊，触发[[整网账号联合标定、关联单据同步拦截与提款从严复审]]，实现从单号事后核查转向整网同步管控。"
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};

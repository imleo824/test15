import React from "react";
import { ReportStepPipeline, ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

const explicitCaseRows = [
  {
    siteAccount: "Site_A · syn_a01",
    link: "设备指纹 D-8841",
    action: "皇马 vs 曼城 全场大 2.5/3 · 100,000（23:14:26）",
    outcome: "主控对打锁定",
    accent: true,
  },
  {
    siteAccount: "Site_B · syn_b02",
    link: "同设备 + 同 U 址",
    action: "同场次全场小 2.5/3 · 反向 100,000（23:14:28 · 差 2 秒）",
    outcome: "坐实对打套利",
    accent: true,
  },
  {
    siteAccount: "Site_C · syn_c03",
    link: "同 C 段 IP + U 址",
    action: "冷门小联赛配合全包覆盖 · 卡首存红利流水达标",
    outcome: "连带包号标红",
    accent: false,
  },
  {
    siteAccount: "Site_D · syn_d04",
    link: "同收款银行卡归集",
    action: "无自然留存 · 集中承接关联账号盈利出款",
    outcome: "归集卡址拉黑",
    accent: false,
  },
];

const hiddenCaseRows = [
  {
    cluster: "iso_x01 / x02（Site_A/C）",
    hardware: "0 重合",
    modus: "同备用域名 + 12 分钟内均首存 5,000",
    behavior: "越甲冷门滚球同秒集注 · 流水刚达标申提",
    accent: true,
  },
  {
    cluster: "iso_x03 / x04（Site_B/E）",
    hardware: "0 重合",
    modus: "同备用域名 + 同冷门时段高频转入",
    behavior: "对冲局定向单向输赢 · 异常移分净流出 86,000",
    accent: true,
  },
  {
    cluster: "iso_x05 / x06（Site_D/F）",
    hardware: "0 重合",
    modus: "同红利卡点节奏 + 同玩法组合偏好",
    behavior: "与 x01–x04 同分同秒下单同一冷门让球盘",
    accent: false,
  },
];

const agentCaseRows = [
  {
    agentLine: "代理线 A · agA_u01",
    role: "套现端（赢钱）",
    evidence: "冷门足球全场大 2.5 · 200,000（21:08:11）",
    impact: "净赢 +186,000 元 · 当月立即提款套现",
    accent: false,
  },
  {
    agentLine: "代理线 B · agB_u09",
    role: "吃佣端（刷负）",
    evidence: "同场次全场小 2.5 · 反向 200,000（21:08:13）",
    impact: "净亏 -200,000 元 ➔ 虚增 45% 佣金约 90,000 元",
    accent: true,
  },
  {
    agentLine: "模型交叉比对",
    role: "同源链路坐实",
    evidence: "双线下线同备用域名注册 · 出款 USDT 址归集重叠",
    impact: "团伙零风险双吃 · 平台蒙受提现与佣金双损",
    accent: true,
  },
];

export const SyndicateTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack">
      <ReportSubsectionHeader title="顶层架构：三轨识别架构图与用例深解" />

      <div className="border-b border-b-[#cfcbc2] pb-6 space-y-6">
        {/* 三个独立方向分屏区块：每块占据完整投影屏空间 */}
        <div>
          {/* 方向 01：有关联团伙 */}
          <div className="border-t-[2px] border-t-[#141413] py-8 lg:py-10 flex flex-col gap-6">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h5 className="text-lg sm:text-xl font-bold text-[#141413] tabular-nums tracking-tight">
                  <span className="text-[#1b3b82] mr-2">01</span>
                  有关联团伙
                </h5>
              </div>

              <div className="py-3 border-t border-b border-[#e5e2da] divide-y divide-[#e5e2da]">
                <div className="pb-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span className="text-[13px] font-semibold text-[#1b3b82] shrink-0 sm:w-16">
                    核心价值
                  </span>
                  <p className="text-[14.5px] text-[#141413] leading-relaxed">
                    单点异常秒级穿透串查，同步锁定跨站同伙并拉黑归集卡址，堵住「单站封号、关联号跨站出款」漏洞，同时以行为核验防误伤。
                  </p>
                </div>
                <div className="pt-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span className="text-[13px] font-semibold text-[#57534e] shrink-0 sm:w-16">
                    场景描述
                  </span>
                  <p className="text-[14.5px] text-[#292524] leading-relaxed">
                    团伙共用设备、IP、银行卡或币址跨站网状作弊；单站封号后，关联号仍在他站继续对打、包号或归集出款。
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 items-start">
              {/* 第一列：大图 01 */}
              <div className="lg:col-span-5 flex items-center justify-center lg:justify-start">
                <svg
                  viewBox="0 0 440 360"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="有关联团伙单点异常瞬时锁定关联账号示意图"
                >
                  <defs>
                    <marker id="syn1-trigger-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                      <polygon points="0,0.5 7,3.5 0,6.5" fill="#141413" />
                    </marker>
                    <marker id="syn1-lock-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                      <polygon points="0,0.5 7,3.5 0,6.5" fill="#1b3b82" />
                    </marker>
                  </defs>

                  {/* 触发源 -> 中心穿透枢纽 */}
                  <line
                    x1="142"
                    y1="78"
                    x2="183"
                    y2="144"
                    stroke="#141413"
                    strokeWidth="2.25"
                    markerEnd="url(#syn1-trigger-arrow)"
                  />

                  {/* 中心枢纽 -> 瞬间向外锁定其余关联账号 */}
                  <line
                    x1="255"
                    y1="146"
                    x2="296"
                    y2="80"
                    stroke="#1b3b82"
                    strokeWidth="1.9"
                    markerEnd="url(#syn1-lock-arrow)"
                  />
                  <line
                    x1="185"
                    y1="214"
                    x2="144"
                    y2="280"
                    stroke="#1b3b82"
                    strokeWidth="1.9"
                    markerEnd="url(#syn1-lock-arrow)"
                  />
                  <line
                    x1="255"
                    y1="214"
                    x2="296"
                    y2="280"
                    stroke="#1b3b82"
                    strokeWidth="1.9"
                    markerEnd="url(#syn1-lock-arrow)"
                  />

                  {/* 沿硬关联边传导锁定的方向线 */}
                  <line x1="148" y1="48" x2="174" y2="48" stroke="#141413" strokeWidth="1.6" strokeDasharray="3 3" />
                  <line x1="266" y1="48" x2="288" y2="48" stroke="#1b3b82" strokeWidth="1.6" markerEnd="url(#syn1-lock-arrow)" />

                  <line x1="80" y1="78" x2="80" y2="164" stroke="#141413" strokeWidth="1.6" strokeDasharray="3 3" />
                  <line x1="80" y1="194" x2="80" y2="278" stroke="#1b3b82" strokeWidth="1.6" markerEnd="url(#syn1-lock-arrow)" />

                  <line x1="148" y1="312" x2="174" y2="312" stroke="#78716c" strokeWidth="1.35" strokeDasharray="3 3" />
                  <line x1="266" y1="312" x2="288" y2="312" stroke="#1b3b82" strokeWidth="1.6" markerEnd="url(#syn1-lock-arrow)" />

                  <line x1="360" y1="78" x2="360" y2="164" stroke="#78716c" strokeWidth="1.35" strokeDasharray="3 3" />
                  <line x1="360" y1="194" x2="360" y2="278" stroke="#1b3b82" strokeWidth="1.6" markerEnd="url(#syn1-lock-arrow)" />

                  {/* 传导关联标签 */}
                  <rect x="174" y="33" width="92" height="30" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.15" />
                  <text x="220" y="53" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">设备 / IP</text>

                  <rect x="174" y="297" width="92" height="30" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.15" />
                  <text x="220" y="317" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">卡号 / 币址</text>

                  <rect x="34" y="164" width="92" height="30" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.15" />
                  <text x="80" y="184" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">跨站连带</text>

                  <rect x="314" y="164" width="92" height="30" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.15" />
                  <text x="360" y="184" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">多层延展</text>

                  {/* 节点 A：首报异常触发点（主墨黑高亮 + 外围虚框） */}
                  <g>
                    <rect x="8" y="14" width="144" height="68" fill="none" stroke="#141413" strokeWidth="1.35" strokeDasharray="3 2" />
                    <rect x="12" y="18" width="136" height="60" fill="#141413" />
                    <text x="80" y="42" textAnchor="middle" fill="#faf9f6" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">站点 A · 账号 1</text>
                    <text x="80" y="63" textAnchor="middle" fill="#faf9f6" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">异常触发点（首报）</text>
                  </g>

                  {/* 节点 B：立即锁定 */}
                  <g>
                    <rect x="292" y="18" width="136" height="60" fill="#f3f1ec" stroke="#1b3b82" strokeWidth="1.85" />
                    <path d="M 410 31 v -3.5 a 3.2 3.2 0 0 1 6.4 0 v 3.5 m -8 0 h 9.6 v 7.5 h -9.6 z" fill="none" stroke="#1b3b82" strokeWidth="1.3" />
                    <text x="354" y="42" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">站点 B · 账号 2</text>
                    <text x="360" y="63" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">立即锁定 · 跨站对打</text>
                  </g>

                  {/* 节点 C：立即锁定 */}
                  <g>
                    <rect x="12" y="282" width="136" height="60" fill="#f3f1ec" stroke="#1b3b82" strokeWidth="1.85" />
                    <path d="M 130 295 v -3.5 a 3.2 3.2 0 0 1 6.4 0 v 3.5 m -8 0 h 9.6 v 7.5 h -9.6 z" fill="none" stroke="#1b3b82" strokeWidth="1.3" />
                    <text x="74" y="306" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">站点 C · 账号 3</text>
                    <text x="80" y="327" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">立即锁定 · 配合包号</text>
                  </g>

                  {/* 节点 D：立即锁定 */}
                  <g>
                    <rect x="292" y="282" width="136" height="60" fill="#f3f1ec" stroke="#1b3b82" strokeWidth="1.85" />
                    <path d="M 410 295 v -3.5 a 3.2 3.2 0 0 1 6.4 0 v 3.5 m -8 0 h 9.6 v 7.5 h -9.6 z" fill="none" stroke="#1b3b82" strokeWidth="1.3" />
                    <text x="354" y="306" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">站点 D · 账号 4</text>
                    <text x="360" y="327" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">立即锁定 · 资金归集</text>
                  </g>

                  {/* 中心枢纽：瞬时穿透 · 秒锁全团 */}
                  <circle cx="220" cy="180" r="48" fill="#f3f1ec" stroke="#1b3b82" strokeWidth="2.1" />
                  <text x="220" y="175" textAnchor="middle" fill="#1b3b82" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">跨站串查</text>
                  <text x="220" y="198" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">秒级锁全团</text>
                </svg>
              </div>

              {/* 第二列：详细说明 + 案例 */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="space-y-1.5 pb-4 border-b border-[#e5e2da]">
                  <div className="text-[14px] font-semibold text-[#1b3b82]">
                    详细说明 · 跨站网状延展与行为双验
                  </div>
                  <p className="text-[15px] text-[#292524] leading-relaxed">
                    {highlightNumbers(
                      "以[[强关联（同设备、卡、USDT 址、手机）]]为主干、[[弱关联（同 C 段 IP、操作轨迹）]]为辅向外延展，串起各站主控、对打、包号与归集号；叠加同局对打、全包与移分核验，关系与行为双命中方触发整批封控。"
                    )}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="text-[14px] font-semibold text-[#141413]">
                    案例 · 跨站 4 号网状串联与反向对打拦截
                  </div>
                  <ReportTableFrame>
                    <table className="report-standard-table w-full text-left border-collapse min-w-[540px] tabular-nums">
                      <thead>
                        <tr>
                          <th className="w-[22%]">站点 / 账号</th>
                          <th className="w-[21%]">硬关联线索</th>
                          <th className="w-[39%]">作弊行为还原</th>
                          <th className="w-[18%]">联合判定</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e5e2da]">
                        {explicitCaseRows.map((row) => (
                          <tr key={row.siteAccount}>
                            <td className="font-semibold text-[#141413]">{row.siteAccount}</td>
                            <td className={row.accent ? "font-semibold text-[#1b3b82]" : "text-[#57534e]"}>
                              {row.link}
                            </td>
                            <td className="text-[#292524]">{row.action}</td>
                            <td className={row.accent ? "font-semibold text-[#1b3b82]" : "text-[#141413]"}>
                              {row.outcome}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </ReportTableFrame>
                  <div className="pt-1 text-[14.5px] sm:text-[15px] text-[#141413] leading-relaxed">
                    <span className="font-semibold text-[#1b3b82] mr-2">案例结果</span>
                    {highlightNumbers(
                      "双命中后[[整批 4 个跨站账号同步标红拦截]]，扣盈利并拉黑归集卡址，阻断跨站转移出款。"
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 方向 02：无直接关联团伙 */}
          <div className="border-t-[2px] border-t-[#1b3b82] py-8 lg:py-10 flex flex-col gap-6">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h5 className="text-lg sm:text-xl font-bold text-[#141413] tabular-nums tracking-tight">
                  <span className="text-[#1b3b82] mr-2">02</span>
                  无直接关联团伙
                </h5>
              </div>

              <div className="py-3 border-t border-b border-[#e5e2da] divide-y divide-[#e5e2da]">
                <div className="pb-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span className="text-[13px] font-semibold text-[#1b3b82] shrink-0 sm:w-16">
                    核心价值
                  </span>
                  <p className="text-[14.5px] text-[#141413] leading-relaxed">
                    识破「改机换卡」伪装，不依赖硬件重合即可将表面零关联跨站号整批聚团拦截，并将高危备用域名实时写回聚类库拦截新号。
                  </p>
                </div>
                <div className="pt-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span className="text-[13px] font-semibold text-[#57534e] shrink-0 sm:w-16">
                    场景描述
                  </span>
                  <p className="text-[14.5px] text-[#292524] leading-relaxed">
                    团伙以「一机一号一卡一 IP」彻底隔离硬件与资金账户，设备、IP、卡、币址 0 重合，绕过传统显性排查。
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 items-start">
              {/* 第一列：大图 02 */}
              <div className="lg:col-span-5 flex items-center justify-center lg:justify-start">
                <svg
                  viewBox="0 0 440 360"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="无直接关联团伙同手法隐形关联示意图"
                >
                  <g>
                    <rect x="12" y="20" width="92" height="60" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                    <text x="58" y="45" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 1</text>
                    <text x="58" y="66" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">一机一号</text>
                  </g>

                  <g>
                    <rect x="120" y="20" width="92" height="60" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                    <text x="166" y="45" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 2</text>
                    <text x="166" y="66" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">换卡改 IP</text>
                  </g>

                  <g>
                    <rect x="228" y="20" width="92" height="60" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                    <text x="274" y="45" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 3</text>
                    <text x="274" y="66" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">独立收款</text>
                  </g>

                  <g>
                    <rect x="336" y="20" width="92" height="60" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                    <text x="382" y="45" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 4</text>
                    <text x="382" y="66" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">跨站潜伏</text>
                  </g>

                  <text x="112" y="56" textAnchor="middle" fill="#78716c" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>
                  <text x="220" y="56" textAnchor="middle" fill="#78716c" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>
                  <text x="328" y="56" textAnchor="middle" fill="#78716c" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>

                  <text x="220" y="110" textAnchor="middle" fill="#57534e" fontSize="13.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                    硬件与资金 0 重合（设备 / IP / 卡 / 币全隔离）
                  </text>

                  <g stroke="#1b3b82" strokeWidth="1.4" strokeDasharray="3 3" fill="none">
                    <line x1="58" y1="122" x2="58" y2="148" />
                    <line x1="166" y1="122" x2="166" y2="148" />
                    <line x1="274" y1="122" x2="274" y2="148" />
                    <line x1="382" y1="122" x2="382" y2="148" />
                  </g>
                  <polygon points="53,144 63,144 58,151" fill="#1b3b82" />
                  <polygon points="161,144 171,144 166,151" fill="#1b3b82" />
                  <polygon points="269,144 279,144 274,151" fill="#1b3b82" />
                  <polygon points="377,144 387,144 382,151" fill="#1b3b82" />

                  <g>
                    <rect x="12" y="154" width="92" height="62" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                    <text x="58" y="180" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">注册域名</text>
                    <text x="58" y="201" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">同入口渠道</text>
                  </g>

                  <g>
                    <rect x="120" y="154" width="92" height="62" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                    <text x="166" y="180" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">存款模式</text>
                    <text x="166" y="201" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">同金额节奏</text>
                  </g>

                  <g>
                    <rect x="228" y="154" width="92" height="62" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                    <text x="274" y="180" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">游戏模式</text>
                    <text x="274" y="201" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">同玩法时段</text>
                  </g>

                  <g>
                    <rect x="336" y="154" width="92" height="62" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                    <text x="382" y="180" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">红利模式</text>
                    <text x="382" y="201" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">同卡点申提</text>
                  </g>

                  <path
                    d="M 58 216 V 244 M 166 216 V 244 M 274 216 V 244 M 382 216 V 244 M 58 244 H 382 M 220 244 V 270"
                    fill="none"
                    stroke="#1b3b82"
                    strokeWidth="1.4"
                  />
                  <polygon points="215,266 225,266 220,274" fill="#1b3b82" />

                  <g>
                    <rect x="20" y="276" width="400" height="66" fill="#f3f1ec" stroke="#1b3b82" strokeWidth="1.65" />
                    <text x="220" y="303" textAnchor="middle" fill="#1b3b82" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">同手法 · 隐形团伙聚合</text>
                    <text x="220" y="326" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">综合特征高度相近 ➔ 锁定同一幕后操盘团伙</text>
                  </g>
                </svg>
              </div>

              {/* 第二列：详细说明 + 案例 */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="space-y-1.5 pb-4 border-b border-[#e5e2da]">
                  <div className="text-[14px] font-semibold text-[#1b3b82]">
                    详细说明 · 四维同手法行为聚类
                  </div>
                  <p className="text-[15px] text-[#292524] leading-relaxed">
                    {highlightNumbers(
                      "绕开单一硬件比对，改追[[注册域名、存款节奏、游戏时段、红利申提]]四维手法；当孤立号在入口域名、存提卡点与冷门玩法高度重合且叠加[[同秒集注或定向移分]]，即聚团锁定幕后操盘方。"
                    )}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="text-[14px] font-semibold text-[#141413]">
                    案例 · 硬件 0 重合下 6 个独立号隐形聚团拦截
                  </div>
                  <ReportTableFrame>
                    <table className="report-standard-table w-full text-left border-collapse min-w-[540px] tabular-nums">
                      <thead>
                        <tr>
                          <th className="w-[24%]">账号集群</th>
                          <th className="w-[12%]">硬件关联</th>
                          <th className="w-[31%]">四维同手法命中</th>
                          <th className="w-[33%]">作弊行为还原</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e5e2da]">
                        {hiddenCaseRows.map((row) => (
                          <tr key={row.cluster}>
                            <td className="font-semibold text-[#141413]">{row.cluster}</td>
                            <td className="text-[#57534e]">{row.hardware}</td>
                            <td className={row.accent ? "font-medium text-[#1b3b82]" : "text-[#292524]"}>
                              {row.modus}
                            </td>
                            <td className="text-[#292524]">{row.behavior}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </ReportTableFrame>
                  <div className="pt-1 text-[14.5px] sm:text-[15px] text-[#141413] leading-relaxed">
                    <span className="font-semibold text-[#1b3b82] mr-2">案例结果</span>
                    {highlightNumbers(
                      "识破「改机换卡」，[[将零关联的 6 个跨站号整批拦截]]（单案阻断移分 86,000 元），涉案备用域名实时写入聚类库。"
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 方向 03：打负盈利代理团伙识别模型 */}
          <div className="border-t-[2px] border-t-[#1b3b82] py-8 lg:py-10 flex flex-col gap-6">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h5 className="text-lg sm:text-xl font-bold text-[#141413] tabular-nums tracking-tight">
                  <span className="text-[#1b3b82] mr-2">03</span>
                  打负盈利代理团伙识别模型
                </h5>
              </div>

              <div className="py-3 border-t border-b border-[#e5e2da] divide-y divide-[#e5e2da]">
                <div className="pb-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span className="text-[13px] font-semibold text-[#1b3b82] shrink-0 sm:w-16">
                    核心价值
                  </span>
                  <p className="text-[14.5px] text-[#141413] leading-relaxed">
                    月结前阻断「会员套现 + 代理吃佣」双边套利，冻结虚高负盈利佣金并清退关联线；核验下线真实性防误伤，规则纳入「代理云盾」。
                  </p>
                </div>
                <div className="pt-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span className="text-[13px] font-semibold text-[#57534e] shrink-0 sm:w-16">
                    场景描述
                  </span>
                  <p className="text-[14.5px] text-[#292524] leading-relaxed">
                    团伙利用「月度负盈利清零」机制跨两条代理线同局反押——A 线赢钱提现，B 线集中巨亏刷负盈利套取高佣。
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 items-start">
              {/* 第一列：大图 03 */}
              <div className="lg:col-span-5 flex items-center justify-center lg:justify-start">
                <svg
                  viewBox="0 0 440 360"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="打负盈利代理团伙识别模型架构示意图"
                >
                  <g>
                    <rect x="12" y="20" width="160" height="64" fill="#faf9f6" stroke="#141413" strokeWidth="1.35" />
                    <text x="92" y="46" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">代理线 A / 外盘号</text>
                    <text x="92" y="68" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">重注赢钱 ➔ 立即提现</text>
                  </g>

                  <g>
                    <rect x="268" y="20" width="160" height="64" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.65" />
                    <text x="348" y="46" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">代理线 B（同伙线）</text>
                    <text x="348" y="68" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">集中巨亏 ➔ 刷高负盈利</text>
                  </g>

                  <line x1="172" y1="52" x2="268" y2="52" stroke="#1b3b82" strokeWidth="1.6" strokeDasharray="3 3" />
                  <rect x="184" y="38" width="72" height="28" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.15" />
                  <text x="220" y="57" textAnchor="middle" fill="#1b3b82" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">同局对压</text>

                  <path
                    d="M 92 84 V 114 M 348 84 V 114 M 92 114 H 348 M 76 114 V 144 M 220 114 V 144 M 364 114 V 144"
                    fill="none"
                    stroke="#78716c"
                    strokeWidth="1.4"
                  />
                  <polygon points="71,140 81,140 76,148" fill="#78716c" />
                  <polygon points="215,140 225,140 220,148" fill="#78716c" />
                  <polygon points="359,140 369,140 364,148" fill="#78716c" />

                  <g>
                    <rect x="12" y="150" width="128" height="64" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                    <text x="76" y="176" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">盈亏极化</text>
                    <text x="76" y="199" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">单月巨亏月底清零</text>
                  </g>

                  <g>
                    <rect x="156" y="150" width="128" height="64" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                    <text x="220" y="176" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">跨线对打核验</text>
                    <text x="220" y="199" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">不同线同秒反向单</text>
                  </g>

                  <g>
                    <rect x="300" y="150" width="128" height="64" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                    <text x="364" y="176" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">下线/资金同源</text>
                    <text x="364" y="199" textAnchor="middle" fill="#57534e" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">零留存 + 回流重合</text>
                  </g>

                  <path
                    d="M 76 214 V 244 M 220 214 V 244 M 364 214 V 244 M 76 244 H 364 M 220 244 V 270"
                    fill="none"
                    stroke="#1b3b82"
                    strokeWidth="1.4"
                  />
                  <polygon points="215,266 225,266 220,274" fill="#1b3b82" />

                  <g>
                    <rect x="20" y="276" width="400" height="66" fill="#f3f1ec" stroke="#1b3b82" strokeWidth="1.65" />
                    <text x="220" y="303" textAnchor="middle" fill="#1b3b82" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">打负盈利代理模型命中</text>
                    <text x="220" y="326" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">冻结异常负盈利佣金 · 拦截套现出款 · 清退关联代理线</text>
                  </g>
                </svg>
              </div>

              {/* 第二列：详细说明 + 案例 */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="space-y-1.5 pb-4 border-b border-[#e5e2da]">
                  <div className="text-[14px] font-semibold text-[#1b3b82]">
                    详细说明 · 盈亏极化与跨线对打三层核验
                  </div>
                  <p className="text-[15px] text-[#292524] leading-relaxed">
                    {highlightNumbers(
                      "依次筛查[[单线月度盈亏极化、跨线同秒反打、下线同源与回流重合]]三层信号，并核验下线自然留存区分真亏与恶意刷负；坐实后同步冻结佣金与出款。"
                    )}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="text-[14px] font-semibold text-[#141413]">
                    案例 · 跨代理线 AB 对冲“打负盈利”套佣阻断
                  </div>
                  <ReportTableFrame>
                    <table className="report-standard-table w-full text-left border-collapse min-w-[540px] tabular-nums">
                      <thead>
                        <tr>
                          <th className="w-[21%]">代理线 / 账号</th>
                          <th className="w-[17%]">团伙分工</th>
                          <th className="w-[33%]">对冲与同源证据</th>
                          <th className="w-[29%]">盈亏与佣金影响</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e5e2da]">
                        {agentCaseRows.map((row) => (
                          <tr key={row.agentLine}>
                            <td className="font-semibold text-[#141413]">{row.agentLine}</td>
                            <td className="text-[#57534e]">{row.role}</td>
                            <td className="text-[#292524]">{row.evidence}</td>
                            <td className={row.accent ? "font-semibold text-[#1b3b82]" : "text-[#141413]"}>
                              {row.impact}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </ReportTableFrame>
                  <div className="pt-1 text-[14.5px] sm:text-[15px] text-[#141413] leading-relaxed">
                    <span className="font-semibold text-[#1b3b82] mr-2">案例结果</span>
                    {highlightNumbers(
                      "结算前及时拦截，[[冻结代理线 B 约 90,000 元虚高佣金]]，阻断代理线 A +186,000 元套现并清退关联线，规则纳入「代理云盾」。"
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 底部统一判定规则 */}
        <div className="pt-5 border-t-[1.5px] border-t-[#141413] space-y-3">
          <div className="text-[14px] font-semibold text-[#141413]">
            <span className="text-[#1b3b82] mr-2">判定规则</span>
            三轨圈定范围 ➔ 叠加投注行为坐实 ➔ 全网整批同步处置
          </div>

          <ReportStepPipeline
            columns={3}
            steps={[
              {
                index: 1,
                title: "三轨圈定团伙边界",
                subtitle: "显性跨站网状串查 + 隐形同手法聚团 + 代理负盈利模型筛查",
                status: "圈出嫌疑池",
                statusType: "neutral",
              },
              {
                index: 2,
                title: "叠加投注行为坐实",
                subtitle: "核验同局反向对打、组合全包、定向移分、同秒集注与 AB 线对倒",
                status: "行为复核防误封",
                statusType: "neutral",
              },
              {
                index: 3,
                title: "全网整批同步拦截",
                subtitle: "团伙账号整批标红、注单拦截、出款从严复审及异常佣金冻结",
                status: "整批拦截落地",
                statusType: "success",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

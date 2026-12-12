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
      <ReportSubsectionHeader
        title="顶层架构：三轨识别架构图与用例深解"
        rightContent={<span>每项独立一屏视角 · 左图右文深解运行机制与实战用例</span>}
      />

      <div className="border-b border-b-[#cfcbc2] pb-6 space-y-6">
        {/* 三个独立方向分屏区块：每块占据完整投影屏空间 */}
        <div>
          {/* 方向 01：有关联团伙 */}
          <div className="border-t-[2px] border-t-[#141413] py-10 lg:py-14 lg:min-h-[76vh] flex flex-col justify-center gap-7">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#e5e2da]">
              <div className="space-y-1">
                <h5 className="text-lg sm:text-xl font-bold text-[#141413] tabular-nums tracking-tight">
                  <span className="text-[#1b3b82] mr-2">01</span>
                  有关联团伙
                </h5>
                <p className="text-sm sm:text-[15px] text-[#57534e]">
                  共用设备、IP、虚拟币址、银行卡跨站网状直连成团，单点异常触发即瞬时锁定全网同伙
                </p>
              </div>
              <span className="text-[13px] font-semibold text-[#57534e] shrink-0">
                显性直接关联 · 跨站串锁
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 items-stretch">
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
                      <polygon points="0,0.5 7,3.5 0,6.5" fill="#b91c1c" />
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
                    stroke="#b91c1c"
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
                  <line x1="148" y1="48" x2="174" y2="48" stroke="#b91c1c" strokeWidth="1.6" strokeDasharray="3 3" />
                  <line x1="266" y1="48" x2="288" y2="48" stroke="#1b3b82" strokeWidth="1.6" markerEnd="url(#syn1-lock-arrow)" />

                  <line x1="80" y1="78" x2="80" y2="164" stroke="#b91c1c" strokeWidth="1.6" strokeDasharray="3 3" />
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

                  {/* 节点 A：首报异常触发点（红色告警 + 外围触发框） */}
                  <g>
                    <rect x="8" y="14" width="144" height="68" fill="none" stroke="#b91c1c" strokeWidth="1.35" strokeDasharray="3 2" />
                    <rect x="12" y="18" width="136" height="60" fill="#b91c1c" />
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

              {/* 第二列：运行机制 + 脱敏用例 + 联防效果 */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="space-y-1.5">
                  <div className="text-[14px] font-semibold text-[#1b3b82]">
                    运行机制 · 跨站网状延展 + 投注行为双验
                  </div>
                  <p className="text-[15px] text-[#292524] leading-relaxed">
                    {highlightNumbers(
                      "以[[强关联（同设备、同卡、同 USDT 址、同手机）]]为主、[[弱关联（同 C 段 IP、轨迹）]]为辅向外延展，将各站点主控、对打、包号与归集号串成网，再叠加对打、全包、移分校验坐实作弊，兼顾防漏与防误伤。"
                    )}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-[14px]">
                    <span className="font-semibold text-[#141413]">
                      脱敏用例 01 · 跨站 4 号网状串联与反向对打拦截
                    </span>
                    <span className="text-[13px] text-[#57534e]">还原样例</span>
                  </div>
                  <ReportTableFrame>
                    <table className="report-standard-table w-full text-left border-collapse min-w-[540px] tabular-nums">
                      <thead>
                        <tr>
                          <th className="w-[22%]">站点 / 账号</th>
                          <th className="w-[21%]">硬关联线索</th>
                          <th className="w-[39%]">作弊行为还原</th>
                          <th className="w-[18%]">联动判定</th>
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
                </div>

                <div className="bg-[#f3f1ec]/75 px-4 py-3 text-[14.5px] sm:text-[15px] text-[#141413] leading-relaxed">
                  <span className="font-semibold text-[#1b3b82] mr-2">拦截效果</span>
                  {highlightNumbers(
                    "关系与行为双命中后[[整批 4 个跨站账号同步标红拦截]]，扣回盈利并拉黑归集卡址，堵住单站封号后同伙跨站出款漏洞。"
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 方向 02：无直接关联团伙 */}
          <div className="border-t-[2px] border-t-[#1b3b82] py-10 lg:py-14 lg:min-h-[76vh] flex flex-col justify-center gap-7">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#e5e2da]">
              <div className="space-y-1">
                <h5 className="text-lg sm:text-xl font-bold text-[#141413] tabular-nums tracking-tight">
                  <span className="text-[#1b3b82] mr-2">02</span>
                  无直接关联团伙
                </h5>
                <p className="text-sm sm:text-[15px] text-[#57534e]">
                  换机换卡换 IP 做到硬件与资金 0 重合，改用四维同手法行为聚类锁定隐形幕后团伙
                </p>
              </div>
              <span className="text-[13px] font-semibold text-[#1b3b82] shrink-0">
                隐形同手法聚团 · 绕过隔离
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 items-stretch">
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

              {/* 第二列：运行机制 + 脱敏用例 + 联防效果 */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="space-y-1.5">
                  <div className="text-[14px] font-semibold text-[#1b3b82]">
                    运行机制 · 绕过硬件隔离 · 四维同手法聚团
                  </div>
                  <p className="text-[15px] text-[#292524] leading-relaxed">
                    {highlightNumbers(
                      "针对“一机一号一卡一 IP”彻底隔离硬件的团伙，改为比对[[注册域名、存款节奏、游戏时段、红利申提]]四维手法聚类；相似度命中并叠加[[同秒集注或移分]]即锁定幕后团伙。"
                    )}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-[14px]">
                    <span className="font-semibold text-[#141413]">
                      脱敏用例 02 · 硬件 0 重合下 6 个独立号隐形聚团拦截
                    </span>
                    <span className="text-[13px] text-[#57534e]">还原样例</span>
                  </div>
                  <ReportTableFrame>
                    <table className="report-standard-table w-full text-left border-collapse min-w-[540px] tabular-nums">
                      <thead>
                        <tr>
                          <th className="w-[24%]">账号集群</th>
                          <th className="w-[12%]">硬件关联</th>
                          <th className="w-[31%]">四维同手法命中</th>
                          <th className="w-[33%]">协同作弊行为还原</th>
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
                </div>

                <div className="bg-[#f3f1ec]/75 px-4 py-3 text-[14.5px] sm:text-[15px] text-[#141413] leading-relaxed">
                  <span className="font-semibold text-[#1b3b82] mr-2">拦截效果</span>
                  {highlightNumbers(
                    "识破“改机换卡”伪装，[[将表面零关联的 6 个跨站号整批聚团拦截]]（单案阻断移分 86,000 元），高危备用域名实时写回聚类库。"
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 方向 03：打负盈利代理团伙识别模型 */}
          <div className="border-t-[2px] border-t-[#1b3b82] py-10 lg:py-14 lg:min-h-[76vh] flex flex-col justify-center gap-7">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#e5e2da]">
              <div className="space-y-1">
                <h5 className="text-lg sm:text-xl font-bold text-[#141413] tabular-nums tracking-tight">
                  <span className="text-[#1b3b82] mr-2">03</span>
                  打负盈利代理团伙识别模型
                </h5>
                <p className="text-sm sm:text-[15px] text-[#57534e]">
                  识别“一线赢钱提现 + 另一线巨亏套取高额负盈利佣金”的跨线双边套佣
                </p>
              </div>
              <span className="text-[13px] font-semibold text-[#1b3b82] shrink-0">
                新增 · 代理套佣识别
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-10 items-stretch">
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

              {/* 第二列：运行机制 + 脱敏用例 + 联防效果 */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="space-y-1.5">
                  <div className="text-[14px] font-semibold text-[#1b3b82]">
                    运行机制 · 三维度拆解“会员套现 + 代理吃佣”
                  </div>
                  <p className="text-[15px] text-[#292524] leading-relaxed">
                    {highlightNumbers(
                      "利用[[月度负盈利清零不背债]]漏洞，双线同局反向重注实现“A 线赢钱提现 + B 线巨亏吃佣”。模型从[[盈亏极化、跨线同秒对打、资金同址回流]]三层核验并确认下线真实性，防止误伤正常代理。"
                    )}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-[14px]">
                    <span className="font-semibold text-[#141413]">
                      脱敏用例 03 · 跨代理线 AB 对冲“打负盈利”套佣阻断
                    </span>
                    <span className="text-[13px] text-[#57534e]">还原样例</span>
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
                </div>

                <div className="bg-[#f3f1ec]/75 px-4 py-3 text-[14.5px] sm:text-[15px] text-[#141413] leading-relaxed">
                  <span className="font-semibold text-[#1b3b82] mr-2">拦截效果</span>
                  {highlightNumbers(
                    "结算前精准拦截，[[冻结代理线 B 约 90,000 元虚高负盈利佣金]]，阻断代理线 A +186,000 元套现并清退关联线，规则同步纳入「代理云盾」。"
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 底部统一判定规则收口 */}
        <div className="pt-5 border-t-[1.5px] border-t-[#141413] space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-[14px]">
            <span className="font-semibold text-[#141413]">
              <span className="text-[#1b3b82] mr-2">判定规则</span>
              三轨圈定范围 ➔ 叠加投注行为坐实 ➔ 全网整批同步处置
            </span>
            <span className="text-[13px] text-[#57534e]">
              关系、手法与模型必须叠加行为校验，兼顾防漏与防误伤
            </span>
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
                status: "精准定性防误封",
                statusType: "neutral",
              },
              {
                index: 3,
                title: "全网整批同步拦截",
                subtitle: "团伙账号整批标红、注单止损、出款从严复审及异常佣金冻结",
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

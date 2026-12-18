import React from "react";
import { ReportTableFrame } from "../../ReportSections";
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
      {/* 三轨协同识别总则：一表看清识别依据、行为双验与突破价值 */}
      <div className="space-y-3 pb-2">
        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da]">
          <div className="py-4 md:pr-6 space-y-1.5">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">01 显性关联 · 跨站串查</div>
            <div className="text-[14px] font-bold text-[#141413]">堵住单站封号、他站出款</div>
            <p className="text-[13px] text-[#57534e] leading-relaxed">
              用设备、IP、银行卡、币址跨站串号，核实对打或包号后整批标红并拉黑收款卡址。
            </p>
          </div>
          <div className="py-4 md:px-6 space-y-1.5">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">02 隐形关联 · 同手法聚团</div>
            <div className="text-[14px] font-bold text-[#141413]">识破「一机一号一卡」伪装</div>
            <p className="text-[13px] text-[#57534e] leading-relaxed">
              硬件 0 重合时，按注册域名、存款节奏、玩法时段、红利卡点四维归类并入库备用域名。
            </p>
          </div>
          <div className="py-4 md:pl-6 space-y-1.5">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">03 代理打负 · AB 线对倒</div>
            <div className="text-[14px] font-bold text-[#141413]">结算前拦下提现与吃佣</div>
            <p className="text-[13px] text-[#57534e] leading-relaxed">
              识别 A 线赢钱提现、B 线集中刷负盈利套佣的跨线对押，冻结异常佣金并纳入代理云盾。
            </p>
          </div>
        </div>
        <p className="text-xs text-[#57534e] tabular-nums">
          {highlightNumbers("注：三轨均须「特征命中 + 投注作弊坐实」双确认才整批封控；Q4 全网团伙累计拦截约 [[3,920 万]]，综合误伤率压降至 [[0.08%]] 以下。")}
        </p>
      </div>

      <div className="space-y-16">
        {/* 三个独立方向模块：统一采用上下结构（机制说明 -> 宽幅架构图 -> 案例明细与结果） */}
        <div className="space-y-16">
          {/* 方向 01：有关联团伙 */}
          <div className="flex flex-col gap-5">
            <div className="pb-2 border-b border-[#e5e2da]">
              <h5 className="text-[17px] sm:text-[18.5px] font-bold text-[#141413] tabular-nums tracking-tight">
                <span className="text-[#1b3b82] font-semibold text-sm mr-2">01</span>
                有关联团伙：硬证据跨站串查
              </h5>
            </div>

            <p className="text-[15px] text-[#292524] leading-[1.75]">
              {highlightNumbers(
                "以[[强关联（同设备、卡、USDT 址、手机）]]为主、[[弱关联（同 C 段 IP、操作习惯）]]为辅向外串查，找出各站主控、对打、包号与归集账号；再核对同局对打、全包与移分行为，关系与行为双命中后整批封控。"
              )}
            </p>

            {/* 2. 宽幅横版架构图 01 */}
            <div className="w-full flex justify-center bg-[#f3f1ec]/50 border-y border-[#e5e2da] py-5 px-4 sm:px-6 overflow-x-auto">
              <svg
                viewBox="0 0 980 230"
                className="w-full min-w-[680px] max-w-[980px] h-auto select-none block"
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

                {/* 左侧触发源：站点 A · 账号 1 */}
                <g>
                  <rect x="14" y="69" width="202" height="92" fill="none" stroke="#141413" strokeWidth="1.3" strokeDasharray="4 3" />
                  <rect x="20" y="75" width="190" height="80" fill="#141413" />
                  <text x="115" y="108" textAnchor="middle" fill="#faf9f6" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    站点 A · 账号 1
                  </text>
                  <text x="115" y="133" textAnchor="middle" fill="#cfcbc2" fontSize="13.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                    异常触发点（首报）
                  </text>
                </g>

                {/* 触发源 -> 中心穿透枢纽 */}
                <line
                  x1="216"
                  y1="115"
                  x2="376"
                  y2="115"
                  stroke="#141413"
                  strokeWidth="2.1"
                  markerEnd="url(#syn1-trigger-arrow)"
                />
                <rect x="242" y="100" width="112" height="30" fill="#faf9f6" stroke="#141413" strokeWidth="1.15" />
                <text x="298" y="120" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  强弱关联延展
                </text>

                {/* 中心枢纽：瞬时穿透 · 秒锁全团 */}
                <circle cx="436" cy="115" r="54" fill="#f3f1ec" stroke="#1b3b82" strokeWidth="2.1" />
                <text x="436" y="110" textAnchor="middle" fill="#1b3b82" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  跨站串查
                </text>
                <text x="436" y="133" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  秒级锁全团
                </text>

                {/* 中心枢纽 -> 三条正交分流线锁定其余关联账号 */}
                <path
                  d="M 490 115 H 532 V 42 H 706"
                  fill="none"
                  stroke="#1b3b82"
                  strokeWidth="1.8"
                  markerEnd="url(#syn1-lock-arrow)"
                />
                <line
                  x1="490"
                  y1="115"
                  x2="706"
                  y2="115"
                  stroke="#1b3b82"
                  strokeWidth="1.8"
                  markerEnd="url(#syn1-lock-arrow)"
                />
                <path
                  d="M 490 115 H 532 V 188 H 706"
                  fill="none"
                  stroke="#1b3b82"
                  strokeWidth="1.8"
                  markerEnd="url(#syn1-lock-arrow)"
                />

                {/* 传导关联标签 */}
                <rect x="554" y="27" width="132" height="30" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.15" />
                <text x="620" y="47" textAnchor="middle" fill="#1b3b82" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  设备 / IP · 跨站
                </text>

                <rect x="554" y="100" width="132" height="30" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.15" />
                <text x="620" y="120" textAnchor="middle" fill="#1b3b82" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  C 段 IP · 币址
                </text>

                <rect x="554" y="173" width="132" height="30" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.15" />
                <text x="620" y="193" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  卡号 / 币址 · 归集
                </text>

                {/* 右侧节点 B */}
                <g>
                  <rect x="714" y="14" width="246" height="56" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.75" />
                  <path d="M 936 30 v -3.5 a 3.2 3.2 0 0 1 6.4 0 v 3.5 m -8 0 h 9.6 v 7.5 h -9.6 z" fill="none" stroke="#1b3b82" strokeWidth="1.3" />
                  <text x="826" y="38" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    站点 B · 账号 2
                  </text>
                  <text x="826" y="57" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    立即锁定 · 跨站对打
                  </text>
                </g>

                {/* 右侧节点 C */}
                <g>
                  <rect x="714" y="87" width="246" height="56" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.75" />
                  <path d="M 936 103 v -3.5 a 3.2 3.2 0 0 1 6.4 0 v 3.5 m -8 0 h 9.6 v 7.5 h -9.6 z" fill="none" stroke="#1b3b82" strokeWidth="1.3" />
                  <text x="826" y="111" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    站点 C · 账号 3
                  </text>
                  <text x="826" y="130" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    立即锁定 · 配合包号
                  </text>
                </g>

                {/* 右侧节点 D */}
                <g>
                  <rect x="714" y="160" width="246" height="56" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.75" />
                  <path d="M 936 176 v -3.5 a 3.2 3.2 0 0 1 6.4 0 v 3.5 m -8 0 h 9.6 v 7.5 h -9.6 z" fill="none" stroke="#1b3b82" strokeWidth="1.3" />
                  <text x="826" y="184" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    站点 D · 账号 4
                  </text>
                  <text x="826" y="203" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    立即锁定 · 资金归集
                  </text>
                </g>
              </svg>
            </div>

            {/* 3. 案例表与结果 */}
            <div className="space-y-3">
              <div className="text-[14px] font-semibold text-[#141413]">
                跨站 4 号网状串联与反向对打拦截实例
              </div>
              <ReportTableFrame>
                <table className="report-standard-table w-full text-left border-collapse min-w-[640px] tabular-nums">
                  <thead>
                    <tr>
                      <th className="w-[20%]">站点 / 账号</th>
                      <th className="w-[22%]">硬关联线索</th>
                      <th className="w-[40%]">作弊行为还原</th>
                      <th className="w-[18%]">联合判定</th>
                    </tr>
                  </thead>
                  <tbody>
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

          {/* 方向 02：无直接关联团伙 */}
          <div className="flex flex-col gap-5 border-t border-[#e5e2da] pt-12">
            <div className="pb-2 border-b border-[#e5e2da]">
              <h5 className="text-[17px] sm:text-[18.5px] font-bold text-[#141413] tabular-nums tracking-tight">
                <span className="text-[#1b3b82] font-semibold text-sm mr-2">02</span>
                无直接关联团伙：四维同手法归类
              </h5>
            </div>

            <p className="text-[15px] text-[#292524] leading-[1.75]">
              {highlightNumbers(
                "不依赖硬件比对，改看[[注册域名、存款节奏、游戏时段、红利申提]]四项操作习惯；只要多个孤立号在入口域名、卡点节奏与冷门玩法高度一致，又同时出现[[同秒集注或定向移分]]，就并入同一团伙。"
              )}
            </p>

            {/* 2. 宽幅横版架构图 02 */}
            <div className="w-full flex justify-center bg-[#f3f1ec]/50 border-y border-[#e5e2da] py-5 px-4 sm:px-6 overflow-x-auto">
              <svg
                viewBox="0 0 980 262"
                className="w-full min-w-[680px] max-w-[980px] h-auto select-none block"
                role="img"
                aria-label="无直接关联团伙同手法隐形关联示意图"
              >
                {/* 第一层：4 个表层零关联账号 */}
                <g>
                  <rect x="20" y="14" width="205" height="54" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                  <text x="122.5" y="38" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 1</text>
                  <text x="122.5" y="57" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">一机一号</text>
                </g>

                <g>
                  <rect x="265" y="14" width="205" height="54" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                  <text x="367.5" y="38" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 2</text>
                  <text x="367.5" y="57" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">换卡改 IP</text>
                </g>

                <g>
                  <rect x="510" y="14" width="205" height="54" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                  <text x="612.5" y="38" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 3</text>
                  <text x="612.5" y="57" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">独立收款</text>
                </g>

                <g>
                  <rect x="755" y="14" width="205" height="54" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                  <text x="857.5" y="38" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 4</text>
                  <text x="857.5" y="57" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">跨站潜伏</text>
                </g>

                <text x="245" y="47" textAnchor="middle" fill="#78716c" fontSize="16" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>
                <text x="490" y="47" textAnchor="middle" fill="#78716c" fontSize="16" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>
                <text x="735" y="47" textAnchor="middle" fill="#78716c" fontSize="16" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>

                <text x="490" y="91" textAnchor="middle" fill="#57534e" fontSize="13.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                  硬件与资金 0 重合（设备 / IP / 卡 / 币全隔离）
                </text>

                {/* 下沉提取虚线 */}
                <g stroke="#1b3b82" strokeWidth="1.4" strokeDasharray="3 3" fill="none">
                  <line x1="122.5" y1="98" x2="122.5" y2="117" />
                  <line x1="367.5" y1="98" x2="367.5" y2="117" />
                  <line x1="612.5" y1="98" x2="612.5" y2="117" />
                  <line x1="857.5" y1="98" x2="857.5" y2="117" />
                </g>
                <polygon points="117.5,113 127.5,113 122.5,120" fill="#1b3b82" />
                <polygon points="362.5,113 372.5,113 367.5,120" fill="#1b3b82" />
                <polygon points="607.5,113 617.5,113 612.5,120" fill="#1b3b82" />
                <polygon points="852.5,113 862.5,113 857.5,120" fill="#1b3b82" />

                {/* 第二层：四维同手法聚类特征 */}
                <g>
                  <rect x="20" y="122" width="205" height="54" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                  <text x="122.5" y="146" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">注册域名</text>
                  <text x="122.5" y="165" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">同入口渠道</text>
                </g>

                <g>
                  <rect x="265" y="122" width="205" height="54" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                  <text x="367.5" y="146" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">存款模式</text>
                  <text x="367.5" y="165" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">同金额节奏</text>
                </g>

                <g>
                  <rect x="510" y="122" width="205" height="54" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                  <text x="612.5" y="146" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">游戏模式</text>
                  <text x="612.5" y="165" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">同玩法时段</text>
                </g>

                <g>
                  <rect x="755" y="122" width="205" height="54" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.35" />
                  <text x="857.5" y="146" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">红利模式</text>
                  <text x="857.5" y="165" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">同卡点申提</text>
                </g>

                {/* 聚拢总线 */}
                <path
                  d="M 122.5 176 V 192 M 367.5 176 V 192 M 612.5 176 V 192 M 857.5 176 V 192 M 122.5 192 H 857.5 M 490 192 V 206"
                  fill="none"
                  stroke="#1b3b82"
                  strokeWidth="1.4"
                />
                <polygon points="485,202 495,202 490,210" fill="#1b3b82" />

                {/* 第三层：聚类锁定结果 */}
                <g>
                  <rect x="20" y="210" width="940" height="42" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.75" />
                  <text x="490" y="236" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    <tspan fill="#1b3b82" fontWeight="700">同手法 · 隐形团伙聚合</tspan>
                    <tspan dx="16" fill="#57534e">|</tspan>
                    <tspan dx="16">综合特征高度相近 ➔ 锁定同一幕后操盘团伙并同步写入聚类库</tspan>
                  </text>
                </g>
              </svg>
            </div>

            {/* 3. 案例表与结果 */}
            <div className="space-y-3">
              <div className="text-[14px] font-semibold text-[#141413]">
                硬件 0 重合下 6 个独立号隐形聚团拦截实例
              </div>
              <ReportTableFrame>
                <table className="report-standard-table w-full text-left border-collapse min-w-[640px] tabular-nums">
                  <thead>
                    <tr>
                      <th className="w-[24%]">账号集群</th>
                      <th className="w-[12%]">硬件关联</th>
                      <th className="w-[31%]">四维同手法命中</th>
                      <th className="w-[33%]">作弊行为还原</th>
                    </tr>
                  </thead>
                  <tbody>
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

          {/* 方向 03：打负盈利代理团伙识别模型 */}
          <div className="flex flex-col gap-5 border-t border-[#e5e2da] pt-12">
            <div className="pb-2 border-b border-[#e5e2da]">
              <h5 className="text-[17px] sm:text-[18.5px] font-bold text-[#141413] tabular-nums tracking-tight">
                <span className="text-[#1b3b82] font-semibold text-sm mr-2">03</span>
                打负盈利代理团伙识别模型
              </h5>
            </div>

            <p className="text-[15px] text-[#292524] leading-[1.75]">
              {highlightNumbers(
                "按顺序核查[[单线月度大盈大亏、跨线同秒反打、下线同源与收款回流]]三层信号，并结合自然留存区分真实亏损与恶意刷负；查实后同步冻结佣金与出款。"
              )}
            </p>

            {/* 2. 宽幅横版架构图 03 */}
            <div className="w-full flex justify-center bg-[#f3f1ec]/50 border-y border-[#e5e2da] py-5 px-4 sm:px-6 overflow-x-auto">
              <svg
                viewBox="0 0 980 262"
                className="w-full min-w-[680px] max-w-[980px] h-auto select-none block"
                role="img"
                aria-label="打负盈利代理团伙识别模型架构示意图"
              >
                {/* 第一层：AB 双线对冲 */}
                <g>
                  <rect x="20" y="14" width="350" height="58" fill="#faf9f6" stroke="#141413" strokeWidth="1.45" />
                  <text x="195" y="39" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    代理线 A / 外盘号（套现端）
                  </text>
                  <text x="195" y="60" textAnchor="middle" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                    重注赢钱 ➔ 当月立即提现
                  </text>
                </g>

                <g>
                  <rect x="610" y="14" width="350" height="58" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.75" />
                  <text x="785" y="39" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    代理线 B / 同伙线（吃佣端）
                  </text>
                  <text x="785" y="60" textAnchor="middle" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                    集中巨亏 ➔ 虚增高额负盈利佣金
                  </text>
                </g>

                <line x1="370" y1="43" x2="610" y2="43" stroke="#1b3b82" strokeWidth="1.65" strokeDasharray="4 3" />
                <rect x="440" y="28" width="100" height="30" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.2" />
                <text x="490" y="48" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  同局对压
                </text>

                {/* 分流至三层核验 */}
                <path
                  d="M 195 72 V 94 M 785 72 V 94 M 165 94 H 815 M 165 94 V 114 M 490 94 V 114 M 815 94 V 114"
                  fill="none"
                  stroke="#78716c"
                  strokeWidth="1.4"
                />
                <polygon points="160,110 170,110 165,118" fill="#78716c" />
                <polygon points="485,110 495,110 490,118" fill="#78716c" />
                <polygon points="810,110 820,110 815,118" fill="#78716c" />

                {/* 第二层：三层信号核验 */}
                <g>
                  <rect x="20" y="120" width="290" height="56" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                  <text x="165" y="144" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    01 盈亏极化
                  </text>
                  <text x="165" y="164" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                    单月集中巨亏月底清零
                  </text>
                </g>

                <g>
                  <rect x="345" y="120" width="290" height="56" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.45" />
                  <text x="490" y="144" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    02 跨线对打核验
                  </text>
                  <text x="490" y="164" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                    不同代理线同场同秒反向单
                  </text>
                </g>

                <g>
                  <rect x="670" y="120" width="290" height="56" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.35" />
                  <text x="815" y="144" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    03 下线 / 资金同源
                  </text>
                  <text x="815" y="164" textAnchor="middle" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                    零自然留存 + 收款 U 址回流重合
                  </text>
                </g>

                {/* 聚拢至处置结果 */}
                <path
                  d="M 165 176 V 192 M 490 176 V 192 M 815 176 V 192 M 165 192 H 815 M 490 192 V 206"
                  fill="none"
                  stroke="#1b3b82"
                  strokeWidth="1.4"
                />
                <polygon points="485,202 495,202 490,210" fill="#1b3b82" />

                {/* 第三层：模型命中与拦截 */}
                <g>
                  <rect x="20" y="210" width="940" height="42" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.75" />
                  <text x="490" y="236" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                    <tspan fill="#1b3b82" fontWeight="700">打负盈利代理模型命中</tspan>
                    <tspan dx="16" fill="#57534e">|</tspan>
                    <tspan dx="16">冻结异常负盈利佣金 · 拦截套现出款 · 清退关联代理线</tspan>
                  </text>
                </g>
              </svg>
            </div>

            {/* 3. 对冲案例表 */}
            <div className="space-y-3">
              <div className="text-[14px] font-semibold text-[#141413]">
                跨代理线 AB 对冲“打负盈利”套佣阻断实例
              </div>
              <ReportTableFrame>
                <table className="report-standard-table w-full text-left border-collapse min-w-[640px] tabular-nums">
                  <thead>
                    <tr>
                      <th className="w-[21%]">代理线 / 账号</th>
                      <th className="w-[17%]">团伙分工</th>
                      <th className="w-[33%]">对冲与同源证据</th>
                      <th className="w-[29%]">盈亏与佣金影响</th>
                    </tr>
                  </thead>
                  <tbody>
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

            {/* 4. 无框暖灰战果锚块 */}
            <div className="bg-[#f3f1ec] px-6 py-5 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 tabular-nums">
                <div>
                  <div className="text-[12px] text-[#57534e]">冻结虚高佣金（代理线 B）</div>
                  <div className="text-2xl font-bold text-[#1b3b82] tracking-tight">约 90,000 元</div>
                </div>
                <div>
                  <div className="text-[12px] text-[#57534e]">阻断恶意套现（代理线 A）</div>
                  <div className="text-2xl font-bold text-[#141413] tracking-tight">+186,000 元</div>
                </div>
              </div>
              <p className="text-[14.5px] text-[#141413] leading-[1.72]">
                <span className="font-semibold text-[#1b3b82] mr-2">案例结果</span>
                {highlightNumbers(
                  "结算前及时拦截，[[冻结代理线 B 约 90,000 元虚高佣金]]，阻断代理线 A +186,000 元套现并清退关联线；该模型作为核心引擎纳入「代理云盾」，在 4.1 持续整改推开。"
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

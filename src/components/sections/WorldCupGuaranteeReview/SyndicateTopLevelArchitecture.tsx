import React from "react";
import { highlightNumbers } from "./utils";

export const SyndicateTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack">
      {/* 整体识别逻辑与简洁流程 */}
      <div className="space-y-3.5 pb-1">
        <p className="text-[15px] sm:text-[15.5px] text-[#292524] leading-[1.75]">
          {highlightNumbers(
            "现在风控不再只看单一账号，而是同步评估[[「单人自身风险 + 潜在直接或隐形关联风险」]]，将个体异常与跨站团伙串联成完整的风险识别链路。"
          )}
        </p>

        {/* 简化 3 步核验流程 */}
        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#f3f1ec]/60 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch tabular-nums">
          <div className="px-4 py-3.5 flex flex-col justify-center gap-0.5">
            <span className="text-xs font-bold text-[#1b3b82]">01 提款发起</span>
            <span className="text-[14px] font-bold text-[#141413]">会员提交提款申请</span>
          </div>

          <div className="hidden md:flex items-center justify-center px-2 text-[#1b3b82] font-bold text-[16px]" aria-hidden="true">
            →
          </div>

          <div className="px-4 py-3.5 border-t md:border-t-0 border-[#e5e2da] flex flex-col justify-center gap-0.5">
            <span className="text-xs font-bold text-[#1b3b82]">02 系统自动扫描</span>
            <span className="text-[14px] font-bold text-[#141413]">自动筛查直接或隐形关联风险</span>
          </div>

          <div className="hidden md:flex items-center justify-center px-2 text-[#1b3b82] font-bold text-[16px]" aria-hidden="true">
            →
          </div>

          <div className="px-4 py-3.5 border-t md:border-t-0 border-[#e5e2da] flex flex-col justify-center gap-0.5">
            <span className="text-xs font-bold text-[#1b3b82]">03 人工二次核验</span>
            <span className="text-[14px] font-bold text-[#141413]">转人工后调用关联关系查询工具复核</span>
          </div>
        </div>

        <p className="text-[13.5px] text-[#57534e] leading-relaxed tabular-nums">
          {highlightNumbers("注：双轨均须「特征命中 + 投注作弊坐实」双确认才整批封控；26 Q4 工作室/全网团伙拦截约 [[3,920 万]]，综合误伤率压降至 [[0.08%]] 以下。")}
        </p>
      </div>

      {/* 两个独立方向模块：左右并排对照（左：有关联团伙 / 右：无直接关联团伙） */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-4 lg:gap-5 items-stretch">
        {/* 左：方向 01 有关联团伙 */}
        <div className="flex flex-col gap-4 min-w-0">
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h5 className="text-[17.5px] sm:text-[18.5px] font-bold text-[#141413] tabular-nums tracking-tight">
                <span className="text-[#1b3b82] font-semibold text-[14.5px] mr-2">01</span>
                有关联团伙：硬证据跨站串查
              </h5>
              <span className="text-[12.5px] font-semibold text-[#0f766e] shrink-0">
                已有且稳定运行
              </span>
            </div>
            <p className="text-[14.5px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "以[[强关联（同设备、卡、USDT 址、手机）]]为主、[[弱关联（同 C 段 IP、操作习惯）]]为辅向外串查，找出各站主控、对打、包号与归集账号；再核对同局对打、全包与移分行为，关系与行为双命中后整批封控。"
              )}
            </p>
          </div>

          <div className="flex-1 w-full flex items-center justify-center bg-[#f3f1ec]/60 p-4 sm:p-5">
            <svg
              viewBox="0 0 560 280"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="有关联团伙单点异常快速锁定关联账号示意图"
            >
              <defs>
                <marker id="syn1-trigger-arrow" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
                  <polygon points="0,0.5 6.5,3.25 0,6" fill="#141413" />
                </marker>
                <marker id="syn1-lock-arrow" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
                  <polygon points="0,0.5 6.5,3.25 0,6" fill="#1b3b82" />
                </marker>
              </defs>

              {/* 左侧触发源：站点 A · 账号 1 */}
              <g>
                <rect x="10" y="96" width="126" height="88" fill="none" stroke="#141413" strokeWidth="1.2" strokeDasharray="4 3" />
                <rect x="15" y="101" width="116" height="78" fill="#141413" />
                <text x="73" y="133" textAnchor="middle" fill="#faf9f6" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  站点 A · 账号 1
                </text>
                <text x="73" y="156" textAnchor="middle" fill="#e7e2d8" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                  异常触发首报
                </text>
              </g>

              {/* 触发源 -> 中心穿透枢纽 */}
              <text x="157" y="128" textAnchor="middle" fill="#4a4642" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                强弱延展
              </text>
              <line
                x1="136"
                y1="140"
                x2="177"
                y2="140"
                stroke="#141413"
                strokeWidth="1.8"
                markerEnd="url(#syn1-trigger-arrow)"
              />

              {/* 中心枢纽：跨站串查 */}
              <circle cx="226" cy="140" r="44" fill="#f3f1ec" stroke="#1b3b82" strokeWidth="2" />
              <text x="226" y="135" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                跨站串查
              </text>
              <text x="226" y="156" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                串锁全团
              </text>

              {/* 中心枢纽 -> 三条正交分流线 */}
              <path
                d="M 270 140 H 288 V 52 H 392"
                fill="none"
                stroke="#1b3b82"
                strokeWidth="1.65"
                markerEnd="url(#syn1-lock-arrow)"
              />
              <line
                x1="270"
                y1="140"
                x2="392"
                y2="140"
                stroke="#1b3b82"
                strokeWidth="1.65"
                markerEnd="url(#syn1-lock-arrow)"
              />
              <path
                d="M 270 140 H 288 V 228 H 392"
                fill="none"
                stroke="#1b3b82"
                strokeWidth="1.65"
                markerEnd="url(#syn1-lock-arrow)"
              />

              {/* 关联线索标签 */}
              <rect x="294" y="39" width="92" height="26" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.2" />
              <text x="340" y="56" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                设备 / IP
              </text>

              <rect x="294" y="127" width="92" height="26" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.2" />
              <text x="340" y="144" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                C 段 / 币址
              </text>

              <rect x="294" y="215" width="92" height="26" fill="#faf9f6" stroke="#c9c2b5" strokeWidth="1.2" />
              <text x="340" y="232" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                卡号 / 币址
              </text>

              {/* 右侧节点 B */}
              <g>
                <rect x="398" y="21" width="152" height="62" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.6" />
                <text x="474" y="47" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  站点 B · 账号 2
                </text>
                <text x="474" y="67" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  锁定 · 跨站对打
                </text>
              </g>

              {/* 右侧节点 C */}
              <g>
                <rect x="398" y="109" width="152" height="62" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.6" />
                <text x="474" y="135" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  站点 C · 账号 3
                </text>
                <text x="474" y="155" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  锁定 · 配合包号
                </text>
              </g>

              {/* 右侧节点 D */}
              <g>
                <rect x="398" y="197" width="152" height="62" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.6" />
                <text x="474" y="223" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  站点 D · 账号 4
                </text>
                <text x="474" y="243" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  锁定 · 资金归集
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* 中间协同符号：大号 + */}
        <div
          className="flex flex-row lg:flex-col items-center justify-center gap-3 py-1 lg:py-0 lg:px-1 select-none"
          aria-hidden="true"
        >
          <span className="h-[1px] flex-1 lg:h-auto lg:w-[1px] bg-[#dcd8ce]" />
          <span className="font-display text-[44px] sm:text-[52px] lg:text-[60px] font-bold leading-none text-[#1b3b82]">
            +
          </span>
          <span className="h-[1px] flex-1 lg:h-auto lg:w-[1px] bg-[#dcd8ce]" />
        </div>

        {/* 右：方向 02 无直接关联团伙 */}
        <div className="flex flex-col gap-4 min-w-0">
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h5 className="text-[17.5px] sm:text-[18.5px] font-bold text-[#141413] tabular-nums tracking-tight">
                <span className="text-[#1b3b82] font-semibold text-[14.5px] mr-2">02</span>
                无直接关联团伙：四维同手法归类
              </h5>
              <span className="text-[12.5px] font-semibold text-[#9a3412] shrink-0">
                已有但仍需优化
              </span>
            </div>
            <p className="text-[14.5px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "不依赖硬件比对，改看[[注册域名、存款节奏、游戏时段、红利申提]]四项操作习惯；只要多个孤立号在入口域名、卡点节奏与冷门玩法高度一致，又同时出现[[同秒集注或定向移分]]，就并入同一团伙。"
              )}
            </p>
          </div>

          <div className="flex-1 w-full flex items-center justify-center bg-[#f3f1ec]/60 p-4 sm:p-5">
            <svg
              viewBox="0 0 560 280"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="无直接关联团伙同手法隐形关联示意图"
            >
              {/* 第一层：4 个表层零关联账号 */}
              <g>
                <rect x="14" y="18" width="121" height="58" fill="#faf9f6" stroke="#c9c2b5" strokeWidth="1.3" />
                <text x="74.5" y="43" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 1</text>
                <text x="74.5" y="63" textAnchor="middle" fill="#4a4642" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">一机一号</text>
              </g>

              <g>
                <rect x="151" y="18" width="121" height="58" fill="#faf9f6" stroke="#c9c2b5" strokeWidth="1.3" />
                <text x="211.5" y="43" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 2</text>
                <text x="211.5" y="63" textAnchor="middle" fill="#4a4642" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">换卡改 IP</text>
              </g>

              <g>
                <rect x="288" y="18" width="121" height="58" fill="#faf9f6" stroke="#c9c2b5" strokeWidth="1.3" />
                <text x="348.5" y="43" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 3</text>
                <text x="348.5" y="63" textAnchor="middle" fill="#4a4642" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">独立收款</text>
              </g>

              <g>
                <rect x="425" y="18" width="121" height="58" fill="#faf9f6" stroke="#c9c2b5" strokeWidth="1.3" />
                <text x="485.5" y="43" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立号 4</text>
                <text x="485.5" y="63" textAnchor="middle" fill="#4a4642" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">跨站潜伏</text>
              </g>

              <text x="143" y="52" textAnchor="middle" fill="#55504b" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>
              <text x="280" y="52" textAnchor="middle" fill="#55504b" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>
              <text x="417" y="52" textAnchor="middle" fill="#55504b" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>

              <text x="280" y="99" textAnchor="middle" fill="#4a4642" fontSize="13" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                硬件与资金 0 重合（设备 / IP / 卡 / 币全隔离）
              </text>

              {/* 下沉提取虚线 */}
              <g stroke="#1b3b82" strokeWidth="1.3" strokeDasharray="3 3" fill="none">
                <line x1="74.5" y1="107" x2="74.5" y2="125" />
                <line x1="211.5" y1="107" x2="211.5" y2="125" />
                <line x1="348.5" y1="107" x2="348.5" y2="125" />
                <line x1="485.5" y1="107" x2="485.5" y2="125" />
              </g>
              <polygon points="70,122 79,122 74.5,129" fill="#1b3b82" />
              <polygon points="207,122 216,122 211.5,129" fill="#1b3b82" />
              <polygon points="344,122 353,122 348.5,129" fill="#1b3b82" />
              <polygon points="481,122 490,122 485.5,129" fill="#1b3b82" />

              {/* 第二层：四维同手法聚类特征 */}
              <g>
                <rect x="14" y="131" width="121" height="58" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.3" />
                <text x="74.5" y="156" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">注册域名</text>
                <text x="74.5" y="176" textAnchor="middle" fill="#4a4642" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">同入口渠道</text>
              </g>

              <g>
                <rect x="151" y="131" width="121" height="58" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.3" />
                <text x="211.5" y="156" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">存款模式</text>
                <text x="211.5" y="176" textAnchor="middle" fill="#4a4642" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">同金额节奏</text>
              </g>

              <g>
                <rect x="288" y="131" width="121" height="58" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.3" />
                <text x="348.5" y="156" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">游戏模式</text>
                <text x="348.5" y="176" textAnchor="middle" fill="#4a4642" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">同玩法时段</text>
              </g>

              <g>
                <rect x="425" y="131" width="121" height="58" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.3" />
                <text x="485.5" y="156" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">红利模式</text>
                <text x="485.5" y="176" textAnchor="middle" fill="#4a4642" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">同卡点申提</text>
              </g>

              {/* 聚拢总线 */}
              <path
                d="M 74.5 189 V 203 M 211.5 189 V 203 M 348.5 189 V 203 M 485.5 189 V 203 M 74.5 203 H 485.5 M 280 203 V 216"
                fill="none"
                stroke="#1b3b82"
                strokeWidth="1.3"
              />
              <polygon points="275.5,213 284.5,213 280,220" fill="#1b3b82" />

              {/* 第三层：聚类锁定结果 */}
              <g>
                <rect x="14" y="220" width="532" height="44" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.6" />
                <text x="280" y="247" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  <tspan fill="#1b3b82" fontWeight="700">同手法 · 隐形团伙聚合</tspan>
                  <tspan dx="10" fill="#4a4642">|</tspan>
                  <tspan dx="10">锁定同一操盘团伙并写入聚类库</tspan>
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

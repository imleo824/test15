import React from "react";
import { highlightNumbers } from "./utils";

export const SyndicateTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack">
      {/* 两个独立方向：响应式三栏网格（类型 / 识别方法 / 识别示意） */}
      <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] divide-y divide-[#ebe8e1]">
        <div className="hidden lg:grid lg:grid-cols-[210px_minmax(0,0.9fr)_minmax(0,1.4fr)] border-b border-b-[#d6d3cc] text-[13px] font-semibold tracking-[0.04em] text-[#52504c]">
          <div className="py-3 pr-5">识别类型</div>
          <div className="py-3 px-5">识别方法</div>
          <div className="py-3 pl-5">识别示意</div>
        </div>

        {/* 第一行：01 有关联批量号 */}
        <article className="grid grid-cols-1 lg:grid-cols-[210px_minmax(0,0.9fr)_minmax(0,1.4fr)] items-center gap-y-4 lg:gap-y-0">
          <div className="pt-6 lg:py-6 lg:pr-5">
            <div className="space-y-1.5">
              <div className="text-[15px] font-bold text-[#141413] leading-[1.5] tabular-nums">
                <span className="text-[#1a365d] font-semibold mr-1.5">01</span>
                有直接关联
              </div>
              <div className="text-[13px] font-semibold text-[#1a365d]">
                稳定运行
              </div>
            </div>
          </div>

          <div className="lg:py-6 lg:px-5 lg:border-l lg:border-[#ebe8e1] h-full flex items-center">
            <p className="text-[14.5px] text-[#262523] leading-[1.64]">
              {highlightNumbers(
                "通过设备、IP、姓名、卡号、手机号、虚拟币地址等[[直接关联特征]]跨站串查锁定同伙；结合跨站对打、打负盈利、黑分移分等行为，[[提款环节 A+B 共 12 个站点一并拦截]]。"
              )}
            </p>
          </div>

          <div className="pb-6 lg:py-5 lg:pl-5 lg:border-l lg:border-[#ebe8e1]">
            <div className="w-full max-w-[540px] mx-auto bg-transparent">
                  <svg
                    viewBox="0 0 560 320"
                    className="w-full h-auto select-none block"
                    role="img"
                    aria-label="有直接关联批量号以异常触发账号为中心向四周圆周辐射锁定关联账号示意图"
                  >
                    <defs>
                      <marker id="syn1-lock-arrow" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
                        <polygon points="0,0.5 6.5,3.25 0,6" fill="#1a365d" />
                      </marker>
                    </defs>

                    {/* 外围圆周关联轨道 */}
                    <circle
                      cx="280"
                      cy="160"
                      r="106"
                      fill="none"
                      stroke="#1a365d"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      strokeOpacity="0.45"
                    />

                    {/* 四向辐射连线：从中心账号向四周直接关联账号扩散锁定 */}
                    <line x1="225" y1="128" x2="135" y2="77" stroke="#1a365d" strokeWidth="1.2" markerEnd="url(#syn1-lock-arrow)" />
                    <line x1="335" y1="128" x2="425" y2="77" stroke="#1a365d" strokeWidth="1.2" markerEnd="url(#syn1-lock-arrow)" />
                    <line x1="225" y1="192" x2="135" y2="243" stroke="#1a365d" strokeWidth="1.2" markerEnd="url(#syn1-lock-arrow)" />
                    <line x1="335" y1="192" x2="425" y2="243" stroke="#1a365d" strokeWidth="1.2" markerEnd="url(#syn1-lock-arrow)" />

                    {/* 中心枢纽：异常触发首报账号 */}
                    <g>
                      <circle cx="280" cy="160" r="63" fill="none" stroke="#1a365d" strokeWidth="1" strokeOpacity="0.35" />
                      <circle cx="280" cy="160" r="58" fill="#1a365d" stroke="#1a365d" strokeWidth="1" />
                      <text x="280" y="147" textAnchor="middle" fill="#fcfcfb" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                        站点 A · 账号 1
                      </text>
                      <text x="280" y="167" textAnchor="middle" fill="#d6dde8" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                        主动查询 +
                      </text>
                      <text x="280" y="185" textAnchor="middle" fill="#d6dde8" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                        提款触发
                      </text>
                    </g>

                    {/* 圆周轨道上的直接关联特征标签 */}
                    <g>
                      <rect x="130" y="95" width="88" height="24" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="174" y="112" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                        设备 / IP
                      </text>
                    </g>

                    <g>
                      <rect x="342" y="95" width="88" height="24" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="386" y="112" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                        姓名 / 手机
                      </text>
                    </g>

                    <g>
                      <rect x="130" y="201" width="88" height="24" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="174" y="218" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                        卡号 / 币址
                      </text>
                    </g>

                    <g>
                      <rect x="342" y="201" width="88" height="24" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="386" y="218" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                        多维串查
                      </text>
                    </g>

                    {/* 四周直接关联账号节点 */}
                    <g>
                      <rect x="12" y="20" width="144" height="56" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="84" y="43" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                        站点 B · 账号 2
                      </text>
                      <text x="84" y="63" textAnchor="middle" fill="#262523" fontSize="13" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                        锁定 · 跨站对打
                      </text>
                    </g>

                    <g>
                      <rect x="404" y="20" width="144" height="56" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="476" y="43" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                        站点 C · 账号 3
                      </text>
                      <text x="476" y="63" textAnchor="middle" fill="#262523" fontSize="13" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                        锁定 · 打负盈利
                      </text>
                    </g>

                    <g>
                      <rect x="12" y="244" width="144" height="56" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="84" y="267" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                        站点 D · 账号 4
                      </text>
                      <text x="84" y="287" textAnchor="middle" fill="#262523" fontSize="13" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                        锁定 · 黑分移分
                      </text>
                    </g>

                    <g>
                      <rect x="404" y="244" width="144" height="56" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="476" y="267" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                        其余关联站点
                      </text>
                      <text x="476" y="287" textAnchor="middle" fill="#262523" fontSize="13" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                        A+B 12 站一并拦截
                      </text>
                    </g>
                  </svg>
            </div>
          </div>
        </article>

        {/* 第二行：02 无直接关联批量号 */}
        <article className="grid grid-cols-1 lg:grid-cols-[210px_minmax(0,0.9fr)_minmax(0,1.4fr)] items-center gap-y-4 lg:gap-y-0">
          <div className="pt-6 lg:py-6 lg:pr-5">
            <div className="space-y-1.5">
              <div className="text-[15px] font-bold text-[#141413] leading-[1.5] tabular-nums">
                <span className="text-[#1a365d] font-semibold mr-1.5">02</span>
                无直接关联
              </div>
              <div className="text-[13px] font-semibold text-[#52504c]">
                持续优化
              </div>
            </div>
          </div>

          <div className="lg:py-6 lg:px-5 lg:border-l lg:border-[#ebe8e1] h-full flex items-center">
            <p className="text-[14.5px] text-[#262523] leading-[1.64]">
              {highlightNumbers(
                "账号表面无直接关联时，系统实时分析注册域名、存款/游戏/红利模式等[[行为特征]]，识别手法一致的潜在同伙，[[自动归入疑似批量套利]]。"
              )}
            </p>
          </div>

          <div className="pb-6 lg:py-5 lg:pl-5 lg:border-l lg:border-[#ebe8e1]">
            <div className="w-full max-w-[540px] mx-auto bg-transparent">
                  <svg
                    viewBox="0 0 560 280"
                    className="w-full h-auto select-none block"
                    role="img"
                    aria-label="无直接关联批量号同手法隐形关联示意图"
                  >
                    {/* 第一层：4 个表层零关联账号 */}
                    <g>
                      <rect x="14" y="18" width="121" height="58" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
                      <text x="74.5" y="52" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">账号 1</text>
                    </g>

                    <g>
                      <rect x="151" y="18" width="121" height="58" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
                      <text x="211.5" y="52" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">账号 2</text>
                    </g>

                    <g>
                      <rect x="288" y="18" width="121" height="58" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
                      <text x="348.5" y="52" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">账号 3</text>
                    </g>

                    <g>
                      <rect x="425" y="18" width="121" height="58" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
                      <text x="485.5" y="52" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">账号 4</text>
                    </g>

                    <text x="143" y="52" textAnchor="middle" fill="#52504c" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>
                    <text x="280" y="52" textAnchor="middle" fill="#52504c" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>
                    <text x="417" y="52" textAnchor="middle" fill="#52504c" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>                 

                    {/* 下沉提取虚线 */}
                    <g stroke="#1a365d" strokeWidth="1" strokeDasharray="3 3" fill="none">
                      <line x1="74.5" y1="78" x2="74.5" y2="125" />
                      <line x1="211.5" y1="78" x2="211.5" y2="125" />
                      <line x1="348.5" y1="78" x2="348.5" y2="125" />
                      <line x1="485.5" y1="78" x2="485.5" y2="125" />
                    </g>
                    <polygon points="70,122 79,122 74.5,129" fill="#1a365d" />
                    <polygon points="207,122 216,122 211.5,129" fill="#1a365d" />
                    <polygon points="344,122 353,122 348.5,129" fill="#1a365d" />
                    <polygon points="481,122 490,122 485.5,129" fill="#1a365d" />

                    {/* 第二层：四维同手法聚类特征 */}
                    <g>
                      <rect x="14" y="131" width="121" height="58" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="74.5" y="156" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">注册域名</text>
                      <text x="74.5" y="176" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">同入口渠道</text>
                    </g>

                    <g>
                      <rect x="151" y="131" width="121" height="58" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="211.5" y="156" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">存款模式</text>
                      <text x="211.5" y="176" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">同金额节奏</text>
                    </g>

                    <g>
                      <rect x="288" y="131" width="121" height="58" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="348.5" y="156" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">游戏模式</text>
                      <text x="348.5" y="176" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">同玩法时段</text>
                    </g>

                    <g>
                      <rect x="425" y="131" width="121" height="58" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <text x="485.5" y="156" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">红利模式</text>
                      <text x="485.5" y="176" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">同节点申提</text>
                    </g>

                    {/* 聚拢总线 */}
                    <path
                      d="M 74.5 189 V 203 M 211.5 189 V 203 M 348.5 189 V 203 M 485.5 189 V 203 M 74.5 203 H 485.5 M 280 203 V 216"
                      fill="none"
                      stroke="#1a365d"
                      strokeWidth="1"
                    />
                    <polygon points="275.5,213 284.5,213 280,220" fill="#1a365d" />

                    {/* 第三层：聚类锁定结果 */}
                    <g>
                      <rect x="14" y="220" width="532" height="44" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                      <rect x="18" y="224" width="524" height="36" fill="none" stroke="#1a365d" strokeWidth="1" />
                      <text x="280" y="247" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                        <tspan fill="#1a365d" fontWeight="700">同手法 · 隐形批量聚合</tspan>
                        <tspan dx="10" fill="#52504c">|</tspan>
                        <tspan dx="10">归入同一疑似批量群组并写入聚类库</tspan>
                      </text>
                    </g>
                  </svg>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

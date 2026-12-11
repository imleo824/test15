import React from "react";
import { ReportSubsectionHeader } from "../../ReportSections";

export const SyndicateTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack">
      <ReportSubsectionHeader title="顶层架构：有关联 + 无直接关联双轨识别" />

      <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] pt-5 pb-4 space-y-5">
        {/* 双轨并列图谱（无外框盒子、无重底填充、纸感与钴蓝描边） */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 gap-y-8">
          {/* 左图：01 有关联团伙 */}
          <div className="flex flex-col justify-between gap-3">
            <div className="space-y-1 border-t border-[#cfcbc2] pt-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <h5 className="text-base sm:text-[17px] font-semibold text-[#141413] tabular-nums">
                  <span className="text-[#1b3b82] mr-2">01</span>
                  有关联团伙 · 跨站关联网状图
                </h5>
                <span className="text-sm font-medium text-[#57534e] shrink-0">
                  显性直接关联
                </span>
              </div>
              <p className="text-sm text-[#57534e]">
                共用设备、IP、虚拟币址、银行卡等特征，网状直连成团
              </p>
            </div>

            <div className="py-1 flex items-center justify-center flex-1">
              <svg
                viewBox="0 0 540 310"
                className="w-full max-w-[530px] h-auto select-none"
                role="img"
                aria-label="有关联团伙跨站关联网状示意图"
              >
                <line x1="270" y1="155" x2="94" y2="55" stroke="#1b3b82" strokeWidth="1.5" />
                <line x1="270" y1="155" x2="446" y2="55" stroke="#1b3b82" strokeWidth="1.5" />
                <line x1="270" y1="155" x2="94" y2="255" stroke="#1b3b82" strokeWidth="1.5" />
                <line x1="270" y1="155" x2="446" y2="255" stroke="#1b3b82" strokeWidth="1.5" />
                <line x1="94" y1="55" x2="94" y2="255" stroke="#a8a29e" strokeWidth="1.25" strokeDasharray="4 4" />
                <line x1="446" y1="55" x2="446" y2="255" stroke="#a8a29e" strokeWidth="1.25" strokeDasharray="4 4" />
                <line x1="94" y1="55" x2="446" y2="55" stroke="#a8a29e" strokeWidth="1.25" strokeDasharray="4 4" />
                <line x1="94" y1="255" x2="446" y2="255" stroke="#a8a29e" strokeWidth="1.25" strokeDasharray="4 4" />

                <rect x="132" y="92" width="76" height="26" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
                <text x="170" y="110" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">设备指纹</text>

                <rect x="332" y="92" width="76" height="26" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
                <text x="370" y="110" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">IP 网段</text>

                <rect x="132" y="192" width="76" height="26" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
                <text x="170" y="210" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">虚拟币址</text>

                <rect x="332" y="192" width="76" height="26" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
                <text x="370" y="210" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">收款卡号</text>

                <g>
                  <rect x="20" y="26" width="148" height="58" fill="#faf9f6" stroke="#141413" strokeWidth="1.25" />
                  <text x="94" y="51" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">站点 A · 账号 1</text>
                  <text x="94" y="72" textAnchor="middle" fill="#57534e" fontSize="14" fontFamily="var(--font-sans, sans-serif)">下注账号</text>
                </g>

                <g>
                  <rect x="372" y="26" width="148" height="58" fill="#faf9f6" stroke="#141413" strokeWidth="1.25" />
                  <text x="446" y="51" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">站点 B · 账号 2</text>
                  <text x="446" y="72" textAnchor="middle" fill="#57534e" fontSize="14" fontFamily="var(--font-sans, sans-serif)">跨站对冲</text>
                </g>

                <g>
                  <rect x="20" y="226" width="148" height="58" fill="#faf9f6" stroke="#141413" strokeWidth="1.25" />
                  <text x="94" y="251" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">站点 C · 账号 3</text>
                  <text x="94" y="272" textAnchor="middle" fill="#57534e" fontSize="14" fontFamily="var(--font-sans, sans-serif)">配合全包</text>
                </g>

                <g>
                  <rect x="372" y="226" width="148" height="58" fill="#faf9f6" stroke="#141413" strokeWidth="1.25" />
                  <text x="446" y="251" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">站点 D · 账号 4</text>
                  <text x="446" y="272" textAnchor="middle" fill="#57534e" fontSize="14" fontFamily="var(--font-sans, sans-serif)">资金归集</text>
                </g>

                <circle cx="270" cy="155" r="46" fill="#faf9f6" stroke="#1b3b82" strokeWidth="2" />
                <text x="270" y="150" textAnchor="middle" fill="#1b3b82" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">跨站关联</text>
                <text x="270" y="172" textAnchor="middle" fill="#57534e" fontSize="14" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">账号集群</text>
              </svg>
            </div>
          </div>

          {/* 右图：02 无直接关联团伙 */}
          <div className="flex flex-col justify-between gap-3">
            <div className="space-y-1 border-t border-[#1b3b82] pt-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <h5 className="text-base sm:text-[17px] font-semibold text-[#141413] tabular-nums">
                  <span className="text-[#1b3b82] mr-2">02</span>
                  无直接关联团伙 · 同手法隐形关联图
                </h5>
                <span className="text-sm font-semibold text-[#1b3b82] shrink-0">
                  隐形行为关联
                </span>
              </div>
              <p className="text-sm text-[#57534e]">
                账号表面零直接关联（换机换卡换 IP），靠同手法综合特征聚合成团
              </p>
            </div>

            <div className="py-1 flex items-center justify-center flex-1">
              <svg
                viewBox="0 0 540 310"
                className="w-full max-w-[530px] h-auto select-none"
                role="img"
                aria-label="无直接关联团伙同手法隐形关联示意图"
              >
                <g>
                  <rect x="16" y="14" width="116" height="52" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.25" />
                  <text x="74" y="36" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立账号 1</text>
                  <text x="74" y="56" textAnchor="middle" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">独立设备/IP</text>
                </g>

                <g>
                  <rect x="146" y="14" width="116" height="52" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.25" />
                  <text x="204" y="36" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立账号 2</text>
                  <text x="204" y="56" textAnchor="middle" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">改机换卡隔离</text>
                </g>

                <g>
                  <rect x="278" y="14" width="116" height="52" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.25" />
                  <text x="336" y="36" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立账号 3</text>
                  <text x="336" y="56" textAnchor="middle" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">独立收款通道</text>
                </g>

                <g>
                  <rect x="408" y="14" width="116" height="52" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1.25" />
                  <text x="466" y="36" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">独立账号 4</text>
                  <text x="466" y="56" textAnchor="middle" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">跨站分散潜伏</text>
                </g>

                <text x="139" y="45" textAnchor="middle" fill="#a8a29e" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>
                <text x="270" y="45" textAnchor="middle" fill="#a8a29e" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>
                <text x="401" y="45" textAnchor="middle" fill="#a8a29e" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">≠</text>

                <text x="270" y="90" textAnchor="middle" fill="#57534e" fontSize="14" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                  硬件与资金无直接关联（设备 · IP · 银行卡 · 币址互不重合）
                </text>

                <g stroke="#1b3b82" strokeWidth="1.25" strokeDasharray="3 3" fill="none">
                  <line x1="74" y1="100" x2="74" y2="122" />
                  <line x1="204" y1="100" x2="204" y2="122" />
                  <line x1="336" y1="100" x2="336" y2="122" />
                  <line x1="466" y1="100" x2="466" y2="122" />
                </g>
                <polygon points="70,118 78,118 74,125" fill="#1b3b82" />
                <polygon points="200,118 208,118 204,125" fill="#1b3b82" />
                <polygon points="332,118 340,118 336,125" fill="#1b3b82" />
                <polygon points="462,118 470,118 466,125" fill="#1b3b82" />

                <g>
                  <rect x="16" y="126" width="116" height="54" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.25" />
                  <text x="74" y="149" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">注册域名一致</text>
                  <text x="74" y="169" textAnchor="middle" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">同入口/渠道</text>
                </g>

                <g>
                  <rect x="146" y="126" width="116" height="54" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.25" />
                  <text x="204" y="149" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">存款模式相近</text>
                  <text x="204" y="169" textAnchor="middle" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">同金额/节奏</text>
                </g>

                <g>
                  <rect x="278" y="126" width="116" height="54" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.25" />
                  <text x="336" y="149" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">游戏模式相近</text>
                  <text x="336" y="169" textAnchor="middle" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">同玩法/时段</text>
                </g>

                <g>
                  <rect x="408" y="126" width="116" height="54" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.25" />
                  <text x="466" y="149" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">红利模式相近</text>
                  <text x="466" y="169" textAnchor="middle" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">同卡点/套利</text>
                </g>

                <path
                  d="M 74 180 V 202 M 204 180 V 202 M 336 180 V 202 M 466 180 V 202 M 74 202 H 466 M 270 202 V 224"
                  fill="none"
                  stroke="#1b3b82"
                  strokeWidth="1.25"
                />
                <polygon points="265,220 275,220 270,228" fill="#1b3b82" />

                <g>
                  <rect x="75" y="229" width="390" height="62" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.75" />
                  <text x="270" y="255" textAnchor="middle" fill="#1b3b82" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">同手法 · 隐形团伙聚合</text>
                  <text x="270" y="278" textAnchor="middle" fill="#57534e" fontSize="14" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">综合行为高度相近 ➔ 锁定同一幕后操盘团伙</text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* 统一汇聚底层输出行 */}
        <div className="pt-3.5 border-t border-[#e5e2da] flex flex-wrap items-baseline justify-between gap-3 text-sm sm:text-base">
          <div className="font-semibold text-[#141413]">
            <span>显性有关联（网状串查）</span>
            <span className="text-[#a8a29e] mx-2">+</span>
            <span className="text-[#1b3b82]">隐形无直接关联（同手法聚合）</span>
          </div>
          <span className="text-sm font-semibold text-[#141413]">
            ➔ 统一并入团伙风控池 · 叠加投注行为整批同步拦截
          </span>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { highlightNumbers } from "./utils";
import {
  HEADCOUNT,
  PER_CAPITA_ORDERS,
  TIMING_METRICS,
  QUALITY_METRICS,
  ASSETS,
  SECURITY_METRICS,
  SYSTEM_RELEASE,
} from "./reportMetrics";

interface AnchorChip {
  label: string;
  href: string;
}

const StageArrow: React.FC<{ accent?: boolean }> = ({ accent = false }) => {
  const stroke = accent ? "#1a365d" : "#52504c";
  return (
    <>
      <div className="hidden lg:flex items-center justify-center self-center" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <line x1="2" y1="10" x2="15" y2="10" stroke={stroke} strokeWidth="1.4" />
          <polyline points="11,5.5 16,10 11,14.5" stroke={stroke} strokeWidth="1.4" fill="none" />
        </svg>
      </div>
      <div className="flex lg:hidden items-center justify-center py-1" aria-hidden="true">
        <svg width="20" height="18" viewBox="0 0 20 18" fill="none">
          <line x1="10" y1="1" x2="10" y2="14" stroke={stroke} strokeWidth="1.4" />
          <polyline points="5.5,10 10,15 14.5,10" stroke={stroke} strokeWidth="1.4" fill="none" />
        </svg>
      </div>
    </>
  );
};

const AnchorLinks: React.FC<{ links: AnchorChip[] }> = ({ links }) => (
  <div className="pt-2.5 mt-auto border-t border-[#ebe8e1] flex flex-wrap gap-x-3 gap-y-1 text-[12px] font-medium text-[#52504c]">
    {links.map((item) => (
      <a
        key={item.href}
        href={item.href}
        className="hover:text-[#1a365d] hover:underline underline-offset-2 transition-colors"
      >
        {item.label} →
      </a>
    ))}
  </div>
);

export const StrategicPanoramaDiagram: React.FC = () => {
  return (
    <div id="section-5.0-panorama" className="report-module-stack tabular-nums scroll-mt-18">
      <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] py-5 sm:py-6 bg-[#fcfcfb] space-y-4">
        {/* 顶部结论型标题 + IBCS 实绩/目标图例 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-x-6 gap-y-2 pb-3 border-b border-[#d6d3cc]">
          <div className="space-y-1">
            <h4 className="text-[16.5px] sm:text-[18px] font-bold text-[#141413] leading-snug">
              战略全链路总图：以理念转变驱动四大工程底座，兑现 26 年四维实绩跃迁并锚定 27 稳定期收口
            </h4>
            <p className="text-[13px] font-medium text-[#52504c]">
              全篇闭环总览 · 0.1 理念 → 1.0–4.0 底座 → 0.2 实绩 → 5.1–5.2 长期规划（点击底部章节编号可回溯原文）
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] font-medium text-[#52504c] shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 bg-[#1a365d]" aria-hidden="true" />
              <span>已落地工程 / 26 Q4 实绩</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block w-3 h-3 bg-[#fcfcfb] border-[1.5px] border-dashed border-[#1a365d]"
                aria-hidden="true"
              />
              <span>27 规划目标 / 长期终局</span>
            </span>
          </div>
        </div>

        {/* 四段因果全链路总图 */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_20px_minmax(0,1.14fr)_20px_minmax(0,1.02fr)_20px_minmax(0,1.06fr)] items-stretch gap-y-1 lg:gap-x-1">
          {/* 01 底层理念 */}
          <div className="border border-[#d6d3cc] border-t-2 border-t-[#141413] bg-[#fcfcfb] p-3.5 sm:p-4 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#ebe8e1]">
              <span className="text-[13.5px] font-bold text-[#141413]">01 底层理念</span>
              <span className="text-[12px] font-semibold text-[#52504c]">§0.1 牵引</span>
            </div>

            <div className="border-l-2 border-l-[#1a365d] pl-2.5 py-0.5 space-y-0.5">
              <div className="text-[11.5px] font-semibold text-[#52504c]">核查价值公式</div>
              <div className="text-[12.5px] font-bold text-[#141413] leading-snug">
                拦截额 = (提款 + 红利) × 套利规模↓ × 风控质量↑
              </div>
            </div>

            <ul className="space-y-1.5 text-[12.5px] text-[#262523] leading-[1.55]">
              <li className="flex items-start gap-2">
                <span className="text-[11.5px] font-bold text-[#1a365d] shrink-0 mt-0.5">01</span>
                <span>{highlightNumbers("盯拦截量 → 盯[[每单质效]]")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[11.5px] font-bold text-[#1a365d] shrink-0 mt-0.5">02</span>
                <span>{highlightNumbers("人工主导 → [[系统为主]]")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[11.5px] font-bold text-[#1a365d] shrink-0 mt-0.5">03</span>
                <span>{highlightNumbers("仅盯审核 → [[平台安全]]")}</span>
              </li>
            </ul>

            <AnchorLinks links={[{ label: "0.1 理念变化", href: "#section-0.1" }]} />
          </div>

          <StageArrow />

          {/* 02 四大工程底座 */}
          <div className="border border-[#d6d3cc] border-t-2 border-t-[#141413] bg-[#fcfcfb] p-3.5 sm:p-4 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#ebe8e1]">
              <span className="text-[13.5px] font-bold text-[#141413]">02 四大工程底座</span>
              <span className="text-[12px] font-semibold text-[#52504c]">§1.0–4.0 实施</span>
            </div>

            <div className="space-y-2 text-[12.5px] text-[#262523] leading-[1.52]">
              <div className="pb-1.5 border-b border-[#f0ede6]">
                <span className="font-bold text-[#141413] mr-1.5">1.0 组织升级</span>
                <span>
                  {highlightNumbers(
                    `清退外包 [[131]] / 远程 [[19]] / 低效 [[9]]，全职收口 [[${HEADCOUNT.q4} 人]]，按组考质效`
                  )}
                </span>
              </div>
              <div className="pb-1.5 border-b border-[#f0ede6]">
                <span className="font-bold text-[#141413] mr-1.5">2.0 会员云盾</span>
                <span>
                  {highlightNumbers(
                    `8×17 矩阵（覆 [[41 项]]）· 五维随机派单 · [[${ASSETS.rulesQ4} 规则]] / [[${ASSETS.paramsQ4} 参数]]`
                  )}
                </span>
              </div>
              <div className="pb-1.5 border-b border-[#f0ede6]">
                <span className="font-bold text-[#141413] mr-1.5">3.0 代理云盾</span>
                <span>同代不连审派单 · 审单台账合一 · 机/人比对预警 · 打负建模</span>
              </div>
              <div>
                <span className="font-bold text-[#141413] mr-1.5">4.0 信息安全</span>
                <span>L0 按绑定查客户 · L1 敏感隔离 · L2 关群留痕 · L3 日巡稽查</span>
              </div>
            </div>

            <AnchorLinks
              links={[
                { label: "1.0 组织", href: "#section-1.0" },
                { label: "2.0 会员", href: "#section-2.0" },
                { label: "3.0 代理", href: "#section-3.0" },
                { label: "4.0 安全", href: "#section-4.0" },
              ]}
            />
          </div>

          <StageArrow />

          {/* 03 26 年四维实绩跃迁 */}
          <div className="border border-[#1a365d]/35 border-t-2 border-t-[#1a365d] bg-[#fcfcfb] p-3.5 sm:p-4 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#ebe8e1]">
              <span className="text-[13.5px] font-bold text-[#1a365d]">03 四维实绩跃迁</span>
              <span className="text-[12px] font-semibold text-[#1a365d]">26 Q1 → Q4</span>
            </div>

            <div className="grid grid-cols-1 gap-2 text-[12.5px] leading-[1.48]">
              <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-[#f0ede6]">
                <div>
                  <span className="font-bold text-[#141413] mr-1.5">人效 ↑</span>
                  <span className="text-[#52504c]">
                    {HEADCOUNT.q1}→{HEADCOUNT.q4} 人 · 人均 {PER_CAPITA_ORDERS.q1.toLocaleString()}→
                    {PER_CAPITA_ORDERS.q4.toLocaleString()} 单
                  </span>
                </div>
                <span className="font-bold text-[#1a365d] whitespace-nowrap">{PER_CAPITA_ORDERS.pct}</span>
              </div>

              <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-[#f0ede6]">
                <div>
                  <span className="font-bold text-[#141413] mr-1.5">时效 ↓</span>
                  <span className="text-[#52504c]">
                    {TIMING_METRICS.overallQ1.toFixed(2)}→{TIMING_METRICS.overallQ4.toFixed(2)} 分 · 直出{" "}
                    {SYSTEM_RELEASE.currentPct}
                  </span>
                </div>
                <span className="font-bold text-[#1a365d] whitespace-nowrap">{TIMING_METRICS.overallPct}</span>
              </div>

              <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-[#f0ede6]">
                <div>
                  <span className="font-bold text-[#141413] mr-1.5">质量 ↑</span>
                  <span className="text-[#52504c]">
                    差错 {QUALITY_METRICS.rateQ1.toFixed(3)}%→{QUALITY_METRICS.rateQ4.toFixed(3)}% · 系统{" "}
                    {QUALITY_METRICS.sysRateQ4.toFixed(3)}%
                  </span>
                </div>
                <span className="font-bold text-[#1a365d] whitespace-nowrap">{QUALITY_METRICS.ratePct}</span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <span className="font-bold text-[#141413] mr-1.5">资产 ↑</span>
                  <span className="text-[#52504c]">
                    规则 {ASSETS.rulesQ1}→{ASSETS.rulesQ4} · 参数 {ASSETS.paramsQ1}→{ASSETS.paramsQ4} · 挽损{" "}
                    {SECURITY_METRICS.totalRecoveryU}
                  </span>
                </div>
                <span className="font-bold text-[#1a365d] whitespace-nowrap">+147.6%</span>
              </div>
            </div>

            <AnchorLinks links={[{ label: "0.2 核心指标", href: "#section-0.2" }]} />
          </div>

          <StageArrow accent />

          {/* 04 27 规划与长期终局（IBCS 虚线目标边框） */}
          <div className="border-[1.5px] border-dashed border-[#1a365d] bg-[#fcfcfb] p-3.5 sm:p-4 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#d6d3cc]">
              <span className="text-[13.5px] font-bold text-[#1a365d]">04 27 规划与终局</span>
              <span className="text-[12px] font-semibold text-[#1a365d]">§5.1–5.2 目标</span>
            </div>

            <div className="space-y-2 text-[12.5px] leading-[1.52]">
              <div className="pb-1.5 border-b border-[#ebe8e1]">
                <div className="text-[11.5px] font-semibold text-[#52504c] mb-0.5">27 量化上限（较 26 Q4）</div>
                <div className="font-bold text-[#141413]">
                  人数 ≤ {HEADCOUNT.target27} 人 ({HEADCOUNT.target27Pct}) · 时效 ≤ {TIMING_METRICS.target27} (-39.2%) · 差错 ≤{" "}
                  {QUALITY_METRICS.target27Rate} (-49.6%)
                </div>
              </div>

              <div className="pb-1.5 border-b border-[#ebe8e1] text-[#262523]">
                <span className="font-bold text-[#1a365d] mr-1.5">三条主线</span>
                <span>
                  会员直出 {SYSTEM_RELEASE.currentPct} → {SYSTEM_RELEASE.farTargetPct} · 代理系统主导 + 打负可用 · L0 全站扩面 + 按单开权
                </span>
              </div>

              <div className="text-[#262523]">
                <span className="font-bold text-[#141413] mr-1.5">终局演进</span>
                <span>
                  跟进 AI 动态算率/接管对抗；跨过峰值迈向「<strong className="text-[#1a365d]">稳定期</strong>」，资源倾斜优质客户
                </span>
              </div>
            </div>

            <AnchorLinks
              links={[
                { label: "5.1 长期目标", href: "#section-5.1" },
                { label: "5.2 近期目标", href: "#section-5.2" },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

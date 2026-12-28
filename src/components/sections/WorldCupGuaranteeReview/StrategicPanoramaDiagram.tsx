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
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <line x1="2" y1="11" x2="17" y2="11" stroke={stroke} strokeWidth="1.5" />
          <polyline points="12.5,6.5 18,11 12.5,15.5" stroke={stroke} strokeWidth="1.5" fill="none" />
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
  <div className="pt-3.5 mt-auto border-t border-[#ebe8e1] flex flex-wrap gap-x-3.5 gap-y-1.5 text-[12.5px] font-medium text-[#52504c]">
    {links.map((item) => (
      <a
        key={item.href}
        href={item.href}
        className="hover:text-[#1a365d] hover:underline underline-offset-2 transition-colors whitespace-nowrap"
      >
        {item.label} →
      </a>
    ))}
  </div>
);

export const StrategicPanoramaDiagram: React.FC = () => {
  return (
    <div id="report-toc-panorama" className="flex-1 flex flex-col tabular-nums scroll-mt-18">
      <div className="flex-1 flex flex-col justify-between gap-5 sm:gap-6 border-t border-t-[#141413] border-b border-b-[#141413] pt-5 pb-6 sm:pt-6 sm:pb-7 bg-[#fcfcfb]">
        {/* 顶部标题 + 实绩/计划图例 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-x-6 gap-y-2.5 pb-4 border-b border-[#d6d3cc]">
          <div className="space-y-1.5">
            <h4 className="text-[18px] sm:text-[21px] font-bold text-[#141413] leading-snug tracking-[-0.01em]">
              全年工作总览：先改观念，再落四项重点工作，看 26 年结果与 27 年计划
            </h4>
            <p className="text-[13px] sm:text-[13.5px] font-medium text-[#52504c]">
              0.1 观念转变 → 1.0–4.0 四项重点工作 → 0.2 全年结果 → 5.1–5.2 后续计划（点击底部章节可直达）
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] font-medium text-[#52504c] shrink-0">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-3 h-3 bg-[#1a365d]" aria-hidden="true" />
              <span>已落地工作 / 26 Q4 实绩</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="inline-block w-3 h-3 bg-[#fcfcfb] border-[1.5px] border-dashed border-[#1a365d]"
                aria-hidden="true"
              />
              <span>27 年计划 / 长期目标</span>
            </span>
          </div>
        </div>

        {/* 四栏全高主图：撑满封面剩余高度 */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_22px_minmax(0,1.16fr)_22px_minmax(0,1.02fr)_22px_minmax(0,1.04fr)] items-stretch gap-y-2 lg:gap-x-1 lg:min-h-[430px]">
          {/* 01 观念转变 */}
          <div className="border border-[#d6d3cc] border-t-2 border-t-[#141413] bg-[#fcfcfb] p-4 sm:p-5 lg:p-6 flex flex-col gap-5 h-full">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#ebe8e1]">
              <span className="text-[15px] font-bold text-[#141413]">01 观念转变</span>
              <span className="text-[12.5px] font-semibold text-[#52504c]">0.1</span>
            </div>

            <div className="flex-1 flex flex-col justify-between gap-5">
              <div className="border-l-2 border-l-[#1a365d] pl-3 py-1 space-y-1.5">
                <div className="text-[12px] font-semibold text-[#52504c]">核查价值公式</div>
                <div className="text-[13.5px] sm:text-[14px] font-bold text-[#141413] leading-[1.55]">
                  拦截额 = (提款 + 红利) × 套利规模↓ × 风控质量↑
                </div>
              </div>

              <ul className="flex-1 flex flex-col justify-evenly gap-3.5 text-[13.5px] sm:text-[14px] text-[#262523] leading-[1.6]">
                <li className="flex items-start gap-2.5 pb-3 border-b border-[#f0ede6]">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0 mt-0.5">01</span>
                  <div>
                    <div className="text-[12px] text-[#66635e] mb-0.5">怎么考核</div>
                    <div>{highlightNumbers("只看拦截量 → 看[[每单质效]]")}</div>
                  </div>
                </li>
                <li className="flex items-start gap-2.5 pb-3 border-b border-[#f0ede6]">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0 mt-0.5">02</span>
                  <div>
                    <div className="text-[12px] text-[#66635e] mb-0.5">怎么审核</div>
                    <div>{highlightNumbers("人工主导 → [[系统为主]]")}</div>
                  </div>
                </li>
                <li className="flex items-start gap-2.5 pb-3 border-b border-[#f0ede6]">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0 mt-0.5">03</span>
                  <div>
                    <div className="text-[12px] text-[#66635e] mb-0.5">关注范围</div>
                    <div>{highlightNumbers("只盯审核 → [[兼顾平台安全]]")}</div>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[12px] font-bold text-[#1a365d] shrink-0 mt-0.5">04</span>
                  <div>
                    <div className="text-[12px] text-[#66635e] mb-0.5">解决方式</div>
                    <div>{highlightNumbers("单点救火 → [[体系思维]]")}</div>
                  </div>
                </li>
              </ul>
            </div>

            <AnchorLinks links={[{ label: "0.1 理念变化", href: "#section-0.1" }]} />
          </div>

          <StageArrow />

          {/* 02 四项重点工作 */}
          <div className="border border-[#d6d3cc] border-t-2 border-t-[#141413] bg-[#fcfcfb] p-4 sm:p-5 lg:p-6 flex flex-col gap-5 h-full">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#ebe8e1]">
              <span className="text-[15px] font-bold text-[#141413]">02 四项重点工作</span>
              <span className="text-[12.5px] font-semibold text-[#52504c]">1.0–4.0</span>
            </div>

            <div className="flex-1 flex flex-col justify-evenly divide-y divide-[#f0ede6] text-[13.5px] text-[#262523] leading-[1.6]">
              <div className="py-2.5 first:pt-0 space-y-1">
                <div className="font-bold text-[#141413] text-[14px]">1.0 组织升级</div>
                <p>
                  {highlightNumbers(
                    `清退外包 [[131]] / 远程 [[19]] / 低效 [[9]]，全职留用 [[${HEADCOUNT.q4} 人]]，按组考核质效`
                  )}
                </p>
              </div>
              <div className="py-2.5 space-y-1">
                <div className="font-bold text-[#141413] text-[14px]">2.0 会员云盾</div>
                <p>
                  {highlightNumbers(
                    `8×17 场景矩阵（覆盖 [[41 项]]）· 五维随机派单 · [[${ASSETS.rulesQ4} 条规则]] / [[${ASSETS.paramsQ4} 个参数]]`
                  )}
                </p>
              </div>
              <div className="py-2.5 space-y-1">
                <div className="font-bold text-[#141413] text-[14px]">3.0 代理云盾</div>
                <p>同代不连审派单 · 审单台账合一 · 机/人比对预警 · 打负建模</p>
              </div>
              <div className="py-2.5 last:pb-0 space-y-1">
                <div className="font-bold text-[#141413] text-[14px]">4.0 信息安全</div>
                <p>L0 按绑定查客户 · L1 敏感隔离 · L2 关群留痕 · L3 日常稽查</p>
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

          {/* 03 26 年全年结果 */}
          <div className="border border-[#1a365d]/35 border-t-2 border-t-[#1a365d] bg-[#fcfcfb] p-4 sm:p-5 lg:p-6 flex flex-col gap-5 h-full">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#ebe8e1]">
              <span className="text-[15px] font-bold text-[#1a365d]">03 26 年全年结果</span>
              <span className="text-[12.5px] font-semibold text-[#1a365d]">Q1 → Q4</span>
            </div>

            <div className="flex-1 flex flex-col justify-evenly divide-y divide-[#f0ede6]">
              <div className="py-2.5 first:pt-0 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[14px] font-bold text-[#141413]">人效 ↑</span>
                  <span className="text-[16px] font-bold text-[#1a365d] whitespace-nowrap">
                    {PER_CAPITA_ORDERS.pct}
                  </span>
                </div>
                <div className="text-[13px] text-[#52504c] leading-[1.55]">
                  {HEADCOUNT.q1} → {HEADCOUNT.q4} 人 · 人均 {PER_CAPITA_ORDERS.q1.toLocaleString()} →{" "}
                  {PER_CAPITA_ORDERS.q4.toLocaleString()} 单
                </div>
              </div>

              <div className="py-2.5 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[14px] font-bold text-[#141413]">时效 ↓</span>
                  <span className="text-[16px] font-bold text-[#1a365d] whitespace-nowrap">
                    {TIMING_METRICS.overallPct}
                  </span>
                </div>
                <div className="text-[13px] text-[#52504c] leading-[1.55]">
                  {TIMING_METRICS.overallQ1.toFixed(2)} → {TIMING_METRICS.overallQ4.toFixed(2)} 分 · 系统直出{" "}
                  {SYSTEM_RELEASE.currentPct}
                </div>
              </div>

              <div className="py-2.5 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[14px] font-bold text-[#141413]">质量 ↑</span>
                  <span className="text-[16px] font-bold text-[#1a365d] whitespace-nowrap">
                    {QUALITY_METRICS.ratePct}
                  </span>
                </div>
                <div className="text-[13px] text-[#52504c] leading-[1.55]">
                  差错 {QUALITY_METRICS.rateQ1.toFixed(3)}% → {QUALITY_METRICS.rateQ4.toFixed(3)}% · 系统{" "}
                  {QUALITY_METRICS.sysRateQ4.toFixed(3)}%
                </div>
              </div>

              <div className="py-2.5 last:pb-0 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[14px] font-bold text-[#141413]">资产 ↑</span>
                  <span className="text-[14.5px] font-bold text-[#1a365d] whitespace-nowrap">
                    规则 +147.6%
                  </span>
                </div>
                <div className="text-[13px] text-[#52504c] leading-[1.55]">
                  规则 {ASSETS.rulesQ1} → {ASSETS.rulesQ4} · 参数 {ASSETS.paramsQ1} → {ASSETS.paramsQ4} · 挽损{" "}
                  {SECURITY_METRICS.totalRecoveryU}
                </div>
              </div>
            </div>

            <AnchorLinks links={[{ label: "0.2 核心指标", href: "#section-0.2" }]} />
          </div>

          <StageArrow accent />

          {/* 04 27 年计划与目标（虚线目标框） */}
          <div className="border-[1.5px] border-dashed border-[#1a365d] bg-[#fcfcfb] p-4 sm:p-5 lg:p-6 flex flex-col gap-5 h-full">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#d6d3cc]">
              <span className="text-[15px] font-bold text-[#1a365d]">04 27 年计划与目标</span>
              <span className="text-[12.5px] font-semibold text-[#1a365d]">5.1–5.2</span>
            </div>

            <div className="flex-1 flex flex-col justify-between gap-5 text-[13.5px] leading-[1.6]">
              <div className="pb-4 border-b border-[#ebe8e1] space-y-2.5">
                <div className="text-[12px] font-semibold text-[#52504c]">27 年目标上限（较 26 Q4）</div>
                <div className="space-y-2 text-[#141413]">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[#52504c]">在职人数</span>
                    <span className="font-bold">
                      ≤ {HEADCOUNT.target27} 人{" "}
                      <span className="text-[12.5px] font-semibold text-[#1a365d] ml-1">
                        {HEADCOUNT.target27Pct}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[#52504c]">单均时长</span>
                    <span className="font-bold">
                      ≤ {TIMING_METRICS.target27}{" "}
                      <span className="text-[12.5px] font-semibold text-[#1a365d] ml-1">-39.2%</span>
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[#52504c]">差错比例</span>
                    <span className="font-bold">
                      ≤ {QUALITY_METRICS.target27Rate}{" "}
                      <span className="text-[12.5px] font-semibold text-[#1a365d] ml-1">-49.6%</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="pb-4 border-b border-[#ebe8e1] space-y-1.5 text-[#262523]">
                <div className="text-[14px] font-bold text-[#1a365d]">三条主线</div>
                <p>
                  会员直出 {SYSTEM_RELEASE.currentPct} → {SYSTEM_RELEASE.farTargetPct} · 代理系统主导与打负可用 ·
                  L0 全站扩面与按单开权
                </p>
              </div>

              <div className="space-y-1.5 text-[#262523]">
                <div className="text-[14px] font-bold text-[#141413]">长期方向</div>
                <p>
                  跟进 AI 套利等新手段；稳步迈向「<strong className="text-[#1a365d]">稳定期</strong>
                  」，把资源更多给到优质客户
                </p>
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

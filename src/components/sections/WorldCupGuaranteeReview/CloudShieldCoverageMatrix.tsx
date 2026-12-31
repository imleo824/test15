import React, { useLayoutEffect, useRef, useState } from "react";
import { ReportSectionHeader, ReportTableFrame, ReportBubbleList, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { highlightNumbers, CLOUD_SHIELD_NODES } from "./utils";
import { ASSETS, QUALITY_METRICS, SYSTEM_RELEASE } from "./reportMetrics";
import { SystemAuditMonthlyTrendChart } from "./SystemAuditMonthlyTrendChart";

type GameTechKey =
  | "duida"
  | "quanbao"
  | "yifen"
  | "cangfen"
  | "dashui"
  | "chuhuo"
  | "xieyi"
  | "duoqian"
  | "kuazhan"
  | "kuaguan";

/**
 * 覆盖与成熟度状态（图形 + 文字双重标识，打印清晰可辨）：
 * - "none": 暂不涉及（—）
 * - "pending": 暂未覆盖（✕ 待增）
 * - 1: 支持可优（✓ 可优，浅色框线未满填）
 * - 2: 成熟可用（✓ 成熟，深蓝满填对号徽标）
 */
type CoverageStatus = "none" | "pending" | 1 | 2;

interface CellCoverage {
  status: CoverageStatus;
  degree?: number;
}

interface GameRowDef {
  id: string;
  name: string;
  coverage: Record<GameTechKey, CellCoverage>;
}

interface GlobalColDef {
  num: string;
  name: string;
  tag: string;
  status: Exclude<CoverageStatus, "none">;
  degree?: number;
}

const GAME_TECH_COLS: ReadonlyArray<{ key: GameTechKey; num: string; name: string }> = [
  { key: "duida", num: "01", name: "对打" },
  { key: "quanbao", num: "02", name: "全包" },
  { key: "yifen", num: "03", name: "移分" },
  { key: "cangfen", num: "04", name: "藏分" },
  { key: "dashui", num: "05", name: "打水" },
  { key: "chuhuo", num: "06", name: "出货" },
  { key: "xieyi", num: "07", name: "协议" },
  { key: "duoqian", num: "08", name: "多钱" },
  { key: "kuazhan", num: "09", name: "跨站" },
  { key: "kuaguan", num: "10", name: "跨馆" },
];

const GLOBAL_COLS: ReadonlyArray<GlobalColDef> = [
  { num: "11", name: "机器", tag: "通用", status: 2 },
  { num: "12", name: "批量", tag: "通用", status: 1 },
  { num: "13", name: "关联", tag: "通用", status: 2 },
  { num: "14", name: "租卖", tag: "通用", status: 2 },
  { num: "15", name: "刷水", tag: "通用", status: 2 },
  { num: "16", name: "随机", tag: "通用", status: 2 },
  { num: "17", name: "骗分", tag: "财务", status: 2 },
];

const GAME_ROWS: GameRowDef[] = [
  {
    id: "sports",
    name: "体育",
    coverage: {
      duida: { status: 2 },
      quanbao: { status: "none" },
      yifen: { status: "none" },
      cangfen: { status: "pending" },
      dashui: { status: 2 },
      chuhuo: { status: 1 },
      xieyi: { status: 1 },
      duoqian: { status: 1 },
      kuazhan: { status: 2 },
      kuaguan: { status: 1 },
    },
  },
  {
    id: "live",
    name: "真人",
    coverage: {
      duida: { status: 2 },
      quanbao: { status: 2 },
      yifen: { status: "none" },
      cangfen: { status: "none" },
      dashui: { status: "none" },
      chuhuo: { status: "none" },
      xieyi: { status: "none" },
      duoqian: { status: 1 },
      kuazhan: { status: 1 },
      kuaguan: { status: 1 },
    },
  },
  {
    id: "lottery",
    name: "彩票",
    coverage: {
      duida: { status: 2 },
      quanbao: { status: 2 },
      yifen: { status: "none" },
      cangfen: { status: 1 },
      dashui: { status: "none" },
      chuhuo: { status: "none" },
      xieyi: { status: "none" },
      duoqian: { status: 1 },
      kuazhan: { status: 1 },
      kuaguan: { status: 1 },
    },
  },
  {
    id: "chess",
    name: "棋牌",
    coverage: {
      duida: { status: 2 },
      quanbao: { status: 2 },
      yifen: { status: 2 },
      cangfen: { status: "none" },
      dashui: { status: "none" },
      chuhuo: { status: "none" },
      xieyi: { status: "none" },
      duoqian: { status: 1 },
      kuazhan: { status: 1 },
      kuaguan: { status: 1 },
    },
  },
  {
    id: "paifang",
    name: "牌坊",
    coverage: {
      duida: { status: "none" },
      quanbao: { status: "none" },
      yifen: { status: 2 },
      cangfen: { status: "none" },
      dashui: { status: "none" },
      chuhuo: { status: "none" },
      xieyi: { status: "none" },
      duoqian: { status: 1 },
      kuazhan: { status: 1 },
      kuaguan: { status: "none" },
    },
  },
  {
    id: "slots",
    name: "电子",
    coverage: {
      duida: { status: "none" },
      quanbao: { status: "none" },
      yifen: { status: "none" },
      cangfen: { status: 2 },
      dashui: { status: "none" },
      chuhuo: { status: "none" },
      xieyi: { status: "none" },
      duoqian: { status: 1 },
      kuazhan: { status: "none" },
      kuaguan: { status: "none" },
    },
  },
  {
    id: "esports",
    name: "电竞",
    coverage: {
      duida: { status: 2 },
      quanbao: { status: "none" },
      yifen: { status: "none" },
      cangfen: { status: "none" },
      dashui: { status: 2 },
      chuhuo: { status: "none" },
      xieyi: { status: 1 },
      duoqian: { status: "pending" },
      kuazhan: { status: 1 },
      kuaguan: { status: 1 },
    },
  },
];

const MATRIX_STATS = (() => {
  const allStatuses: CoverageStatus[] = [
    ...GAME_ROWS.flatMap((row) => Object.values(row.coverage).map((c) => c.status)),
    ...GLOBAL_COLS.map((col) => col.status),
  ];
  const support = allStatuses.filter((s) => s === 2).length;
  const optimizable = allStatuses.filter((s) => s === 1).length;
  const pending = allStatuses.filter((s) => s === "pending").length;
  const covered = support + optimizable;
  const applicable = covered + pending;
  const pct = (n: number) => `${((n / applicable) * 100).toFixed(1)}%`;
  return {
    support,
    optimizable,
    pending,
    covered,
    applicable,
    coveredPct: pct(covered),
    supportPct: pct(support),
    optimizablePct: pct(optimizable),
    pendingPct: pct(pending),
  };
})();

const CoverageStatusIcon: React.FC<{ status: CoverageStatus; size?: number }> = ({
  status,
  size = 16,
}) => {
  if (status === 2) {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <circle cx="8" cy="8" r="6.5" fill="currentColor" />
        <path
          d="M4.9 8.2 L7.0 10.3 L11.2 5.9"
          fill="none"
          stroke="#1a365d"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (status === 1) {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <path
          d="M5.1 8.2 L7.1 10.1 L10.9 6.1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (status === "pending") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <path
          d="M4.6 4.6 L11.4 11.4 M11.4 4.6 L4.6 11.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return <span className="text-[14px] text-[#b4afa6] select-none">—</span>;
};

const MatrixLegend: React.FC = () => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-[#262523]">
    <span className="inline-flex items-center gap-1.5 text-[#1a365d] font-semibold">
      <span className="inline-flex h-[18px] w-[18px] items-center justify-center bg-[#1a365d] border border-[#1a365d] text-[#fcfcfb]">
        <CoverageStatusIcon status={2} size={13} />
      </span>
      <span>成熟</span>
    </span>
    <span className="inline-flex items-center gap-1.5 text-[#45648e]">
      <span className="inline-flex h-[18px] w-[18px] items-center justify-center bg-[#f5f8fc] border border-[#9cb0ca] text-[#45648e]">
        <CoverageStatusIcon status={1} size={13} />
      </span>
      <span>可优</span>
    </span>
    <span className="inline-flex items-center gap-1.5 text-[#52504c]">
      <span className="inline-flex h-[18px] w-[18px] items-center justify-center bg-[#fcfcfb] border border-dashed border-[#8a867e] text-[#52504c]">
        <CoverageStatusIcon status="pending" size={12} />
      </span>
      <span>待增</span>
    </span>
    <span className="inline-flex items-center gap-1.5 text-[#736f68]">
      <span className="text-[#b4afa6]">—</span>
      <span>暂不涉及</span>
    </span>
  </div>
);

const renderStatusCell = (status: CoverageStatus, degree?: number, isPillar = false) => {
  if (status === "none") {
    return (
      <div
        className="h-full w-full flex items-center justify-center text-[#b4afa6]"
        title="暂不涉及"
        aria-label="暂不涉及"
      >
        <span className="text-[14px] select-none">—</span>
      </div>
    );
  }

  if (status === "pending") {
    return (
      <div
        title="待增"
        aria-label="待增"
        className="h-full w-full bg-[#fcfcfb] border border-dashed border-[#8a867e] text-[#52504c] flex items-center justify-center px-1"
      >
        <CoverageStatusIcon status="pending" size={isPillar ? 22 : 16} />
      </div>
    );
  }

  if (status === 1) {
    const label = typeof degree === "number" ? `可优（${degree}%）` : "可优";
    return (
      <div
        title={label}
        aria-label={label}
        className="h-full w-full bg-[#f5f8fc] border border-[#9cb0ca] text-[#45648e] flex items-center justify-center px-1"
      >
        <CoverageStatusIcon status={1} size={isPillar ? 24 : 17} />
      </div>
    );
  }

  const label = typeof degree === "number" ? `成熟（${degree}%）` : "成熟";
  return (
    <div
      title={label}
      aria-label={label}
      className="h-full w-full bg-[#1a365d] border border-[#1a365d] text-[#fcfcfb] flex items-center justify-center px-1"
    >
      <CoverageStatusIcon status={2} size={isPillar ? 24 : 17} />
    </div>
  );
};

export const CloudShieldCoverageMatrix: React.FC = () => {
  const tbodyRef = useRef<HTMLTableSectionElement>(null);
  const firstRowBoxRef = useRef<HTMLDivElement>(null);
  const lastRowBoxRef = useRef<HTMLDivElement>(null);
  const [pillarHeight, setPillarHeight] = useState<number>(300);

  useLayoutEffect(() => {
    const syncPillarHeight = () => {
      const firstBox = firstRowBoxRef.current;
      const lastBox = lastRowBoxRef.current;
      if (!firstBox || !lastBox) return;
      const span = Math.round(lastBox.getBoundingClientRect().bottom - firstBox.getBoundingClientRect().top);
      if (span > 0) {
        setPillarHeight((prev) => (prev === span ? prev : span));
      }
    };

    syncPillarHeight();

    if (typeof ResizeObserver === "undefined" || !tbodyRef.current) return;
    const observer = new ResizeObserver(syncPillarHeight);
    observer.observe(tbodyRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="section-2.2" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.2 系统审核"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={1} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "过去几乎没有系统审核，仅靠[[超额转人工、前 N 次必审]]等简单门槛分流，[[缺乏套利与违规审核策略]]，查作弊全靠人工经验与口头规则。",
          points: [],
        }}
        strategies={{
          summary: `建立 [[7 类 × 17 维]]规则矩阵（${ASSETS.rulesQ4} 条规则、${ASSETS.paramsQ4} 项参数），覆盖 01–10 玩法作弊与 11–17 通用及财务风险：低风险直出、高风险复核、[[强关联自动拦截]]。`,
          points: [],
        }}
        outcomes={{
          summary: `26 Q4 已建成覆盖 [[${MATRIX_STATS.coveredPct}]] 有效场景的机审防线（从过往近乎空白升级为 [[7 类 × 17 维]]规则矩阵）：低风险单自动直出降时长，常规违规难以绕过，兼顾[[提质与降本增效]]。`,
          pointsLayout: "rows",
          points: [
            {
              label: "系统差错率低",
              text: `26 Q4 系统差错率仅为 [[${QUALITY_METRICS.sysRateQ4.toFixed(3)}%]]，显著低于人工审核口径。`,
            },
            {
              label: "直出占比提高",
              text: `系统直出占比升至近期 [[${SYSTEM_RELEASE.currentPct}]]，27 Q1–Q3 目标按 ${SYSTEM_RELEASE.q1TargetPct} → ${SYSTEM_RELEASE.q2TargetPct} → ${SYSTEM_RELEASE.q3TargetPct} 稳步推进（27 Q4 巩固）。`,
            },
          ],
        }}
      />

      {/* ===================== 全景矩阵：7 类游戏 × 17 维风控规则（01–10 玩法专项 + 11–17 通用及财务） ===================== */}
      <div className="report-exhibit-band space-y-3 bg-[#fcfcfb]">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h5 className="report-exhibit-title">
              表 2.2 · 风控规则能力覆盖矩阵
            </h5>
            <MatrixLegend />
          </div>
          <div className="report-thesis-rule space-y-2.5">
            <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
              {highlightNumbers(
                "规则矩阵[[覆盖面较完整]]，多项校验叠加后，常见套利手法[[较难绕过系统审核]]。"
              )}
            </p>
            <ReportBubbleList
              items={[
                {
                  code: "01",
                  label: "综合覆盖率",
                  tone: "accent",
                  content: highlightNumbers(
                    `有效场景覆盖率达 [[${MATRIX_STATS.coveredPct}]]（[[${MATRIX_STATS.covered}/${MATRIX_STATS.applicable} 项]]），待增 [[${MATRIX_STATS.pending} 项]]（${MATRIX_STATS.pendingPct} · 体育藏分、电竞多钱）`
                  ),
                },
                {
                  code: "02",
                  label: "成熟度拆分",
                  tone: "accent",
                  content: highlightNumbers(
                    `成熟 [[${MATRIX_STATS.support} 项]]（${MATRIX_STATS.supportPct}）、可优 [[${MATRIX_STATS.optimizable} 项]]（${MATRIX_STATS.optimizablePct}）、待增 [[${MATRIX_STATS.pending} 项]]（${MATRIX_STATS.pendingPct}）`
                  ),
                },
              ]}
            />
          </div>
        </div>

        <ReportTableFrame scrollHint className="border-t border-t-[#141413] border-b border-b-[#141413] py-3">
          <table className="w-full min-w-[1080px] border-collapse table-fixed tabular-nums">
            <colgroup>
              <col className="w-[92px]" />
              <col className="w-[8px]" />
              {GAME_TECH_COLS.map((col) => (
                <col key={`cg-${col.key}`} />
              ))}
              <col className="w-[8px]" />
              <col className="w-[8px]" />
              {GLOBAL_COLS.map((col) => (
                <col key={`cg-${col.num}`} />
              ))}
            </colgroup>
            <thead>
              <tr className="border-b border-[#141413] bg-transparent">
                <th
                  className="report-sticky-col py-2 pl-0 pr-3 align-bottom text-left text-[13px] font-semibold text-[#52504c] border-r border-r-[#ebe8e1]"
                >
                  游戏 ╲ 维度
                </th>
                <th aria-hidden="true" className="p-0" />
                {GAME_TECH_COLS.map((col) => (
                  <th
                    key={col.key}
                    className="py-2 px-1 text-center"
                  >
                    <div className="text-[13px] font-semibold text-[#66635e] leading-none whitespace-nowrap">
                      {col.num}
                    </div>
                    <div className="text-[14px] font-bold text-[#141413] mt-1 leading-tight whitespace-nowrap">
                      {col.name}
                    </div>
                  </th>
                ))}
                <th aria-hidden="true" className="p-0" />
                <th aria-hidden="true" className="p-0 border-l border-l-[#d6d3cc]" />
                {GLOBAL_COLS.map((col) => (
                  <th
                    key={col.num}
                    className="py-2 px-1 text-center"
                  >
                    <div
                      className={`text-[13px] font-semibold leading-none whitespace-nowrap ${
                        col.tag === "通用" ? "text-[#1a365d]" : "text-[#52504c]"
                      }`}
                    >
                      {col.num}·{col.tag}
                    </div>
                    <div className="text-[14px] font-bold text-[#141413] mt-1 leading-tight whitespace-nowrap">
                      {col.name}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody ref={tbodyRef}>
              {GAME_ROWS.map((row, rIdx) => {
                const cells = Object.values(row.coverage);
                const applicable = cells.filter((c) => c.status !== "none").length;
                const covered = cells.filter((c) => c.status === 1 || c.status === 2).length;
                return (
                  <tr key={row.id} className="h-[44px]">
                    <td
                      className="report-sticky-col py-1 pl-0 pr-3 border-r border-r-[#ebe8e1] align-middle"
                    >
                      <div className="font-bold text-[15px] text-[#141413] leading-tight whitespace-nowrap">
                        {row.name}
                      </div>
                      <div className="text-[13px] font-medium text-[#52504c] mt-0.5 leading-none whitespace-nowrap">
                        已覆盖 {covered}/{applicable}
                      </div>
                    </td>
                    {rIdx === 0 && (
                      <td rowSpan={GAME_ROWS.length} aria-hidden="true" className="p-0" />
                    )}
                    {GAME_TECH_COLS.map((col, idx) => {
                      const cell = row.coverage[col.key];
                      const isFirstCorner = rIdx === 0 && idx === 0;
                      const isLastCorner = rIdx === GAME_ROWS.length - 1 && idx === 0;
                      return (
                        <td
                          key={`${row.id}-${col.key}`}
                          className="py-1 px-1 h-[44px] align-middle"
                        >
                          {isFirstCorner || isLastCorner ? (
                            <div
                              ref={isFirstCorner ? firstRowBoxRef : lastRowBoxRef}
                              className="h-full w-full"
                            >
                              {renderStatusCell(cell.status, cell.degree)}
                            </div>
                          ) : (
                            renderStatusCell(cell.status, cell.degree)
                          )}
                        </td>
                      );
                    })}
                    {rIdx === 0 && (
                      <>
                        <td rowSpan={GAME_ROWS.length} aria-hidden="true" className="p-0" />
                        <td
                          rowSpan={GAME_ROWS.length}
                          aria-hidden="true"
                          className="p-0 border-l border-l-[#d6d3cc]"
                        />
                        {GLOBAL_COLS.map((col) => (
                          <td
                            key={`pillar-${col.num}`}
                            rowSpan={GAME_ROWS.length}
                            className="py-1 px-1 align-middle"
                          >
                            <div style={{ height: `${pillarHeight}px` }}>
                              {renderStatusCell(col.status, col.degree, true)}
                            </div>
                          </td>
                        ))}
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 系统出单占比、差错率走势与 27 Q1–Q3 直出规划 */}
      <SystemAuditMonthlyTrendChart />
    </section>
  );
};

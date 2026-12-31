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
 * - "pending": 暂未覆盖（○ 待增）
 * - 1: 支持可优（◐ 可优）
 * - 2: 成熟可用（● 成熟）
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

const HarveyBall: React.FC<{ status: CoverageStatus; size?: number }> = ({
  status,
  size = 16,
}) => {
  if (status === 2) {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <circle cx="8" cy="8" r="6" fill="currentColor" />
      </svg>
    );
  }
  if (status === 1) {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 2.5 A5.5 5.5 0 0 1 8 13.5 Z" fill="currentColor" />
      </svg>
    );
  }
  if (status === "pending") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <circle
          cx="8"
          cy="8"
          r="5.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="2.8 2"
        />
      </svg>
    );
  }
  return <span className="text-[14px] text-[#66635e] select-none">—</span>;
};

const MatrixLegend: React.FC = () => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-[#262523]">
    <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
      <span className="inline-flex h-4 w-4 items-center justify-center bg-[#1a365d] border border-[#1a365d] text-[#fcfcfb]">
        <HarveyBall status={2} size={10} />
      </span>
      <span>成熟</span>
    </span>
    <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
      <span className="inline-flex h-4 w-4 items-center justify-center bg-[#f6f8fb] border border-[#1a365d] text-[#1a365d]">
        <HarveyBall status={1} size={10} />
      </span>
      <span>可优</span>
    </span>
    <span className="inline-flex items-center gap-1.5 text-[#52504c]">
      <span className="inline-flex h-4 w-4 items-center justify-center bg-[#fcfcfb] border border-dashed border-[#66635e] text-[#52504c]">
        <HarveyBall status="pending" size={10} />
      </span>
      <span>待增</span>
    </span>
    <span className="inline-flex items-center gap-1.5 text-[#66635e]">
      <span>—</span>
      <span>暂不涉及</span>
    </span>
  </div>
);

const renderStatusCell = (status: CoverageStatus, degree?: number, isPillar = false) => {
  if (status === "none") {
    return (
      <div className="h-full w-full flex items-center justify-center text-[#66635e]">
        <span className="text-[14px] select-none">—</span>
      </div>
    );
  }

  if (status === "pending") {
    return (
      <div
        className={`h-full w-full bg-[#fcfcfb] border border-dashed border-[#66635e] text-[#141413] flex flex-col items-center justify-center gap-0.5 ${
          isPillar ? "py-2" : "py-1.5"
        } px-1`}
      >
        <HarveyBall status="pending" size={isPillar ? 20 : 15} />
        <span className="text-[13px] font-semibold leading-none whitespace-nowrap">待增</span>
      </div>
    );
  }

  if (status === 1) {
    return (
      <div
        className={`h-full w-full bg-[#f6f8fb] border border-[#1a365d] text-[#1a365d] flex flex-col items-center justify-center gap-0.5 ${
          isPillar ? "py-2" : "py-1.5"
        } px-1`}
      >
        <HarveyBall status={1} size={isPillar ? 20 : 15} />
        <span className="text-[13px] font-semibold leading-none tabular-nums whitespace-nowrap">
          {typeof degree === "number" ? `${degree}%` : "可优"}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`h-full w-full bg-[#1a365d] border border-[#1a365d] text-[#fcfcfb] flex flex-col items-center justify-center gap-0.5 ${
        isPillar ? "py-2" : "py-1.5"
      } px-1`}
    >
      <HarveyBall status={2} size={isPillar ? 20 : 15} />
      <span className="text-[13px] font-semibold leading-none tabular-nums whitespace-nowrap">
        {typeof degree === "number" ? `${degree}%` : "成熟"}
      </span>
    </div>
  );
};

export const CloudShieldCoverageMatrix: React.FC = () => {
  const tbodyRef = useRef<HTMLTableSectionElement>(null);
  const firstRowBoxRef = useRef<HTMLDivElement>(null);
  const lastRowBoxRef = useRef<HTMLDivElement>(null);
  const [pillarHeight, setPillarHeight] = useState<number>(356);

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
          summary: `建立 [[7 类 × 17 维]]规则矩阵（${ASSETS.rulesQ4} 条规则、${ASSETS.paramsQ4} 项参数），同步覆盖 01–10 玩法作弊与 11–17 通用及财务风险，实现低风险直出、高风险复核、[[强关联自动拦截]]。`,
          points: [],
        }}
        outcomes={{
          summary: `17 维规则表在 26 Q4 稳定运行，主要优化[[降本增效与提质]]：有效场景覆盖率达 [[${MATRIX_STATS.coveredPct}]]，低风险单直出降时长，常规违规难以绕过系统审核。`,
          pointsLayout: "rows",
          points: [
            {
              label: "系统差错率低",
              text: `26 Q4 系统差错率仅为 [[${QUALITY_METRICS.sysRateQ4.toFixed(3)}%]]。`,
            },
            {
              label: "直出占比提高",
              text: `系统直出占比持续提升，近期达 [[${SYSTEM_RELEASE.currentPct}]]，目标按 27 Q1 ${SYSTEM_RELEASE.q1TargetPct} → Q2 ${SYSTEM_RELEASE.q2TargetPct} → Q3 ${SYSTEM_RELEASE.q3TargetPct} 推进（27 Q4 巩固）。`,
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
                    `有效场景覆盖率达 [[${MATRIX_STATS.coveredPct}]]（${MATRIX_STATS.covered}/${MATRIX_STATS.applicable} 项），待增 ${MATRIX_STATS.pending} 项（${MATRIX_STATS.pendingPct} · 体育藏分、电竞多钱）`
                  ),
                },
                {
                  code: "02",
                  label: "成熟度拆分",
                  tone: "accent",
                  content: highlightNumbers(
                    `成熟 ${MATRIX_STATS.support} 项（${MATRIX_STATS.supportPct}）、[[可优 ${MATRIX_STATS.optimizable} 项（${MATRIX_STATS.optimizablePct}）]]、待增 ${MATRIX_STATS.pending} 项（${MATRIX_STATS.pendingPct}）`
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
              {GAME_TECH_COLS.map((col) => (
                <col key={`cg-${col.key}`} />
              ))}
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
                {GAME_TECH_COLS.map((col, idx) => (
                  <th
                    key={col.key}
                    className={`py-2 ${
                      idx === 0
                        ? "pl-2.5 pr-0.5"
                        : idx === GAME_TECH_COLS.length - 1
                        ? "pl-0.5 pr-3"
                        : "px-0.5"
                    } text-center`}
                  >
                    <div className="text-[13px] font-semibold text-[#66635e] leading-none">
                      {col.num}
                    </div>
                    <div className="text-[14px] font-bold text-[#141413] mt-1 leading-tight">
                      {col.name}
                    </div>
                  </th>
                ))}
                {GLOBAL_COLS.map((col, cIdx) => (
                  <th
                    key={col.num}
                    className={`py-2 ${
                      cIdx === 0
                        ? "pl-3.5 pr-0.5 border-l border-l-[#d6d3cc]"
                        : cIdx === GLOBAL_COLS.length - 1
                        ? "pl-0.5 pr-0"
                        : "px-0.5"
                    } text-center`}
                  >
                    <div
                      className={`text-[13px] font-semibold leading-none ${
                        col.tag === "通用" ? "text-[#1a365d]" : "text-[#52504c]"
                      }`}
                    >
                      {col.num}·{col.tag}
                    </div>
                    <div className="text-[14px] font-bold text-[#141413] mt-1 leading-tight">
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
                  <tr key={row.id} className="h-[52px]">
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
                    {GAME_TECH_COLS.map((col, idx) => {
                      const cell = row.coverage[col.key];
                      const isFirstCorner = rIdx === 0 && idx === 0;
                      const isLastCorner = rIdx === GAME_ROWS.length - 1 && idx === 0;
                      return (
                        <td
                          key={`${row.id}-${col.key}`}
                          className={`py-1 ${
                            idx === 0
                              ? "pl-2.5 pr-1"
                              : idx === GAME_TECH_COLS.length - 1
                              ? "pl-1 pr-3"
                              : "px-1"
                          } h-[52px] align-middle`}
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
                    {rIdx === 0 &&
                      GLOBAL_COLS.map((col, cIdx) => (
                        <td
                          key={`pillar-${col.num}`}
                          rowSpan={GAME_ROWS.length}
                          className={`py-1 ${
                            cIdx === 0
                              ? "pl-3.5 pr-1 border-l border-l-[#d6d3cc]"
                              : cIdx === GLOBAL_COLS.length - 1
                              ? "pl-1 pr-0"
                              : "px-1"
                          } align-middle`}
                        >
                          <div style={{ height: `${pillarHeight}px` }}>
                            {renderStatusCell(col.status, col.degree, true)}
                          </div>
                        </td>
                      ))}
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

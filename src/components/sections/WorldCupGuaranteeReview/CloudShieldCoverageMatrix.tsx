import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { highlightNumbers, CLOUD_SHIELD_NODES } from "./utils";
import { SystemDirectReleaseEvolution } from "./SystemDirectReleaseEvolution";
import { SystemAuditMonthlyTrendChart } from "./SystemAuditMonthlyTrendChart";

type GameTechKey =
  | "duida"
  | "yifen"
  | "cangfen"
  | "dashui"
  | "chuhuo"
  | "xieyi"
  | "duoqian"
  | "kuazhan"
  | "kuaguan";

/**
 * 覆盖与成熟度状态（4 态颜色区分）：
 * - "none": 暂不涉及（该游戏类别不存在此类风险形态）
 * - "pending": 暂未覆盖（规划待补齐，尚未点亮覆盖）
 * - 1: 支持待优（已覆盖，准确度仍待优化）
 * - 2: 稳定可用（已覆盖，准确度较稳定）
 */
type CoverageStatus = "none" | "pending" | 1 | 2;
type CoveredTier = 1 | 2;

interface CellCoverage {
  status: CoverageStatus;
  /** 预留准确度数值字段，待填入真实程度数字 */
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
  { key: "yifen", num: "02", name: "移分" },
  { key: "cangfen", num: "03", name: "藏分" },
  { key: "dashui", num: "04", name: "打水" },
  { key: "chuhuo", num: "05", name: "出货" },
  { key: "xieyi", num: "06", name: "协议" },
  { key: "duoqian", num: "07", name: "多钱" },
  { key: "kuazhan", num: "08", name: "跨站" },
  { key: "kuaguan", num: "09", name: "跨馆" },
];

const GLOBAL_COLS: ReadonlyArray<GlobalColDef> = [
  { num: "10", name: "机器", tag: "通用", status: 2 },
  { num: "11", name: "批量", tag: "通用", status: 2 },
  { num: "12", name: "关联", tag: "通用", status: 2 },
  { num: "13", name: "租卖", tag: "通用", status: 2 },
  { num: "14", name: "刷水", tag: "通用", status: 2 },
  { num: "15", name: "随机", tag: "通用", status: 2 },
  { num: "16", name: "骗分", tag: "财务", status: 1 },
];

const GAME_ROWS: GameRowDef[] = [
  {
    id: "sports",
    name: "体育",
    coverage: {
      duida: { status: 2 },
      yifen: { status: "none" },
      cangfen: { status: "pending" },
      dashui: { status: 2 },
      chuhuo: { status: 1 },
      xieyi: { status: 1 },
      duoqian: { status: "pending" },
      kuazhan: { status: 2 },
      kuaguan: { status: 1 },
    },
  },
  {
    id: "live",
    name: "真人",
    coverage: {
      duida: { status: 2 },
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
      yifen: { status: "none" },
      cangfen: { status: 1 },
      dashui: { status: "none" },
      chuhuo: { status: "none" },
      xieyi: { status: "none" },
      duoqian: { status: 1 },
      kuazhan: { status: "pending" },
      kuaguan: { status: 1 },
    },
  },
  {
    id: "chess",
    name: "棋牌",
    coverage: {
      duida: { status: 2 },
      yifen: { status: 1 },
      cangfen: { status: "none" },
      dashui: { status: "none" },
      chuhuo: { status: "none" },
      xieyi: { status: "pending" },
      duoqian: { status: 1 },
      kuazhan: { status: 1 },
      kuaguan: { status: "pending" },
    },
  },
  {
    id: "paifang",
    name: "牌坊",
    coverage: {
      duida: { status: "none" },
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
      yifen: { status: "none" },
      cangfen: { status: 2 },
      dashui: { status: "none" },
      chuhuo: { status: "none" },
      xieyi: { status: "none" },
      duoqian: { status: 1 },
      kuazhan: { status: "pending" },
      kuaguan: { status: 1 },
    },
  },
  {
    id: "esports",
    name: "电竞",
    coverage: {
      duida: { status: 2 },
      yifen: { status: "none" },
      cangfen: { status: "none" },
      dashui: { status: 2 },
      chuhuo: { status: "pending" },
      xieyi: { status: 1 },
      duoqian: { status: "pending" },
      kuazhan: { status: 1 },
      kuaguan: { status: "pending" },
    },
  },
  {
    id: "hash",
    name: "哈希",
    coverage: {
      duida: { status: 2 },
      yifen: { status: "none" },
      cangfen: { status: "none" },
      dashui: { status: "none" },
      chuhuo: { status: "none" },
      xieyi: { status: "none" },
      duoqian: { status: "none" },
      kuazhan: { status: "none" },
      kuaguan: { status: "none" },
    },
  },
];

const TIER_STYLES: Record<
  CoveredTier,
  {
    label: string;
    container: string;
    swatch: string;
  }
> = {
  2: {
    label: "稳定可用",
    container: "bg-[#1b3b82] text-[#faf9f6]",
    swatch: "bg-[#1b3b82]",
  },
  1: {
    label: "支持待优",
    container: "bg-[#b8c5df] text-[#141413]",
    swatch: "bg-[#b8c5df]",
  },
};

const PENDING_STYLE = {
  label: "暂未覆盖",
  container: "bg-[#f9e7dc] border-[1.5px] border-dashed border-[#c25e2b] text-[#9a3412]",
  swatch: "bg-[#f9e7dc] border-[1.5px] border-dashed border-[#c25e2b]",
};

const COL_START = [
  "col-start-1",
  "col-start-2",
  "col-start-3",
  "col-start-4",
  "col-start-5",
  "col-start-6",
  "col-start-7",
  "col-start-8",
  "col-start-9",
  "col-start-10",
  "col-start-11",
  "col-start-12",
  "col-start-13",
  "col-start-14",
  "col-start-15",
  "col-start-16",
  "col-start-17",
] as const;

const ROW_START = [
  "row-start-1",
  "row-start-2",
  "row-start-3",
  "row-start-4",
  "row-start-5",
  "row-start-6",
  "row-start-7",
  "row-start-8",
  "row-start-9",
  "row-start-10",
] as const;

const StableMark: React.FC<{ size?: "sm" | "lg" }> = ({ size = "sm" }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className={size === "lg" ? "w-6 h-6 sm:w-7 sm:h-7" : "w-4.5 h-4.5 sm:w-5 sm:h-5"}
    aria-label="稳定可用"
  >
    <path
      d="M3 8.4L6.3 11.7L13 4.6"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

const TuningMark: React.FC<{ size?: "sm" | "lg" }> = ({ size = "sm" }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className={size === "lg" ? "w-6 h-6 sm:w-7 sm:h-7" : "w-4 h-4 sm:w-4.5 sm:h-4.5"}
    aria-label="支持待优"
  >
    <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth={1.7} />
    <path d="M8 2.8A5.2 5.2 0 0 1 8 13.2Z" fill="currentColor" />
  </svg>
);

const PendingMark: React.FC<{ size?: "sm" | "lg" }> = ({ size = "sm" }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className={size === "lg" ? "w-6 h-6 sm:w-7 sm:h-7" : "w-4 h-4 sm:w-4.5 sm:h-4.5"}
    aria-label="暂未覆盖"
  >
    <circle
      cx="8"
      cy="8"
      r="4.5"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeDasharray="2.4 1.8"
    />
  </svg>
);

const CoveredMark: React.FC<{
  tier: CoveredTier;
  degree?: number;
  size?: "sm" | "lg";
}> = ({ tier, degree, size = "sm" }) => (
  <div className={`flex flex-col items-center justify-center ${size === "lg" ? "gap-1.5" : "gap-0.5"}`}>
    {tier === 2 ? <StableMark size={size} /> : <TuningMark size={size} />}
    <span className={`${size === "lg" ? "text-[13px]" : "text-[11px]"} font-bold leading-none tracking-wide`}>
      {typeof degree === "number" ? `${degree}%` : tier === 2 ? "稳" : "优"}
    </span>
  </div>
);

export const CloudShieldCoverageMatrix: React.FC = () => {
  return (
    <section id="section-2.2" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.2 云盾体系：系统审核"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={1} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "过去依赖人工经验和几十条口头规则查作弊，[[覆盖有限，执行标准不统一]]。",
          points: [
            { label: "隐蔽套利难发现", text: "对打、藏分、打水、协议等手法变化多，[[人工难以完成跨站识别]]。" },
            { label: "数据和系统基础薄弱", text: "原始数据分散、口径不一，部分业务仍停留在群聊和表格，[[系统支撑不足、规则难以直接执行]]。" },
          ],
        }}
        strategies={{
          summary: "建立 [[8 类游戏 × 16 维]]规则表（[[52 项]]策略 + [[108 项]]特征），自动拦截和分流。",
          points: [
            { label: "玩法与通用并行校验", text: "同时覆盖 [[01–09]] 游戏玩法作弊和 [[10–16]] 通用风险，[[提升对已知手法的识别覆盖]]。" },
            { label: "按风险分流处置", text: "识别订单风险程度，[[低风险直接出，高风险给到人复核]]，异常和强关联单自动拦截。" },
          ],
        }}
        outcomes={{
          summary: "[[16 维规则表]]在 26 Q4 稳定运行，系统差错率与直出占比均较基线改善，但仍有未覆盖盲区待补。",
          points: [
            { label: "系统出错更少", text: "26 Q4 系统质检无差错率达 [[99.930%]]（差错率 [[0.070%]]，12 月暂估，低于同期人工）。" },
            { label: "直出占比提高", text: "系统直出升至 [[65.0%]]（1–8 月加权均值 [[47.6%]]，示意基线 [[50.0%]]），后续目标提升至 [[75%]]–[[80%]]。" },
          ],
        }}
      />

      {/* ===================== 4 色态覆盖矩阵 ===================== */}
      <div className="w-full bg-[#efece4] border-t-2 border-t-[#141413] p-5 sm:p-6 lg:p-7 lg:min-h-[calc(100vh-88px)] flex flex-col gap-5 print:min-h-0">
        {/* 顶部图例 + 实时汇总统计（由矩阵数据自动计算，避免口径遗漏） */}
        {(() => {
          const allGameCells = GAME_ROWS.flatMap((row) => Object.values(row.coverage));
          const stableCount = allGameCells.filter((c) => c.status === 2).length;
          const tuningCount = allGameCells.filter((c) => c.status === 1).length;
          const pendingCount = allGameCells.filter((c) => c.status === "pending").length;
          const globalStable = GLOBAL_COLS.filter((c) => c.status === 2).length;
          const globalTuning = GLOBAL_COLS.filter((c) => c.status === 1).length;
          return (
            <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#d9d2c5] shrink-0">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] sm:text-[14.5px] text-[#292524] font-medium">
                <span className="inline-flex items-center gap-2">
                  <span className="w-5 h-5 bg-[#1b3b82] text-[#faf9f6] inline-flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                      <path d="M3 8.4L6.3 11.7L13 4.6" stroke="currentColor" strokeWidth={2.4} strokeLinecap="square" />
                    </svg>
                  </span>
                  <span>稳定可用（✓ 稳）</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-5 h-5 bg-[#b8c5df] text-[#141413] inline-flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                      <circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth={1.7} />
                      <path d="M8 3A5 5 0 0 1 8 13Z" fill="currentColor" />
                    </svg>
                  </span>
                  <span>支持待优（◐ 优）</span>
                </span>
                <span className="inline-flex items-center gap-2 text-[#9a3412]">
                  <span className={`w-5 h-5 inline-flex items-center justify-center shrink-0 ${PENDING_STYLE.swatch}`}>
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                      <circle cx="8" cy="8" r="4.5" stroke="currentColor" strokeWidth={1.7} strokeDasharray="2.4 1.8" />
                    </svg>
                  </span>
                  <span>暂未覆盖（◌）</span>
                </span>
                <span className="inline-flex items-center gap-2 text-[#4f4a45]">
                  <span className="w-5 h-5 bg-[#e6e0d5] text-[#4f4a45] inline-flex items-center justify-center shrink-0 text-[13px]">
                    —
                  </span>
                  <span>暂不涉及（—）</span>
                </span>
              </div>
              <div className="text-[13.5px] sm:text-[14px] text-[#423e3a] tabular-nums whitespace-nowrap">
                <span className="font-semibold text-[#141413]">玩法格（01–09）：</span>
                <span className="font-bold text-[#1b3b82]">稳定 {stableCount}</span>
                <span className="mx-1.5 text-[#bfb7a8]">·</span>
                <span>待优 {tuningCount}</span>
                <span className="mx-1.5 text-[#bfb7a8]">·</span>
                <span className="font-bold text-[#9a3412]">待补 {pendingCount}</span>
                <span className="mx-2.5 text-[#d9d2c5]">|</span>
                <span className="font-semibold text-[#141413]">通用列（10–16）：</span>
                <span className="font-bold text-[#1b3b82]">稳定 {globalStable}</span>
                <span className="mx-1.5 text-[#bfb7a8]">·</span>
                <span>待优 {globalTuning}</span>
              </div>
            </div>
          );
        })()}

        {/* 17 列统一矩阵（宽度与全局版心一致，新增分组顶标区分 01–09 分游戏格与 10–16 全游戏立柱） */}
        <div className="flex-1 flex flex-col overflow-x-auto">
          <div className="flex-1 w-full min-w-[980px] lg:min-w-0 grid grid-cols-[88px_repeat(16,minmax(0,1fr))] xl:grid-cols-[104px_repeat(16,minmax(0,1fr))] grid-rows-[auto_auto_repeat(8,minmax(56px,1fr))] lg:grid-rows-[auto_auto_repeat(8,minmax(62px,1fr))] gap-1.5 xl:gap-2 items-stretch">
            {/* 顶分组标头（Row 1） */}
            <div className="col-start-1 row-start-1 bg-[#faf9f6] border-t-2 border-t-[#4f4a45] px-2 py-2 flex items-center justify-center text-[13px] font-bold text-[#423e3a] whitespace-nowrap">
              覆盖结构
            </div>
            <div className="col-start-2 col-span-9 row-start-1 bg-[#faf9f6] border-t-2 border-t-[#141413] px-3 py-2 flex items-center justify-between gap-2 text-[13.5px] font-bold text-[#141413]">
              <span>01–09 玩法专项维度</span>
              <span className="text-[12.5px] font-medium text-[#4f4a45]">分游戏独立校验 · 逐格判定</span>
            </div>
            <div className="col-start-11 col-span-7 row-start-1 ml-1.5 bg-[#eff2f7] border-t-2 border-t-[#1b3b82] px-3 py-2 flex items-center justify-between gap-2 text-[13.5px] font-bold text-[#1b3b82]">
              <span>10–16 通用及财务维度</span>
              <span className="text-[12.5px] font-medium text-[#1b3b82]">全游戏贯通立柱</span>
            </div>

            {/* 列名表头行（Row 2） */}
            <div className="col-start-1 row-start-2 bg-[#faf9f6] px-2 py-3 flex items-center justify-center text-[14px] xl:text-base font-bold text-[#423e3a] whitespace-nowrap">
              游戏 ╲ 类别
            </div>

            {GAME_TECH_COLS.map((col, cIdx) => (
              <div
                key={col.key}
                className={`${COL_START[cIdx + 1]} row-start-2 bg-[#faf9f6] px-0.5 py-2.5 text-center flex flex-col justify-between gap-1.5`}
              >
                <div className="text-[13px] text-[#4f4a45] font-semibold tabular-nums leading-none whitespace-nowrap">
                  {col.num}
                </div>
                <div className="text-sm sm:text-base xl:text-[18px] font-bold text-[#141413] leading-tight whitespace-nowrap">
                  {col.name}
                </div>
              </div>
            ))}

            {GLOBAL_COLS.map((col, gIdx) => (
              <div
                key={col.num}
                className={`${COL_START[gIdx + 10]} row-start-2 ${gIdx === 0 ? "ml-1.5" : ""} bg-[#faf9f6] px-0.5 py-2.5 text-center flex flex-col justify-between gap-1.5`}
              >
                <div
                  className={`text-[13px] font-semibold tabular-nums leading-none whitespace-nowrap ${
                    col.tag === "通用" ? "text-[#1b3b82]" : "text-[#423e3a]"
                  }`}
                >
                  {col.num} · {col.tag}
                </div>
                <div className="text-sm sm:text-base xl:text-[18px] font-bold text-[#141413] leading-tight whitespace-nowrap">
                  {col.name}
                </div>
              </div>
            ))}

            {/* 第 3–10 行：8 个游戏 + 01–09 覆盖状态格 */}
            {GAME_ROWS.map((row, rIdx) => {
              const cells = Object.values(row.coverage);
              const applicable = cells.filter((c) => c.status !== "none").length;
              const covered = cells.filter((c) => c.status === 1 || c.status === 2).length;
              return (
              <React.Fragment key={row.id}>
                <div
                  className={`col-start-1 ${ROW_START[rIdx + 2]} bg-[#faf9f6] px-2 flex flex-col items-center justify-center gap-0.5 whitespace-nowrap`}
                >
                  <span className="text-base sm:text-lg xl:text-[19px] font-bold text-[#141413] tracking-wide leading-tight">
                    {row.name}
                  </span>
                  <span className="text-[12px] font-medium text-[#4f4a45] tabular-nums leading-none">
                    已覆盖 {covered}/{applicable}
                  </span>
                </div>

                {GAME_TECH_COLS.map((col, cIdx) => {
                  const cell = row.coverage[col.key];
                  if (cell.status === "none") {
                    return (
                      <div
                        key={`${row.id}-${col.key}`}
                        className={`${COL_START[cIdx + 1]} ${ROW_START[rIdx + 2]} bg-[#e6e0d5] border border-[#d9d2c5] text-[#7a736a] flex items-center justify-center`}
                      >
                        <span className="text-sm select-none">—</span>
                      </div>
                    );
                  }

                  if (cell.status === "pending") {
                    return (
                      <div
                        key={`${row.id}-${col.key}`}
                        className={`${COL_START[cIdx + 1]} ${ROW_START[rIdx + 2]} flex flex-col items-center justify-center gap-0.5 ${PENDING_STYLE.container}`}
                      >
                        <PendingMark />
                        <span className="text-[10.5px] font-bold leading-none">待补</span>
                      </div>
                    );
                  }

                  const tierStyle = TIER_STYLES[cell.status];
                  return (
                    <div
                      key={`${row.id}-${col.key}`}
                      className={`${COL_START[cIdx + 1]} ${ROW_START[rIdx + 2]} flex items-center justify-center ${tierStyle.container}`}
                    >
                      <CoveredMark tier={cell.status} degree={cell.degree} />
                    </div>
                  );
                })}
              </React.Fragment>
              );
            })}

            {/* 10–16 列：跨全部 8 行游戏的纵向贯通立柱 */}
            {GLOBAL_COLS.map((col, gIdx) => {
              const gapLeft = gIdx === 0 ? "ml-1.5" : "";
              if (col.status === "pending") {
                return (
                  <div
                    key={col.num}
                    className={`${COL_START[gIdx + 10]} ${gapLeft} row-start-3 row-span-8 flex flex-col items-center justify-center gap-1 ${PENDING_STYLE.container}`}
                  >
                    <PendingMark size="lg" />
                    <span className="text-[12px] font-bold leading-none">待补</span>
                  </div>
                );
              }

              const tierStyle = TIER_STYLES[col.status];
              return (
                <div
                  key={col.num}
                  className={`${COL_START[gIdx + 10]} ${gapLeft} row-start-3 row-span-8 flex items-center justify-center ${tierStyle.container}`}
                >
                  <CoveredMark tier={col.status} degree={col.degree} size="lg" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="report-no-underline text-[14px] text-[#423e3a] leading-relaxed tabular-nums">
        {highlightNumbers(
          "注：12 关联包含有关联和无关联场景，15 随机主要用于组合补充拦截；「质检无差错率 = 1 − 质检差错率」，和需要完整正负样本计算的模型识别准确率/召回率不是一回事。表中两类主要盲区（无关联跨平台场馆对打、场馆多钱）已纳入 5.2 排期开发。"
        )}
      </p>

      {/* 系统出单占比与月度质检差错率趋势 */}
      <div className="pt-7 mt-2 border-t border-[#d9d2c5]">
        <SystemAuditMonthlyTrendChart />
      </div>

      {/* 提升系统出单（独立分割为「目标规划」子模块，与上方现状矩阵区分） */}
      <div className="pt-7 mt-2 border-t border-[#d9d2c5] space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[13.5px] font-bold text-[#0f766e]">目标规划</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">
              提升系统直出比例
            </h4>
          </div>
          <span className="text-[14px] text-[#423e3a]">
            近期目标 75.0% · 远期目标 80.0%
          </span>
        </div>
        <SystemDirectReleaseEvolution />
      </div>
    </section>
  );
};

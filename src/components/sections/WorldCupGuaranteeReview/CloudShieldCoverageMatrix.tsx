import React, { useEffect, useRef, useState } from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { SectionNarrativeTriad } from "./ChapterStructuredIntro";
import { highlightNumbers, CLOUD_SHIELD_NODES } from "./utils";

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
 * - "none": 暂不涉及（该场馆不存在此类风险形态）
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
] as const;

const CheckMark: React.FC<{ size?: "sm" | "lg" }> = ({ size = "sm" }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className={size === "lg" ? "w-7 h-7 sm:w-8 sm:h-8" : "w-5 h-5 sm:w-6 sm:h-6"}
    aria-label="已覆盖"
  >
    <path
      d="M3.2 8.4L6.4 11.5L12.8 4.8"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

const PendingMark: React.FC<{ size?: "sm" | "lg" }> = ({ size = "sm" }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className={size === "lg" ? "w-6 h-6 sm:w-7 sm:h-7" : "w-4 h-4 sm:w-5 sm:h-5"}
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
  degree?: number;
  size?: "sm" | "lg";
}> = ({ degree, size = "sm" }) => (
  <div className="flex items-center justify-center gap-1.5">
    <CheckMark size={size} />
    {typeof degree === "number" && (
      <span className="text-xs sm:text-sm font-bold tabular-nums leading-none">
        {degree}%
      </span>
    )}
  </div>
);

export const CloudShieldCoverageMatrix: React.FC = () => {
  const [isProjected, setIsProjected] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const enteredNativeRef = useRef(false);

  useEffect(() => {
    if (!isProjected) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsProjected(false);
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        }
      }
    };

    const onFullscreenChange = () => {
      if (enteredNativeRef.current && !document.fullscreenElement) {
        enteredNativeRef.current = false;
        setIsProjected(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [isProjected]);

  const toggleProjection = () => {
    if (!isProjected) {
      setIsProjected(true);
      const target = stageRef.current;
      if (target?.requestFullscreen) {
        target
          .requestFullscreen()
          .then(() => {
            enteredNativeRef.current = true;
          })
          .catch(() => {
            enteredNativeRef.current = false;
          });
      }
    } else {
      setIsProjected(false);
      enteredNativeRef.current = false;
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    }
  };

  return (
    <section id="section-2.2" className="scroll-mt-6 report-module-stack">
      <ReportSectionHeader
        title="2.2 云盾体系：系统审核"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={1} />}
      />

      <SectionNarrativeTriad
        problems={{
          tag: "人工漏防与成本高",
          summary: "过去靠人工经验与数十条线下口头规则识别作弊，覆盖有限且尺度不一。",
          points: [
            { label: "隐蔽套利难辨", text: "对打、藏分、打水、协议等跨场馆作弊手法多样，人眼难跨站穿透。" },
            { label: "常规单占人力", text: "低风险与高危单混由人工查验，规则不进系统导致重复劳动与误拦。" },
          ],
        }}
        strategies={{
          tag: "8 场馆 × 16 维矩阵",
          summary: "将 8 大场馆玩法特征与通用风控交叉封装为 16 维规则矩阵，由系统自动拦截与分流。",
          points: [
            { label: "玩法+通用交叉", text: "覆盖 [[01–09]] 场馆玩法作弊及 [[10–16]] 高危与通用风控，作弊号难绕开。" },
            { label: "直出分级放行", text: "常规低风险系统直接秒放，异常与强关联自动拦截或转人工深挖。" },
          ],
        }}
        outcomes={{
          tag: "65% 直出 · 99.928% 准",
          summary: "16 维规则矩阵于 26 Q4 稳定运行，系统综合识别准确率与直出占比显著跃升。",
          points: [
            { label: "系统准度领跑", text: "Q4 系统综合识别准确率达 [[99.928%]]（差错率仅 [[0.072%]]，优于人工）。" },
            { label: "大盘大幅分流", text: "系统直出升至 [[65.0%]]（较年初 [[50.0%]] +15pp），后续仍有 10%–15% 空间。" },
          ],
        }}
      />

      {/* ===================== 4 色态全屏铺满覆盖矩阵 ===================== */}
      <div
        ref={stageRef}
        className={
          isProjected
            ? "fixed inset-0 z-50 bg-[#f3f1ec] p-4 sm:p-6 lg:p-8 flex flex-col gap-4 overflow-auto"
            : "w-full bg-[#f3f1ec] p-5 sm:p-6 lg:p-7 lg:min-h-[calc(100vh-88px)] flex flex-col gap-5 print:min-h-0"
        }
      >
        {/* 顶部标题/图例与投屏开关 */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cfcbc2] pb-3.5 shrink-0">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-[15px] text-[#292524] font-medium">
            {isProjected && (
              <span className="font-bold text-base sm:text-lg text-[#141413] pr-2 border-r border-[#cfcbc2]">
                2.2 云盾体系：系统审核
              </span>
            )}
            {([2, 1] as const).map((tier) => (
              <span key={tier} className="inline-flex items-center gap-2">
                <span className={`w-4 h-4 inline-block shrink-0 ${TIER_STYLES[tier].swatch}`} />
                <span>{TIER_STYLES[tier].label}</span>
              </span>
            ))}
            <span className="inline-flex items-center gap-2 text-[#9a3412]">
              <span className={`w-4 h-4 inline-block shrink-0 ${PENDING_STYLE.swatch}`} />
              <span>{PENDING_STYLE.label}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-[#78716c]">
              <span className="w-4 h-4 bg-[#e8e4db]/80 border border-[#d8d3c9] text-[#9c968c] inline-flex items-center justify-center shrink-0 text-[11px]">
                —
              </span>
              <span>暂不涉及</span>
            </span>
          </div>

          <button
            type="button"
            onClick={toggleProjection}
            className="print:hidden bg-[#faf9f6] hover:bg-[#e7e4dc] border border-[#cfcbc2] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#141413] cursor-pointer whitespace-nowrap shrink-0"
          >
            {isProjected ? "退出投屏 (ESC)" : "全屏投屏"}
          </button>
        </div>

        {/* 17 列统一矩阵（宽度与全局版心一致，纵向撑满容器高度） */}
        <div className="flex-1 flex flex-col overflow-x-auto">
          <div className="flex-1 w-full min-w-[980px] lg:min-w-0 grid grid-cols-[88px_repeat(16,minmax(0,1fr))] xl:grid-cols-[104px_repeat(16,minmax(0,1fr))] grid-rows-[auto_repeat(8,minmax(58px,1fr))] lg:grid-rows-[auto_repeat(8,minmax(64px,1fr))] gap-1.5 xl:gap-2 items-stretch">
            {/* 表头行 */}
            <div className="col-start-1 row-start-1 bg-[#faf9f6]/80 border-b-2 border-[#141413] px-2 py-3 flex items-center justify-center text-xs sm:text-sm xl:text-base font-bold text-[#57534e] whitespace-nowrap">
              游戏 ╲ 类别
            </div>

            {GAME_TECH_COLS.map((col, cIdx) => (
              <div
                key={col.key}
                className={`${COL_START[cIdx + 1]} row-start-1 bg-[#faf9f6] border-b-2 border-[#141413] px-0.5 py-2.5 text-center flex flex-col justify-between gap-1.5`}
              >
                <div className="text-[11px] xl:text-xs text-[#78716c] font-semibold tabular-nums leading-none whitespace-nowrap">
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
                className={`${COL_START[gIdx + 10]} row-start-1 bg-[#faf9f6] border-b-2 border-[#141413] px-0.5 py-2.5 text-center flex flex-col justify-between gap-1.5`}
              >
                <div
                  className={`text-[11px] xl:text-xs font-semibold tabular-nums leading-none whitespace-nowrap ${
                    col.tag === "通用" ? "text-[#1b3b82]" : "text-[#57534e]"
                  }`}
                >
                  {col.num} · {col.tag}
                </div>
                <div className="text-sm sm:text-base xl:text-[18px] font-bold text-[#141413] leading-tight whitespace-nowrap">
                  {col.name}
                </div>
              </div>
            ))}

            {/* 第 2–9 行：8 个游戏 + 01–09 覆盖状态格 */}
            {GAME_ROWS.map((row, rIdx) => (
              <React.Fragment key={row.id}>
                <div
                  className={`col-start-1 ${ROW_START[rIdx + 1]} bg-[#faf9f6] px-2 flex items-center justify-center text-base sm:text-lg xl:text-[20px] font-bold text-[#141413] tracking-wide whitespace-nowrap`}
                >
                  {row.name}
                </div>

                {GAME_TECH_COLS.map((col, cIdx) => {
                  const cell = row.coverage[col.key];
                  if (cell.status === "none") {
                    return (
                      <div
                        key={`${row.id}-${col.key}`}
                        className={`${COL_START[cIdx + 1]} ${ROW_START[rIdx + 1]} bg-[#e8e4db]/75 border border-[#dfdacf]/70 text-[#a8a29e]/80 flex items-center justify-center`}
                      >
                        <span className="text-sm select-none">—</span>
                      </div>
                    );
                  }

                  if (cell.status === "pending") {
                    return (
                      <div
                        key={`${row.id}-${col.key}`}
                        className={`${COL_START[cIdx + 1]} ${ROW_START[rIdx + 1]} flex items-center justify-center ${PENDING_STYLE.container}`}
                      >
                        <PendingMark />
                      </div>
                    );
                  }

                  const tierStyle = TIER_STYLES[cell.status];
                  return (
                    <div
                      key={`${row.id}-${col.key}`}
                      className={`${COL_START[cIdx + 1]} ${ROW_START[rIdx + 1]} flex items-center justify-center ${tierStyle.container}`}
                    >
                      <CoveredMark degree={cell.degree} />
                    </div>
                  );
                })}
              </React.Fragment>
            ))}

            {/* 10–16 列：跨全部 8 行游戏的纵向贯通立柱 */}
            {GLOBAL_COLS.map((col, gIdx) => {
              if (col.status === "pending") {
                return (
                  <div
                    key={col.num}
                    className={`${COL_START[gIdx + 10]} row-start-2 row-span-8 flex items-center justify-center ${PENDING_STYLE.container}`}
                  >
                    <PendingMark size="lg" />
                  </div>
                );
              }

              const tierStyle = TIER_STYLES[col.status];
              return (
                <div
                  key={col.num}
                  className={`${COL_START[gIdx + 10]} row-start-2 row-span-8 flex items-center justify-center ${tierStyle.container}`}
                >
                  <CoveredMark degree={col.degree} size="lg" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="text-xs text-[#57534e] leading-relaxed tabular-nums">
        {highlightNumbers(
          "注：12 关联含有关/无关联场景，15 随机主用于组合兜底；已上线 16 维规则矩阵于 2026 Q4 全面稳定运行，系统综合识别准确率达 [[99.928%]]（系统差错率 [[0.072%]]）。"
        )}
      </p>
    </section>
  );
};

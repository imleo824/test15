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
 * 覆盖与成熟度状态（Harvey Ball 形状 + 文字双重编码，黑白打印与 Zoom 压缩均清晰可辨）：
 * - "none": 暂不涉及（—）
 * - "pending": 暂未覆盖（○ 待）
 * - 1: 支持待优（◐ 优）
 * - 2: 稳定可用（● 稳）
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
  return <span className="text-[14px] text-[#9c968c] select-none">—</span>;
};

const MatrixLegend: React.FC<{ summaryText: React.ReactNode }> = ({ summaryText }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 border-b border-[#141413] text-[13.5px]">
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-medium text-[#262523]">
      <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
        <HarveyBall status={2} size={14} />
        <span>稳定可用（稳）</span>
      </span>
      <span className="inline-flex items-center gap-1.5 text-[#141413]">
        <HarveyBall status={1} size={14} />
        <span>支持待优（优）</span>
      </span>
      <span className="inline-flex items-center gap-1.5 text-[#52504c]">
        <HarveyBall status="pending" size={14} />
        <span>暂未覆盖（待）</span>
      </span>
      <span className="inline-flex items-center gap-1.5 text-[#66635e]">
        <span>—</span>
        <span>暂不涉及</span>
      </span>
    </div>
    <div className="text-[13px] text-[#52504c] tabular-nums whitespace-nowrap">
      {summaryText}
    </div>
  </div>
);

const renderStatusCell = (status: CoverageStatus, degree?: number, isPillar = false) => {
  if (status === "none") {
    return (
      <div className="h-full w-full flex items-center justify-center text-[#9c968c]">
        <span className="text-[14px] select-none">—</span>
      </div>
    );
  }

  if (status === "pending") {
    return (
      <div className="h-full w-full bg-transparent border border-dashed border-[#52504c] text-[#141413] flex flex-col items-center justify-center gap-0.5 py-2 px-1">
        <HarveyBall status="pending" size={isPillar ? 20 : 15} />
        <span className="text-[12px] font-bold leading-none">待</span>
      </div>
    );
  }

  if (status === 1) {
    return (
      <div className="h-full w-full bg-transparent text-[#141413] flex flex-col items-center justify-center gap-0.5 py-2 px-1">
        <HarveyBall status={1} size={isPillar ? 20 : 15} />
        <span className="text-[12px] font-semibold leading-none tabular-nums">
          {typeof degree === "number" ? `${degree}%` : "优"}
        </span>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#1a365d] text-[#fcfcfb] flex flex-col items-center justify-center gap-0.5 py-2 px-1">
      <HarveyBall status={2} size={isPillar ? 20 : 15} />
      <span className="text-[12px] font-semibold leading-none tabular-nums">
        {typeof degree === "number" ? `${degree}%` : "稳"}
      </span>
    </div>
  );
};

export const CloudShieldCoverageMatrix: React.FC = () => {
  const allGameCells = GAME_ROWS.flatMap((row) => Object.values(row.coverage));
  const stableCount = allGameCells.filter((c) => c.status === 2).length;
  const tuningCount = allGameCells.filter((c) => c.status === 1).length;
  const pendingCount = allGameCells.filter((c) => c.status === "pending").length;
  const globalStable = GLOBAL_COLS.filter((c) => c.status === 2).length;
  const globalTuning = GLOBAL_COLS.filter((c) => c.status === 1).length;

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

      {/* ===================== 全景矩阵：8 类游戏 × 16 维风控规则（01–09 玩法专项 + 10–16 通用及财务） ===================== */}
      <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] pt-3.5 pb-4 space-y-3 bg-[#fcfcfb]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-[16px] font-bold text-[#141413]">
            表 2.2 · 8 类游戏 × 16 维规则全景覆盖矩阵（01–09 玩法专项 · 10–16 通用及财务）
          </h4>
          <span className="text-[12.5px] text-[#52504c]">
            Harvey Ball 形状 + 文字双重编码 · 黑白打印可辨
          </span>
        </div>

        <MatrixLegend
          summaryText={
            <>
              <span className="font-semibold text-[#141413]">玩法（01–09）：</span>
              <span className="font-bold text-[#1a365d]">稳定 {stableCount}</span>
              <span className="mx-1 text-[#c7c4bc]">·</span>
              <span>待优 {tuningCount}</span>
              <span className="mx-1 text-[#c7c4bc]">·</span>
              <span className="font-bold text-[#141413]">待补 {pendingCount}</span>
              <span className="mx-2.5 text-[#c7c4bc]">|</span>
              <span className="font-semibold text-[#141413]">通用（10–16）：</span>
              <span className="font-bold text-[#1a365d]">稳定 {globalStable}</span>
              <span className="mx-1 text-[#c7c4bc]">·</span>
              <span>待优 {globalTuning}</span>
            </>
          }
        />

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1040px] border-collapse table-fixed tabular-nums">
            <colgroup>
              <col className="w-[74px]" />
              {GAME_TECH_COLS.map((col) => (
                <col key={`cg-${col.key}`} />
              ))}
              <col className="w-[62px]" />
              {GLOBAL_COLS.map((col) => (
                <col key={`cg-${col.num}`} />
              ))}
            </colgroup>
            <thead>
              <tr className="bg-transparent">
                <th
                  rowSpan={2}
                  className="py-2 pl-0 pr-3 align-bottom text-left text-[13px] font-bold text-[#52504c] border-b border-[#141413] border-r border-r-[#ebe8e1]"
                >
                  游戏 ╲ 维度
                </th>
                <th
                  colSpan={GAME_TECH_COLS.length + 1}
                  className="pt-1 pb-1.5 pl-2 pr-4 text-left text-[12px] font-bold text-[#141413] tracking-wide border-b border-[#d6d3cc]"
                >
                  01–09 玩法专项维度（分游戏独立校验）
                </th>
                <th
                  colSpan={GLOBAL_COLS.length}
                  className="pt-1 pb-1.5 pl-3.5 text-left text-[12px] font-bold text-[#1a365d] tracking-wide border-b border-[#d6d3cc] border-l border-l-[#d6d3cc]"
                >
                  10–16 通用及财务维度（全游戏贯通立柱）
                </th>
              </tr>
              <tr className="border-b border-[#141413] bg-transparent">
                {GAME_TECH_COLS.map((col, idx) => (
                  <th key={col.key} className={`py-2 ${idx === 0 ? "pl-2 pr-0.5" : "px-0.5"} text-center`}>
                    <div className="text-[11px] font-semibold text-[#66635e] leading-none">
                      {col.num}
                    </div>
                    <div className="text-[14px] font-bold text-[#141413] mt-1 leading-tight">
                      {col.name}
                    </div>
                  </th>
                ))}
                <th className="py-2 pl-1.5 pr-4 text-right text-[12px] font-bold text-[#52504c] whitespace-nowrap">
                  已覆盖
                </th>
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
                      className={`text-[11px] font-semibold leading-none ${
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
            <tbody>
              {GAME_ROWS.map((row, rIdx) => {
                const cells = Object.values(row.coverage);
                const applicable = cells.filter((c) => c.status !== "none").length;
                const covered = cells.filter((c) => c.status === 1 || c.status === 2).length;
                const rowDivider = rIdx < GAME_ROWS.length - 1 ? "border-b border-[#eeebe4]" : "";
                return (
                  <tr key={row.id} className="h-[52px]">
                    <td
                      className={`py-1 pl-0 pr-3 font-bold text-[15px] text-[#141413] whitespace-nowrap border-r border-r-[#ebe8e1] ${rowDivider}`}
                    >
                      {row.name}
                    </td>
                    {GAME_TECH_COLS.map((col, idx) => {
                      const cell = row.coverage[col.key];
                      return (
                        <td
                          key={`${row.id}-${col.key}`}
                          className={`py-1 ${idx === 0 ? "pl-2 pr-1" : "px-1"} h-[52px] align-middle ${rowDivider}`}
                        >
                          {renderStatusCell(cell.status, cell.degree)}
                        </td>
                      );
                    })}
                    <td
                      className={`py-1 pl-1.5 pr-4 text-right font-semibold text-[13px] text-[#52504c] whitespace-nowrap ${rowDivider}`}
                    >
                      {covered}/{applicable}
                    </td>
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
                          } align-stretch`}
                        >
                          <div className="h-[404px]">
                            {renderStatusCell(col.status, col.degree, true)}
                          </div>
                        </td>
                      ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="report-no-underline text-[13.5px] text-[#52504c] leading-relaxed tabular-nums">
        {highlightNumbers(
          "注：12 关联含有关联与无关联场景，15 随机用于组合补充拦截；两类盲区（无关联跨平台场馆对打、场馆多钱）已纳入 5.2 排期。"
        )}
      </p>

      {/* 系统出单占比与月度质检差错率趋势 */}
      <div className="pt-7 mt-2 border-t border-[#d6d3cc]">
        <SystemAuditMonthlyTrendChart />
      </div>

      {/* 提升系统出单（独立分割为「目标规划」子模块，与上方现状矩阵区分） */}
      <div className="pt-7 mt-2 border-t border-[#d6d3cc] space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[13.5px] font-bold text-[#1a365d]">目标规划</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">
              提升系统直出比例
            </h4>
          </div>
          <span className="text-[14px] text-[#52504c]">
            近期目标 75.0% · 远期目标 80.0%
          </span>
        </div>
        <SystemDirectReleaseEvolution />
      </div>
    </section>
  );
};

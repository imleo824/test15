import React from "react";
import { ReportSectionHeader, ReportTableFrame, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { highlightNumbers, CLOUD_SHIELD_NODES } from "./utils";
import { ASSETS, QUALITY_METRICS, SYSTEM_RELEASE } from "./reportMetrics";
import { SystemDirectReleaseEvolution } from "./SystemDirectReleaseEvolution";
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
 * - 2: 支持可用（● 支持）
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
  { num: "12", name: "批量", tag: "通用", status: 2 },
  { num: "13", name: "关联", tag: "通用", status: 2 },
  { num: "14", name: "租卖", tag: "通用", status: 2 },
  { num: "15", name: "刷水", tag: "通用", status: 2 },
  { num: "16", name: "随机", tag: "通用", status: 2 },
  { num: "17", name: "骗分", tag: "财务", status: 1 },
];

const GAME_ROWS: GameRowDef[] = [
  {
    id: "sports",
    name: "体育",
    coverage: {
      duida: { status: 2 },
      quanbao: { status: 2 },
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
      kuazhan: { status: "pending" },
      kuaguan: { status: 1 },
    },
  },
  {
    id: "chess",
    name: "棋牌",
    coverage: {
      duida: { status: 2 },
      quanbao: { status: "none" },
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
      kuazhan: { status: "pending" },
      kuaguan: { status: 1 },
    },
  },
  {
    id: "esports",
    name: "电竞",
    coverage: {
      duida: { status: 2 },
      quanbao: { status: 2 },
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
      quanbao: { status: 2 },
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

const MatrixLegend: React.FC = () => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-[#262523]">
    <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
      <HarveyBall status={2} size={13} />
      <span>支持</span>
    </span>
    <span className="inline-flex items-center gap-1.5 text-[#141413]">
      <HarveyBall status={1} size={13} />
      <span>可优</span>
    </span>
    <span className="inline-flex items-center gap-1.5 text-[#52504c]">
      <HarveyBall status="pending" size={13} />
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
      <div className="h-full w-full flex items-center justify-center text-[#9c968c]">
        <span className="text-[14px] select-none">—</span>
      </div>
    );
  }

  if (status === "pending") {
    return (
      <div className="h-full w-full bg-[#fcfcfb] border border-dashed border-[#66635e] text-[#141413] flex flex-col items-center justify-center gap-0.5 py-2 px-1">
        <HarveyBall status="pending" size={isPillar ? 20 : 15} />
        <span className="text-[12px] font-bold leading-none whitespace-nowrap">待增</span>
      </div>
    );
  }

  if (status === 1) {
    return (
      <div className="h-full w-full bg-[#fcfcfb] border border-[#1a365d] text-[#1a365d] flex flex-col items-center justify-center gap-0.5 py-2 px-1">
        <HarveyBall status={1} size={isPillar ? 20 : 15} />
        <span className="text-[12px] font-semibold leading-none tabular-nums whitespace-nowrap">
          {typeof degree === "number" ? `${degree}%` : "可优"}
        </span>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#1a365d] border border-[#1a365d] text-[#fcfcfb] flex flex-col items-center justify-center gap-0.5 py-2 px-1">
      <HarveyBall status={2} size={isPillar ? 20 : 15} />
      <span className="text-[12px] font-semibold leading-none tabular-nums whitespace-nowrap">
        {typeof degree === "number" ? `${degree}%` : "支持"}
      </span>
    </div>
  );
};

export const CloudShieldCoverageMatrix: React.FC = () => {
  return (
    <section id="section-2.2" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.2 云盾体系：系统审核"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={1} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "过去主要依赖[[人工经验]]与口头规则查作弊，面对对打、藏分、协议等隐蔽手法[[覆盖能力有限]]，且原始数据分散导致[[执行标准不统一]]。",
          points: [],
        }}
        strategies={{
          summary: `建立 [[8 类 × 17 维]]规则矩阵（[[${ASSETS.rulesQ4} 项策略与 ${ASSETS.paramsQ4} 项风控参数]]），同步覆盖 [[01–10 玩法作弊]]与 [[11–17 通用风险]]，实现[[低风险直出]]、[[高风险复核]]、[[强关联自动拦截]]。`,
          points: [],
        }}
        outcomes={{
          summary: "17 维规则表在 26 Q4 [[稳定运行]]，系统[[质效同步改善]]，剩余盲区集中于[[多钱与跨站跨馆]]。",
          points: [
            {
              label: "系统出错更少",
              text: `26 Q4 系统质检无差错率达 [[99.932%]]（差错率 [[${QUALITY_METRICS.sysRateQ4.toFixed(3)}%]]，[[低于同期人工]]）。`,
            },
            {
              label: "直出占比提高",
              text: `系统直出升至 [[${SYSTEM_RELEASE.currentPct}]]（1–8 月均值 [[${SYSTEM_RELEASE.janToAugAvgPct}]]），目标稳步提升至 [[75%–80%]]。`,
            },
          ],
        }}
      />

      {/* ===================== 全景矩阵：8 类游戏 × 17 维风控规则（01–10 玩法专项 + 11–17 通用及财务） ===================== */}
      <div className="report-exhibit-band space-y-3 bg-[#fcfcfb]">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h5 className="report-exhibit-title">
              表 2.2 · 8×17 矩阵已上线 41 项能力，剩余 9 处待增集中多钱与跨站
            </h5>
            <MatrixLegend />
          </div>
          <p className="text-[14px] text-[#52504c] leading-[1.6]">
            {highlightNumbers(
              "8 类游戏 × 17 维风险已上线 [[41 项]]能力（支持 [[22]] / 可优 [[19]]），[[6 项通用规则全部支持]]，剩余 [[9 处]]待增集中于[[多钱与跨站跨馆]]；多维叠加下[[作弊极难绕过]]，是保障[[人效]]、[[时效]]与[[质量]]的关键基础。"
            )}
          </p>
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
                  className="report-sticky-col py-2 pl-0 pr-3 align-bottom text-left text-[13px] font-bold text-[#52504c] border-r border-r-[#ebe8e1]"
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
                    <div className="text-[12px] font-semibold text-[#66635e] leading-none">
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
                      className={`text-[12px] font-semibold leading-none ${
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
                return (
                  <tr key={row.id} className="h-[52px]">
                    <td
                      className="report-sticky-col py-1 pl-0 pr-3 border-r border-r-[#ebe8e1] align-middle"
                    >
                      <div className="font-bold text-[15px] text-[#141413] leading-tight whitespace-nowrap">
                        {row.name}
                      </div>
                      <div className="text-[12px] font-medium text-[#52504c] mt-0.5 leading-none whitespace-nowrap">
                        已覆盖 {covered}/{applicable}
                      </div>
                    </td>
                    {GAME_TECH_COLS.map((col, idx) => {
                      const cell = row.coverage[col.key];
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
                          {renderStatusCell(cell.status, cell.degree)}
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
                          } align-stretch`}
                        >
                          <div className="h-[408px]">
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
        <p className="report-no-underline text-[13.5px] text-[#52504c] leading-[1.6] tabular-nums">
          {highlightNumbers(
            "注：13 关联含有关联与无关联场景，16 随机用于组合补充拦截；两类盲区（[[无关联跨平台对打]]、[[场馆多钱]]）已纳入 [[5.2 近期目标 · 会员云盾主线]]。"
          )}
        </p>
      </div>

      {/* 系统出单占比与月度质检差错率趋势 */}
      <SystemAuditMonthlyTrendChart />

      {/* 提升系统出单（独立分割为「目标规划」子模块，与上方现状矩阵区分） */}
      <div className="report-module-stack">
        <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[13px] font-semibold tracking-[0.04em] text-[#1a365d]">目标规划</span>
            <h4>
              系统直出从 65.0% 稳步推至 80.0%，单点提升需防边际漏放
            </h4>
          </div>
          <span className="text-[13px] sm:text-[14px] text-[#52504c]">
            近期目标 {SYSTEM_RELEASE.nearTargetPct} · 远期目标 {SYSTEM_RELEASE.farTargetPct}
          </span>
        </div>
        <SystemDirectReleaseEvolution />
      </div>
    </section>
  );
};

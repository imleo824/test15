import React from "react";
import { HumanVsSystemErrorChart } from "./HumanVsSystemErrorChart";
import { ReportSubsectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface ChallengeItem {
  id: string;
  category: "系统审核" | "人工审核" | "共性问题";
  categoryColor: string;
  categoryBg: string;
  title: string;
  difficulty: "小" | "中" | "大";
  frequency: "高" | "低";
  status: string;
  detail: string;
}

const allChallenges: ChallengeItem[] = [
  {
    id: "人工 01",
    category: "人工审核",
    categoryColor: "text-[#9a3412]",
    categoryBg: "border-t-2 border-t-[#9a3412]",
    title: "审核时长考核过重",
    difficulty: "小",
    frequency: "高",
    status: "待调整考核",
    detail: "转入人工的均为高危复杂单，压缩耗时易导致漏放；整体处理时长已因系统自动放行缩短。",
  },
  {
    id: "人工 02",
    category: "人工审核",
    categoryColor: "text-[#9a3412]",
    categoryBg: "border-t-2 border-t-[#9a3412]",
    title: "审核质量追责偏轻",
    difficulty: "中",
    frequency: "高",
    status: "待制度执行",
    detail: "质检差错缺少对应的分级处罚与淘汰机制，管理约束不足。",
  },
  {
    id: "系统 01",
    category: "系统审核",
    categoryColor: "text-[#1b3b82]",
    categoryBg: "border-t-2 border-t-[#1b3b82]",
    title: "无关联跨平台对打",
    difficulty: "大",
    frequency: "高",
    status: "开发中",
    detail: "更换身份跨平台联合对打较为隐蔽，仅依赖单平台数据难以识别。",
  },
  {
    id: "共性 01",
    category: "共性问题",
    categoryColor: "text-[#0f766e]",
    categoryBg: "border-t-2 border-t-[#0f766e]",
    title: "线下特殊规则太多",
    difficulty: "大",
    frequency: "高",
    status: "待规则清理",
    detail: "数十条口头规则（如代存算红利、额外流水）系统无法识别，拖慢人工核对并易遗漏出错。",
  },
  {
    id: "共性 02",
    category: "共性问题",
    categoryColor: "text-[#0f766e]",
    categoryBg: "border-t-2 border-t-[#0f766e]",
    title: "系统流水计算错误",
    difficulty: "大",
    frequency: "高",
    status: "待技术解决",
    detail: "系统自动计算的流水存在偏差，易导致人工核对出错（11 月剔除流水差错后，人工差错率由 [[0.764% 降至 0.171%]]）。",
  },
  {
    id: "系统 02",
    category: "系统审核",
    categoryColor: "text-[#1b3b82]",
    categoryBg: "border-t-2 border-t-[#1b3b82]",
    title: "场馆多钱问题",
    difficulty: "大",
    frequency: "低",
    status: "开发中",
    detail: "三方场馆偶发异常派彩或余额异常增加，对账接口尚缺前置校验与拦截。",
  },
];

const DIFFICULTY_COLS: ReadonlyArray<{ key: "小" | "中" | "大"; label: string; hint: string }> = [
  { key: "小", label: "难度小", hint: "机制微调可快速落地" },
  { key: "中", label: "难度中", hint: "需制度与执行配套" },
  { key: "大", label: "难度大", hint: "需研发建模 / 跨方清理" },
];

const FREQUENCY_ROWS: ReadonlyArray<{ key: "高" | "低"; label: string; sub: string }> = [
  { key: "高", label: "高频率", sub: "优先处理" },
  { key: "低", label: "低频率", sub: "专项防御" },
];

const renderItemCard = (item: ChallengeItem) => (
  <div
    key={item.id}
    className={`bg-[#faf9f6] ${item.categoryBg} px-4 py-3.5 space-y-1.5`}
  >
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <span className={`text-[12.5px] font-bold ${item.categoryColor}`}>
        {item.id} · {item.category}
      </span>
      <span className={`text-[12.5px] font-semibold ${item.categoryColor}`}>
        {item.status}
      </span>
    </div>
    <div className="font-bold text-[#141413] text-[15px] leading-snug">
      {item.title}
    </div>
    <p className="text-[13.5px] text-[#292524] leading-[1.64]">
      {highlightNumbers(item.detail)}
    </p>
  </div>
);

export const CloudShieldAuditChallenges: React.FC = () => {
  return (
    <div id="section-2.0-challenges" className="scroll-mt-18 space-y-6">
      <div className="space-y-4">
        <ReportSubsectionHeader
          title="问题优先级矩阵（发生频率 × 实施难度）"
          rightContent={
            <span className="text-[13.5px] text-[#423e3a] tabular-nums">
              <span className="text-[#1b3b82] font-semibold">系统 2 项</span>
              <span className="mx-1.5 text-[#bfb7a8]">·</span>
              <span className="text-[#9a3412] font-semibold">人工 2 项</span>
              <span className="mx-1.5 text-[#bfb7a8]">·</span>
              <span className="text-[#0f766e] font-semibold">共性 2 项</span>
            </span>
          }
        />

        {/* 桌面端：真正的「发生频率 × 实施难度」2×3 优先级矩阵 */}
        <div className="hidden lg:block bg-[#efece4] border-t-2 border-t-[#141413] border-b border-[#d9d2c5] tabular-nums report-print-keep">
          {/* 表头：实施难度 X 轴 */}
          <div className="grid grid-cols-[96px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.6fr)] border-b border-[#d9d2c5]">
            <div className="px-3 py-3 text-[12.5px] font-bold text-[#4f4a45] flex items-end justify-center border-r border-[#d9d2c5]">
              频率 ╲ 难度
            </div>
            {DIFFICULTY_COLS.map((col, idx) => (
              <div
                key={col.key}
                className={`px-4 py-3 ${idx < 2 ? "border-r border-[#d9d2c5]" : ""}`}
              >
                <div className="text-[15px] font-bold text-[#141413]">{col.label}</div>
                <div className="text-[12px] text-[#4f4a45] mt-0.5">{col.hint}</div>
              </div>
            ))}
          </div>

          {/* 行：高频率 / 低频率 Y 轴 */}
          {FREQUENCY_ROWS.map((row, rIdx) => (
            <div
              key={row.key}
              className={`grid grid-cols-[96px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.6fr)] ${
                rIdx === 0 ? "border-b border-[#d9d2c5]" : ""
              }`}
            >
              <div className="px-3 py-4 border-r border-[#d9d2c5] flex flex-col items-center justify-center text-center gap-0.5">
                <span
                  className={`text-[15px] font-bold ${
                    row.key === "高" ? "text-[#9a3412]" : "text-[#423e3a]"
                  }`}
                >
                  {row.label}
                </span>
                <span className="text-[12px] text-[#6e675e]">{row.sub}</span>
              </div>

              {DIFFICULTY_COLS.map((col, cIdx) => {
                const items = allChallenges.filter(
                  (c) => c.frequency === row.key && c.difficulty === col.key
                );
                return (
                  <div
                    key={`${row.key}-${col.key}`}
                    className={`p-3.5 flex flex-col gap-3 justify-start ${
                      cIdx < 2 ? "border-r border-[#d9d2c5]" : ""
                    }`}
                  >
                    {items.length > 0 ? (
                      items.map((item) => renderItemCard(item))
                    ) : (
                      <div className="h-full min-h-[76px] flex items-center justify-center text-[13px] text-[#8a8275]">
                        暂无对应项
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* 移动端 / 平板端：按优先级分组竖排 */}
        <div className="lg:hidden space-y-4">
          {FREQUENCY_ROWS.map((row) => {
            const rowItems = allChallenges.filter((c) => c.frequency === row.key);
            return (
              <div key={`m-${row.key}`} className="bg-[#efece4] border-t-2 border-t-[#141413] p-4 space-y-3">
                <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-[#d9d2c5]">
                  <span className={`text-[15px] font-bold ${row.key === "高" ? "text-[#9a3412]" : "text-[#423e3a]"}`}>
                    {row.label} · {row.sub}
                  </span>
                  <span className="text-[12.5px] text-[#4f4a45] tabular-nums">{rowItems.length} 项</span>
                </div>
                <div className="space-y-2.5">
                  {rowItems.map((item) => (
                    <div key={`mc-${item.id}`} className="space-y-1">
                      <div className="text-[12px] text-[#4f4a45] font-medium">
                        难度：{item.difficulty}
                      </div>
                      {renderItemCard(item)}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 下方：质检差错率对比图 + 核心解读（独立呈现 0.764% / 0.171% / 0.071% / 0.051%） */}
      <div className="bg-[#efece4] border-t border-[#d9d2c5] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center report-print-keep">
        <div className="lg:col-span-7 w-full">
          <HumanVsSystemErrorChart />
        </div>

        <div className="lg:col-span-5 pt-5 lg:pt-0 lg:border-l lg:border-[#d9d2c5] lg:pl-8 space-y-4 tabular-nums">
          <div className="space-y-1.5">
            <div className="text-[13.5px] font-bold tracking-[0.04em] text-[#1b3b82]">
              主要原因 · 流水核算偏差
            </div>
            <h5 className="text-[17.5px] sm:text-[19px] font-bold text-[#141413] leading-snug">
              人工差错中近八成源自流水核算偏差
            </h5>
          </div>

          <div className="space-y-3 text-[14.5px] sm:text-[15px] text-[#292524] leading-[1.72]">
            <p>
              {highlightNumbers(
                "以 11 月实测质检数据为例：人工含流水差错率为 [[0.764%]]（12,852 错 / 168.3 万单），剔除流水差错后降至 [[0.171%]]，[[下降 77.6%（不足原来的 1/4）]]。"
              )}
            </p>
            <p>
              {highlightNumbers(
                "同期云盾系统含流水差错率为 [[0.071%]]（约为人工的 [[1/11]]）、剔除流水后为 [[0.051%]]（不足人工的 [[1/3]]）；[[校准系统流水]]是当前降低人工差错率的首要措施。"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

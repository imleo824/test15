import React from "react";
import { HumanVsSystemErrorChart } from "./HumanVsSystemErrorChart";
import { ReportSubsectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface ChallengeItem {
  id: string;
  title: string;
  difficulty: "大" | "中" | "小";
  frequency: "高" | "低";
  status: string;
  detail: string;
}

const systemSpecificItems: ChallengeItem[] = [
  {
    id: "01",
    title: "无关联跨平台对打",
    difficulty: "大",
    frequency: "高",
    status: "开发中",
    detail: "换了身份、跨平台联合对打很隐蔽，只看单个平台的数据还不够发现。",
  },
  {
    id: "02",
    title: "场馆多钱问题",
    difficulty: "大",
    frequency: "低",
    status: "开发中",
    detail: "三方场馆偶尔异常派彩或余额多出钱，对账接口还缺提前检查和拦截。",
  },
];

const manualSpecificItems: ChallengeItem[] = [
  {
    id: "01",
    title: "审核时长考核过重",
    difficulty: "小",
    frequency: "高",
    status: "待调整考核",
    detail: "转入人工的均为高危复杂单，压缩耗时易导致漏放；整体处理时长已由系统自动放行显著缩短。",
  },
  {
    id: "02",
    title: "审核质量追责偏轻",
    difficulty: "中",
    frequency: "高",
    status: "待制度落地",
    detail: "质检差错缺少对应的分级处罚与淘汰机制，管理约束不足。",
  },
];

const sharedProblemItems: ChallengeItem[] = [
  {
    id: "01",
    title: "线下特殊规则太多",
    difficulty: "大",
    frequency: "高",
    status: "待规则清理",
    detail: "几十条口头规则（比如代存算红利、额外流水）系统认不了，也拖慢人工审核及遗漏导致出错。",
  },
  {
    id: "02",
    title: "系统流水计算错误",
    difficulty: "大",
    frequency: "高",
    status: "待技术解决",
    detail: "系统自动算的流水一直有偏差，人工核对很容易算错（11 月去掉流水差错后，人工差错率从 [[0.764% 降到 0.171%]]）。",
  },
];

interface CategoryColumn {
  title: string;
  titleColorClass: string;
  borderClass: string;
  items: ChallengeItem[];
}

const categoryColumns: CategoryColumn[] = [
  {
    title: "01 系统审核",
    titleColorClass: "text-[#1b3b82]",
    borderClass: "border-[#1b3b82]",
    items: systemSpecificItems,
  },
  {
    title: "02 人工审核",
    titleColorClass: "text-[#9a3412]",
    borderClass: "border-[#9a3412]",
    items: manualSpecificItems,
  },
  {
    title: "03 共性问题",
    titleColorClass: "text-[#0f766e]",
    borderClass: "border-[#0f766e]",
    items: sharedProblemItems,
  },
];

export const CloudShieldAuditChallenges: React.FC = () => {
  return (
    <div id="section-2.0-challenges" className="scroll-mt-18 space-y-6">
      <div className="space-y-4">
        <ReportSubsectionHeader
          title="问题成因梳理"
          rightContent="系统 2 项 · 人工 2 项 · 共性 2 项"
        />

        {/* 3 列 × 2 行对齐矩阵（去边框与粗顶线，仅以浅暖底与微留白分层） */}
        <div className="hidden lg:grid lg:grid-cols-3 lg:gap-x-5">
          {categoryColumns.map((col, colIdx) => {
            const colStartClass =
              colIdx === 0 ? "col-start-1" : colIdx === 1 ? "col-start-2" : "col-start-3";
            return (
              <React.Fragment key={col.title}>
                {/* Row 1: 列头 */}
                <div
                  className={`${colStartClass} row-start-1 bg-[#efece4] border-t-2 ${col.borderClass} px-5 pt-4 pb-3 flex items-baseline justify-between gap-2`}
                >
                  <h5 className={`text-[16.5px] font-bold ${col.titleColorClass}`}>
                    {col.title}
                  </h5>
                </div>

                {/* Row 2 & 3: 问题明细行 */}
                {col.items.map((row, rowIdx) => {
                  const rowStartClass = rowIdx === 0 ? "row-start-2" : "row-start-3";
                  return (
                    <div
                      key={`${col.title}-${row.id}`}
                      className={`${colStartClass} ${rowStartClass} bg-[#efece4] border-t border-[#d9d2c5]/80 px-5 py-4 flex flex-col gap-2 tabular-nums`}
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="font-bold text-[#141413] text-[15.5px]">
                            <span className="text-[#4f4a45] font-semibold mr-1.5">{row.id}</span>
                            {row.title}
                          </div>
                          <div className="flex items-center gap-1.5 text-[13.5px] whitespace-nowrap">
                            <span className="text-[#423e3a]">
                              难度{" "}
                              <strong className={row.difficulty === "大" ? "text-[#9a3412]" : "text-[#292524]"}>
                                {row.difficulty}
                              </strong>{" "}
                              · 频率{" "}
                              <strong className={row.frequency === "高" ? "text-[#9a3412]" : "text-[#292524]"}>
                                {row.frequency}
                              </strong>
                            </span>
                          </div>
                        </div>
                        <div className={`text-[13.5px] font-semibold ${col.titleColorClass}`}>{row.status}</div>
                      </div>
                      <p className="text-[14.5px] text-[#292524] leading-[1.7]">
                        {highlightNumbers(row.detail)}
                      </p>
                    </div>
                  );
                })}
              </React.Fragment>
            );
          })}
        </div>

        {/* 移动端 / 平板端堆叠 */}
        <div className="lg:hidden grid grid-cols-1 gap-4">
          {categoryColumns.map((col) => (
            <div
              key={`m-${col.title}`}
              className={`flex flex-col bg-[#efece4] border-t-2 ${col.borderClass}`}
            >
              <div className="px-5 pt-4 pb-2">
                <h5 className={`text-[16.5px] font-bold ${col.titleColorClass}`}>{col.title}</h5>
              </div>
              <div className="divide-y divide-[#d9d2c5]/80">
                {col.items.map((row) => (
                  <div key={row.id} className="px-5 py-4 flex flex-col gap-2 tabular-nums">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="font-bold text-[#141413] text-[15.5px]">
                          <span className="text-[#4f4a45] font-semibold mr-1.5">{row.id}</span>
                          {row.title}
                        </div>
                        <div className="text-[13.5px] text-[#423e3a] whitespace-nowrap">
                          难度{" "}
                          <strong className={row.difficulty === "大" ? "text-[#9a3412]" : "text-[#292524]"}>
                            {row.difficulty}
                          </strong>{" "}
                          · 频率{" "}
                          <strong className={row.frequency === "高" ? "text-[#9a3412]" : "text-[#292524]"}>
                            {row.frequency}
                          </strong>
                        </div>
                      </div>
                      <div className={`text-[13.5px] font-semibold ${col.titleColorClass}`}>{row.status}</div>
                    </div>
                    <p className="text-[14.5px] text-[#292524] leading-[1.7]">
                      {highlightNumbers(row.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 下方：质检差错率对比图 + 核心解读 */}
      <div className="bg-[#efece4] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-7 w-full max-w-[560px] mx-auto lg:mx-0">
          <HumanVsSystemErrorChart />
        </div>

        <div className="lg:col-span-5 pt-4 lg:pt-4 lg:border-t-2 lg:border-[#1b3b82] space-y-4 tabular-nums">
          <div className="space-y-1.5">
            <div className="text-[13.5px] font-bold tracking-[0.04em] text-[#1b3b82]">
              核心归因 · 流水计算占比最大
            </div>
            <h5 className="text-[17.5px] sm:text-[19px] font-bold text-[#141413] leading-snug">
              人工差错中近八成源自流水核算偏差
            </h5>
          </div>

          <div className="space-y-3 text-[14.5px] sm:text-[15px] text-[#292524] leading-[1.72]">
            <p>
              {highlightNumbers(
                "以 11 月实测质检数据为例：人工含流水差错率是 [[0.764%]]（12,852 错 / 168.3 万单），去掉流水计算后降到 [[0.171%]]，[[降了 77.6%（不到原来的 1/4）]]。"
              )}
            </p>
            <p>
              {highlightNumbers(
                "同期云盾系统含流水差错率只有 [[0.071%]]（约为人工的 [[1/11]]）、不含流水只有 [[0.051%]]（不足人工的 [[1/3]]）；[[先把系统流水算准]]，是现在减少人工错单最管用的办法。"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

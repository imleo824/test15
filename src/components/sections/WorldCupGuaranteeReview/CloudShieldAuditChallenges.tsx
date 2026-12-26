import React from "react";
import { HumanVsSystemErrorChart } from "./HumanVsSystemErrorChart";
import { ReportSubsectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface ChallengeItem {
  id: string;
  domain: "系统审核" | "人工审核" | "共性问题";
  domainColor: string;
  title: string;
  difficulty: "小" | "中" | "大";
  frequency: "高" | "低";
  status: string;
  detail: string;
}

const allChallenges: ChallengeItem[] = [
  {
    id: "01",
    domain: "系统审核",
    domainColor: "#1a365d",
    title: "无关联跨平台对打",
    difficulty: "大",
    frequency: "高",
    status: "开发中",
    detail: "[[更换身份跨平台联合对打]]较为隐蔽，[[仅依赖单平台数据难以识别]]。",
  },
  {
    id: "02",
    domain: "系统审核",
    domainColor: "#1a365d",
    title: "场馆多钱问题",
    difficulty: "大",
    frequency: "低",
    status: "开发中",
    detail: "三方场馆偶发[[异常派彩或余额异常增加]]，对账接口尚缺[[前置校验与拦截]]。",
  },
  {
    id: "01",
    domain: "人工审核",
    domainColor: "#141413",
    title: "审核时长考核过重",
    difficulty: "小",
    frequency: "高",
    status: "待调整考核",
    detail: "转入人工的均为高危复杂单，[[压缩耗时易导致漏放]]；整体处理时长已因[[系统自动放行缩短]]。",
  },
  {
    id: "02",
    domain: "人工审核",
    domainColor: "#141413",
    title: "审核质量追责偏轻",
    difficulty: "中",
    frequency: "高",
    status: "待制度执行",
    detail: "质检差错缺少对应的[[分级处罚与淘汰机制]]，[[管理约束不足]]。",
  },
  {
    id: "01",
    domain: "共性问题",
    domainColor: "#66635e",
    title: "线下特殊规则太多",
    difficulty: "大",
    frequency: "高",
    status: "待规则清理",
    detail: "[[数十条口头规则]]（如代存算红利、额外流水）[[系统无法识别]]，拖慢人工核对并易遗漏出错。",
  },
  {
    id: "02",
    domain: "共性问题",
    domainColor: "#66635e",
    title: "系统流水计算错误",
    difficulty: "大",
    frequency: "高",
    status: "待技术解决",
    detail: "系统自动计算的[[流水存在偏差]]，易导致人工核对出错（11 月剔除流水差错后，人工差错率由 [[0.764% 降至 0.171%]]）。",
  },
];

const FREQ_ROWS: ReadonlyArray<ChallengeItem["frequency"]> = ["高", "低"];
const DIFF_COLS: ReadonlyArray<ChallengeItem["difficulty"]> = ["小", "中", "大"];

export const CloudShieldAuditChallenges: React.FC = () => {
  return (
    <div id="section-2.0-challenges" className="scroll-mt-18 space-y-7">
      {/* 图版 A：二维笛卡尔分布矩阵（发生频率 × 实施难度） */}
      <div className="report-exhibit-band space-y-3">
        <ReportSubsectionHeader
          title="图 2.0-A · 问题成因分布矩阵（发生频率 × 实施难度）"
          rightContent="系统 2 项 · 人工 2 项 · 共性 2 项"
        />

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-[#52504c]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#1a365d] inline-block" aria-hidden="true" />
            <span>系统审核</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#141413] inline-block" aria-hidden="true" />
            <span>人工审核</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#66635e] inline-block" aria-hidden="true" />
            <span>共性问题</span>
          </span>
        </div>

        <div className="overflow-x-auto border-t border-t-[#141413] border-b border-b-[#141413]">
          <table className="w-full min-w-[780px] border-collapse table-fixed bg-[#fcfcfb] tabular-nums">
            <thead>
              <tr className="border-b border-[#141413] bg-transparent text-[13px] font-semibold tracking-[0.04em] text-[#52504c]">
                <th className="w-[104px] py-2.5 pl-0 pr-3 text-left">
                  频率 ╲ 难度
                </th>
                <th className="w-[26%] py-2.5 px-4 text-left">
                  难度 · 小
                </th>
                <th className="w-[26%] py-2.5 px-4 text-left">
                  难度 · 中
                </th>
                <th className="w-[36%] py-2.5 pl-4 pr-0 text-left">
                  难度 · 大
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d6d3cc]">
              {FREQ_ROWS.map((freq) => (
                <tr key={freq}>
                  <th
                    scope="row"
                    className="py-5 pl-0 pr-3 text-left align-top bg-[#fcfcfb]"
                  >
                    <div
                      className={`text-[15px] font-bold ${
                        freq === "高" ? "text-[#141413]" : "text-[#52504c]"
                      }`}
                    >
                      {freq}频率
                    </div>
                  </th>
                  {DIFF_COLS.map((diff, cIdx) => {
                    const items = allChallenges.filter(
                      (item) => item.frequency === freq && item.difficulty === diff
                    );
                    const isLastCol = cIdx === DIFF_COLS.length - 1;
                    return (
                      <td
                        key={`${freq}-${diff}`}
                        className={`py-4 ${isLastCol ? "pl-4 pr-0" : "px-4"} align-top bg-[#fcfcfb]`}
                      >
                        {items.length === 0 ? (
                          <div className="py-4 text-[13.5px] text-[#66635e] select-none">—</div>
                        ) : (
                          <div className="divide-y divide-[#eeebe4]">
                            {items.map((row) => (
                              <div
                                key={`${row.domain}-${row.id}`}
                                className="py-3 first:pt-0 last:pb-0 space-y-1.5"
                              >
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <span
                                    className="text-[12px] font-bold tracking-wide"
                                    style={{ color: row.domainColor }}
                                  >
                                    {row.domain} {row.id}
                                  </span>
                                  <span
                                    className="text-[12px] font-semibold whitespace-nowrap"
                                    style={{ color: row.domainColor }}
                                  >
                                    {row.status}
                                  </span>
                                </div>
                                <div className="text-[15px] font-bold text-[#141413] leading-snug">
                                  {row.title}
                                </div>
                                <p className="text-[13.5px] text-[#262523] leading-[1.64]">
                                  {highlightNumbers(row.detail)}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 图版 B：质检差错率实测对比（独立于上方二维分布矩阵） */}
      <div className="report-exhibit-band border-t border-[#141413] border-b border-[#d6d3cc] py-6 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center bg-[#fcfcfb]">
        <div className="lg:col-span-7 w-full bg-transparent py-2">
          <HumanVsSystemErrorChart />
        </div>

        <div className="lg:col-span-5 pt-4 lg:pt-0 space-y-4 tabular-nums">
          <div className="space-y-1.5">
            <div className="text-[13px] font-bold tracking-[0.04em] text-[#1a365d]">
              图 2.0-B · 主要原因 · 流水核算偏差
            </div>
            <h5 className="report-exhibit-title">
              人工差错中 77.6% 与流水核算偏差有关
            </h5>
          </div>

          <div className="space-y-3 text-[14.5px] sm:text-[15px] text-[#262523] leading-[1.72]">
            <p>
              {highlightNumbers(
                "以 11 月实测质检数据为例：人工含流水差错率为 [[0.764%]]（12,852 错 / 168.3 万单），剔除流水差错后降至 [[0.171%]]，[[下降 77.6%]]（[[不足原来的 1/4]]）。"
              )}
            </p>
            <p>
              {highlightNumbers(
                "同期云盾系统含流水差错率为 [[0.071%]]（约为人工 [[1/11]]）、剔除流水后为 [[0.051%]]（不足人工 [[1/3]]）；[[校准系统流水]]是当前降低人工差错率的[[首要措施]]。"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

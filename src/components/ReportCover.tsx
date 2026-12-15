import React from "react";
import { FA } from "../types";

interface SectionItem {
  id: string;
  title: string;
  thesis: string;
}

export const ReportCover: React.FC = () => {
  const sections: SectionItem[] = [
    {
      id: "0.0",
      title: "年度总结",
      thesis: "考核由「拦截额导向」改为「单笔质检差错率 + 规则资产沉淀 + 平台四道内控」",
    },
    {
      id: "1.0",
      title: "组织升级",
      thesis: "清退外包与远程，四职场按组竞争，编制 524 ➔ 356 人（-32.1%）",
    },
    {
      id: "2.0",
      title: "数据概览",
      thesis: "Q3 拦截 2.98E（体育 46.6% / 代理 19.7%），Top 3 站占 58.87%，9 月人工审单降至 201.92 万单",
    },
    {
      id: "3.0",
      title: "安全合规",
      thesis: "建 L0–L3 四道防线，明文日均压至 0–4 条；L3 追责 192 人 / 63,423 U",
    },
    {
      id: "4.0",
      title: "云盾审核",
      thesis: "三层引擎全量上线，系统直出 65.0%、单均提速 28.2% 至 2.96 分、月省约 250 万",
    },
    {
      id: "5.0",
      title: "专项升级",
      thesis: "体育先 C 后 B 与三工具、安全 L0–L2 进工单、团伙三轨及代理 AB 线打负模型落地",
    },
    {
      id: "6.0",
      title: "后续计划",
      thesis: "会员云盾推向 75%（极限 80%）支撑 288 人目标，代理云盾修稳后全量推行动态随机派单",
    },
  ];

  return (
    <div className="report-cover-page border-t-[2.5px] border-t-[#141413] pt-7 sm:pt-10 lg:pb-4 lg:min-h-[calc(100svh-104px)] flex flex-col justify-between gap-8">
      {/* 上部：主标题 + 总判断 */}
      <div className="space-y-6 pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="report-cover-title-block">
            <h1>{FA.reportTitle}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] sm:text-[13.5px] text-[#57534e] tabular-nums">
            <span>
              统计周期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.navTitle}（实盘截至 10 月）</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              报告日期 <strong className="font-semibold text-[#141413] ml-1.5">{FA.reportDate}</strong>
            </span>
          </div>
        </div>

        <div className="border-t border-[#e5e2da] pt-5">
          <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-[1.8] font-normal">
            告别“堆人头、按拦截额论英雄”的经验风控，转向以质效、规则沉淀与内控为核心的体系化治理：通过清退外包与远程实现精兵提效；上线云盾智能分流与专审机制，由系统自动直出低风险常规提款、人工聚焦高危及团伙对抗并持续反哺策略；同步构建分层权限防线与独立稽查闭环，守牢资金与信息安全底线。
          </p>
        </div>
      </div>

      {/* 下部：章节索引 */}
      <div className="bg-[#f3f1ec] px-6 sm:px-9 py-6 sm:py-7 flex-1 flex flex-col justify-between gap-4">
        <div className="border-b border-[#e5e2da] pb-3">
          <span className="font-display text-[17px] font-bold tracking-[0.06em] text-[#141413]">
            章节索引
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-between divide-y divide-[#e5e2da]/80">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              className="group grid grid-cols-[44px_1fr] sm:grid-cols-[52px_132px_1fr] items-baseline gap-x-4 sm:gap-x-6 py-2.5 px-3 -mx-3 hover:bg-[#faf9f6] no-underline"
            >
              <span className="text-[13.5px] font-semibold text-[#78716c] group-hover:text-[#1b3b82] tabular-nums">
                {section.id}
              </span>
              <span className="font-display text-[17px] sm:text-[18px] font-bold text-[#141413] group-hover:text-[#1b3b82] tracking-[-0.01em] leading-snug">
                {section.title}
              </span>
              <span className="col-start-2 sm:col-start-auto text-[13.5px] sm:text-[14.5px] text-[#292524] leading-[1.58] mt-0.5 sm:mt-0">
                {section.thesis}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

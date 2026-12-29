import React from "react";
import { ChapterTitle } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface GlossaryTerm {
  term: string;
  scope: string;
  definition: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "C+B 策略",
    scope: "2.6.1 体育专项",
    definition:
      "C 端聚焦会员实时下注习惯、赔率差捕捉与关联行为特征；B 端聚焦投注结构、场馆水位及连串投注特征。体育风控通过 C+B 交叉印证，联动[[降额、降水、删单、扣款与禁用]]压降批量打水套利空间。",
  },
  {
    term: "单均时长 vs 人工均长",
    scope: "0.2 · 2.4 效率口径",
    definition:
      "「单均时长」为全站净出款总单（含系统直出分流）按在岗全员摊薄的综合单均耗时（[[26 Q1 7.60 分 → Q4 6.50 分]]）；「人工均长」仅统计经人工初审队列处理的单笔平均耗时（[[26 Q1 8.60 分 → Q4 7.40 分]]），两处口径均绑定全局统一基线。",
  },
  {
    term: "人工审单量两处口径",
    scope: "2.0 · 2.4 统计差异",
    definition:
      "2.0 节「人工审核量」（[[673.30 / 742.75 / 800.42 / 510.99 万]]）为去重净结案口径，反映人工初审实际终结单量；2.4 节「人工审单总单量」（[[735.75 / 753.56 / 803.14 / 540.08 万]]）为全流程作业口径（含退单、改派与复核流水），用于评估工作台吞吐负荷。",
  },
  {
    term: "系统直出 vs 人工复审",
    scope: "2.1 · 3.1 分流闭环",
    definition:
      "低风险且规则特征充分的出款申请由系统审核直接放行（系统直出）；高风险或命中预警订单进入人工初审；对系统判高危却被人工放行的偏差订单，经比对网关自动转入[[人工复审]]，复盘偏差样本并周度回流校准规则参数。",
  },
  {
    term: "挂起",
    scope: "2.3 派单队列状态",
    definition:
      "当高风险申请存在跨站同伙待归集、流水核查未完结或人工积压超阈值时，系统暂缓放行并置于待核状态，避免未完成核验前资金流出，核验完成或阈值释放后恢复流转。",
  },
  {
    term: "打负 / 刷子",
    scope: "3.3 · 3.6 代理风控",
    definition:
      "「代理打负」指利用负盈利结算与返佣周期差，通过站内站外或双线对冲套取高额佣金；「刷子」指批量凑有效活跃会员与首存流水骗取绩效或优惠奖励，含[[业绩刷子与奖励刷子]]两类。",
  },
  {
    term: "野鸡",
    scope: "高危外部渠道特征",
    definition:
      "指未经官方认证、来源不明或由外部黑灰产批控的三方渠道与账号群体，通常伴随设备指纹伪造、群控同 IP 高频试探与跨站打水特征，需在设备指纹与前置准入层从严拦截。",
  },
  {
    term: "半脱敏",
    scope: "4.2 L1 信息管理",
    definition:
      "后台工作台对会员手机号、银行卡号、USDT 地址及姓名等高敏字段采用掩码遮蔽，仅保留核验必需的尾号或校验特征；确需查看明文须提交授权工单并由 L3 独立监督留痕追踪。",
  },
  {
    term: "L0–L3 四层防护",
    scope: "4.0 信息安全架构",
    definition:
      "L0 源头控制（终端与虚拟机准入，源头不让查）；L1 信息管理（半脱敏、查询频控与水印，集中防漏）；L2 流转管控（11 项线下流程转后台工单或系统替代，严防外泄）；L3 独立监督（钓鱼测试、IM 告警与违规稽查，巡检震慑）。",
  },
];

export const ReportGlossaryAppendix: React.FC = () => {
  return (
    <section id="appendix-glossary" className="report-chapter-block scroll-mt-18">
      <ChapterTitle
        lead={highlightNumbers(
          "统一本报告核心业务术语与跨章节统计口径，便于横向核对季度数据与后续归档复用。"
        )}
      >
        <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">附录</span>
        关键术语与统计口径索引
      </ChapterTitle>

      <div className="mt-6 sm:mt-8 border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] tabular-nums">
        <dl className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 divide-y divide-[#ebe8e1]">
          {GLOSSARY_TERMS.map((item, idx) => (
            <div
              key={item.term}
              className={`py-4 sm:py-5 flex flex-col gap-1.5 ${
                idx === 1 ? "md:border-t-0" : ""
              } ${
                idx === GLOSSARY_TERMS.length - 1 && GLOSSARY_TERMS.length % 2 === 1
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <dt className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[15.5px] font-bold text-[#141413] tracking-tight">
                  <span className="text-[12.5px] font-semibold text-[#1a365d] mr-2 tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {item.term}
                </span>
                <span className="text-[12px] font-semibold text-[#52504c] whitespace-nowrap">
                  {item.scope}
                </span>
              </dt>
              <dd className="text-[13.5px] sm:text-[14px] text-[#262523] leading-[1.68]">
                {highlightNumbers(item.definition)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

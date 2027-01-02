import React from "react";
import { ReportSubmoduleHeader } from "../../ReportSections";

/* -------------------------------------------------------------------------- */
/*  3.3 系统派单                                                               */
/* -------------------------------------------------------------------------- */

export const AgentDispatchExhibit: React.FC = () => {
  return (
    <div className="space-y-7 tabular-nums">
      {/* 一、机制示意图 */}
      <div className="space-y-2.5">
        <ReportSubmoduleHeader
          title="代理派单与改派机制"
        />

        <div className="hidden md:block border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] py-5">
          <svg
            viewBox="0 0 960 202"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="代理系统派单机制图：佣金单进入后先执行同代理不连审规则屏蔽上期经办人，再从合格在岗池随机派单；若发生异常改派，必须经授权管理角色提交并强制记录原/新审核人、修改人、时间及原因。"
          >
            {/* 主路径：入单 */}
            <rect x="4" y="28" width="152" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
            <text x="80" y="55" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              代理佣金单入口
            </text>
            <text x="80" y="77" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              AG_xxx 待审订单
            </text>

            {/* 箭头 1 */}
            <line x1="156" y1="62" x2="196" y2="62" stroke="#141413" strokeWidth="1" />
            <polygon points="193,58.5 201,62 193,65.5" fill="#141413" />

            {/* 节点 1：连审隔离 */}
            <rect x="201" y="16" width="214" height="92" fill="#f5f3ef" stroke="#141413" strokeWidth="1" />
            <text x="308" y="39" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              01 · 连审隔离
            </text>
            <text x="308" y="61" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              自动屏蔽上期经办人
            </text>
            {/* 迷你示意：跳过甲 */}
            <rect x="225" y="73" width="54" height="22" fill="#fcfcfb" stroke="#66635e" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="229" y1="92" x2="275" y2="76" stroke="#66635e" strokeWidth="1" />
            <text x="252" y="88" textAnchor="middle" fill="#66635e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              甲 跳过
            </text>
            <text x="296" y="88" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              保留 → 乙 / 丙 / 丁
            </text>

            {/* 箭头 2 */}
            <line x1="415" y1="62" x2="455" y2="62" stroke="#1a365d" strokeWidth="1.2" />
            <polygon points="452,58.5 460,62 452,65.5" fill="#1a365d" />

            {/* 节点 2：合格池随机派单 */}
            <rect x="460" y="16" width="236" height="92" fill="#f6f8fb" stroke="#1a365d" strokeWidth="1" />
            <text x="578" y="39" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              02 · 随机派单
            </text>
            <text x="578" y="61" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              合格在岗池随机抽取
            </text>
            {/* 三个候选节点 */}
            <rect x="484" y="73" width="52" height="22" fill="#fcfcfb" stroke="#66635e" strokeWidth="1" />
            <text x="510" y="88" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              专岗乙
            </text>
            <rect x="552" y="73" width="52" height="22" fill="#1a365d" stroke="#1a365d" strokeWidth="1" />
            <text x="578" y="88" textAnchor="middle" fill="#fcfcfb" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              专岗丙
            </text>
            <rect x="620" y="73" width="52" height="22" fill="#fcfcfb" stroke="#66635e" strokeWidth="1" />
            <text x="646" y="88" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              专岗丁
            </text>

            {/* 箭头 3 */}
            <line x1="696" y1="62" x2="738" y2="62" stroke="#1a365d" strokeWidth="1.2" />
            <polygon points="735,58.5 743,62 735,65.5" fill="#1a365d" />

            {/* 节点 4：派单落账 */}
            <rect x="743" y="28" width="213" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
            <text x="849.5" y="55" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              进入 03 人工初审队列
            </text>
            <text x="849.5" y="77" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              初始派单轨迹自动记录
            </text>

            {/* 下方异常改派支路 */}
            <path d="M 849.5 96 V 158 H 768" fill="none" stroke="#52504c" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="771,154.5 763,158 771,161.5" fill="#52504c" />
            <text x="849.5" y="130" textAnchor="end" dx="-10" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              需改派
            </text>

            {/* 03 修改留痕长条 */}
            <rect x="201" y="130" width="562" height="56" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
            <text x="223" y="154" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              03 · 修改留痕与权限校验
            </text>
            <text x="223" y="174" fill="#262523" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              仅限授权管理角色改派 · 强制填写原因 · 同步留痕：原审核人 / 新审核人 / 修改人 / 时间
            </text>
            <line x1="201" y1="158" x2="80" y2="158" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 3" />
            <text x="140" y="150" textAnchor="middle" fill="#66635e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              全程可追溯
            </text>
            <path d="M 80 158 V 102" fill="none" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="76.5,104 80,96 83.5,104" fill="#66635e" />
          </svg>
        </div>

        {/* 移动端简洁步骤 */}
        <div className="md:hidden border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] divide-y divide-[#e5e1d8] text-[15px]">
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#141413]">01 连审隔离</span>
            <span className="text-[#52504c] text-right">屏蔽上期经办人</span>
          </div>
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#1a365d]">02 随机派单</span>
            <span className="text-[#52504c] text-right">合格在岗池内随机抽取</span>
          </div>
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#141413]">03 改派留痕</span>
            <span className="text-[#52504c] text-right">授权管理角色操作并记原因</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  3.4 人工初审                                                               */
/* -------------------------------------------------------------------------- */

export const AgentManualAuditExhibit: React.FC = () => {
  return (
    <div className="space-y-7 tabular-nums">
      {/* 一、作业链路前后对照示意 */}
      <div className="space-y-2.5">
        <ReportSubmoduleHeader
          title="人工初审工作台流转对照"
        />

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] divide-y divide-[#e5e1d8]">
          {/* 改造前 */}
          <div className="py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-[136px_minmax(0,1fr)] gap-4 lg:gap-6 items-center">
            <div>
              <div className="text-[15px] font-semibold text-[#52504c]">改造前</div>
              <div className="text-[14px] text-[#66635e] mt-0.5">线下拼接 · 导表</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-2 sm:gap-2.5 items-center">
              {[
                { title: "线上审单页", sub: "数据展示不全" },
                { title: "Excel 补数", sub: "导出原始数据" },
                { title: "线下风控表", sub: "逐笔手工抄录" },
                { title: "月底汇总", sub: "耗时长 · 难回查" },
              ].map((node, i, arr) => (
                <React.Fragment key={node.title}>
                  <div className="border border-dashed border-[#66635e] bg-[#f5f3ef] px-3 py-3 text-center sm:text-left">
                    <div className="text-[15px] font-semibold text-[#52504c]">{node.title}</div>
                    <div className="text-[14px] text-[#66635e] mt-0.5 leading-[1.45]">{node.sub}</div>
                  </div>
                  {i < arr.length - 1 && (
                    <span className="hidden sm:inline text-[#66635e] text-[14px] text-center" aria-hidden="true">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* 改造后 */}
          <div className="py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-[136px_minmax(0,1fr)] gap-4 lg:gap-6 items-center">
            <div>
              <div className="text-[15px] font-semibold text-[#1a365d]">改造后</div>
              <div className="text-[14px] text-[#52504c] mt-0.5">线上完成 · 直查</div>
            </div>
            <div className="border border-[#1a365d] bg-[#f6f8fb] px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <div className="text-[15px] font-bold text-[#1a365d]">线上统一审单工作台</div>
                <div className="text-[14px] text-[#262523] mt-0.5 leading-[1.55]">
                  01 下级风控明细直录展示 · 02 核验原始数据同屏直查
                </div>
              </div>
              <span className="text-[14px] font-semibold text-[#1a365d] whitespace-nowrap">
                免导表补数 · 免月底汇总
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  3.5 人工复审                                                               */
/* -------------------------------------------------------------------------- */

export const AgentWarningGateExhibit: React.FC = () => {
  return (
    <div className="space-y-7 tabular-nums">
      {/* 一、双轨比对与复审机制图 */}
      <div className="space-y-2.5">
        <ReportSubmoduleHeader
          title="高危却放行触发复审"
        />

        <div className="hidden md:block border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] py-5">
          <svg
            viewBox="0 0 1120 202"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="人工复审机制图：03 人工初审结果与 01 系统审核判定并行输入后逐单比对；待 01 系统审核达标后即可启动，对判定高危却人工放行的订单自动转入人工复审队列，确认违规后移交稽查组核实处置，结论一致的正常归档，偏差样本由底部回流至 01 云盾审核校准规则。"
          >
            {/* 输入一：人工侧（置顶，避免底部反馈虚线穿框交叉） */}
            <rect x="4" y="16" width="224" height="58" fill="#f5f3ef" stroke="#141413" strokeWidth="1" />
            <text x="116" y="39" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              输入一 · 人工侧
            </text>
            <text x="116" y="60" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              03 人工审核结果
            </text>

            {/* 输入二：系统侧（置底，直接承接底部反馈校准线） */}
            <rect x="4" y="96" width="224" height="58" fill="#f6f8fb" stroke="#1a365d" strokeWidth="1" />
            <text x="116" y="119" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              输入二 · 系统侧
            </text>
            <text x="116" y="140" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              01 云盾审核结果
            </text>

            {/* 汇入连线 */}
            <path d="M 228 45 H 274 V 85" fill="none" stroke="#141413" strokeWidth="1" />
            <path d="M 228 125 H 274 V 85" fill="none" stroke="#1a365d" strokeWidth="1" />
            <line x1="274" y1="85" x2="315" y2="85" stroke="#141413" strokeWidth="1" />
            <polygon points="312,81.5 320,85 312,88.5" fill="#141413" />

            {/* 逐单比对节点 */}
            <rect x="320" y="49" width="204" height="72" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
            <text x="422" y="79" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              逐单偏差比对
            </text>
            <text x="422" y="102" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              识别「系统判高危后人工却放行」
            </text>

            {/* 出口 1：触发人工复审（待 01 系统审核达标后启动） -> 稽查组 */}
            <path d="M 524 85 H 576 V 47 H 627" fill="none" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="624,43.5 632,47 624,50.5" fill="#1a365d" />
            <text x="602" y="38" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              异常审核
            </text>
            <rect x="632" y="16" width="256" height="62" fill="#f6f8fb" stroke="#1a365d" strokeWidth="1" strokeDasharray="5 3" />
            <text x="760" y="42" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              标记异常 → 人工复审队列
            </text>
            <text x="760" y="63" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              01 系统审核达标后即可启动
            </text>

            {/* 人工复审队列 -> 稽查组 */}
            <line x1="888" y1="47" x2="951" y2="47" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="948,43.5 956,47 948,50.5" fill="#1a365d" />
            <text x="922" y="38" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              确认违规
            </text>
            <rect x="956" y="16" width="160" height="62" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
            <text x="1036" y="42" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              稽查组
            </text>
            <text x="1036" y="63" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              核实 · 罚 / 除
            </text>

            {/* 出口 2：一致结案 */}
            <path d="M 524 85 H 576 V 123 H 627" fill="none" stroke="#66635e" strokeWidth="1" />
            <polygon points="624,119.5 632,123 624,126.5" fill="#66635e" />
            <text x="602" y="139" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              判定一致
            </text>
            <rect x="632" y="92" width="256" height="62" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
            <text x="760" y="118" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              结论一致 → 正常审核通过
            </text>
            <text x="760" y="139" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              机审人审结论一致，常规归档
            </text>

            {/* 底部反馈闭环：直连下方 01 云盾审核结果底边，零交叉 */}
            <path d="M 422 121 V 182 H 116 V 160" fill="none" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 3" />
            <polygon points="112.5,162 116,154 119.5,162" fill="#66635e" />
            <text x="269" y="175" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
              偏差样本持续回流，校准 01 系统审核特征权重与阈值
            </text>
          </svg>
        </div>

        {/* 移动端简洁步骤 */}
        <div className="md:hidden border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] divide-y divide-[#e5e1d8] text-[15px]">
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#141413]">01 双轨输入</span>
            <span className="text-[#52504c] text-right">03 人审结果与 01 机审判定并行接入</span>
          </div>
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#141413]">02 逐单比对</span>
            <span className="text-[#52504c] text-right">识别「判高危却放行」偏差单</span>
          </div>
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#1a365d]">03 分流处置</span>
            <span className="text-[#52504c] text-right">高危放行转人工复审，确认违规移交稽查组；一致则归档</span>
          </div>
          <div className="py-3 flex justify-between gap-3">
            <span className="font-bold text-[#52504c]">04 样本回流</span>
            <span className="text-[#52504c] text-right">校准 01 系统审核权重与阈值</span>
          </div>
        </div>
      </div>
    </div>
  );
};

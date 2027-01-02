import React from "react";
import { ReportSubsectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { AuditOverviewSportsInterception } from "./AuditOverviewSportsInterception";
import { SPECIAL_PROJECT_NODES } from "./utils";

export const SportsTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack print:min-h-0">
      <ReportSubsectionHeader
        title="2.6.1 体育专项"
        rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={0} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "过去[[缺少体育专项策略]]；懂体育人员少且订单混派，还需跨站点、场馆与三方后台核对赔率，易误判漏拦。",
          points: [],
        }}
        strategies={{
          summary: "建立「01 预警上标 → 02 C 端策略 → 03 B 端策略 → 04 体育专审 → 05 分级处置 → 06 操盘复盘」流程。",
          pointsLayout: "rows",
          points: [
            {
              code: "01",
              label: "流程完善",
              text: "打通「01 预警上标 → 06 操盘复盘」流程，涵盖预警、核验、分级处置。",
            },
            {
              code: "02",
              label: "场景覆盖",
              text: "覆盖[[打水、协议、出货对打]]等体育主流套利场景。",
            },
            {
              code: "03",
              label: "数据时效",
              text: "C+B 联动运行，[[秒级赔率差扫描]]与危险球实时捕获。",
            },
            {
              code: "04",
              label: "数据维度",
              text: "接入[[百家赔数据源]]，补齐体育风控核心比对依据，支撑赔率差与异常套利识别。",
            },
            {
              code: "05",
              label: "体育专审",
              text: "进行全员体育专业培训，选拔合格人员进入[[体育小组专审]]（一审 28 / 二审 12 人），提升体育单研判准确度。",
            },
          ],
        }}
        outcomes={{
          summary: "[[体育六步专审闭环已落地运转]]（一审 28 / 二审 12 人专岗承接）：接入百家赔并跑通 C+B 秒级校验，有效识别打水、协议、出货对打及危险球，综合体育拦截率于 Q4 稳控在 [[6.32%]]。",
          points: [],
        }}
      />

      {/* 流程图画幅 */}
      <div className="space-y-3">
        <div className="space-y-1 shrink-0">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <span className="report-exhibit-title">
              体育审核六步专审闭环已落地运转（一审 28 / 二审 12 人专岗承接），C+B 秒级联动、持续操盘复盘
            </span>
            <span className="text-[14px] font-medium text-[#66635e] tabular-nums">
              01 预警上标 → 06 操盘复盘
            </span>
          </div>
        </div>

        <div className="w-full flex-1 flex flex-col justify-between min-h-0 bg-transparent border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] py-4 lg:py-5">
        {/* 桌面端：1360x426 零交叉体育流程图（06 操盘复盘独立置于主流程下方） */}
        <div className="hidden lg:block overflow-x-auto overscroll-x-contain min-h-0">
          <div className="min-w-[1120px] w-full">
            <svg
              viewBox="0 0 1360 426"
              className="w-full h-auto select-none block"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="体育 C+B 审核流程图：01 预警上标前置打标，提款后进入 02 C 端本地策略与 03 B 端风控策略联合校验，经综合判断与派单策略分流（非体育交由常规风控组按常规审结，体育单优先分派至 04 体育专审组），输出通过或拒绝（降额、降水、删单、扣款、禁用）；终局样本虚线回溯至底部 06 操盘复盘节点，定期复查误漏单并持续虚线迭代 01–03 策略"
            >
            {/* ==================== 第一步：01 预警上标 (x=24..148, cy=188) ==================== */}
            <g>
              <rect x="24" y="142" width="124" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="86" y="174" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                01
              </text>
              <text x="86" y="198" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                预警上标
              </text>
              <text x="86" y="219" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                赛前预警 · 提款打标
              </text>
            </g>

            {/* 01 -> 02 */}
            <line x1="148" y1="188" x2="174" y2="188" stroke="#52504c" strokeWidth="1" />
            <polygon points="173.5,185 180,188 173.5,191" fill="#52504c" />

            {/* ==================== 第二步：02 C 端本地策略 (x=180..338, cy=188) ==================== */}
            <g>
              <rect x="180" y="142" width="158" height="92" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="259" y="172" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                02 C 端本地策略
              </text>
              <text x="259" y="196" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                13 条规则 · 同局关联
              </text>
              <text x="259" y="218" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                跨站对冲与关联集注
              </text>
            </g>

            {/* C+B 联动：02 -> 03 */}
            <line x1="338" y1="188" x2="368" y2="188" stroke="#1a365d" strokeWidth="1" />
            <polygon points="367.5,185 374,188 367.5,191" fill="#1a365d" />
            <text x="356" y="177" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              API
            </text>

            {/* ==================== 第三步：03 B 端 API 直连策略 (x=374..542, cy=188) ==================== */}
            <g>
              <rect x="374" y="142" width="168" height="92" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="458" y="172" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                03 B 端风控策略
              </text>
              <text x="458" y="196" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                百家赔 · 卡危险球
              </text>
              <text x="458" y="218" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                3–5s 赔率差 · 延迟窗口
              </text>
            </g>

            {/* 03 -> 综合判断 */}
            <line x1="542" y1="188" x2="566" y2="188" stroke="#52504c" strokeWidth="1" />
            <polygon points="565.5,185 572,188 565.5,191" fill="#52504c" />

            {/* ==================== 网关 1：综合判断 (cx=630, cy=188, x=572..688) ==================== */}
            <g>
              <polygon
                points="630,142 688,188 630,234 572,188"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="630" y="185" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                综合判断
              </text>
              <text x="630" y="203" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                C+B 融合
              </text>
            </g>

            {/* 综合判断(未触发) -> 通过 (上轨 y=56) */}
            <path d="M 630 142 V 56 H 1044" fill="none" stroke="#1a365d" strokeWidth="1" />
            <polygon points="1043.5,53 1050,56 1043.5,59" fill="#1a365d" />
            <rect x="644" y="44" width="112" height="22" fill="#fcfcfb" />
            <text x="650" y="60" textAnchor="start" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              低风险直放
            </text>

            {/* 综合判断(给人核查) -> 派单策略 */}
            <line x1="688" y1="188" x2="722" y2="188" stroke="#1a365d" strokeWidth="1" />
            <polygon points="721.5,185 728,188 721.5,191" fill="#1a365d" />
            <text x="706" y="177" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              核查
            </text>

            {/* ==================== 网关 2：派单策略 (cx=782, cy=188, x=728..836) ==================== */}
            <g>
              <polygon
                points="782,146 836,188 782,230 728,188"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="782" y="193" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                派单策略
              </text>
            </g>

            {/* 派单策略(非体育单) -> 常规风控组 (下支路) */}
            <line x1="782" y1="230" x2="782" y2="270" stroke="#52504c" strokeWidth="1" />
            <polygon points="779.5,269.5 784.5,269.5 782,275" fill="#52504c" />
            <text x="790" y="257" textAnchor="start" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              非体育分流
            </text>
            <g>
              <rect x="720" y="275" width="124" height="50" fill="#fcfcfb" stroke="#c7c4bc" strokeWidth="1" />
              <text x="782" y="297" textAnchor="middle" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                常规风控组
              </text>
              <text x="782" y="315" textAnchor="middle" fill="#66635e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                按常规审
              </text>
            </g>

            {/* 派单策略(优先给体育组) -> 04 体育专审组 */}
            <line x1="836" y1="188" x2="872" y2="188" stroke="#1a365d" strokeWidth="1" />
            <polygon points="871.5,185 878,188 871.5,191" fill="#1a365d" />
            <text x="857" y="177" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              优先
            </text>

            {/* ==================== 第四步：04 体育专审组 (x=878..1014, cy=188) ==================== */}
            <g>
              <rect x="878" y="142" width="136" height="92" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="946" y="170" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                04 体育专审
              </text>
              <circle cx="904" cy="190" r="5.5" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <path d="M 896 204 C 896 198, 912 198, 912 204" fill="none" stroke="#141413" strokeWidth="1" strokeLinecap="round" />
              <text x="958" y="197" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                体育专审组
              </text>
              <text x="946" y="219" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                一审 28 / 二审 12
              </text>
            </g>

            {/* 04 审定通过 -> 通过 (上轨 y=84) */}
            <path d="M 946 142 V 84 H 1044" fill="none" stroke="#52504c" strokeWidth="1" />
            <polygon points="1043.5,81 1050,84 1043.5,87" fill="#52504c" />
            <text x="956" y="104" textAnchor="start" fill="#262523" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              审定通过
            </text>

            {/* 04 认定套利 -> 拒绝 (下轨 y=276) */}
            <path d="M 946 234 V 276 H 1044" fill="none" stroke="#141413" strokeWidth="1" />
            <polygon points="1043.5,273 1050,276 1043.5,279" fill="#141413" />
            <text x="956" y="266" textAnchor="start" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              认定套利
            </text>

            {/* ==================== 终局节点：通过 & 拒绝 (x=1052..1336，与下方 06 右缘对齐) ==================== */}
            <g>
              <rect x="1052" y="42" width="284" height="62" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="1194" y="69" textAnchor="middle" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>
              <text x="1194" y="90" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                正常放行
              </text>
            </g>

            <g>
              <rect x="1052" y="254" width="284" height="66" fill="#fcfcfb" stroke="#141413" strokeWidth="1.75" />
              <text x="1194" y="282" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                拒绝
              </text>
              <text x="1194" y="304" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                降额 · 降水 · 删单 · 扣款 · 禁用
              </text>
            </g>

            {/* ==================== 第六步：06 操盘复盘闭环节点（与 2.1/3.1 统一虚线回溯及写回箭头） ==================== */}
            {/* 下行虚线：终局样本回溯进入 06 复盘 */}
            <line x1="1194" y1="320" x2="1194" y2="346" stroke="#66635e" strokeWidth="1.15" strokeDasharray="3.5 2.5" />
            <polygon points="1191.2,345.5 1196.8,345.5 1194,351.5" fill="#66635e" />
            <text x="1204" y="340" textAnchor="start" fill="#66635e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              样本回溯
            </text>

            {/* 上行闭环虚线：06 写回 01–03 预警及 C/B 端策略 */}
            <line x1="86" y1="352" x2="86" y2="240" stroke="#1a365d" strokeWidth="1.15" strokeDasharray="4 3" />
            <polygon points="83,240.5 89,240.5 86,234.5" fill="#1a365d" />
            <line x1="259" y1="352" x2="259" y2="240" stroke="#1a365d" strokeWidth="1.15" strokeDasharray="4 3" />
            <polygon points="256,240.5 262,240.5 259,234.5" fill="#1a365d" />
            <line x1="458" y1="352" x2="458" y2="240" stroke="#1a365d" strokeWidth="1.15" strokeDasharray="4 3" />
            <polygon points="455,240.5 461,240.5 458,234.5" fill="#1a365d" />
            <text x="272" y="340" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              迭代
            </text>

            <g>
              <rect x="24" y="352" width="1312" height="62" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="46" y="388" textAnchor="start" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                06 操盘复盘
              </text>
              <text x="156" y="388" textAnchor="start" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                早盘/滚球抽水 8/10 对接 · 定期复查误拦与漏拦体育单
              </text>
              <text x="556" y="388" textAnchor="start" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                → 核验百家赔差与危险球延迟窗口
              </text>
              <text x="828" y="388" textAnchor="start" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                → 迭代 01–03 预警及 C/B 端策略
              </text>
            </g>
            </svg>
          </div>
        </div>

        {/* 移动端 / 平板端：01–06 体育 C+B 纵向细线流程清单 */}
        <div className="lg:hidden divide-y divide-[#ebe8e1]">
          <div className="py-3.5">
            <div className="text-[14px] font-semibold text-[#1a365d] tabular-nums">01 预警上标</div>
            <div className="text-[16px] font-bold text-[#141413] mt-1">赛前 5/3/1h 盘口预警 · 提款前自动打标</div>
          </div>

          <div className="py-3.5">
            <div className="text-[14px] font-semibold text-[#1a365d] tabular-nums">02 C 端本地策略</div>
            <div className="text-[16px] font-bold text-[#141413] mt-1">13 条体育规则 · 跨站同局关联排查</div>
          </div>

          <div className="py-3.5">
            <div className="text-[14px] font-semibold text-[#1a365d] tabular-nums">03 B 端风控策略</div>
            <div className="text-[16px] font-bold text-[#141413] mt-1">B 端直连 + 百家赔（3–5s）· 卡危险球延迟匹配</div>
          </div>

          <div className="py-3.5 space-y-2">
            <div className="text-[14px] font-semibold text-[#1a365d] tabular-nums">综合判断 → 派单策略 → 04 体育专审</div>
            <div className="grid grid-cols-2 gap-3 text-[15px]">
              <div>
                <span className="text-[#52504c]">未触发</span>
                <div className="font-bold text-[#1a365d] mt-0.5">→ 低风险体验直放</div>
              </div>
              <div>
                <span className="text-[#52504c]">转人工核查</span>
                <div className="font-bold text-[#141413] mt-0.5">→ 优先体育专审组（一审 28 / 二审 12 人）</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-x-8 divide-[#ebe8e1] text-[15px]">
            <div className="py-3.5 space-y-1">
              <div className="font-bold text-[#1a365d]">05 分级处置</div>
              <div className="text-[#141413] font-semibold">通过：正常放行</div>
              <div className="text-[#52504c]">拒绝：降额、降水、删单、扣款、禁用</div>
            </div>
            <div className="py-3.5 space-y-1">
              <div className="font-bold text-[#141413]">06 操盘复盘</div>
              <div className="text-[#262523]">早盘/滚球抽水 8/10 · 定期复查误拦与漏拦</div>
              <div className="text-[#1a365d] font-semibold">迭代 01–03 规则</div>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* 阶段成果数据结果：体育拦截分析 */}
      <AuditOverviewSportsInterception />
    </div>
  );
};

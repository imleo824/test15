import React from "react";
import { ReportSectionHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers, SummaryBox } from "./utils";

const coreProcessRows = [
  {
    id: "01",
    stage: "上标",
    before: "提款触发额度才排查，无跨站比对，群内手工报备上下标",
    now: "提款前自动前置打标并跨站标出同伙，全部迁入后台工单审批留痕",
  },
  {
    id: "02",
    stage: "审核",
    before: "粗放额度一律转人、无评分，人工跨三方后台逐笔查单",
    now: "50+ 策略 / 100+ 特征算分并直连场馆，低风险秒放、超线或高危组合转审（10 分钟内完结）",
  },
  {
    id: "03",
    stage: "派单",
    before: "机械轮询平均分单，外包混审且高低危权限无隔离",
    now: "清退外包（0 人 0 订单）并隔离权限，按金额、风险、专长与负载四维动态随机派审",
  },
  {
    id: "04",
    stage: "复审",
    before: "靠群内喊单复审或经验抽查，审核意见难追溯",
    now: "命中高危或落入抽检池自动转 04 复审，100% 迁入后台工单留痕核验",
  },
  {
    id: "05",
    stage: "违规",
    before: "出款完成即脱离监测，群内口头报单且罚则缺少留档",
    now: "放行后持续经违规策略扫描预警，分级下发警告记档及后台接口自动扣款追责",
  },
  {
    id: "06",
    stage: "复盘",
    before: "单次静态配置规则，漏放与误伤发现滞后、缺少闭环迭代",
    now: "每周 500+ 实盘样本回溯归因，动态校准阈值与权重并同步更新 01–05 策略",
  },
];

const confidentialityNotes = [
  {
    id: "01",
    title: "最小知晓与定期归档",
    desc: "规则、参数与权重执行[[“最小知晓范围”]]，禁止扩散并定期离线归档。",
  },
  {
    id: "02",
    title: "多环节分段受控",
    desc: "拆分为特征提取、规则校验、风险评分、动态路由四段受控，[[单环节不见全局]]。",
  },
  {
    id: "03",
    title: "上百特征每周调参",
    desc: "覆盖 100+ 特征与核心参数，结合实盘样本[[每周动态校准]]，防止规则固化。",
  },
  {
    id: "04",
    title: "定期复查与更新",
    desc: "针对新套利手法演进，通过[[样本回溯与命中率周检]]及时更新规则。",
  },
];

export const CloudShieldTopLevelFramework: React.FC = () => {
  return (
    <div className="report-module-stack lg:min-h-[calc(100vh-84px)] lg:gap-3.5 flex flex-col justify-between">
      <div className="flex flex-col gap-3 shrink-0">
        <ReportSectionHeader
          title="4.1 云盾体系：审核流程"
          rightContent={<span className="tabular-nums">9 月试运行 · 11 月全量上线</span>}
        />

        <SummaryBox
          lead="[[结论：用「前置自动打标 ➔ 算分秒放 ➔ 动态随机派审 ➔ 后台复审与周度回溯」取代群内手工报备与外包混审]]；低风险单秒级直出，人工集中复核 35% 风险单，每周抽样 500+ 笔回写规则闭环。"
        />

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr>
                <th className="w-[14%] py-1.5!">核心流程</th>
                <th className="w-[34%] py-1.5!">原来做法</th>
                <th className="w-[52%] py-1.5!">现在机制</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-[13px]">
              {coreProcessRows.map((row) => (
                <tr key={row.id}>
                  <td className="align-top py-1.5! font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#1b3b82] font-semibold text-xs mr-1.5">
                      {row.id}
                    </span>
                    {row.stage}
                  </td>
                  <td className="text-[#57534e] align-top py-1.5! leading-snug">
                    {row.before}
                  </td>
                  <td className="text-[#141413] align-top py-1.5! leading-snug">
                    {highlightNumbers(row.now)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 流程图画幅 + 底部规则保密防护备注：整体适配投屏单屏视野 */}
      <div className="w-full flex-1 flex flex-col justify-between min-h-0 bg-[#f3f1ec]/55 border-y border-[#e5e2da] px-4 py-3 sm:px-5 lg:px-6 lg:py-3.5 gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#e5e2da] shrink-0">
          <span className="text-sm font-bold text-[#141413] tracking-tight">
            云盾全链路审核闭环流程图（01 上标 ➔ 06 复盘）
          </span>
          <div className="hidden lg:flex items-center gap-5 text-xs text-[#57534e] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-[1.5px] bg-[#57534e] inline-block" />
              <span>业务主流程</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1b3b82]">
              <span className="w-3 h-3 border-[1.5px] border-[#1b3b82] bg-[#faf9f6] rotate-45 inline-block scale-75" />
              <span>策略判定网关</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1b3b82]">
              <span className="w-4 border-t-[1.5px] border-dashed border-[#1b3b82] inline-block" />
              <span>违规扫描 / 复盘回写</span>
            </span>
          </div>
        </div>

        {/* 桌面端：1360x432 零交叉全链路闭环流程图 */}
        <div className="hidden lg:flex flex-1 items-center justify-center min-h-0">
          <svg
            viewBox="0 0 1360 432"
            className="w-full h-full select-none block"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="云盾全链路审核闭环流程图：01上标前置打标，02审核风险算分（未超线低风险秒放，转人工至03派单与初审），初审通过经复审策略判定（无需复审通过，转复审至04复审），通过或拒绝后衔接05违规策略扫描、预警、警告记档与接口扣款，最后由06复盘每周500+样本回溯并校准01至05策略"
          >
            {/* 背景微导区：上轨（通过与违规预警）、中轨（审核主干）、下轨（06复盘闭环） */}
            <rect x="18" y="22" width="1324" height="94" fill="#faf9f6" fillOpacity="0.65" />
            <rect x="18" y="352" width="1324" height="66" fill="#faf9f6" />
            <line x1="18" y1="352" x2="1342" y2="352" stroke="#1b3b82" strokeWidth="1.6" />

            {/* ==================== 第一步：01 上标 (x=24..152, cy=194) ==================== */}
            <g>
              <rect x="24" y="148" width="128" height="92" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
              <line x1="24" y1="148" x2="152" y2="148" stroke="#1b3b82" strokeWidth="2.5" />
              <text x="88" y="182" textAnchor="middle" fill="#1b3b82" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                01
              </text>
              <text x="88" y="205" textAnchor="middle" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                前置上标
              </text>
              <text x="88" y="226" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                提款前打标 · 跨站标出
              </text>
            </g>

            {/* 01 -> 02 */}
            <line x1="152" y1="194" x2="178" y2="194" stroke="#57534e" strokeWidth="1.2" />
            <polygon points="177.5,191 184,194 177.5,197" fill="#57534e" />

            {/* ==================== 第二步：02 审核（算分与直连网关, x=184..356, cy=194） ==================== */}
            <g>
              <rect x="184" y="148" width="172" height="92" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.5" />
              <line x1="184" y1="148" x2="356" y2="148" stroke="#1b3b82" strokeWidth="3" />
              <text x="270" y="178" textAnchor="middle" fill="#1b3b82" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                02 审核 · 风险算分
              </text>
              <text x="270" y="202" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                50+ 策略 / 场馆直连
              </text>
              <text x="270" y="224" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                分值累加 + 高危组合判定
              </text>
            </g>

            {/* 02 审核(未超线) -> 通过 (上轨 y=50) */}
            <path d="M 270 148 V 50 H 958" fill="none" stroke="#1b3b82" strokeWidth="1.3" />
            <polygon points="957.5,47 964,50 957.5,53" fill="#1b3b82" />
            <rect x="284" y="38" width="188" height="22" fill="#faf9f6" />
            <text x="290" y="54" textAnchor="start" fill="#1b3b82" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              未超线（低风险秒级自动放行）
            </text>

            {/* 02 审核(转人工) -> 03 派单 */}
            <line x1="356" y1="194" x2="394" y2="194" stroke="#57534e" strokeWidth="1.2" />
            <polygon points="393.5,191 400,194 393.5,197" fill="#57534e" />
            <text x="378" y="182" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              转人
            </text>

            {/* ==================== 第三步：03 派单 + 初审 (x=400..556, cy=194) ==================== */}
            <g>
              <rect x="400" y="148" width="156" height="92" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
              <line x1="400" y1="148" x2="556" y2="148" stroke="#1b3b82" strokeWidth="2.5" />
              <text x="478" y="176" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 派单 ➔ 初审
              </text>
              {/* 极简人像图标 */}
              <circle cx="432" cy="196" r="6" fill="#f3f1ec" stroke="#141413" strokeWidth="1.3" />
              <path d="M 423 211 C 423 205, 441 205, 441 211" fill="none" stroke="#141413" strokeWidth="1.3" strokeLinecap="round" />
              <text x="492" y="203" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                四维动态派审
              </text>
              <text x="478" y="226" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                随机隔离 · 10 分钟内核验
              </text>
            </g>

            {/* 03 初审拒绝 -> 拒绝 (下轨 y=310) */}
            <path d="M 478 240 V 310 H 958" fill="none" stroke="#141413" strokeWidth="1.35" />
            <polygon points="957.5,307 964,310 957.5,313" fill="#141413" />
            <text x="492" y="300" textAnchor="start" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              初审拒绝
            </text>

            {/* 03 初审通过 -> 复审策略 */}
            <line x1="556" y1="194" x2="592" y2="194" stroke="#57534e" strokeWidth="1.2" />
            <polygon points="591.5,191 598,194 591.5,197" fill="#57534e" />
            <text x="577" y="182" textAnchor="middle" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              通过
            </text>

            {/* ==================== 网关：复审策略 (cx=660, cy=194, x=598..722) ==================== */}
            <g>
              <polygon
                points="660,150 722,194 660,238 598,194"
                fill="#faf9f6"
                stroke="#1b3b82"
                strokeWidth="1.5"
              />
              <text x="660" y="199" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审策略
              </text>
            </g>

            {/* 复审策略(无需复审) -> 通过 (上轨 y=70) */}
            <path d="M 660 150 V 70 H 958" fill="none" stroke="#57534e" strokeWidth="1.2" />
            <polygon points="957.5,67 964,70 957.5,73" fill="#57534e" />
            <text x="672" y="88" textAnchor="start" fill="#292524" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              无需复审
            </text>

            {/* 复审策略(转复审) -> 04 复审 */}
            <line x1="722" y1="194" x2="760" y2="194" stroke="#57534e" strokeWidth="1.2" />
            <polygon points="759.5,191 766,194 759.5,197" fill="#57534e" />
            <text x="744" y="182" textAnchor="middle" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              转复审
            </text>

            {/* ==================== 第四步：04 复审 (x=766..908, cy=194) ==================== */}
            <g>
              <rect x="766" y="148" width="142" height="92" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
              <line x1="766" y1="148" x2="908" y2="148" stroke="#1b3b82" strokeWidth="2.5" />
              <text x="837" y="176" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                04 复审
              </text>
              <circle cx="792" cy="196" r="6" fill="#f3f1ec" stroke="#141413" strokeWidth="1.3" />
              <path d="M 783 211 C 783 205, 801 205, 801 211" fill="none" stroke="#141413" strokeWidth="1.3" strokeLinecap="round" />
              <text x="849" y="203" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                二次核验
              </text>
              <text x="837" y="226" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                100% 后台工单留痕
              </text>
            </g>

            {/* 04 复审通过 -> 通过 (y=90) */}
            <path d="M 837 148 V 90 H 958" fill="none" stroke="#57534e" strokeWidth="1.2" />
            <polygon points="957.5,87 964,90 957.5,93" fill="#57534e" />
            <text x="849" y="110" textAnchor="start" fill="#292524" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              复审通过
            </text>

            {/* 04 复审拒绝 -> 拒绝 (y=286) */}
            <path d="M 837 240 V 286 H 958" fill="none" stroke="#141413" strokeWidth="1.35" />
            <polygon points="957.5,283 964,286 957.5,289" fill="#141413" />
            <text x="849" y="276" textAnchor="start" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              复审拒绝
            </text>

            {/* ==================== 终局节点：通过 & 拒绝 (x=966..1058) ==================== */}
            <g>
              <rect x="966" y="38" width="92" height="64" fill="#faf9f6" stroke="#141413" strokeWidth="1.5" />
              <text x="1012" y="66" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>
              <text x="1012" y="88" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                出款放行
              </text>
            </g>

            <g>
              <rect x="966" y="266" width="92" height="64" fill="#141413" />
              <text x="1012" y="294" textAnchor="middle" fill="#faf9f6" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                拒绝
              </text>
              <text x="1012" y="316" textAnchor="middle" fill="#cfcbc2" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                拦截出款
              </text>
            </g>

            {/* ==================== 第五步：05 违规监测与分级追责 (x=1080..1336) ==================== */}
            {/* 通过 -> 05 违规策略 */}
            <line x1="1058" y1="62" x2="1098" y2="62" stroke="#1b3b82" strokeWidth="1.3" strokeDasharray="4 3" />
            <polygon points="1097.5,59 1104,62 1097.5,65" fill="#1b3b82" />

            {/* 05 违规策略钻石 (cx=1158, cy=62) */}
            <g>
              <polygon
                points="1158,28 1212,62 1158,96 1104,62"
                fill="#faf9f6"
                stroke="#1b3b82"
                strokeWidth="1.5"
              />
              <text x="1158" y="58" textAnchor="middle" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                05
              </text>
              <text x="1158" y="74" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                违规策略
              </text>
            </g>

            {/* 违规策略 -> 违规预警 */}
            <line x1="1212" y1="62" x2="1238" y2="62" stroke="#1b3b82" strokeWidth="1.3" strokeDasharray="4 3" />
            <polygon points="1237.5,59 1244,62 1237.5,65" fill="#1b3b82" />
            <text x="1228" y="50" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              命中
            </text>

            {/* 违规预警 (x=1244..1336, y=34..92) */}
            <g>
              <rect x="1244" y="34" width="92" height="58" fill="#f3f1ec" />
              <line x1="1244" y1="34" x2="1336" y2="34" stroke="#1b3b82" strokeWidth="2.5" />
              <text x="1290" y="61" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                违规预警
              </text>
              <text x="1290" y="80" textAnchor="middle" fill="#57534e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                挽损与倒查
              </text>
            </g>

            {/* 通过/拒绝 -> 警告记档 (在 x=1078 分流，完全不跨 05 违规策略) */}
            <path d="M 1058 88 H 1078 V 184 H 1238" fill="none" stroke="#78716c" strokeWidth="1.15" />
            <polygon points="1237.5,181.2 1244,184 1237.5,186.8" fill="#78716c" />
            <path d="M 1058 282 H 1078 V 202 H 1238" fill="none" stroke="#78716c" strokeWidth="1.15" />
            <polygon points="1237.5,199.2 1244,202 1237.5,204.8" fill="#78716c" />
            <text x="1158" y="176" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              一般操作偏差
            </text>

            {/* 警告记档 (x=1244..1336, y=164..222) */}
            <g>
              <rect x="1244" y="164" width="92" height="58" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
              <text x="1290" y="191" textAnchor="middle" fill="#292524" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                警告记档
              </text>
              <text x="1290" y="210" textAnchor="middle" fill="#57534e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                纳入质检考核
              </text>
            </g>

            {/* 拒绝 -> 接口扣款 (直连 y=306) */}
            <line x1="1058" y1="306" x2="1238" y2="306" stroke="#141413" strokeWidth="1.35" />
            <polygon points="1237.5,303 1244,306 1237.5,309" fill="#141413" />
            <text x="1158" y="296" textAnchor="middle" fill="#141413" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              确认套利 / 违规放行
            </text>

            {/* 接口扣款 (x=1244..1336, y=268..324) */}
            <g>
              <rect x="1244" y="268" width="92" height="56" fill="#141413" />
              <text x="1290" y="294" textAnchor="middle" fill="#faf9f6" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                接口扣款
              </text>
              <text x="1290" y="313" textAnchor="middle" fill="#cfcbc2" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                扣盈利 / 禁用
              </text>
            </g>

            {/* ==================== 第六步：06 复盘周度闭环 (底部 y=352..418) ==================== */}
            {/* 右侧样本采集回落 */}
            <line x1="1290" y1="324" x2="1290" y2="346" stroke="#1b3b82" strokeWidth="1.25" strokeDasharray="3.5 2.5" />
            <polygon points="1287,345.5 1293,345.5 1290,352" fill="#1b3b82" />
            <text x="1276" y="344" textAnchor="end" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              实盘样本入池
            </text>

            {/* 06 复盘主内容 */}
            <text x="38" y="390" textAnchor="start" fill="#1b3b82" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              06 复盘迭代
            </text>
            <text x="150" y="390" textAnchor="start" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              每周 500+ 通过 / 拒绝 / 预警样本回溯归因
            </text>
            <text x="478" y="390" textAnchor="start" fill="#57534e" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
              ➔ 动态校准风险分阈值、派单权重与新套利特征
            </text>
            <text x="868" y="390" textAnchor="start" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              ➔ 灰度验证并同步更新 01–05 全链路策略
            </text>

            {/* 左侧回写虚线箭头：06 复盘 -> 01 上标 & 02 审核 (无任何交叉) */}
            <line x1="88" y1="352" x2="88" y2="246" stroke="#1b3b82" strokeWidth="1.3" strokeDasharray="4 3" />
            <polygon points="85,246.5 91,246.5 88,240" fill="#1b3b82" />

            <line x1="270" y1="352" x2="270" y2="246" stroke="#1b3b82" strokeWidth="1.3" strokeDasharray="4 3" />
            <polygon points="267,246.5 273,246.5 270,240" fill="#1b3b82" />

            <text x="179" y="339" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              规则回写闭环
            </text>
          </svg>
        </div>

        {/* 移动端 / 平板端：01–06 全链路纵向卡片流 */}
        <div className="lg:hidden space-y-3">
          <div className="bg-[#faf9f6] p-3.5 border-t-2 border-[#1b3b82]">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">01 前置上标</div>
            <div className="text-sm font-bold text-[#141413] mt-0.5">提款前自动扫描打标 · 跨站标出同伙</div>
          </div>

          <div className="bg-[#faf9f6] p-3.5 border-t-2 border-[#1b3b82] space-y-2">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">02 审核 · 风险算分（50+ 策略 / 场馆直连）</div>
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <span className="text-[#57534e]">未超线</span>
                <div className="font-bold text-[#1b3b82] mt-0.5">➔ 秒级通过放行</div>
              </div>
              <div>
                <span className="text-[#57534e]">超线 / 组合</span>
                <div className="font-bold text-[#141413] mt-0.5">➔ 转 03 动态派审</div>
              </div>
            </div>
          </div>

          <div className="bg-[#faf9f6] p-3.5 border-t-2 border-[#1b3b82] space-y-2">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">03 派单 ➔ 初审（四维匹配 · 随机隔离）</div>
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <span className="text-[#57534e]">初审拒绝</span>
                <div className="font-bold text-[#141413] mt-0.5">➔ 拒绝出款</div>
              </div>
              <div>
                <span className="text-[#57534e]">初审通过</span>
                <div className="font-bold text-[#141413] mt-0.5">➔ 复审策略判定</div>
              </div>
            </div>
          </div>

          <div className="bg-[#faf9f6] p-3.5 border-t-2 border-[#1b3b82] space-y-2">
            <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">复审策略 ➔ 04 复审（100% 工单留痕）</div>
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <span className="text-[#57534e]">无需复审 / 复审通过</span>
                <div className="font-bold text-[#141413] mt-0.5">➔ 出款通过</div>
              </div>
              <div>
                <span className="text-[#57534e]">复审拒绝</span>
                <div className="font-bold text-[#141413] mt-0.5">➔ 拦截拒绝</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="bg-[#faf9f6] p-3.5 space-y-1">
              <div className="font-bold text-[#1b3b82]">05 违规监测（放行后）</div>
              <div className="text-[#141413] font-semibold">违规策略 ➔ 违规预警 / 警告记档</div>
              <div className="text-[#57534e]">确认套利或违规放行：接口扣款</div>
            </div>
            <div className="bg-[#faf9f6] p-3.5 space-y-1 border-t-2 border-[#141413]">
              <div className="font-bold text-[#141413]">06 复盘迭代闭环</div>
              <div className="text-[#292524]">每周 500+ 实盘样本回溯校准</div>
              <div className="text-[#1b3b82] font-semibold">同步回写更新 01–05 策略</div>
            </div>
          </div>
        </div>

        {/* 备注说明：整体体系规则保密防护机制 */}
        <div className="border-t border-[#e5e2da] pt-2.5 shrink-0 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
            <span className="font-bold text-[#141413] tracking-tight">
              备注 · 云盾体系规则保密防护
            </span>
            <span className="text-[#57534e]">
              整体体系保密方式：最小知晓 · 分段受控 · 动态调参 · 周检迭代
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-2">
            {confidentialityNotes.map((item) => (
              <div key={item.id} className="space-y-0.5 text-xs leading-[1.55]">
                <div className="font-bold text-[#141413] tabular-nums">
                  <span className="text-[#1b3b82] font-semibold mr-1.5">{item.id}</span>
                  {item.title}
                </div>
                <p className="text-[#57534e]">
                  {highlightNumbers(item.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

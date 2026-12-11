import React from "react";
import { ArrowDown } from "lucide-react";
import { ReportSectionHeader } from "../../ReportSections";
import { SummaryBox } from "./utils";

const layer2Strategies = [
  {
    id: "01",
    name: "上标策略",
    item1Label: "核心动作",
    item1Value: "提款前高危前置打标",
  },
  {
    id: "02",
    name: "审核策略",
    item1Label: "规则规模",
    item1Value: "50+ 策略 / 100+ 参数",
  },
  {
    id: "03",
    name: "分配策略",
    item1Label: "派单维度",
    item1Value: "金额×风险×专长×负载",
  },
  {
    id: "04",
    name: "复审策略",
    item1Label: "触发条件",
    item1Value: "高危规则 + 策略抽检",
  },
  {
    id: "05",
    name: "违规策略",
    item1Label: "监测范围",
    item1Value: "事后异常放行与操作",
  },
];

const layer3Steps = [
  {
    id: "01",
    title: "样本回溯",
    line1: "抽检每周 500+ 通过、拒绝与预警订单",
    line2: "交叉核验后续出款与资金真实风险",
    accent: false,
  },
  {
    id: "02",
    title: "偏差归因",
    line1: "拆解漏放风险单与误伤正常体验单",
    line2: "定位规则盲区及人工初复审判定偏差",
    accent: false,
  },
  {
    id: "03",
    title: "参数校准",
    line1: "动态调优风险分阈值与派单权重因子",
    line2: "沉淀新风险特征至自动上标与预警规则",
    accent: false,
  },
  {
    id: "04",
    title: "迭代反哺",
    line1: "灰度验证策略拦截准确率与审单时效",
    line2: "同步反哺 01–05 策略形成闭环升级",
    accent: false,
  },
];

export const CloudShieldTopLevelFramework: React.FC = () => {
  return (
    <div className="report-module-stack">
      <ReportSectionHeader
        title="4.1 云盾框架"
        rightContent="三层协同闭环：业务流转 × 策略支撑 × 复盘迭代"
      />

      <SummaryBox
        variant="module"
        lead="2026 年累计提出需求 XX 个、上线需求 XX 个，累计配置策略 XX 个、参数 XX 个，全面支撑构建全新的[[云盾审核风控体系]]；于 2026 年 9 月正式试运行，并于 11 月全部推全。"
      />

      <div className="w-full">
        {/* 桌面端 2 列 3 行架构图：三层严格等高（每层 224px，总高 672px）+ 克制三色体系（暖石中性灰 + 策略钴蓝 + 风险暗红） */}
        <div className="hidden lg:block w-full border border-[#e3dfd6]">
          <svg
            viewBox="0 0 1316 672"
            className="w-full h-auto select-none block"
            role="img"
            aria-label="云盾审核二列三行等高架构：第一层为业务流程（01上标、02提款、风险分数、03初审、复审策略、04复审、通过后经违规策略触发违规预警，以及警告扣款处置）；第二层为策略支持，涵盖自动上标、审核策略、分配策略、复审策略与违规预警五项策略模块并向上支撑对应流程节点；第三层为复盘迭代底座，通过样本回溯、偏差归因、参数校准与迭代反哺四步闭环持续校准上层五项策略与参数"
          >
            {/* ==================== 2 列 3 行等高层级背景（每层固定 224px，统一暖石中性色阶） ==================== */}
            {/* 第一层全行 (y: 0..224) */}
            <rect x="0" y="0" width="1316" height="224" fill="#fcfbf8" />
            <rect x="0" y="0" width="88" height="224" fill="#f3f1ec" />

            {/* 第二层全行 (y: 224..448) */}
            <rect x="0" y="224" width="1316" height="224" fill="#f7f6f2" />
            <rect x="0" y="224" width="88" height="224" fill="#ece9e1" />

            {/* 第三层全行 (y: 448..672) */}
            <rect x="0" y="448" width="1316" height="224" fill="#f3f1ec" />
            <rect x="0" y="448" width="88" height="224" fill="#e5e1d7" />

            {/* 网格发丝分割线 */}
            <line x1="88" y1="0" x2="88" y2="672" stroke="#dcd8ce" strokeWidth="0.75" />
            <line x1="0" y1="224" x2="1316" y2="224" stroke="#dcd8ce" strokeWidth="0.75" />
            <line x1="0" y1="448" x2="1316" y2="448" stroke="#dcd8ce" strokeWidth="0.75" />

            {/* 左列第 1 行标签：第一层 · 审核 (y: 0..224, 居中 y=112) */}
            <g>
              <text
                x="44"
                y="101"
                textAnchor="middle"
                fill="#78716c"
                fontSize="13"
                fontWeight="600"
                letterSpacing="0.08em"
                fontFamily="var(--font-sans, sans-serif)"
              >
                第一层
              </text>
              <text
                x="44"
                y="130"
                textAnchor="middle"
                fill="#141413"
                fontSize="21"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                审核
              </text>
            </g>

            {/* 左列第 2 行标签：第二层 · 策略 (y: 224..448, 居中 y=336) */}
            <g>
              <text
                x="44"
                y="325"
                textAnchor="middle"
                fill="#78716c"
                fontSize="13"
                fontWeight="600"
                letterSpacing="0.08em"
                fontFamily="var(--font-sans, sans-serif)"
              >
                第二层
              </text>
              <text
                x="44"
                y="354"
                textAnchor="middle"
                fill="#141413"
                fontSize="21"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                策略
              </text>
            </g>

            {/* 左列第 3 行标签：第三层 · 复盘 (y: 448..672, 居中 y=560) */}
            <g>
              <text
                x="44"
                y="549"
                textAnchor="middle"
                fill="#78716c"
                fontSize="13"
                fontWeight="600"
                letterSpacing="0.08em"
                fontFamily="var(--font-sans, sans-serif)"
              >
                第三层
              </text>
              <text
                x="44"
                y="578"
                textAnchor="middle"
                fill="#141413"
                fontSize="21"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                复盘
              </text>
            </g>

            {/* 右列三层主体内容 */}
            <g transform="translate(88, 0)">
              {/* ==================== 第一层：核心业务流程 (y: 0..224, 主轴 cy=114) ==================== */}
              {/* 01 上标 (cx=96, cy=114) */}
              <g>
                <rect
                  x="54"
                  y="93"
                  width="84"
                  height="42"
                  fill="#ffffff"
                  stroke="#292524"
                  strokeWidth="1.15"
                />
                <text
                  x="96"
                  y="119.5"
                  textAnchor="middle"
                  fill="#141413"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  01 上标
                </text>
              </g>

              {/* 实线流：01 上标 -> 02 提款 */}
              <line x1="138" y1="114" x2="157" y2="114" stroke="#57534e" strokeWidth="0.75" />
              <polygon points="156.5,111.8 162,114 156.5,116.2" fill="#57534e" />

              {/* 02 提款 (cx=204, cy=114) */}
              <g>
                <rect
                  x="162"
                  y="93"
                  width="84"
                  height="42"
                  fill="#ffffff"
                  stroke="#292524"
                  strokeWidth="1.15"
                />
                <text
                  x="204"
                  y="119.5"
                  textAnchor="middle"
                  fill="#141413"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  02 提款
                </text>
              </g>

              {/* 实线流：02 提款 -> 风险分数 */}
              <line x1="246" y1="114" x2="265" y2="114" stroke="#57534e" strokeWidth="0.75" />
              <polygon points="264.5,111.8 270,114 264.5,116.2" fill="#57534e" />

              {/* 策略网关 1：风险分数 (cx=324, cy=114) */}
              <g>
                <polygon
                  points="324,81 378,114 324,147 270,114"
                  fill="#f4f7fb"
                  stroke="#1b3b82"
                  strokeWidth="1.15"
                />
                <text
                  x="324"
                  y="119"
                  textAnchor="middle"
                  fill="#1b3b82"
                  fontSize="14.5"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  风险分数
                </text>
              </g>

              {/* 中性实线流：未超线 -> 通过 */}
              <path d="M 324 81 V 26 H 887" fill="none" stroke="#57534e" strokeWidth="0.75" />
              <polygon points="886.5,23.8 892,26 886.5,28.2" fill="#57534e" />
              <text
                x="338"
                y="19"
                textAnchor="start"
                fill="#44403c"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="var(--font-sans, sans-serif)"
              >
                未超线
              </text>

              {/* 中性实线流：转人工 -> 03 初审 */}
              <line x1="378" y1="114" x2="483" y2="114" stroke="#57534e" strokeWidth="0.75" />
              <polygon points="482.5,111.8 488,114 482.5,116.2" fill="#57534e" />
              <text
                x="433"
                y="104"
                textAnchor="middle"
                fill="#44403c"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="var(--font-sans, sans-serif)"
              >
                转人工
              </text>

              {/* 人工角色用例 1：03 初审 (cx=510, cy=114) */}
              <g>
                <circle
                  cx="510"
                  cy="94"
                  r="8"
                  fill="#f3f1ec"
                  stroke="#292524"
                  strokeWidth="1.3"
                />
                <line
                  x1="497"
                  y1="108"
                  x2="523"
                  y2="108"
                  stroke="#292524"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <line x1="510" y1="102" x2="510" y2="120" stroke="#292524" strokeWidth="1.3" />
                <path
                  d="M 500 132 L 510 120 L 520 132"
                  fill="none"
                  stroke="#292524"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="510"
                  y="148"
                  textAnchor="middle"
                  fill="#141413"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  03 初审
                </text>
              </g>

              {/* 暗红流：03 初审(拒绝) -> 拒绝（右侧通道 x=532 避开正中 x=510 分配策略直线） */}
              <path
                d="M 532 152 V 194 H 689 A 7 7 0 0 1 703 194 H 887"
                fill="none"
                stroke="#b91c1c"
                strokeWidth="0.75"
              />
              <polygon points="886.5,191.8 892,194 886.5,196.2" fill="#b91c1c" />
              <text
                x="542"
                y="178"
                textAnchor="start"
                fill="#b91c1c"
                fontSize="12.5"
                fontWeight="700"
                fontFamily="var(--font-sans, sans-serif)"
              >
                拒绝
              </text>

              {/* 中性实线流：03 初审(通过) -> 复审策略 */}
              <line x1="532" y1="114" x2="637" y2="114" stroke="#57534e" strokeWidth="0.75" />
              <polygon points="636.5,111.8 642,114 636.5,116.2" fill="#57534e" />
              <text
                x="587"
                y="104"
                textAnchor="middle"
                fill="#44403c"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="var(--font-sans, sans-serif)"
              >
                通过
              </text>

              {/* 策略网关 2：复审策略 (cx=696, cy=114) */}
              <g>
                <polygon
                  points="696,81 750,114 696,147 642,114"
                  fill="#f4f7fb"
                  stroke="#1b3b82"
                  strokeWidth="1.15"
                />
                <text
                  x="696"
                  y="119"
                  textAnchor="middle"
                  fill="#1b3b82"
                  fontSize="14.5"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  复审策略
                </text>
              </g>

              {/* 中性实线流：无需复审 -> 通过 */}
              <path d="M 696 81 V 38 H 887" fill="none" stroke="#57534e" strokeWidth="0.75" />
              <polygon points="886.5,35.8 892,38 886.5,40.2" fill="#57534e" />
              <text
                x="686"
                y="67"
                textAnchor="end"
                fill="#44403c"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="var(--font-sans, sans-serif)"
              >
                无需复审
              </text>

              {/* 中性实线流：转复审 -> 04 复审 */}
              <line x1="750" y1="114" x2="791" y2="114" stroke="#57534e" strokeWidth="0.75" />
              <polygon points="790.5,111.8 796,114 790.5,116.2" fill="#57534e" />
              <text
                x="773"
                y="104"
                textAnchor="middle"
                fill="#44403c"
                fontSize="11.5"
                fontWeight="600"
                fontFamily="var(--font-sans, sans-serif)"
              >
                转复审
              </text>

              {/* 人工角色用例 2：04 复审 (cx=816, cy=114) */}
              <g>
                <circle
                  cx="816"
                  cy="94"
                  r="8"
                  fill="#f3f1ec"
                  stroke="#292524"
                  strokeWidth="1.3"
                />
                <line
                  x1="803"
                  y1="108"
                  x2="829"
                  y2="108"
                  stroke="#292524"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <line x1="816" y1="102" x2="816" y2="120" stroke="#292524" strokeWidth="1.3" />
                <path
                  d="M 806 132 L 816 120 L 826 132"
                  fill="none"
                  stroke="#292524"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="816"
                  y="148"
                  textAnchor="middle"
                  fill="#141413"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  04 复审
                </text>
              </g>

              {/* 中性实线流：复审通过 -> 通过 */}
              <path d="M 816 82 V 50 H 887" fill="none" stroke="#57534e" strokeWidth="0.75" />
              <polygon points="886.5,47.8 892,50 886.5,52.2" fill="#57534e" />
              <text
                x="824"
                y="71"
                textAnchor="start"
                fill="#44403c"
                fontSize="12"
                fontWeight="600"
                fontFamily="var(--font-sans, sans-serif)"
              >
                复审通过
              </text>

              {/* 暗红流：复审拒绝 -> 拒绝 */}
              <path d="M 816 154 V 178 H 887" fill="none" stroke="#b91c1c" strokeWidth="0.75" />
              <polygon points="886.5,175.8 892,178 886.5,180.2" fill="#b91c1c" />
              <text
                x="854"
                y="170"
                textAnchor="middle"
                fill="#b91c1c"
                fontSize="12"
                fontWeight="600"
                fontFamily="var(--font-sans, sans-serif)"
              >
                复审拒绝
              </text>

              {/* 唯一复用终局节点：通过 (x=892..972, y=18..58, cy=38) */}
              <g>
                <rect
                  x="892"
                  y="18"
                  width="80"
                  height="40"
                  fill="#ffffff"
                  stroke="#292524"
                  strokeWidth="1.25"
                />
                <text
                  x="932"
                  y="43.5"
                  textAnchor="middle"
                  fill="#141413"
                  fontSize="15.5"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  通过
                </text>
              </g>

              {/* 唯一复用终局节点：拒绝 (x=892..972, y=166..206, cy=186) */}
              <g>
                <rect
                  x="892"
                  y="166"
                  width="80"
                  height="40"
                  fill="#fef2f2"
                  stroke="#b91c1c"
                  strokeWidth="1.25"
                />
                <text
                  x="932"
                  y="191.5"
                  textAnchor="middle"
                  fill="#991b1b"
                  fontSize="15.5"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  拒绝
                </text>
              </g>

              {/* 虚线监测流：通过 -> 违规策略 */}
              <line
                x1="972"
                y1="38"
                x2="993"
                y2="38"
                stroke="#1b3b82"
                strokeOpacity="0.8"
                strokeWidth="0.75"
                strokeDasharray="3.5 2.5"
              />
              <polygon points="992.5,35.8 998,38 992.5,40.2" fill="#1b3b82" fillOpacity="0.85" />

              {/* 策略网关 3：违规策略 (cx=1052, cy=38) */}
              <g>
                <polygon
                  points="1052,10 1106,38 1052,66 998,38"
                  fill="#f4f7fb"
                  stroke="#1b3b82"
                  strokeWidth="1.15"
                />
                <text
                  x="1052"
                  y="43"
                  textAnchor="middle"
                  fill="#1b3b82"
                  fontSize="14.5"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  违规策略
                </text>
              </g>

              {/* 虚线监测流：违规策略 -> 违规预警 */}
              <line
                x1="1106"
                y1="38"
                x2="1127"
                y2="38"
                stroke="#1b3b82"
                strokeOpacity="0.8"
                strokeWidth="0.75"
                strokeDasharray="3.5 2.5"
              />
              <polygon points="1126.5,35.8 1132,38 1126.5,40.2" fill="#1b3b82" fillOpacity="0.85" />
              <text
                x="1119"
                y="28"
                textAnchor="middle"
                fill="#1b3b82"
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-sans, sans-serif)"
              >
                触发
              </text>

              {/* 中性流：通过 -> 警告（跨越 x=1052 直线桥洞） */}
              <path
                d="M 972 50 H 984 V 106 H 1045 A 7 7 0 0 1 1059 106 H 1127"
                fill="none"
                stroke="#78716c"
                strokeWidth="0.75"
              />
              <polygon points="1126.5,103.8 1132,106 1126.5,108.2" fill="#78716c" />

              {/* 中性流：拒绝 -> 警告（跨越 x=1052 直线桥洞） */}
              <path
                d="M 972 178 H 984 V 122 H 1045 A 7 7 0 0 1 1059 122 H 1127"
                fill="none"
                stroke="#78716c"
                strokeWidth="0.75"
              />
              <polygon points="1126.5,119.8 1132,122 1126.5,124.2" fill="#78716c" />

              {/* 暗红流：拒绝 -> 扣款（跨越 x=1052 直线桥洞） */}
              <path
                d="M 972 194 H 1045 A 7 7 0 0 1 1059 194 H 1127"
                fill="none"
                stroke="#b91c1c"
                strokeWidth="0.75"
              />
              <polygon points="1126.5,191.8 1132,194 1126.5,196.2" fill="#b91c1c" />

              {/* 通过后置策略监测：违规预警 (x=1132..1216, y=18..58, cy=38) */}
              <g>
                <rect
                  x="1132"
                  y="18"
                  width="84"
                  height="40"
                  fill="#f4f7fb"
                  stroke="#1b3b82"
                  strokeWidth="1.15"
                  strokeDasharray="4 2.5"
                />
                <text
                  x="1174"
                  y="43.5"
                  textAnchor="middle"
                  fill="#1b3b82"
                  fontSize="14.5"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  违规预警
                </text>
              </g>

              {/* 后续处置动作 1：警告 (x=1132..1216, y=93..135, cy=114) */}
              <g>
                <rect
                  x="1132"
                  y="93"
                  width="84"
                  height="42"
                  fill="#faf9f6"
                  stroke="#78716c"
                  strokeWidth="1.15"
                />
                <text
                  x="1174"
                  y="119.5"
                  textAnchor="middle"
                  fill="#44403c"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  警告
                </text>
              </g>

              {/* 后续处置动作 2：扣款 (x=1132..1216, y=166..206, cy=186) */}
              <g>
                <rect
                  x="1132"
                  y="166"
                  width="84"
                  height="40"
                  fill="#fef2f2"
                  stroke="#b91c1c"
                  strokeWidth="1.15"
                />
                <text
                  x="1174"
                  y="191.5"
                  textAnchor="middle"
                  fill="#991b1b"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  扣款
                </text>
              </g>

              {/* ==================== 第二层：策略支持 (y: 224..448，卡片 y=268..404，上下严格对称各 44px) ==================== */}
              {/* 1. 01 上标策略 (cx=96) -> 01 上标 */}
              <line
                x1="96"
                y1="268"
                x2="96"
                y2="141"
                stroke="#1b3b82"
                strokeOpacity="0.55"
                strokeWidth="0.75"
                strokeDasharray="3.5 3.5"
              />
              <polygon points="93.7,141.5 98.3,141.5 96,136" fill="#1b3b82" fillOpacity="0.75" />

              {/* 2. 02 审核策略 (cx=324) -> 风险分数 */}
              <line
                x1="324"
                y1="268"
                x2="324"
                y2="153"
                stroke="#1b3b82"
                strokeOpacity="0.55"
                strokeWidth="0.75"
                strokeDasharray="3.5 3.5"
              />
              <polygon points="321.7,153.5 326.3,153.5 324,148" fill="#1b3b82" fillOpacity="0.75" />

              {/* 3. 03 分配策略 (cx=510) -> 03 初审 */}
              <line
                x1="510"
                y1="268"
                x2="510"
                y2="159"
                stroke="#1b3b82"
                strokeOpacity="0.55"
                strokeWidth="0.75"
                strokeDasharray="3.5 3.5"
              />
              <polygon points="507.7,159.5 512.3,159.5 510,154" fill="#1b3b82" fillOpacity="0.75" />

              {/* 4. 04 复审策略 (cx=696) -> 复审策略（垂直穿过拒绝桥洞） */}
              <line
                x1="696"
                y1="268"
                x2="696"
                y2="153"
                stroke="#1b3b82"
                strokeOpacity="0.55"
                strokeWidth="0.75"
                strokeDasharray="3.5 3.5"
              />
              <polygon points="693.7,153.5 698.3,153.5 696,148" fill="#1b3b82" fillOpacity="0.75" />

              {/* 5. 05 违规策略 (cx=1052) -> 违规策略（垂直穿过三层桥洞直达底角） */}
              <line
                x1="1052"
                y1="268"
                x2="1052"
                y2="72"
                stroke="#1b3b82"
                strokeOpacity="0.55"
                strokeWidth="0.75"
                strokeDasharray="3.5 3.5"
              />
              <polygon points="1049.7,72.5 1054.3,72.5 1052,67" fill="#1b3b82" fillOpacity="0.75" />

              {/* 5 张窄版策略支持卡 (每张宽 168px, 高 136px: y=268..404) */}
              {layer2Strategies.map((st, idx) => {
                const centerXs = [96, 324, 510, 696, 1052];
                const cardW = 168;
                const cardX = centerXs[idx] - cardW / 2;
                const innerLeft = cardX + 12;
                const innerRight = cardX + cardW - 12;
                return (
                  <g key={st.id}>
                    <rect
                      x={cardX}
                      y="268"
                      width={cardW}
                      height="136"
                      fill="#ffffff"
                      stroke="#d6d1c6"
                      strokeWidth="0.95"
                    />

                    {/* 卡片标题行 */}
                    <text
                      x={innerLeft}
                      y="302"
                      textAnchor="start"
                      fill="#141413"
                      fontSize="15"
                      fontWeight="700"
                      fontFamily="var(--font-sans, sans-serif)"
                    >
                      <tspan fill="#1b3b82">{st.id} </tspan>
                      {st.name}
                    </text>

                    {/* 标题分隔线 */}
                    <line
                      x1={innerLeft}
                      y1="320"
                      x2={innerRight}
                      y2="320"
                      stroke="#ece9e1"
                      strokeWidth="0.75"
                    />

                    {/* 核心能力与规格 */}
                    <text
                      x={innerLeft}
                      y="350"
                      textAnchor="start"
                      fill="#78716c"
                      fontSize="12"
                      fontWeight="500"
                      fontFamily="var(--font-sans, sans-serif)"
                    >
                      {st.item1Label}
                    </text>
                    <text
                      x={innerLeft}
                      y="376"
                      textAnchor="start"
                      fill="#141413"
                      fontSize="13.2"
                      fontWeight="600"
                      fontFamily="var(--font-sans, sans-serif)"
                    >
                      {st.item1Value}
                    </text>
                  </g>
                );
              })}

              {/* ==================== 第三层：复盘迭代 (y: 448..672，等高 224px) ==================== */}
              {/* 5 枚向上点线校准箭头（对齐第二层 5 张策略卡底边 y=404） */}
              {[96, 324, 510, 696, 1052].map((cx) => (
                <g key={cx}>
                  <line
                    x1={cx}
                    y1="476"
                    x2={cx}
                    y2="410"
                    stroke="#78716c"
                    strokeOpacity="0.65"
                    strokeWidth="0.75"
                    strokeDasharray="2 2.5"
                  />
                  <polygon
                    points={`${cx - 2.3},410.5 ${cx + 2.3},410.5 ${cx},405`}
                    fill="#78716c"
                    fillOpacity="0.8"
                  />
                </g>
              ))}

              {/* 复盘底层四段式闭环容器 (x=12..1216, y=476..648, 高 172px) */}
              <g>
                <rect
                  x="12"
                  y="476"
                  width="1204"
                  height="172"
                  fill="#ffffff"
                  stroke="#d6d1c6"
                  strokeWidth="0.95"
                />

                {/* 底座顶栏标题区 (y=476..524) */}
                <text
                  x="28"
                  y="506"
                  textAnchor="start"
                  fill="#141413"
                  fontSize="15.5"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  复盘 · 策略与参数迭代底座
                </text>
                <text
                  x="252"
                  y="506"
                  textAnchor="start"
                  fill="#57534e"
                  fontSize="13"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  基于线上实盘审核结果形成闭环进化，不依赖单次规则配置
                </text>
                <text
                  x="1200"
                  y="506"
                  textAnchor="end"
                  fill="#1b3b82"
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  每周 500+ 实盘样本回溯 · 驱动 5 大策略持续调优
                </text>

                <line x1="12" y1="524" x2="1216" y2="524" stroke="#ece9e1" strokeWidth="0.75" />

                {/* 底座四阶段明细拆解 (y=524..648，每栏宽 301px) */}
                {layer3Steps.map((step, idx) => {
                  const colX = 12 + idx * 301;
                  const textX = colX + 18;
                  return (
                    <g key={step.id}>
                      {idx > 0 && (
                        <>
                          <line
                            x1={colX}
                            y1="538"
                            x2={colX}
                            y2="634"
                            stroke="#ece9e1"
                            strokeWidth="0.75"
                          />
                          {/* 阶段流向小箭头 */}
                          <circle cx={colX} cy="586" r="9" fill="#ffffff" />
                          <polyline
                            points={`${colX - 2.5},582.5 ${colX + 2},586 ${colX - 2.5},589.5`}
                            fill="none"
                            stroke="#78716c"
                            strokeWidth="0.85"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </>
                      )}

                      <text
                        x={textX}
                        y="558"
                        textAnchor="start"
                        fill="#141413"
                        fontSize="14.5"
                        fontWeight="700"
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        <tspan fill="#1b3b82">{step.id} </tspan>
                        {step.title}
                      </text>
                      <text
                        x={textX}
                        y="588"
                        textAnchor="start"
                        fill="#44403c"
                        fontSize="13"
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        {step.line1}
                      </text>
                      <text
                        x={textX}
                        y="614"
                        textAnchor="start"
                        fill="#57534e"
                        fontSize="13"
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        {step.line2}
                      </text>
                    </g>
                  );
                })}
              </g>
            </g>
          </svg>
        </div>

        {/* 移动端 / 平板端：2 列 3 行架构视图（与桌面端统一克制三色体系） */}
        <div className="lg:hidden border border-[#e3dfd6] divide-y divide-[#dcd8ce]">
          {/* 第一行：第一层 · 审核 */}
          <div className="grid grid-cols-[72px_1fr] bg-[#fcfbf8]">
            <div className="bg-[#f3f1ec] border-r border-[#dcd8ce] flex flex-col items-center justify-center text-center px-1.5 py-3">
              <span className="text-xs font-semibold text-[#78716c]">第一层</span>
              <span className="text-lg font-bold text-[#141413] mt-0.5 leading-tight">
                审核
              </span>
            </div>
            <div className="p-3.5 space-y-3 bg-[#fcfbf8]">
              <div className="grid grid-cols-2 gap-2.5 text-center">
                <div className="border border-[#292524] bg-white py-2.5 px-2">
                  <div className="text-sm font-bold text-[#141413]">01 上标</div>
                </div>
                <div className="border border-[#292524] bg-white py-2.5 px-2">
                  <div className="text-sm font-bold text-[#141413]">02 提款</div>
                </div>
              </div>

              <div className="flex justify-center text-[#57534e]" aria-hidden="true">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="border border-[#1b3b82] bg-[#f4f7fb] p-3 space-y-2">
                <div className="text-sm font-bold text-[#1b3b82]">◆ 风险分数</div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-white border border-[#292524]/70 px-2.5 py-2">
                    <div className="font-bold text-[#141413]">未超线 ➔ 通过</div>
                  </div>
                  <div className="border border-[#cfcbc2] bg-[#faf9f6] px-2.5 py-2">
                    <div className="font-bold text-[#141413]">转人工 ➔ 03 初审</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center text-[#57534e]" aria-hidden="true">
                <ArrowDown className="w-4 h-4" />
              </div>

              {/* 03 初审：UML 用例小人图例 */}
              <div className="border border-[#cfcbc2] bg-[#f3f1ec]/40 p-3 space-y-2">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#141413]">
                  <svg viewBox="0 0 20 22" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <circle cx="10" cy="4.5" r="3" fill="#f3f1ec" stroke="#292524" strokeWidth="1.6" />
                    <line x1="4" y1="10.5" x2="16" y2="10.5" stroke="#292524" strokeWidth="1.6" strokeLinecap="round" />
                    <line x1="10" y1="7.5" x2="10" y2="15" stroke="#292524" strokeWidth="1.6" />
                    <path d="M 5.5 20.5 L 10 15 L 14.5 20.5" fill="none" stroke="#292524" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>03 初审</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="border border-[#b91c1c]/60 bg-[#fef2f2] px-2.5 py-2">
                    <div className="font-bold text-[#991b1b]">拒绝 ➔ 拒绝</div>
                  </div>
                  <div className="border border-[#cfcbc2] bg-white px-2.5 py-2">
                    <div className="font-bold text-[#141413]">通过 ➔ 复审策略</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center text-[#57534e]" aria-hidden="true">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="border border-[#1b3b82] bg-[#f4f7fb] p-3 space-y-2">
                <div className="text-sm font-bold text-[#1b3b82]">◆ 复审策略</div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="border border-[#292524]/70 bg-white px-2.5 py-2">
                    <div className="font-bold text-[#141413]">无需复审 ➔ 通过</div>
                  </div>
                  <div className="bg-[#faf9f6] border border-[#cfcbc2] px-2.5 py-2 flex items-center gap-1.5">
                    <svg viewBox="0 0 20 22" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
                      <circle cx="10" cy="4.5" r="3" fill="#f3f1ec" stroke="#292524" strokeWidth="1.6" />
                      <line x1="4" y1="10.5" x2="16" y2="10.5" stroke="#292524" strokeWidth="1.6" strokeLinecap="round" />
                      <line x1="10" y1="7.5" x2="10" y2="15" stroke="#292524" strokeWidth="1.6" />
                      <path d="M 5.5 20.5 L 10 15 L 14.5 20.5" fill="none" stroke="#292524" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="font-bold text-[#141413]">转复审 ➔ 04 复审</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center text-[#57534e]" aria-hidden="true">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="border border-[#d6d1c6] bg-[#faf9f6] p-2.5 space-y-2">
                  <div className="border-[1.5px] border-[#292524] bg-white py-2 px-2 text-center text-sm font-bold text-[#141413]">
                    通过
                  </div>
                  <div className="space-y-1.5 text-center text-xs">
                    <div className="border border-[#1b3b82]/75 bg-[#f4f7fb] py-1.5 px-1 font-bold text-[#1b3b82]">
                      ◆ 违规策略 ➔ 违规预警
                    </div>
                    <div className="border border-[#78716c] bg-[#faf9f6] py-1.5 px-1 font-bold text-[#44403c]">
                      警告
                    </div>
                  </div>
                </div>
                <div className="border border-[#b91c1c]/45 bg-[#fef2f2]/40 p-2.5 space-y-2">
                  <div className="border-[1.5px] border-[#b91c1c] bg-[#fef2f2] py-2 px-2 text-center text-sm font-bold text-[#991b1b]">
                    拒绝
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-center text-xs">
                    <div className="border border-[#78716c] bg-[#faf9f6] py-1.5 px-1 font-bold text-[#44403c]">
                      警告
                    </div>
                    <div className="border border-[#b91c1c] bg-[#fef2f2] py-1.5 px-1 font-bold text-[#991b1b]">
                      扣款
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 第二行：第二层 · 策略 */}
          <div className="grid grid-cols-[72px_1fr] bg-[#f7f6f2]">
            <div className="bg-[#ece9e1] border-r border-[#dcd8ce] flex flex-col items-center justify-center text-center px-1.5 py-4">
              <span className="text-xs font-semibold text-[#78716c]">第二层</span>
              <span className="text-lg font-bold text-[#141413] mt-0.5 leading-tight">
                策略
              </span>
            </div>
            <div className="p-3.5 space-y-2.5 bg-[#f7f6f2]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {layer2Strategies.map((st, idx) => (
                  <div
                    key={st.id}
                    className={`border border-[#d6d1c6] bg-white p-3 space-y-2 ${
                      idx === layer2Strategies.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="pb-1.5 border-b border-[#ece9e1]">
                      <div className="text-sm font-bold text-[#141413] tabular-nums">
                        <span className="text-[#1b3b82] mr-1">{st.id}</span>
                        {st.name}
                      </div>
                    </div>
                    <div className="text-xs sm:text-sm">
                      <span className="font-medium text-[#78716c] mr-1.5">{st.item1Label}：</span>
                      <span className="font-semibold text-[#141413] tabular-nums">{st.item1Value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 第三行：第三层 · 复盘 */}
          <div className="grid grid-cols-[72px_1fr] bg-[#f3f1ec]">
            <div className="bg-[#e5e1d7] border-r border-[#dcd8ce] flex flex-col items-center justify-center text-center px-1.5 py-4">
              <span className="text-xs font-semibold text-[#78716c]">第三层</span>
              <span className="text-lg font-bold text-[#141413] mt-0.5 leading-tight">
                复盘
              </span>
            </div>
            <div className="p-3.5 bg-[#f3f1ec]">
              <div className="border border-[#d6d1c6] bg-white">
                <div className="px-3.5 py-2.5 border-b border-[#ece9e1] flex flex-wrap items-baseline justify-between gap-1.5">
                  <div className="text-sm font-bold text-[#141413]">
                    复盘 · 策略与参数迭代底座
                  </div>
                  <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">
                    每周 500+ 实盘样本回溯 · 驱动 5 大策略调优
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y divide-[#ece9e1] sm:divide-y-0">
                  {layer3Steps.map((step, idx) => (
                    <div
                      key={step.id}
                      className={`p-3 space-y-1 ${
                        idx % 2 === 1 ? "sm:border-l sm:border-[#ece9e1]" : ""
                      } ${idx >= 2 ? "sm:border-t sm:border-[#ece9e1]" : ""}`}
                    >
                      <div className="text-sm font-bold tabular-nums text-[#141413]">
                        <span className="text-[#1b3b82] mr-1">{step.id}</span>
                        {step.title}
                      </div>
                      <div className="text-xs text-[#44403c] leading-relaxed">{step.line1}</div>
                      <div className="text-xs text-[#57534e] leading-relaxed">{step.line2}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

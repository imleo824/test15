import React from "react";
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
    name: "派单策略",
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
    line2: "交叉核验出款与资金真实风险",
  },
  {
    id: "02",
    title: "偏差归因",
    line1: "拆解漏放风险单与误伤正常单",
    line2: "定位规则盲区及初复审判定偏差",
  },
  {
    id: "03",
    title: "参数校准",
    line1: "调优风险分阈值与派单权重因子",
    line2: "新特征沉淀至自动上标与预警规则",
  },
  {
    id: "04",
    title: "迭代反哺",
    line1: "灰度验证拦截准确率与审单时效",
    line2: "同步写回 01–05 策略持续更新",
  },
];

export const CloudShieldTopLevelFramework: React.FC = () => {
  return (
    <div className="report-module-stack">
      <ReportSectionHeader title="顶层架构：云盾三层框架" />

      <SummaryBox
        lead="2026 年提出需求 XX 个、上线 XX 个，配置策略 XX 个、参数 XX 个，建成[[云盾审核风控体系]]；9 月试运行，11 月全量上线。"
      />

      <div className="w-full">
        {/* 桌面端 2 列 3 行架构图：1320x790 大画幅铺满投屏视野，极简开放排版消除多余边框与干扰分割线 */}
        <div className="hidden lg:block w-full border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2]">
          <svg
            viewBox="0 0 1320 790"
            className="w-full h-auto select-none block"
            role="img"
            aria-label="云盾审核三层开放架构：第一层为业务审核流程（01上标、02提款、风险分数、03初审、复审策略、04复审、通过后经违规策略触发违规预警，以及警告扣款处置）；第二层为策略支撑（上标策略、审核策略、派单策略、复审策略与违规策略）；第三层为复盘与参数迭代流程"
          >
            {/* ==================== 三层纯粹纸面色带（去掉多余多层暗块与重格线） ==================== */}
            <rect x="0" y="0" width="1320" height="320" fill="#faf9f6" />
            <rect x="0" y="320" width="1320" height="235" fill="#f3f1ec" />
            <rect x="0" y="555" width="1320" height="235" fill="#faf9f6" />

            {/* 极简结构发丝线：1 条左侧边栏线 + 2 条水平分层线 */}
            <line x1="92" y1="0" x2="92" y2="790" stroke="#e5e2da" strokeWidth="1" />
            <line x1="0" y1="320" x2="1320" y2="320" stroke="#cfcbc2" strokeWidth="1" />
            <line x1="0" y1="555" x2="1320" y2="555" stroke="#cfcbc2" strokeWidth="1" />

            {/* 左列层级标题（无封闭框线，纯排版留白居中） */}
            <g>
              <text x="46" y="146" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" letterSpacing="0.08em" fontFamily="var(--font-sans, sans-serif)">
                第一层
              </text>
              <text x="46" y="178" textAnchor="middle" fill="#141413" fontSize="22" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                审核
              </text>
            </g>

            <g>
              <text x="46" y="424" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" letterSpacing="0.08em" fontFamily="var(--font-sans, sans-serif)">
                第二层
              </text>
              <text x="46" y="456" textAnchor="middle" fill="#141413" fontSize="22" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                策略
              </text>
            </g>

            <g>
              <text x="46" y="659" textAnchor="middle" fill="#78716c" fontSize="13.5" fontWeight="600" letterSpacing="0.08em" fontFamily="var(--font-sans, sans-serif)">
                第三层
              </text>
              <text x="46" y="691" textAnchor="middle" fill="#141413" fontSize="22" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复盘
              </text>
            </g>

            {/* ==================== 右侧主体内容 (x: 92..1320, 宽 1228) ==================== */}
            <g transform="translate(92, 0)">
              {/* ---------- 先绘制层间安静引导线（置于业务主线底层，保证主线绝对顺畅） ---------- */}
              {/* 第二层 ➔ 第一层 对应节点轻量化虚线 */}
              <g>
                <line x1="98" y1="368" x2="98" y2="195" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="95.6,195.5 100.4,195.5 98,189" fill="#1b3b82" fillOpacity="0.6" />

                <line x1="318" y1="368" x2="318" y2="205" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="315.6,205.5 320.4,205.5 318,199" fill="#1b3b82" fillOpacity="0.6" />

                <line x1="506" y1="368" x2="506" y2="209" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="503.6,209.5 508.4,209.5 506,203" fill="#1b3b82" fillOpacity="0.6" />

                <line x1="694" y1="368" x2="694" y2="205" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="691.6,205.5 696.4,205.5 694,199" fill="#1b3b82" fillOpacity="0.6" />

                <line x1="1064" y1="368" x2="1064" y2="91" stroke="#1b3b82" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3.5 3.5" />
                <polygon points="1061.6,91.5 1066.4,91.5 1064,85" fill="#1b3b82" fillOpacity="0.6" />
              </g>

              {/* 第三层 ➔ 第二层：统一单主干汇总轨（替代 5 条杂乱长虚线） */}
              <g>
                <line x1="614" y1="588" x2="614" y2="536" stroke="#78716c" strokeWidth="1.15" strokeDasharray="3 2.5" />
                <line x1="98" y1="536" x2="1064" y2="536" stroke="#cfcbc2" strokeWidth="1" />
                {[98, 318, 506, 694, 1064].map((cx) => (
                  <g key={cx}>
                    <line x1={cx} y1="536" x2={cx} y2="516" stroke="#78716c" strokeOpacity="0.7" strokeWidth="1" />
                    <polygon points={`${cx - 2.5},516.5 ${cx + 2.5},516.5 ${cx},510`} fill="#78716c" fillOpacity="0.85" />
                  </g>
                ))}
                <text x="626" y="578" textAnchor="start" fill="#57534e" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  每周 500+ 样本回溯 · 实时反哺 01–05
                </text>
              </g>

              {/* ---------- 第一层：核心业务审核流程 (y: 0..320, 主轴 cy=162) ---------- */}
              {/* 01 上标 (cx=98, x=53..143, y=138..186) */}
              <g>
                <rect x="53" y="138" width="90" height="48" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
                <text x="98" y="167.5" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  01 上标
                </text>
              </g>

              {/* 01 上标 -> 02 提款 */}
              <line x1="143" y1="162" x2="160" y2="162" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="159.5,159.4 165,162 159.5,164.6" fill="#57534e" />

              {/* 02 提款 (cx=210, x=165..255, y=138..186) */}
              <g>
                <rect x="165" y="138" width="90" height="48" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
                <text x="210" y="167.5" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  02 提款
                </text>
              </g>

              {/* 02 提款 -> 风险分数 */}
              <line x1="255" y1="162" x2="263" y2="162" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="262.5,159.4 268,162 262.5,164.6" fill="#57534e" />

              {/* 策略网关 1：风险分数 (cx=318, cy=162) */}
              <g>
                <polygon
                  points="318,126 374,162 318,198 262,162"
                  fill="#faf9f6"
                  stroke="#1b3b82"
                  strokeWidth="1.4"
                />
                <text x="318" y="167.5" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  风险分数
                </text>
              </g>

              {/* 未超线 -> 通过 */}
              <path d="M 318 126 V 38 H 896" fill="none" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="895.5,35.4 901,38 895.5,40.6" fill="#57534e" />
              <text x="334" y="29" textAnchor="start" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                未超线（低风险秒级放行）
              </text>

              {/* 转人工 -> 03 初审 */}
              <line x1="374" y1="162" x2="478" y2="162" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="477.5,159.4 483,162 477.5,164.6" fill="#57534e" />
              <text x="428" y="150" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                转人工
              </text>

              {/* 人工角色 1：03 初审 (cx=506, cy=162) */}
              <g>
                <circle cx="506" cy="133" r="9.5" fill="#f3f1ec" stroke="#141413" strokeWidth="1.45" />
                <line x1="491" y1="150" x2="521" y2="150" stroke="#141413" strokeWidth="1.45" strokeLinecap="round" />
                <line x1="506" y1="142.5" x2="506" y2="164" stroke="#141413" strokeWidth="1.45" />
                <path d="M 494 178 L 506 164 L 518 178" fill="none" stroke="#141413" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
                <text x="506" y="198" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  03 初审
                </text>
              </g>

              {/* 03 初审(拒绝) -> 拒绝（加纸面描边底衬，干净穿过支撑虚线无桥洞折线） */}
              <path d="M 526 202 V 264 H 896" fill="none" stroke="#faf9f6" strokeWidth="6" />
              <path d="M 526 202 V 264 H 896" fill="none" stroke="#141413" strokeWidth="1.25" />
              <polygon points="895.5,261.3 901,264 895.5,266.7" fill="#141413" />
              <text x="538" y="250" textAnchor="start" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                初审拒绝
              </text>

              {/* 03 初审(通过) -> 复审策略 */}
              <line x1="530" y1="162" x2="633" y2="162" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="632.5,159.4 638,162 632.5,164.6" fill="#57534e" />
              <text x="584" y="150" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>

              {/* 策略网关 2：复审策略 (cx=694, cy=162) */}
              <g>
                <polygon
                  points="694,126 750,162 694,198 638,162"
                  fill="#faf9f6"
                  stroke="#1b3b82"
                  strokeWidth="1.4"
                />
                <text x="694" y="167.5" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  复审策略
                </text>
              </g>

              {/* 无需复审 -> 通过 */}
              <path d="M 694 126 V 54 H 896" fill="none" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="895.5,51.4 901,54 895.5,56.6" fill="#57534e" />
              <text x="682" y="96" textAnchor="end" fill="#292524" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                无需复审
              </text>

              {/* 转复审 -> 04 复审 */}
              <line x1="750" y1="162" x2="795" y2="162" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="794.5,159.4 800,162 794.5,164.6" fill="#57534e" />
              <text x="774" y="150" textAnchor="middle" fill="#292524" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                转复审
              </text>

              {/* 人工角色 2：04 复审 (cx=824, cy=162) */}
              <g>
                <circle cx="824" cy="133" r="9.5" fill="#f3f1ec" stroke="#141413" strokeWidth="1.45" />
                <line x1="809" y1="150" x2="839" y2="150" stroke="#141413" strokeWidth="1.45" strokeLinecap="round" />
                <line x1="824" y1="142.5" x2="824" y2="164" stroke="#141413" strokeWidth="1.45" />
                <path d="M 812 178 L 824 164 L 836 178" fill="none" stroke="#141413" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
                <text x="824" y="198" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  04 复审
                </text>
              </g>

              {/* 复审通过 -> 通过 */}
              <path d="M 824 118 V 70 H 896" fill="none" stroke="#57534e" strokeWidth="1.05" />
              <polygon points="895.5,67.4 901,70 895.5,72.6" fill="#57534e" />
              <text x="834" y="98" textAnchor="start" fill="#292524" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                复审通过
              </text>

              {/* 复审拒绝 -> 拒绝 */}
              <path d="M 824 205 V 246 H 896" fill="none" stroke="#141413" strokeWidth="1.25" />
              <polygon points="895.5,243.3 901,246 895.5,248.7" fill="#141413" />
              <text x="834" y="232" textAnchor="start" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审拒绝
              </text>

              {/* 终局节点：通过 (x=902..984, y=30..78, cy=54) */}
              <g>
                <rect x="902" y="30" width="82" height="48" fill="#faf9f6" stroke="#292524" strokeWidth="1.35" />
                <text x="943" y="59.5" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  通过
                </text>
              </g>

              {/* 终局节点：拒绝 (x=902..984, y=230..278, cy=254) */}
              <g>
                <rect x="902" y="230" width="82" height="48" fill="#141413" />
                <text x="943" y="259.5" textAnchor="middle" fill="#faf9f6" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  拒绝
                </text>
              </g>

              {/* 虚线监测流：通过 -> 违规策略 */}
              <line x1="984" y1="54" x2="1003" y2="54" stroke="#1b3b82" strokeOpacity="0.85" strokeWidth="1.05" strokeDasharray="3.5 2.5" />
              <polygon points="1002.5,51.4 1008,54 1002.5,56.6" fill="#1b3b82" />

              {/* 策略网关 3：违规策略 (cx=1064, cy=54) */}
              <g>
                <polygon
                  points="1064,22 1120,54 1064,86 1008,54"
                  fill="#faf9f6"
                  stroke="#1b3b82"
                  strokeWidth="1.4"
                />
                <text x="1064" y="59.5" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  违规策略
                </text>
              </g>

              {/* 违规策略 -> 违规预警 */}
              <line x1="1120" y1="54" x2="1142" y2="54" stroke="#1b3b82" strokeOpacity="0.85" strokeWidth="1.05" strokeDasharray="3.5 2.5" />
              <polygon points="1141.5,51.4 1147,54 1141.5,56.6" fill="#1b3b82" />
              <text x="1134" y="42" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                触发
              </text>

              {/* 通过/拒绝 -> 警告（干净纸面描边底衬直接跨越 x=1064，消除桥洞凸起） */}
              <path d="M 984 68 H 997 V 154 H 1142" fill="none" stroke="#faf9f6" strokeWidth="6" />
              <path d="M 984 68 H 997 V 154 H 1142" fill="none" stroke="#78716c" strokeWidth="1" />
              <polygon points="1141.5,151.5 1147,154 1141.5,156.5" fill="#78716c" />

              <path d="M 984 242 H 997 V 170 H 1142" fill="none" stroke="#faf9f6" strokeWidth="6" />
              <path d="M 984 242 H 997 V 170 H 1142" fill="none" stroke="#78716c" strokeWidth="1" />
              <polygon points="1141.5,167.5 1147,170 1141.5,172.5" fill="#78716c" />

              {/* 拒绝 -> 扣款 */}
              <line x1="984" y1="260" x2="1142" y2="260" stroke="#faf9f6" strokeWidth="6" />
              <line x1="984" y1="260" x2="1142" y2="260" stroke="#141413" strokeWidth="1.25" />
              <polygon points="1141.5,257.3 1147,260 1141.5,262.7" fill="#141413" />

              {/* 违规预警（暖石纸底 + 2.5px 钴蓝顶线） */}
              <g>
                <rect x="1148" y="30" width="88" height="48" fill="#f3f1ec" />
                <line x1="1148" y1="30" x2="1236" y2="30" stroke="#1b3b82" strokeWidth="2.5" />
                <text x="1192" y="59.5" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  违规预警
                </text>
              </g>

              {/* 警告 */}
              <g>
                <rect x="1148" y="138" width="88" height="48" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
                <text x="1192" y="167.5" textAnchor="middle" fill="#292524" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  警告
                </text>
              </g>

              {/* 扣款 */}
              <g>
                <rect x="1148" y="232" width="88" height="48" fill="#141413" />
                <text x="1192" y="261.5" textAnchor="middle" fill="#faf9f6" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  扣款
                </text>
              </g>

              {/* ---------- 第二层：开放式策略支撑栏 (y: 320..555，零四面边框、零内部分割线，仅 2px 钴蓝顶线定界) ---------- */}
              {layer2Strategies.map((st, idx) => {
                const centerXs = [98, 318, 506, 694, 1064];
                const cardW = 174;
                const cardX = centerXs[idx] - cardW / 2;
                const innerLeft = cardX + 14;
                return (
                  <g key={st.id}>
                    <rect x={cardX} y="368" width={cardW} height="142" fill="#faf9f6" />
                    <line x1={cardX} y1="368" x2={cardX + cardW} y2="368" stroke="#1b3b82" strokeWidth="2.25" />

                    <text
                      x={innerLeft}
                      y="404"
                      textAnchor="start"
                      fill="#141413"
                      fontSize="16"
                      fontWeight="700"
                      fontFamily="var(--font-sans, sans-serif)"
                    >
                      <tspan fill="#1b3b82">{st.id} </tspan>
                      {st.name}
                    </text>

                    <text
                      x={innerLeft}
                      y="444"
                      textAnchor="start"
                      fill="#78716c"
                      fontSize="12.5"
                      fontWeight="500"
                      fontFamily="var(--font-sans, sans-serif)"
                    >
                      {st.item1Label}
                    </text>
                    <text
                      x={innerLeft}
                      y="472"
                      textAnchor="start"
                      fill="#141413"
                      fontSize="13.5"
                      fontWeight="600"
                      fontFamily="var(--font-sans, sans-serif)"
                    >
                      {st.item1Value}
                    </text>
                  </g>
                );
              })}

              {/* ---------- 第三层：开放式复盘闭环栏 (y: 555..790，去掉外围大框与圆圈箭头，仅 1.5px 顶线 + 清晰 4 栏留白) ---------- */}
              <g>
                <text
                  x="16"
                  y="620"
                  textAnchor="start"
                  fill="#141413"
                  fontSize="16.5"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  复盘 · 策略与参数迭代
                </text>
                <text
                  x="236"
                  y="620"
                  textAnchor="start"
                  fill="#57534e"
                  fontSize="13.5"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  基于线上实盘审核结果持续改规则，不依赖单次静态配置
                </text>
                <text
                  x="1228"
                  y="620"
                  textAnchor="end"
                  fill="#1b3b82"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  每周 500+ 实盘样本回溯，持续校准 5 类策略
                </text>

                <line x1="16" y1="636" x2="1228" y2="636" stroke="#141413" strokeWidth="1.35" />

                {layer3Steps.map((step, idx) => {
                  const colW = 303;
                  const colX = 16 + idx * colW;
                  const textX = idx === 0 ? colX : colX + 20;
                  return (
                    <g key={step.id}>
                      {idx > 0 && (
                        <line
                          x1={colX}
                          y1="654"
                          x2={colX}
                          y2="758"
                          stroke="#e5e2da"
                          strokeWidth="1"
                        />
                      )}

                      <text
                        x={textX}
                        y="674"
                        textAnchor="start"
                        fill="#141413"
                        fontSize="15.5"
                        fontWeight="700"
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        <tspan fill="#1b3b82">{step.id} </tspan>
                        {step.title}
                      </text>
                      <text
                        x={textX}
                        y="708"
                        textAnchor="start"
                        fill="#292524"
                        fontSize="13.5"
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        {step.line1}
                      </text>
                      <text
                        x={textX}
                        y="736"
                        textAnchor="start"
                        fill="#57534e"
                        fontSize="13.5"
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

        {/* 移动端 / 平板端：开放式左对齐 3 层编辑式视图（去除卡片嵌套与机械居中） */}
        <div className="lg:hidden border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#cfcbc2]">
          {/* 第一层：审核 */}
          <div className="py-5 space-y-4">
            <div className="flex items-baseline justify-between border-b border-[#e5e2da] pb-2">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-semibold tracking-wider text-[#78716c]">第一层</span>
                <span className="text-base font-bold text-[#141413]">审核流程</span>
              </div>
              <span className="text-xs text-[#57534e]">前置打标 · 分级裁决</span>
            </div>

            <div className="divide-y divide-[#e5e2da]">
              <div className="py-2.5 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs font-semibold text-[#78716c] tabular-nums">01</span>
                  <div className="text-sm font-bold text-[#141413] mt-0.5">上标</div>
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#78716c] tabular-nums">02</span>
                  <div className="text-sm font-bold text-[#141413] mt-0.5">提款</div>
                </div>
              </div>

              <div className="py-3 space-y-2">
                <div className="text-sm font-bold text-[#1b3b82]">风险分数</div>
                <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm pt-1 border-t border-dashed border-[#e5e2da]">
                  <div>
                    <span className="text-[#57534e]">未超线</span>
                    <div className="font-bold text-[#141413] mt-0.5">➔ 秒级通过</div>
                  </div>
                  <div>
                    <span className="text-[#1b3b82] font-semibold">转人工</span>
                    <div className="font-bold text-[#141413] mt-0.5">➔ 03 初审</div>
                  </div>
                </div>
              </div>

              <div className="py-3 space-y-2">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#141413]">
                  <svg viewBox="0 0 20 22" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <circle cx="10" cy="4.5" r="3" fill="#f3f1ec" stroke="#292524" strokeWidth="1.6" />
                    <line x1="4" y1="10.5" x2="16" y2="10.5" stroke="#292524" strokeWidth="1.6" strokeLinecap="round" />
                    <line x1="10" y1="7.5" x2="10" y2="15" stroke="#292524" strokeWidth="1.6" />
                    <path d="M 5.5 20.5 L 10 15 L 14.5 20.5" fill="none" stroke="#292524" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>03 初审</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm pt-1 border-t border-dashed border-[#e5e2da]">
                  <div>
                    <span className="text-[#57534e]">初审拒绝</span>
                    <div className="font-bold text-[#141413] mt-0.5">➔ 拒绝出款</div>
                  </div>
                  <div>
                    <span className="text-[#57534e]">初审通过</span>
                    <div className="font-bold text-[#141413] mt-0.5">➔ 复审策略</div>
                  </div>
                </div>
              </div>

              <div className="py-3 space-y-2">
                <div className="text-sm font-bold text-[#1b3b82]">复审策略</div>
                <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm pt-1 border-t border-dashed border-[#e5e2da]">
                  <div>
                    <span className="text-[#57534e]">无需复审</span>
                    <div className="font-bold text-[#141413] mt-0.5">➔ 通过</div>
                  </div>
                  <div>
                    <span className="text-[#1b3b82] font-semibold">转复审</span>
                    <div className="flex items-center gap-1.5 font-bold text-[#141413] mt-0.5">
                      <svg viewBox="0 0 20 22" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
                        <circle cx="10" cy="4.5" r="3" fill="#f3f1ec" stroke="#292524" strokeWidth="1.6" />
                        <line x1="4" y1="10.5" x2="16" y2="10.5" stroke="#292524" strokeWidth="1.6" strokeLinecap="round" />
                        <line x1="10" y1="7.5" x2="10" y2="15" stroke="#292524" strokeWidth="1.6" />
                        <path d="M 5.5 20.5 L 10 15 L 14.5 20.5" fill="none" stroke="#292524" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>➔ 04 复审</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 grid grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="border-t-[1.5px] border-t-[#1b3b82] pt-2 space-y-1">
                  <div className="font-bold text-[#141413]">终局 · 通过</div>
                  <div className="font-semibold text-[#1b3b82]">违规策略 ➔ 违规预警</div>
                  <div className="text-[#57534e]">事后复核：警告</div>
                </div>
                <div className="border-t-[1.5px] border-t-[#141413] pt-2 space-y-1">
                  <div className="font-bold text-[#141413]">终局 · 拒绝</div>
                  <div className="font-semibold text-[#141413]">警告 · 扣款</div>
                </div>
              </div>
            </div>
          </div>

          {/* 第二层：策略 */}
          <div className="py-5 bg-[#f3f1ec] -mx-4 px-4 sm:mx-0 sm:px-5 space-y-4">
            <div className="flex items-baseline gap-2.5 border-b border-[#cfcbc2] pb-2">
              <span className="text-xs font-semibold tracking-wider text-[#78716c]">第二层</span>
              <span className="text-base font-bold text-[#141413]">策略支撑</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {layer2Strategies.map((st, idx) => (
                <div
                  key={st.id}
                  className={`border-t-[1.5px] border-t-[#1b3b82] pt-2.5 space-y-1 ${
                    idx === layer2Strategies.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="text-sm font-bold text-[#141413] tabular-nums">
                    <span className="text-[#1b3b82] mr-1.5">{st.id}</span>
                    {st.name}
                  </div>
                  <div className="text-xs sm:text-sm">
                    <span className="font-medium text-[#57534e] mr-1.5">{st.item1Label}：</span>
                    <span className="font-semibold text-[#141413] tabular-nums">{st.item1Value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 第三层：复盘 */}
          <div className="py-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-[1.5px] border-b-[#141413] pb-2">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-semibold tracking-wider text-[#78716c]">第三层</span>
                <span className="text-base font-bold text-[#141413]">复盘 · 策略与参数迭代</span>
              </div>
              <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">
                每周 500+ 实盘样本回溯 · 驱动 5 大策略调优
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y divide-[#e5e2da] sm:divide-y-0">
              {layer3Steps.map((step, idx) => (
                <div
                  key={step.id}
                  className={`py-2.5 sm:pr-4 space-y-1 ${
                    idx >= 2 ? "sm:border-t sm:border-[#e5e2da]" : ""
                  }`}
                >
                  <div className="text-sm font-bold tabular-nums text-[#141413]">
                    <span className="text-[#1b3b82] mr-1.5">{step.id}</span>
                    {step.title}
                  </div>
                  <div className="text-xs text-[#292524] leading-relaxed">{step.line1}</div>
                  <div className="text-xs text-[#57534e] leading-relaxed">{step.line2}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

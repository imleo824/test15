import React from "react";
import type {
  AgentCoverageStatus,
  NegativeScenarioKey,
} from "./AgentCloudShieldData";

export const AgentHarveyBall: React.FC<{
  status: AgentCoverageStatus;
  size?: number;
}> = ({ status, size = 16 }) => {
  if (status === 2) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="8" cy="8" r="6.5" fill="currentColor" />
        <path
          d="M4.9 8.2 L7.0 10.3 L11.2 5.9"
          fill="none"
          stroke="#1a365d"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="8"
        cy="8"
        r="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M5.1 8.2 L7.1 10.1 L10.9 6.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const NegativePlayScenarioTopology: React.FC<{
  scenarioKey: NegativeScenarioKey;
}> = ({ scenarioKey }) => {
  if (scenarioKey === "cross_external") {
    return (
      <svg
        viewBox="0 0 460 92"
        className="w-full max-w-[460px] h-auto block select-none"
        role="img"
        aria-label="站内站外之间拓扑：内部站点与外部站点之间存在数据壁垒，互不联通"
      >
        <defs>
          <marker
            id="neg-arrow-muted"
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path
              d="M1 1.5 L6.5 4 L1 6.5"
              fill="none"
              stroke="#78736a"
              strokeWidth="1.4"
            />
          </marker>
        </defs>
        {/* 左节点：内部站点 */}
        <rect
          x="8"
          y="20"
          width="152"
          height="54"
          fill="#fcfcfb"
          stroke="#141413"
          strokeWidth="1.2"
        />
        <text
          x="84"
          y="42"
          textAnchor="middle"
          fill="#141413"
          fontSize="13.5"
          fontWeight="600"
          fontFamily="var(--font-sans, sans-serif)"
        >
          内部站点
        </text>
        <text
          x="84"
          y="61"
          textAnchor="middle"
          fill="#52504c"
          fontSize="13"
          fontFamily="var(--font-sans, sans-serif)"
        >
          会员赢钱
        </text>

        {/* 中部：断链壁垒 */}
        <line
          x1="160"
          y1="47"
          x2="210"
          y2="47"
          stroke="#78736a"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <line
          x1="250"
          y1="47"
          x2="292"
          y2="47"
          stroke="#78736a"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          markerEnd="url(#neg-arrow-muted)"
        />
        <line
          x1="230"
          y1="8"
          x2="230"
          y2="86"
          stroke="#78736a"
          strokeWidth="1.15"
          strokeDasharray="3 3"
        />
        <rect x="195" y="34" width="70" height="26" fill="#fcfcfb" />
        <text
          x="230"
          y="51"
          textAnchor="middle"
          fill="#66635e"
          fontSize="13"
          fontWeight="600"
          fontFamily="var(--font-sans, sans-serif)"
        >
          信息断链
        </text>

        {/* 右节点：外部站点 */}
        <rect
          x="300"
          y="20"
          width="152"
          height="54"
          fill="#f5f3ef"
          stroke="#78736a"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <text
          x="376"
          y="42"
          textAnchor="middle"
          fill="#52504c"
          fontSize="13.5"
          fontWeight="600"
          fontFamily="var(--font-sans, sans-serif)"
        >
          外部站点
        </text>
        <text
          x="376"
          y="61"
          textAnchor="middle"
          fill="#66635e"
          fontSize="13"
          fontFamily="var(--font-sans, sans-serif)"
        >
          代理拿佣
        </text>
      </svg>
    );
  }

  const isSameSite = scenarioKey === "same_site";
  return (
    <svg
      viewBox="0 0 460 92"
      className="w-full max-w-[460px] h-auto block select-none"
      role="img"
      aria-label={
        isSameSite
          ? "同站两条代理线拓扑：A 线与 B 线同处同一站点统一边框内"
          : "站内站点之间拓扑：A 站与 B 站共处内部多站体系虚线边框内"
      }
    >
      <defs>
        <marker
          id={`neg-arrow-${scenarioKey}`}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path
            d="M1 1.5 L6.5 4 L1 6.5"
            fill="none"
            stroke="#1a365d"
            strokeWidth="1.5"
          />
        </marker>
        <marker
          id={`neg-arrow-rev-${scenarioKey}`}
          viewBox="0 0 8 8"
          refX="2"
          refY="4"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path
            d="M7 1.5 L1.5 4 L7 6.5"
            fill="none"
            stroke="#1a365d"
            strokeWidth="1.5"
          />
        </marker>
      </defs>

      {/* 外层统一边界容器 */}
      <rect
        x="4"
        y="6"
        width="452"
        height="80"
        fill="#f6f8fb"
        stroke="#1a365d"
        strokeWidth={isSameSite ? 1.5 : 1.15}
        strokeDasharray={isSameSite ? undefined : "5 3"}
      />
      <rect
        x="16"
        y="0"
        width={isSameSite ? 68 : 94}
        height="13"
        fill="#fcfcfb"
      />
      <text
        x="20"
        y="10.5"
        fill="#1a365d"
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-sans, sans-serif)"
      >
        {isSameSite ? "同一站点" : "内部多站体系"}
      </text>

      {/* 左节点 */}
      <rect
        x="18"
        y="22"
        width="146"
        height="50"
        fill="#fcfcfb"
        stroke={isSameSite ? "#1a365d" : "#141413"}
        strokeWidth="1.15"
      />
      <text
        x="91"
        y="43"
        textAnchor="middle"
        fill="#141413"
        fontSize="13.5"
        fontWeight="600"
        fontFamily="var(--font-sans, sans-serif)"
      >
        {isSameSite ? "A 线" : "A 站"}
      </text>
      <text
        x="91"
        y="61"
        textAnchor="middle"
        fill="#52504c"
        fontSize="13"
        fontFamily="var(--font-sans, sans-serif)"
      >
        会员赢钱
      </text>

      {/* 中部连接线 */}
      <line
        x1="171"
        y1="47"
        x2="289"
        y2="47"
        stroke="#1a365d"
        strokeWidth={isSameSite ? 1.6 : 1.3}
        strokeDasharray={isSameSite ? undefined : "4 2.5"}
        markerStart={`url(#neg-arrow-rev-${scenarioKey})`}
        markerEnd={`url(#neg-arrow-${scenarioKey})`}
      />
      <rect x="195" y="28" width="70" height="15" fill="#f6f8fb" />
      <text
        x="230"
        y="40"
        textAnchor="middle"
        fill="#1a365d"
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-sans, sans-serif)"
      >
        {isSameSite ? "同场比对" : "跨站对敲"}
      </text>

      {/* 右节点 */}
      <rect
        x="296"
        y="22"
        width="146"
        height="50"
        fill="#fcfcfb"
        stroke="#1a365d"
        strokeWidth="1.15"
      />
      <text
        x="369"
        y="43"
        textAnchor="middle"
        fill="#1a365d"
        fontSize="13.5"
        fontWeight="600"
        fontFamily="var(--font-sans, sans-serif)"
      >
        {isSameSite ? "B 线" : "B 站"}
      </text>
      <text
        x="369"
        y="61"
        textAnchor="middle"
        fill="#52504c"
        fontSize="13"
        fontFamily="var(--font-sans, sans-serif)"
      >
        代理拿佣
      </text>
    </svg>
  );
};

const PENTAGON_VERTICES = [
  {
    step: "01",
    label: "01 历史佣金",
    role: "收益基线",
    angleDeg: -90,
    anchor: "middle" as const,
    dx: 0,
    dy: -26,
  },
  {
    step: "02",
    label: "02 成员结构",
    role: "线体结构",
    angleDeg: -18,
    anchor: "start" as const,
    dx: 16,
    dy: -2,
  },
  {
    step: "03",
    label: "03 成员关联",
    role: "团伙聚类",
    angleDeg: 54,
    anchor: "start" as const,
    dx: 12,
    dy: 20,
  },
  {
    step: "04",
    label: "04 成员对打",
    role: "对冲识别",
    angleDeg: 126,
    anchor: "end" as const,
    dx: -12,
    dy: 20,
  },
  {
    step: "05",
    label: "05 代理成员关联",
    role: "主体关联",
    angleDeg: 198,
    anchor: "end" as const,
    dx: -14,
    dy: -2,
  },
];

const getPolygonPoints = (cx: number, cy: number, radius: number) =>
  PENTAGON_VERTICES.map((v) => {
    const rad = (v.angleDeg * Math.PI) / 180;
    return `${(cx + radius * Math.cos(rad)).toFixed(1)},${(
      cy +
      radius * Math.sin(rad)
    ).toFixed(1)}`;
  }).join(" ");

export const NegativePlayPentagonChart: React.FC = () => {
  const cx = 250;
  const cy = 200;
  const outerR = 114;

  const vertexCoords = PENTAGON_VERTICES.map((v) => {
    const rad = (v.angleDeg * Math.PI) / 180;
    return {
      ...v,
      x: cx + outerR * Math.cos(rad),
      y: cy + outerR * Math.sin(rad),
    };
  });

  // 非相邻顶点连线（呈现五维交叉印证）
  const crossEdges: Array<[number, number]> = [
    [0, 2],
    [0, 3],
    [1, 3],
    [1, 4],
    [2, 4],
  ];

  return (
    <svg
      viewBox="0 0 500 384"
      className="w-full max-w-[480px] h-auto block mx-auto select-none"
      role="img"
      aria-label="代理打负识别五维多边形示意：历史佣金、成员结构、成员关联、成员对打、代理成员关联五维交叉印证汇聚为异常评分"
    >
      {/* 同心辅助参考五边形 */}
      <polygon
        points={getPolygonPoints(cx, cy, outerR * 0.36)}
        fill="none"
        stroke="#ebe8e1"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <polygon
        points={getPolygonPoints(cx, cy, outerR * 0.68)}
        fill="none"
        stroke="#d6d3cc"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {/* 五条径向轴线 */}
      {vertexCoords.map((v) => (
        <line
          key={`axis-${v.step}`}
          x1={cx}
          y1={cy}
          x2={v.x}
          y2={v.y}
          stroke="#d6d3cc"
          strokeWidth="1"
        />
      ))}

      {/* 主五边形（五维等权联合判定示意） */}
      <polygon
        points={getPolygonPoints(cx, cy, outerR)}
        fill="#1a365d"
        fillOpacity="0.06"
        stroke="#1a365d"
        strokeWidth="1.75"
      />

      {/* 交叉印证连线 */}
      {crossEdges.map(([a, b]) => (
        <line
          key={`cross-${a}-${b}`}
          x1={vertexCoords[a].x}
          y1={vertexCoords[a].y}
          x2={vertexCoords[b].x}
          y2={vertexCoords[b].y}
          stroke="#1a365d"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      ))}

      {/* 中心汇聚锚点 */}
      <circle
        cx={cx}
        cy={cy}
        r="43"
        fill="#fcfcfb"
        stroke="#1a365d"
        strokeWidth="1.35"
      />
      <text
        x={cx}
        y={cy - 4}
        textAnchor="middle"
        fill="#1a365d"
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-sans, sans-serif)"
      >
        五维交叉
      </text>
      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        fill="#141413"
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-sans, sans-serif)"
      >
        异常评分
      </text>

      {/* 五个顶点与标签 */}
      {vertexCoords.map((v) => (
        <g key={`vertex-${v.step}`}>
          <circle
            cx={v.x}
            cy={v.y}
            r="5.2"
            fill="#1a365d"
            stroke="#fcfcfb"
            strokeWidth="2"
          />
          <text
            x={v.x + v.dx}
            y={v.y + v.dy}
            textAnchor={v.anchor}
            fill="#141413"
            fontSize="13.5"
            fontWeight="600"
            fontFamily="var(--font-sans, sans-serif)"
          >
            {v.label}
          </text>
          <text
            x={v.x + v.dx}
            y={v.y + v.dy + 17}
            textAnchor={v.anchor}
            fill="#66635e"
            fontSize="13"
            fontWeight="500"
            fontFamily="var(--font-sans, sans-serif)"
          >
            {v.role}
          </text>
        </g>
      ))}
    </svg>
  );
};

import React from "react";

interface IbcsSpanCalloutProps {
  /** X coordinate of start column center */
  x1: number;
  /** Y coordinate just above start column value label */
  y1: number;
  /** X coordinate of end column center */
  x2: number;
  /** Y coordinate just above end column value label */
  y2: number;
  /** Horizontal span rail Y coordinate (should sit safely above min(y1, y2)) */
  railY: number;
  /** Concise delta readout label, e.g. "-30.9%" or "Q1→Q4 -47.7%" */
  label: string;
  /** Visual accent color (defaults to IBCS Prussian blue #1a365d) */
  color?: string;
  /** Optional subtle box padding around text */
  fontSize?: number;
  /** Direction of vertical witness lines from rail toward target anchors */
  direction?: "down" | "up";
}

/**
 * IBCS 标准起止跨度变幅尺（Span Callout）：
 * 从起始柱顶（或标签上方）与终止柱顶各引出垂直参照引线，于上方水平横尺正中直标净变幅，
 * 终点引线末端以实心三角箭头指向落点，形成“基期 → 现期”视觉重心。
 * 当 direction="up" 时，横尺置于基线下方并向上引线指向目标柱底。
 */
export const IbcsSpanCalloutSvg: React.FC<IbcsSpanCalloutProps> = ({
  x1,
  y1,
  x2,
  y2,
  railY,
  label,
  color = "#1a365d",
  fontSize = 13,
  direction = "down",
}) => {
  if (
    !Number.isFinite(x1) ||
    !Number.isFinite(y1) ||
    !Number.isFinite(x2) ||
    !Number.isFinite(y2) ||
    !Number.isFinite(railY) ||
    Math.abs(x2 - x1) < 24
  ) {
    return null;
  }

  const midX = (x1 + x2) / 2;
  const isUp = direction === "up";
  const safeY1 = isUp ? Math.min(railY - 6, y1) : Math.max(railY + 6, y1);
  const safeY2 = isUp ? Math.min(railY - 9, y2) : Math.max(railY + 9, y2);
  const arrowSize = 3.1;
  const arrowHeadBaseY = isUp ? safeY2 + 5.5 : safeY2 - 5.5;

  // Compute clean rectangular mask width in SVG units so the text legibly interrupts the horizontal rail
  let charUnits = 0;
  for (const ch of label) {
    if (/[\u4e00-\u9fa5\u3000-\u303f\uff00-\uffef]/.test(ch)) {
      charUnits += 1.02;
    } else if (/[→←↑↓—–]/.test(ch)) {
      charUnits += 0.92;
    } else if (ch === "·") {
      charUnits += 0.42;
    } else {
      charUnits += 0.58;
    }
  }
  const boxWidth = Math.max(46, Math.ceil(charUnits * fontSize + 16));
  const boxHeight = Math.ceil(fontSize + 8);
  const boxTop = isUp ? railY - boxHeight / 2 : Math.max(0.5, railY - boxHeight / 2);

  return (
    <g className="ibcs-span-callout pointer-events-none select-none" aria-hidden="true">
      {/* Start vertical witness line + small anchor node */}
      <line
        x1={x1}
        y1={safeY1}
        x2={x1}
        y2={railY}
        stroke={color}
        strokeWidth={1.1}
        strokeOpacity={0.82}
      />
      <circle cx={x1} cy={safeY1} r={2.2} fill="#fcfcfb" stroke={color} strokeWidth={1.3} />

      {/* Horizontal span rail */}
      <line
        x1={x1}
        y1={railY}
        x2={x2}
        y2={railY}
        stroke={color}
        strokeWidth={1.25}
      />

      {/* End vertical witness line + pointer arrow */}
      <line
        x1={x2}
        y1={railY}
        x2={x2}
        y2={arrowHeadBaseY}
        stroke={color}
        strokeWidth={1.2}
      />
      <polygon
        points={`${x2 - arrowSize},${arrowHeadBaseY} ${x2 + arrowSize},${arrowHeadBaseY} ${x2},${safeY2}`}
        fill={color}
      />

      {/* Sharp-cornered archival readout straddling the horizontal rail */}
      <rect
        x={midX - boxWidth / 2}
        y={boxTop}
        width={boxWidth}
        height={boxHeight}
        fill="#fcfcfb"
        stroke={color}
        strokeWidth={0.95}
      />
      <text
        x={midX}
        y={boxTop + boxHeight / 2}
        dominantBaseline="central"
        textAnchor="middle"
        fill={color}
        fontSize={fontSize}
        fontWeight={700}
        fontFamily="var(--font-sans, sans-serif)"
        className="tabular-nums"
      >
        {label}
      </text>
    </g>
  );
};

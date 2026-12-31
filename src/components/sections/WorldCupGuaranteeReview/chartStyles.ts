export const reportPalette = {
  ink: "#141413",
  body: "#262523",
  muted: "#52504c",
  subtle: "#66635e",
  delta: "#78736a",
  stone: "#c7c4bc",
  line: "#d6d3cc",
  grid: "#ebe8e1",
  paper: "#fcfcfb",
  blue: "#1a365d",
} as const;

export const chartColors = {
  ink: reportPalette.ink,
  blue: reportPalette.blue,
  line: reportPalette.line,
  grid: reportPalette.grid,
};

export const ibcsColors = {
  baseline: reportPalette.stone, // 基线 / 前期实绩（26 Q1–Q2）
  peak: reportPalette.muted, // 季度值 / 压力峰期（26 Q3）
  actual: reportPalette.blue, // 期末值 / 当期重点实绩（26 Q4）
  ink: reportPalette.ink, // 全年累计 / 汇总总量
  delta: reportPalette.delta, // 净变动 / 次级对比项
  targetFill: reportPalette.paper, // 目标值（白底空心）
  targetStroke: reportPalette.blue, // 目标值（普鲁士蓝虚线描边）
};

export const chartSeriesColors = {
  primary: reportPalette.ink,
  secondary: reportPalette.blue,
  tertiary: reportPalette.subtle,
  trend: reportPalette.ink,
};

export const chartAxisTick = {
  fill: "#52504c",
  fontWeight: 500,
  fontSize: 13,
  fontFamily: "var(--font-sans, sans-serif)",
};

const chartLabelStyle = {
  fill: "#262523",
  fontWeight: 600,
  fontSize: 13,
  fontFamily: "var(--font-sans, sans-serif)",
  paintOrder: "stroke fill",
  stroke: "#fcfcfb",
  strokeWidth: 3.5,
  strokeLinejoin: "round" as const,
};

const chartLabelEmphasisStyle = {
  ...chartLabelStyle,
  fill: "#1a365d",
  fontWeight: 700,
};

export const getChartLabelStyle = (
  value: number,
  values: number[],
  options: { highlight?: "max" | "min" | "none" } = {},
) => {
  const { highlight = "max" } = options;
  const finiteValues = values.filter((item) => Number.isFinite(item));

  if (highlight !== "none" && finiteValues.length > 0) {
    const targetValue = highlight === "min" ? Math.min(...finiteValues) : Math.max(...finiteValues);
    if (value === targetValue) {
      return chartLabelEmphasisStyle;
    }
  }

  return chartLabelStyle;
};

export const chartTooltipStyle = {
  backgroundColor: "#fcfcfb",
  color: chartColors.ink,
  borderRadius: "0px",
  border: `1px solid ${chartColors.ink}`,
  boxShadow: "none",
  padding: "8px 12px",
  lineHeight: 1.5,
  fontWeight: 500,
  fontSize: "13.5px",
  fontFamily: "var(--font-sans, sans-serif)",
};

export const chartTooltipLabelStyle = {
  color: chartColors.ink,
  fontWeight: 700,
  marginBottom: "2px",
};

export const chartTooltipItemStyle = {
  color: chartColors.ink,
  padding: "1px 0",
};

export const chartBarRadius = {
  standard: [0, 0, 0, 0] as [number, number, number, number],
};

export interface RechartsAxisTickProps {
  x?: number | string;
  y?: number | string;
  payload?: { value?: string | number };
}

export interface RechartsBarShapeProps<TPayload = Record<string, unknown>> {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: TPayload;
}

export interface RechartsDotProps {
  cx?: number;
  cy?: number;
  index?: number;
  value?: number | string | null;
}

export interface RechartsLabelProps {
  x?: number | string;
  y?: number | string;
  width?: number | string;
  height?: number | string;
  value?: string | number | boolean | null | undefined;
  index?: number;
}




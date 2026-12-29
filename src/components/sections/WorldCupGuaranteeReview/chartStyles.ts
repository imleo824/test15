export const chartColors = {
  ink: "#141413",
  blue: "#1a365d",
  line: "#d6d3cc",
  grid: "#ebe8e1",
};

export const ibcsColors = {
  baseline: "#c7c4bc", // 基线 / 前期实绩（26 Q1–Q2）
  peak: "#52504c", // 季度值 / 压力峰期（26 Q3）
  actual: "#1a365d", // 期末值 / 当期重点实绩（26 Q4）
  ink: "#141413", // 全年累计 / 汇总总量
  delta: "#78736a", // 净变动 / 次级对比项
  targetFill: "#fcfcfb", // 目标值（白底空心）
  targetStroke: "#1a365d", // 目标值（普鲁士蓝虚线描边）
};

export const DATA_SEMANTIC_ITEMS = [
  { label: "基线（Q1–Q2）", color: ibcsColors.baseline, shape: "rect" as const },
  { label: "季度值（Q3 峰期）", color: ibcsColors.peak, shape: "rect" as const },
  { label: "期末值（Q4 现状）", color: ibcsColors.actual, shape: "rect" as const },
  { label: "全年累计 / 合计", color: ibcsColors.ink, shape: "rect" as const },
  { label: "目标值（27 计划）", color: ibcsColors.targetStroke, shape: "target" as const },
];

export const chartSeriesColors = {
  primary: "#141413",
  secondary: "#1a365d",
  tertiary: "#66635e",
  trend: "#141413",
};

export const chartAxisTick = {
  fill: "#52504c",
  fontWeight: 500,
  fontSize: 12.5,
};

const chartLabelStyle = {
  fill: "#262523",
  fontWeight: 600,
  fontSize: 12.5,
  fontFamily: "var(--font-sans, sans-serif)",
  paintOrder: "stroke fill",
  stroke: "#fcfcfb",
  strokeWidth: 3.5,
  strokeLinejoin: "round",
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
  fontWeight: 500,
  fontSize: "13.5px",
};

export const chartTooltipItemStyle = {
  color: chartColors.ink,
};

export const chartBarRadius = {
  standard: [0, 0, 0, 0] as [number, number, number, number],
};

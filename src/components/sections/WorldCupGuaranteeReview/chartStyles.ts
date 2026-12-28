export const chartColors = {
  ink: "#141413",
  blue: "#1a365d",
  line: "#d6d3cc",
  grid: "#ebe8e1",
};

export const ibcsColors = {
  baseline: "#c7c4bc", // PY / 前期基线实绩（Q1–Q2）
  peak: "#52504c", // 压力峰期 / 过渡态（Q3 赛事期）
  actual: "#1a365d", // 本期重点实绩 / 向好状态（Q4 云盾态）
  ink: "#141413", // 汇总总量 / 基准主线
  delta: "#78736a", // 瀑布净变动 / 次级对比项
  targetFill: "#fcfcfb", // PL / 规划目标白底空心
  targetStroke: "#1a365d", // PL / 规划目标普鲁士蓝虚线描边
};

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

export const chartMargins = {
  compact: { top: 32, right: 20, left: 8, bottom: 8 },
};

export const chartBarSize = {
  grouped: 28,
};

export const chartBarRadius = {
  standard: [0, 0, 0, 0] as [number, number, number, number],
};

export const chartColors = {
  ink: "#141413",
  blue: "#1b3b82",
  line: "#cfcbc2",
  grid: "#e5e2da",
};

export const chartSeriesColors = {
  primary: "#141413",
  secondary: "#1b3b82",
  tertiary: "#78716c",
  trend: "#141413",
};

export const chartAxisTick = {
  fill: "#292524",
  fontWeight: 500,
  fontSize: 14,
};

const chartLabelStyle = {
  fill: "#141413",
  fontWeight: 600,
  fontSize: 14.5,
  fontFamily: "var(--font-sans, sans-serif)",
  paintOrder: "stroke fill",
  stroke: "#faf9f6",
  strokeWidth: 4,
  strokeLinejoin: "round",
};

const chartLabelEmphasisStyle = {
  ...chartLabelStyle,
  fill: "#1b3b82",
  fontWeight: 700,
};

const chartLabelRiskStyle = {
  ...chartLabelStyle,
  fill: "#141413",
  fontWeight: 700,
};

export const getChartLabelStyle = (
  value: number,
  values: number[],
  options: { highlight?: "max" | "min" | "none"; riskBelowZero?: boolean } = {},
) => {
  const { highlight = "max", riskBelowZero = true } = options;
  const finiteValues = values.filter((item) => Number.isFinite(item));

  if (riskBelowZero && value < 0) {
    return chartLabelRiskStyle;
  }

  if (highlight !== "none" && finiteValues.length > 0) {
    const targetValue = highlight === "min" ? Math.min(...finiteValues) : Math.max(...finiteValues);
    if (value === targetValue) {
      return chartLabelEmphasisStyle;
    }
  }

  return chartLabelStyle;
};

export const chartTooltipStyle = {
  backgroundColor: "#ffffff",
  color: chartColors.ink,
  borderRadius: "0px",
  border: `1px solid ${chartColors.line}`,
  boxShadow: "none",
  fontWeight: 500,
  fontSize: "14px",
};

export const chartTooltipItemStyle = {
  color: chartColors.ink,
};

export const chartMargins = {
  compact: { top: 40, right: 24, left: 12, bottom: 10 },
};

export const chartBarSize = {
  grouped: 32,
};

export const chartBarRadius = {
  standard: [0, 0, 0, 0] as [number, number, number, number],
};

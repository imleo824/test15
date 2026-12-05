export const chartColors = {
  ink: "#0f172a",
  blue: "#1e40af",
  line: "#cbd5e1",
  grid: "#e2e8f0",
};

export const chartSeriesColors = {
  primary: "#0f172a",
  secondary: "#1e40af",
  tertiary: "#64748b",
  trend: "#0f172a",
};

export const chartAxisTick = {
  fill: "#1e293b",
  fontWeight: 500,
  fontSize: 14,
};

const chartLabelStyle = {
  fill: "#0f172a",
  fontWeight: 600,
  fontSize: 14.5,
  fontFamily: "var(--font-sans, sans-serif)",
  paintOrder: "stroke fill",
  stroke: "#ffffff",
  strokeWidth: 4,
  strokeLinejoin: "round",
};

const chartLabelEmphasisStyle = {
  ...chartLabelStyle,
  fill: "#1e40af",
  fontWeight: 700,
};

const chartLabelRiskStyle = {
  ...chartLabelStyle,
  fill: "#b91c1c",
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
  borderRadius: "2px",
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
  standard: [1, 1, 0, 0] as [number, number, number, number],
};

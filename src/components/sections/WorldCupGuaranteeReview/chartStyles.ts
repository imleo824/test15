export const chartColors = {
  ink: "#141413",
  blue: "#1a365d",
  line: "#d6d3cc",
  grid: "#e7e4de",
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

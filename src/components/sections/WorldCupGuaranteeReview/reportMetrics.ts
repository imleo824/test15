export const HEADCOUNT = {
  baseline25Q4: 523,
  q1: 503,
  q2: 484,
  q3: 456,
  q4: 316,
  netDelta: -207,
  netPct: "−39.6%",
  outsourceByQuarter: {
    q0_25Q4: 133,
    q1: 131,
    q2: 119,
    q3: 100,
    q4: 0,
  },
  remoteByQuarter: {
    q0_25Q4: 85,
    q1: 5,
    q2: 0,
    q3: 0,
    q4: 0,
  },
  /** 场地在职（仅 S/D/F/T 四地统计人数；25 Q4 为对比基线） */
  siteByQuarter: {
    S: { q0_25Q4: 146, q1: 218, q2: 239, q3: 211, q4: 180 },
    D: { q0_25Q4: 80, q1: 76, q2: 71, q3: 115, q4: 131 },
    F: { q0_25Q4: 35, q1: 50, q2: 52, q3: 24, q4: 1 },
    T: { q0_25Q4: 44, q1: 21, q2: 3, q3: 6, q4: 2 },
  },
  onsiteTotal: {
    q0_25Q4: 305,
    q1: 365,
    q2: 365,
    q3: 356,
    q4: 314,
  },
} as const;

const roundTo = (n: number, decimals: number) => {
  const factor = 10 ** decimals;
  return Math.round(n * factor) / factor;
};

const formatSignedPct = (from: number, to: number, decimals = 1) => {
  const pct = ((to - from) / from) * 100;
  return `${pct >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(decimals)}%`;
};

const formatSignedDiff = (from: number, to: number, decimals: number) => {
  const diff = to - from;
  return `${diff >= 0 ? "+" : "−"}${Math.abs(diff).toFixed(decimals)}`;
};

type RoleEntry = {
  orders: number;
  errorAmountYuan: number;
};

type ErrorStatsEntry = {
  errors: number;
  ratePct: number;
};

export interface MonthlyAuditRaw2026 {
  month: string;
  label: string;
  quarter: "q1" | "q2" | "q3" | "q4";
  hq: RoleEntry;
  remote: RoleEntry;
  outsource: RoleEntry;
  system: RoleEntry;
  manual: RoleEntry;
  totalAmountYuan: number;
  totalErrorsWithFlow: {
    system: ErrorStatsEntry;
    hq: ErrorStatsEntry;
    remote: ErrorStatsEntry;
    outsource: ErrorStatsEntry;
    manual: ErrorStatsEntry;
  };
  arbitrageErrorsNoFlow: {
    system: ErrorStatsEntry;
    hq: ErrorStatsEntry;
    remote: ErrorStatsEntry;
    outsource: ErrorStatsEntry;
    manual: ErrorStatsEntry;
  };
}

/** 26 年 1–12 月完整月度原始明细底表（全站唯一数据源，含总错误带流水 & 套利错误不带流水） */
export const RAW_2026_MONTHLY: readonly MonthlyAuditRaw2026[] = [
  {
    month: "26-01",
    label: "26年1月",
    quarter: "q1",
    hq: { orders: 1418359, errorAmountYuan: 1949918 },
    remote: { orders: 328436, errorAmountYuan: 896591 },
    outsource: { orders: 455726, errorAmountYuan: 956809 },
    system: { orders: 2266146, errorAmountYuan: 1535512 },
    manual: { orders: 2202521, errorAmountYuan: 3803318 },
    totalAmountYuan: 5338830,
    totalErrorsWithFlow: {
      system: { errors: 7948, ratePct: 0.351 },
      hq: { errors: 11342, ratePct: 0.800 },
      remote: { errors: 6273, ratePct: 1.910 },
      outsource: { errors: 9400, ratePct: 2.063 },
      manual: { errors: 27015, ratePct: 1.227 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 7923, ratePct: 0.350 },
      hq: { errors: 2502, ratePct: 0.176 },
      remote: { errors: 1738, ratePct: 0.529 },
      outsource: { errors: 2414, ratePct: 0.530 },
      manual: { errors: 6654, ratePct: 0.302 },
    },
  },
  {
    month: "26-02",
    label: "26年2月",
    quarter: "q1",
    hq: { orders: 1639307, errorAmountYuan: 1455948 },
    remote: { orders: 227209, errorAmountYuan: 191988 },
    outsource: { orders: 368929, errorAmountYuan: 474968 },
    system: { orders: 1864108, errorAmountYuan: 651650 },
    manual: { orders: 2235445, errorAmountYuan: 2122904 },
    totalAmountYuan: 2774554,
    totalErrorsWithFlow: {
      system: { errors: 2931, ratePct: 0.157 },
      hq: { errors: 11343, ratePct: 0.692 },
      remote: { errors: 2760, ratePct: 1.215 },
      outsource: { errors: 6013, ratePct: 1.630 },
      manual: { errors: 20116, ratePct: 0.900 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 2921, ratePct: 0.157 },
      hq: { errors: 2475, ratePct: 0.151 },
      remote: { errors: 653, ratePct: 0.287 },
      outsource: { errors: 1268, ratePct: 0.344 },
      manual: { errors: 4396, ratePct: 0.197 },
    },
  },
  {
    month: "26-03",
    label: "26年3月",
    quarter: "q1",
    hq: { orders: 1551222, errorAmountYuan: 4071522 },
    remote: { orders: 191114, errorAmountYuan: 172855 },
    outsource: { orders: 552686, errorAmountYuan: 655294 },
    system: { orders: 2338934, errorAmountYuan: 902754 },
    manual: { orders: 2295022, errorAmountYuan: 4899671 },
    totalAmountYuan: 5802425,
    totalErrorsWithFlow: {
      system: { errors: 3148, ratePct: 0.135 },
      hq: { errors: 12204, ratePct: 0.787 },
      remote: { errors: 2220, ratePct: 1.162 },
      outsource: { errors: 9499, ratePct: 1.719 },
      manual: { errors: 23923, ratePct: 1.042 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 3136, ratePct: 0.134 },
      hq: { errors: 2753, ratePct: 0.177 },
      remote: { errors: 523, ratePct: 0.274 },
      outsource: { errors: 1888, ratePct: 0.342 },
      manual: { errors: 5164, ratePct: 0.225 },
    },
  },
  {
    month: "26-04",
    label: "26年4月",
    quarter: "q2",
    hq: { orders: 1763347, errorAmountYuan: 1762236 },
    remote: { orders: 0, errorAmountYuan: 0 },
    outsource: { orders: 504133, errorAmountYuan: 546351 },
    system: { orders: 2299427, errorAmountYuan: 855409 },
    manual: { orders: 2267480, errorAmountYuan: 2308587 },
    totalAmountYuan: 3163996,
    totalErrorsWithFlow: {
      system: { errors: 2798, ratePct: 0.122 },
      hq: { errors: 13042, ratePct: 0.740 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 9541, ratePct: 1.893 },
      manual: { errors: 22583, ratePct: 0.996 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 2774, ratePct: 0.121 },
      hq: { errors: 3280, ratePct: 0.186 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 1541, ratePct: 0.306 },
      manual: { errors: 4821, ratePct: 0.213 },
    },
  },
  {
    month: "26-05",
    label: "26年5月",
    quarter: "q2",
    hq: { orders: 1655355, errorAmountYuan: 1918600 },
    remote: { orders: 0, errorAmountYuan: 0 },
    outsource: { orders: 485238, errorAmountYuan: 411042 },
    system: { orders: 2545059, errorAmountYuan: 961256 },
    manual: { orders: 2140593, errorAmountYuan: 2329642 },
    totalAmountYuan: 3290898,
    totalErrorsWithFlow: {
      system: { errors: 2079, ratePct: 0.082 },
      hq: { errors: 12493, ratePct: 0.755 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 9482, ratePct: 1.954 },
      manual: { errors: 21975, ratePct: 1.027 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 2028, ratePct: 0.080 },
      hq: { errors: 3093, ratePct: 0.187 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 1085, ratePct: 0.224 },
      manual: { errors: 4178, ratePct: 0.195 },
    },
  },
  {
    month: "26-06",
    label: "26年6月",
    quarter: "q2",
    hq: { orders: 2570391, errorAmountYuan: 2529774 },
    remote: { orders: 0, errorAmountYuan: 0 },
    outsource: { orders: 449024, errorAmountYuan: 231439 },
    system: { orders: 2803462, errorAmountYuan: 900437 },
    manual: { orders: 3019415, errorAmountYuan: 2761213 },
    totalAmountYuan: 3661650,
    totalErrorsWithFlow: {
      system: { errors: 3111, ratePct: 0.111 },
      hq: { errors: 21229, ratePct: 0.826 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 9093, ratePct: 2.025 },
      manual: { errors: 30322, ratePct: 1.004 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 3008, ratePct: 0.107 },
      hq: { errors: 4328, ratePct: 0.168 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 449, ratePct: 0.100 },
      manual: { errors: 4777, ratePct: 0.158 },
    },
  },
  {
    month: "26-07",
    label: "26年7月",
    quarter: "q3",
    hq: { orders: 2705666, errorAmountYuan: 5638155 },
    remote: { orders: 0, errorAmountYuan: 0 },
    outsource: { orders: 577268, errorAmountYuan: 396772 },
    system: { orders: 2493461, errorAmountYuan: 634160 },
    manual: { orders: 3282934, errorAmountYuan: 6034927 },
    totalAmountYuan: 6669087,
    totalErrorsWithFlow: {
      system: { errors: 2865, ratePct: 0.115 },
      hq: { errors: 23455, ratePct: 0.867 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 11407, ratePct: 1.976 },
      manual: { errors: 34862, ratePct: 1.062 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 2727, ratePct: 0.109 },
      hq: { errors: 5420, ratePct: 0.200 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 767, ratePct: 0.133 },
      manual: { errors: 6187, ratePct: 0.188 },
    },
  },
  {
    month: "26-08",
    label: "26年8月",
    quarter: "q3",
    hq: { orders: 2072673, errorAmountYuan: 4100107 },
    remote: { orders: 0, errorAmountYuan: 0 },
    outsource: { orders: 622387, errorAmountYuan: 571342 },
    system: { orders: 2165622, errorAmountYuan: 571372 },
    manual: { orders: 2695060, errorAmountYuan: 4671449 },
    totalAmountYuan: 5242821,
    totalErrorsWithFlow: {
      system: { errors: 2636, ratePct: 0.122 },
      hq: { errors: 21082, ratePct: 1.017 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 12453, ratePct: 2.001 },
      manual: { errors: 33535, ratePct: 1.244 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 2486, ratePct: 0.115 },
      hq: { errors: 5426, ratePct: 0.262 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 1056, ratePct: 0.170 },
      manual: { errors: 6482, ratePct: 0.241 },
    },
  },
  {
    month: "26-09",
    label: "26年9月",
    quarter: "q3",
    hq: { orders: 1708569, errorAmountYuan: 1785319 },
    remote: { orders: 0, errorAmountYuan: 0 },
    outsource: { orders: 317679, errorAmountYuan: 135313 },
    system: { orders: 2536521, errorAmountYuan: 651426 },
    manual: { orders: 2026248, errorAmountYuan: 1920632 },
    totalAmountYuan: 2572058,
    totalErrorsWithFlow: {
      system: { errors: 1833, ratePct: 0.072 },
      hq: { errors: 16228, ratePct: 0.950 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 4895, ratePct: 1.541 },
      manual: { errors: 21123, ratePct: 1.042 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 1711, ratePct: 0.067 },
      hq: { errors: 3361, ratePct: 0.197 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 419, ratePct: 0.132 },
      manual: { errors: 3780, ratePct: 0.187 },
    },
  },
  {
    month: "26-10",
    label: "26年10月",
    quarter: "q4",
    hq: { orders: 1912236, errorAmountYuan: 2361744 },
    remote: { orders: 0, errorAmountYuan: 0 },
    outsource: { orders: 0, errorAmountYuan: 0 },
    system: { orders: 2864440, errorAmountYuan: 581680 },
    manual: { orders: 1912236, errorAmountYuan: 2361744 },
    totalAmountYuan: 2943424,
    totalErrorsWithFlow: {
      system: { errors: 2003, ratePct: 0.070 },
      hq: { errors: 16992, ratePct: 0.889 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 0, ratePct: 0 },
      manual: { errors: 16992, ratePct: 0.889 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 1647, ratePct: 0.057 },
      hq: { errors: 3817, ratePct: 0.200 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 0, ratePct: 0 },
      manual: { errors: 3817, ratePct: 0.200 },
    },
  },
  {
    month: "26-11",
    label: "26年11月",
    quarter: "q4",
    hq: { orders: 1682981, errorAmountYuan: 2013089 },
    remote: { orders: 0, errorAmountYuan: 0 },
    outsource: { orders: 0, errorAmountYuan: 0 },
    system: { orders: 2999356, errorAmountYuan: 833115 },
    manual: { orders: 1682981, errorAmountYuan: 2013089 },
    totalAmountYuan: 2846204,
    totalErrorsWithFlow: {
      system: { errors: 2124, ratePct: 0.071 },
      hq: { errors: 12852, ratePct: 0.764 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 0, ratePct: 0 },
      manual: { errors: 12852, ratePct: 0.764 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 1541, ratePct: 0.051 },
      hq: { errors: 2879, ratePct: 0.171 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 0, ratePct: 0 },
      manual: { errors: 2879, ratePct: 0.171 },
    },
  },
  {
    month: "26-12",
    label: "26年12月",
    quarter: "q4",
    hq: { orders: 1477192, errorAmountYuan: 1233496 },
    remote: { orders: 0, errorAmountYuan: 0 },
    outsource: { orders: 0, errorAmountYuan: 0 },
    system: { orders: 2744632, errorAmountYuan: 294074 },
    manual: { orders: 1477192, errorAmountYuan: 1233496 },
    totalAmountYuan: 1527570,
    totalErrorsWithFlow: {
      system: { errors: 1194, ratePct: 0.044 },
      hq: { errors: 9094, ratePct: 0.616 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 0, ratePct: 0 },
      manual: { errors: 9094, ratePct: 0.616 },
    },
    arbitrageErrorsNoFlow: {
      system: { errors: 949, ratePct: 0.035 },
      hq: { errors: 2030, ratePct: 0.137 },
      remote: { errors: 0, ratePct: 0 },
      outsource: { errors: 0, ratePct: 0 },
      manual: { errors: 2030, ratePct: 0.137 },
    },
  },
];

export const RAW_26Q4_MONTHLY = RAW_2026_MONTHLY.filter((m) => m.quarter === "q4");

const aggregate2026Quarter = (q: "q1" | "q2" | "q3" | "q4") => {
  const rows = RAW_2026_MONTHLY.filter((m) => m.quarter === q);
  return {
    system: {
      orders: rows.reduce((s, m) => s + m.system.orders, 0),
      errors: rows.reduce((s, m) => s + m.totalErrorsWithFlow.system.errors, 0),
      amountBw: roundTo(rows.reduce((s, m) => s + m.system.errorAmountYuan, 0) / 1_000_000, 2),
    },
    manual: {
      orders: rows.reduce((s, m) => s + m.manual.orders, 0),
      errors: rows.reduce((s, m) => s + m.totalErrorsWithFlow.manual.errors, 0),
      amountBw: roundTo(rows.reduce((s, m) => s + m.manual.errorAmountYuan, 0) / 1_000_000, 2),
    },
    totalAmountBw: roundTo(rows.reduce((s, m) => s + m.totalAmountYuan, 0) / 1_000_000, 2),
  };
};

/** 26 年各季度审核汇总底表（由 RAW_2026_MONTHLY 自动汇总推导，全站唯一数据源） */
export const QUARTERLY_AUDIT_RAW = {
  q1: {
    quarter: "26 Q1",
    periodNote: "1–3 月合计",
    subRange: "",
    ...aggregate2026Quarter("q1"),
  },
  q2: {
    quarter: "26 Q2",
    periodNote: "4–6 月合计",
    subRange: "",
    ...aggregate2026Quarter("q2"),
  },
  q3: {
    quarter: "26 Q3",
    periodNote: "7–9 月合计",
    subRange: "世界杯",
    ...aggregate2026Quarter("q3"),
  },
  q4: {
    quarter: "26 Q4",
    periodNote: "10–12 月合计",
    subRange: "云盾启动",
    ...aggregate2026Quarter("q4"),
  },
} as const;

type QuarterKey = keyof typeof QUARTERLY_AUDIT_RAW;

const deriveQuarter = (key: QuarterKey) => {
  const raw = QUARTERLY_AUDIT_RAW[key];
  const totalOrders = raw.system.orders + raw.manual.orders;
  const totalErrors = raw.system.errors + raw.manual.errors;
  const sysRate = roundTo((raw.system.errors / raw.system.orders) * 100, 3);
  const manualRate = roundTo((raw.manual.errors / raw.manual.orders) * 100, 3);
  const totalRate = roundTo((totalErrors / totalOrders) * 100, 3);
  const sysSharePct = roundTo((raw.system.orders / totalOrders) * 100, 2);

  return {
    key,
    quarter: raw.quarter,
    periodNote: raw.periodNote,
    subRange: raw.subRange,
    totalOrders,
    totalErrors,
    totalAmountBw: raw.totalAmountBw,
    totalRate,
    sysSharePct,
    sysShareLabel: `${sysSharePct.toFixed(1)}%`,
    system: {
      ...raw.system,
      rate: sysRate,
      rateLabel: `${sysRate.toFixed(3)}%`,
      volumeWan: roundTo(raw.system.orders / 10000, 2),
      volumeLabel: `${Math.round(raw.system.orders / 10000)}w`,
    },
    manual: {
      ...raw.manual,
      rate: manualRate,
      rateLabel: `${manualRate.toFixed(3)}%`,
      volumeWan: roundTo(raw.manual.orders / 10000, 2),
      volumeLabel: `${Math.round(raw.manual.orders / 10000)}w`,
    },
  };
};

export const QUARTER_METRICS = {
  q1: deriveQuarter("q1"),
  q2: deriveQuarter("q2"),
  q3: deriveQuarter("q3"),
  q4: deriveQuarter("q4"),
} as const;

export const QUARTER_METRICS_LIST = [
  QUARTER_METRICS.q1,
  QUARTER_METRICS.q2,
  QUARTER_METRICS.q3,
  QUARTER_METRICS.q4,
] as const;

/** 27 年季度规划目标与近期最新实绩（全站唯一数据源） */
export const PLAN_2027 = {
  headcount: { q1: 300, q2: 275, q3: 240, q4: 200 },
  autoReleasePct: { q1: 70.0, q2: 75.0, q3: 80.0, q4: 80.0 },
  totalRatePct: { q1: 0.300, q2: 0.270, q3: 0.240, q4: 0.200 },
  sysRatePct: { q1: 0.050, q2: 0.045, q3: 0.040, q4: 0.035 },
  manualRatePct: { q1: 0.700, q2: 0.600, q3: 0.450, q4: 0.300 },
  totalAmountBw: { q1: 6.50, q2: 5.50, q3: 4.40, q4: 3.00 },
  sysAmountBw: { q1: 1.60, q2: 1.50, q3: 1.40, q4: 1.20 },
  manualAmountBw: { q1: 4.90, q2: 4.00, q3: 3.00, q4: 1.80 },
  overallDurationMin: { q1: 2.74, q2: 2.52, q3: 2.29, q4: 2.07 },
  manualDurationCapMin: 12,
  manualVolumeQ4CapWan: 300,
  recentActual: {
    autoReleasePct: 67.0,
    sysRatePct: 0.044,
    manualRatePct: 0.616,
  },
} as const;


export const TIMING_METRICS = {
  overallQ1: 4.16,
  overallQ2: 4.05,
  overallQ3: 4.07,
  overallQ4: 2.96,
  overallDelta: formatSignedDiff(4.16, 2.96, 2),
  overallPct: formatSignedPct(4.16, 2.96),
  manualQ1: 9.43,
  manualQ2: 8.70,
  manualQ3: 9.15,
  manualQ4: 9.97,
  manualDelta: formatSignedDiff(9.43, 9.97, 2),
  manualPct: formatSignedPct(9.43, 9.97),
} as const;

/** 25 Q4 月度原始明细底表（25 年 10 / 11 / 12 月，全站唯一数据源） */
export const RAW_25Q4_MONTHLY = [
  {
    month: "25-10",
    label: "25年10月",
    hq: { orders: 1039275, errors: 5635, amountYuan: 1602423 },
    remote: { orders: 664830, errors: 9038, amountYuan: 1341048 },
    outsource: { orders: 567989, errors: 8369, amountYuan: 1240619 },
    system: { orders: 2828516, errors: 7738, amountYuan: 1819918 },
    manual: { orders: 2272094, errors: 23042, amountYuan: 4184090 },
    totalAmountYuan: 6004008,
  },
  {
    month: "25-11",
    label: "25年11月",
    hq: { orders: 1070668, errors: 5534, amountYuan: 2091703 },
    remote: { orders: 586947, errors: 9555, amountYuan: 1667873 },
    outsource: { orders: 510807, errors: 8767, amountYuan: 1276559 },
    system: { orders: 2623780, errors: 7712, amountYuan: 981013 },
    manual: { orders: 2168422, errors: 23856, amountYuan: 5036135 },
    totalAmountYuan: 6017148,
  },
  {
    month: "25-12",
    label: "25年12月",
    hq: { orders: 1480247, errors: 9225, amountYuan: 2649954 },
    remote: { orders: 357790, errors: 9677, amountYuan: 1669819 },
    outsource: { orders: 421361, errors: 7625, amountYuan: 788499 },
    system: { orders: 2698314, errors: 8074, amountYuan: 1122571 },
    manual: { orders: 2259398, errors: 26527, amountYuan: 5108272 },
    totalAmountYuan: 6230843,
  },
] as const;

const deriveRole25Q4 = (key: "hq" | "remote" | "outsource" | "system" | "manual") => {
  const orders = RAW_25Q4_MONTHLY.reduce((s, m) => s + m[key].orders, 0);
  const errors = RAW_25Q4_MONTHLY.reduce((s, m) => s + m[key].errors, 0);
  const amountYuan = RAW_25Q4_MONTHLY.reduce((s, m) => s + m[key].amountYuan, 0);
  const rate = roundTo((errors / orders) * 100, 3);
  return {
    orders,
    errors,
    amountYuan,
    amountBw: roundTo(amountYuan / 1_000_000, 2),
    rate,
    rateLabel: `${rate.toFixed(3)}%`,
    volumeWan: roundTo(orders / 10000, 2),
    volumeLabel: `${Math.round(orders / 10000)}w`,
  };
};

const q25Sys = deriveRole25Q4("system");
const q25Man = deriveRole25Q4("manual");
const q25TotalOrders = q25Sys.orders + q25Man.orders;
const q25TotalErrors = q25Sys.errors + q25Man.errors;
const q25TotalAmountYuan = RAW_25Q4_MONTHLY.reduce((s, m) => s + m.totalAmountYuan, 0);
const q25TotalRate = roundTo((q25TotalErrors / q25TotalOrders) * 100, 3);
const q25TotalAmountBw = roundTo(q25TotalAmountYuan / 1_000_000, 2);
const q25SysSharePct = roundTo((q25Sys.orders / q25TotalOrders) * 100, 2);

/** 25 Q4 季度汇总（由 RAW_25Q4_MONTHLY 自动汇总推导） */
export const QUARTER_25Q4 = {
  quarter: "25 Q4",
  periodNote: "10–12 月合计",
  totalOrders: q25TotalOrders,
  totalErrors: q25TotalErrors,
  totalAmountYuan: q25TotalAmountYuan,
  totalAmountBw: q25TotalAmountBw,
  totalRate: q25TotalRate,
  totalRateLabel: `${q25TotalRate.toFixed(3)}%`,
  sysSharePct: q25SysSharePct,
  sysShareLabel: `${q25SysSharePct.toFixed(1)}%`,
  hq: deriveRole25Q4("hq"),
  remote: deriveRole25Q4("remote"),
  outsource: deriveRole25Q4("outsource"),
  system: q25Sys,
  manual: q25Man,
} as const;

const pcBaseline = Math.round((QUARTER_25Q4.totalOrders / 3) / HEADCOUNT.baseline25Q4);
const pcQ4 = Math.round((QUARTER_METRICS.q4.totalOrders / 3) / HEADCOUNT.q4);
const q4MonthlyAvgOrders = QUARTER_METRICS.q4.totalOrders / 3;
const pc27Q1 = Math.round(q4MonthlyAvgOrders / PLAN_2027.headcount.q1);
const pc27Q2 = Math.round(q4MonthlyAvgOrders / PLAN_2027.headcount.q2);
const pc27Q3 = Math.round(q4MonthlyAvgOrders / PLAN_2027.headcount.q3);
const pc27Q4 = Math.round(q4MonthlyAvgOrders / PLAN_2027.headcount.q4);

/** 人均单量（各季按当季月均审核总单量 ÷ 当季期末在职总人数单独计算；27 年规划沿用 26 Q4 月均总单量测算） */
export const PER_CAPITA_ORDERS = {
  baseline25Q4: pcBaseline,
  q1: Math.round((QUARTER_METRICS.q1.totalOrders / 3) / HEADCOUNT.q1),
  q2: Math.round((QUARTER_METRICS.q2.totalOrders / 3) / HEADCOUNT.q2),
  q3: Math.round((QUARTER_METRICS.q3.totalOrders / 3) / HEADCOUNT.q3),
  q4: pcQ4,
  delta: `+${(pcQ4 - pcBaseline).toLocaleString("en-US")}`,
  pct: formatSignedPct(pcBaseline, pcQ4),
  monthlyAvgWan: {
    baseline25Q4: roundTo(QUARTER_25Q4.totalOrders / 3 / 10000, 1),
    q1: roundTo(QUARTER_METRICS.q1.totalOrders / 3 / 10000, 1),
    q2: roundTo(QUARTER_METRICS.q2.totalOrders / 3 / 10000, 1),
    q3: roundTo(QUARTER_METRICS.q3.totalOrders / 3 / 10000, 1),
    q4: roundTo(q4MonthlyAvgOrders / 10000, 1),
  },
  plan2027: {
    assumedMonthlyAvgWan: roundTo(q4MonthlyAvgOrders / 10000, 1),
    q1: pc27Q1,
    q2: pc27Q2,
    q3: pc27Q3,
    q4: pc27Q4,
    delta: `+${(pc27Q4 - pcQ4).toLocaleString("en-US")}`,
    pct: formatSignedPct(pcQ4, pc27Q4),
  },
} as const;


export const QUALITY_METRICS = {
  rateBaseline25Q4: QUARTER_25Q4.totalRate,
  rateQ1: QUARTER_METRICS.q1.totalRate,
  rateQ2: QUARTER_METRICS.q2.totalRate,
  rateQ3: QUARTER_METRICS.q3.totalRate,
  rateQ4: QUARTER_METRICS.q4.totalRate,
  rateDelta: formatSignedDiff(QUARTER_METRICS.q1.totalRate, QUARTER_METRICS.q4.totalRate, 3),
  ratePct: formatSignedPct(QUARTER_METRICS.q1.totalRate, QUARTER_METRICS.q4.totalRate),
  rateDeltaVs25Q4: formatSignedDiff(QUARTER_25Q4.totalRate, QUARTER_METRICS.q4.totalRate, 3),
  ratePctVs25Q4: formatSignedPct(QUARTER_25Q4.totalRate, QUARTER_METRICS.q4.totalRate),
  amountBaseline25Q4: QUARTER_25Q4.totalAmountBw,
  amountQ1: QUARTER_METRICS.q1.totalAmountBw,
  amountQ2: QUARTER_METRICS.q2.totalAmountBw,
  amountQ3: QUARTER_METRICS.q3.totalAmountBw,
  amountQ4: QUARTER_METRICS.q4.totalAmountBw,
  amountDelta: formatSignedDiff(QUARTER_METRICS.q1.totalAmountBw, QUARTER_METRICS.q4.totalAmountBw, 2),
  amountPct: formatSignedPct(QUARTER_METRICS.q1.totalAmountBw, QUARTER_METRICS.q4.totalAmountBw),
  amountDeltaVs25Q4: formatSignedDiff(QUARTER_25Q4.totalAmountBw, QUARTER_METRICS.q4.totalAmountBw, 2),
  amountPctVs25Q4: formatSignedPct(QUARTER_25Q4.totalAmountBw, QUARTER_METRICS.q4.totalAmountBw),
  sysRateBaseline25Q4: QUARTER_25Q4.system.rate,
  sysRateQ1: QUARTER_METRICS.q1.system.rate,
  sysRateQ2: QUARTER_METRICS.q2.system.rate,
  sysRateQ3: QUARTER_METRICS.q3.system.rate,
  sysRateQ4: QUARTER_METRICS.q4.system.rate,
  sysRateDelta: formatSignedDiff(QUARTER_METRICS.q1.system.rate, QUARTER_METRICS.q4.system.rate, 3),
  sysRatePct: formatSignedPct(QUARTER_METRICS.q1.system.rate, QUARTER_METRICS.q4.system.rate),
  sysRateDeltaVs25Q4: formatSignedDiff(QUARTER_25Q4.system.rate, QUARTER_METRICS.q4.system.rate, 3),
  sysRatePctVs25Q4: formatSignedPct(QUARTER_25Q4.system.rate, QUARTER_METRICS.q4.system.rate),
  sysAmountBaseline25Q4: QUARTER_25Q4.system.amountBw,
  sysAmountQ1: QUARTER_METRICS.q1.system.amountBw,
  sysAmountQ2: QUARTER_METRICS.q2.system.amountBw,
  sysAmountQ3: QUARTER_METRICS.q3.system.amountBw,
  sysAmountQ4: QUARTER_METRICS.q4.system.amountBw,
  sysAmountDelta: formatSignedDiff(QUARTER_METRICS.q1.system.amountBw, QUARTER_METRICS.q4.system.amountBw, 2),
  sysAmountPct: formatSignedPct(QUARTER_METRICS.q1.system.amountBw, QUARTER_METRICS.q4.system.amountBw),
  sysAmountDeltaVs25Q4: formatSignedDiff(QUARTER_25Q4.system.amountBw, QUARTER_METRICS.q4.system.amountBw, 2),
  sysAmountPctVs25Q4: formatSignedPct(QUARTER_25Q4.system.amountBw, QUARTER_METRICS.q4.system.amountBw),
  manualRateBaseline25Q4: QUARTER_25Q4.manual.rate,
  manualRateQ1: QUARTER_METRICS.q1.manual.rate,
  manualRateQ2: QUARTER_METRICS.q2.manual.rate,
  manualRateQ3: QUARTER_METRICS.q3.manual.rate,
  manualRateQ4: QUARTER_METRICS.q4.manual.rate,
  manualRateDelta: formatSignedDiff(QUARTER_METRICS.q1.manual.rate, QUARTER_METRICS.q4.manual.rate, 3),
  manualRatePct: formatSignedPct(QUARTER_METRICS.q1.manual.rate, QUARTER_METRICS.q4.manual.rate),
  manualRateDeltaVs25Q4: formatSignedDiff(QUARTER_25Q4.manual.rate, QUARTER_METRICS.q4.manual.rate, 3),
  manualRatePctVs25Q4: formatSignedPct(QUARTER_25Q4.manual.rate, QUARTER_METRICS.q4.manual.rate),
  manualAmountBaseline25Q4: QUARTER_25Q4.manual.amountBw,
  manualAmountQ1: QUARTER_METRICS.q1.manual.amountBw,
  manualAmountQ2: QUARTER_METRICS.q2.manual.amountBw,
  manualAmountQ3: QUARTER_METRICS.q3.manual.amountBw,
  manualAmountQ4: QUARTER_METRICS.q4.manual.amountBw,
  manualAmountDelta: formatSignedDiff(QUARTER_METRICS.q1.manual.amountBw, QUARTER_METRICS.q4.manual.amountBw, 2),
  manualAmountPct: formatSignedPct(QUARTER_METRICS.q1.manual.amountBw, QUARTER_METRICS.q4.manual.amountBw),
  manualAmountDeltaVs25Q4: formatSignedDiff(QUARTER_25Q4.manual.amountBw, QUARTER_METRICS.q4.manual.amountBw, 2),
  manualAmountPctVs25Q4: formatSignedPct(QUARTER_25Q4.manual.amountBw, QUARTER_METRICS.q4.manual.amountBw),
} as const;

export const SYSTEM_RELEASE = {
  currentPct: `${PLAN_2027.recentActual.autoReleasePct.toFixed(1)}%`,
  currentManualPct: `${(100 - PLAN_2027.recentActual.autoReleasePct).toFixed(1)}%`,
  q1TargetPct: `${PLAN_2027.autoReleasePct.q1.toFixed(1)}%`,
  q1DeltaPct: formatSignedDiff(PLAN_2027.recentActual.autoReleasePct, PLAN_2027.autoReleasePct.q1, 1) + "%",
  q1SysErrPct: `${PLAN_2027.sysRatePct.q1.toFixed(3)}%`,
  q2TargetPct: `${PLAN_2027.autoReleasePct.q2.toFixed(1)}%`,
  q2DeltaPct: formatSignedDiff(PLAN_2027.recentActual.autoReleasePct, PLAN_2027.autoReleasePct.q2, 1) + "%",
  q2SysErrPct: `${PLAN_2027.sysRatePct.q2.toFixed(3)}%`,
  q3TargetPct: `${PLAN_2027.autoReleasePct.q3.toFixed(1)}%`,
  q3DeltaPct: formatSignedDiff(PLAN_2027.recentActual.autoReleasePct, PLAN_2027.autoReleasePct.q3, 1) + "%",
  q3SysErrPct: `${PLAN_2027.sysRatePct.q3.toFixed(3)}%`,
  q4SysErrPct: `${PLAN_2027.sysRatePct.q4.toFixed(3)}%`,
} as const;

export const ASSETS = {
  rulesQ4: "100+",
  paramsQ4: "1,300+",
} as const;

/** 26 年会员云盾全年需求/问题交付统计 */
export const DEMAND_METRICS = {
  total: {
    submitted: "250+",
    launched: "200+",
  },
  strategy: {
    submitted: "100+",
    launched: "70+",
  },
  security: {
    submitted: "30+",
    launched: "20+",
  },
} as const;

export const SECURITY_METRICS = {
  l2RedundantGroups: "20+ 个",
  l2TotalWorkflows: 12,
  l2CancelCount: 3,
  l2AutoSystemCount: 3,
  l2TicketCount: 6,
  l2ManualFallbackCount: 0,
  exportQ2: 55017,
  exportQ3: 43087,
  exportQ4: 38400,
  exportDeltaPct: "-30.2%",
  bonusTypeQ2: "36.69 w",
  bonusTypeQ4: "2.65 w",
  bonusTypeDeltaPct: "-92.8%",
  bonusFlowQ3: "17.13 w",
  bonusFlowQ4: "12.30 w",
  bonusFlowDeltaPct: "-28.2%",
  totalPunishedPeople: 192,
  totalRecoveryU: "63,423 U",
  severePeople: 16,
  disciplinePeople: 176,
} as const;

interface AuditQuarterDatum {
  quarter: "Q1" | "Q2" | "Q3" | "Q4";
  label: string;
  severePeople: number;
  severeU: number;
  disciplinePeople: number;
  disciplineU: number;
}

/** 暂填示例分季拆分（严格对齐全年核定 16/176/192 人 与 32,799/30,624/63,423 U），待正式台账替换 */
export const AUDIT_QUARTERLY: readonly AuditQuarterDatum[] = [
  { quarter: "Q1", label: "26 Q1", severePeople: 3, severeU: 5800, disciplinePeople: 38, disciplineU: 6420 },
  { quarter: "Q2", label: "26 Q2", severePeople: 5, severeU: 11200, disciplinePeople: 46, disciplineU: 7850 },
  { quarter: "Q3", label: "26 Q3", severePeople: 5, severeU: 9600, disciplinePeople: 52, disciplineU: 9180 },
  { quarter: "Q4", label: "26 Q4", severePeople: 3, severeU: 6199, disciplinePeople: 40, disciplineU: 7174 },
] as const;

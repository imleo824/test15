export const HEADCOUNT = {
  q1: 515,
  q2: 487,
  q3: 456,
  q4: 356,
  peak: 524,
  netDelta: -159,
  netPct: "-30.9%",
  target27: 325,
  target27Delta: -31,
  target27Pct: "-8.7%",
  siteQ4: {
    S: 211,
    D: 115,
    F: 24,
    T: 6,
  },
} as const;

export const PER_CAPITA_ORDERS = {
  q1: 9486,
  q2: 10032,
  q3: 10714,
  q4: 13723,
  delta: "+4,237",
  pct: "+44.7%",
} as const;

export const TIMING_METRICS = {
  overallQ1: 4.16,
  overallQ4: 2.96,
  overallDelta: "-1.17",
  overallPct: "-28.2%",
  manualQ1: 9.43,
  manualQ4: 9.97,
  manualDelta: "+0.54",
  manualPct: "+5.7%",
  target27: "1.80 分",
} as const;

export const QUALITY_METRICS = {
  rateQ1: 0.644,
  rateQ2: 0.550,
  rateQ3: 0.637,
  rateQ4: 0.337,
  rateDelta: "-0.307",
  ratePct: "-47.7%",
  amountQ1: 13.92,
  amountQ2: 10.12,
  amountQ3: 14.48,
  amountQ4: 8.10,
  amountDelta: "-5.82",
  amountPct: "-41.8%",
  sysRateQ1: 0.217,
  sysRateQ4: 0.068,
  target27Rate: "0.170%",
} as const;

export const SYSTEM_RELEASE = {
  baselineAvgPct: "47.8%",
  baselineAvgExactPct: "47.83%",
  baselineManualPct: "52.2%",
  currentPct: "67.0%",
  currentManualPct: "33.0%",
  deltaFromBaselinePp: "+19.2pp",
  nearTargetPct: "75.0%",
  nearDeltaPp: "+8.0pp",
  nearManualPct: "25.0%",
  farTargetPct: "80.0%",
  farDeltaPp: "+13.0pp",
  farManualPct: "20.0%",
} as const;

export const ASSETS = {
  rulesQ1: 21,
  rulesQ4: 52,
  paramsQ1: 40,
  paramsQ4: 108,
} as const;

export const SECURITY_METRICS = {
  l2RedundantGroups: "20+ 个",
  l2TotalWorkflows: 11,
  l2TicketCount: 7,
  l2CancelCount: 3,
  l2AutoUnlockCount: 1,
  exportQ2: 55017,
  exportQ3: 43087,
  exportQ4: 38400,
  exportDeltaPct: "-30.2%",
  bonusTypeQ2: "36.69 万",
  bonusTypeQ4: "2.65 万",
  bonusTypeDeltaPct: "-92.8%",
  bonusFlowQ3: "17.13 万",
  bonusFlowQ4: "12.30 万",
  bonusFlowDeltaPct: "-28.2%",
  totalPunishedPeople: 192,
  totalRecoveryU: "63,423 U",
  severePeople: 16,
  severeU: "32,799 U",
  disciplinePeople: 176,
  disciplineU: "30,624 U",
} as const;

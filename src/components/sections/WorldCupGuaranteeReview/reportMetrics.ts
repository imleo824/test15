export const HEADCOUNT = {
  q1: 515,
  q2: 487,
  q3: 456,
  q4: 356,
  peak: 524,
  netDelta: -159,
  netPct: "-30.9%",
  /** 场地在职（仅 S/D/F/T 四地全职场地人数；全员在职 = 场地在职 + 非场地外包/远程） */
  siteByQuarter: {
    S: { q1: 215, q2: 216, q3: 212, q4: 211 },
    D: { q1: 118, q2: 119, q3: 114, q4: 115 },
    F: { q1: 25, q2: 25, q3: 24, q4: 24 },
    T: { q1: 7, q2: 6, q3: 6, q4: 6 },
  },
  onsiteTotal: {
    q1: 365,
    q2: 366,
    q3: 356,
    q4: 356,
  },
  nonOnsiteTotal: {
    q1: 150,
    q2: 121,
    q3: 100,
    q4: 0,
  },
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
  overallQ2: 4.05,
  overallQ3: 4.07,
  overallQ4: 2.96,
  overallDelta: "-1.20",
  overallPct: "-28.8%",
  manualQ1: 9.43,
  manualQ2: 8.70,
  manualQ3: 9.15,
  manualQ4: 9.97,
  manualDelta: "+0.54",
  manualPct: "+5.7%",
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
} as const;

export const SYSTEM_RELEASE = {
  baselineAvgPct: "47.8%",
  baselineAvgExactPct: "47.83%",
  baselineManualPct: "52.2%",
  currentPct: "67.0%",
  currentManualPct: "33.0%",
  deltaFromBaselinePp: "+19.2%",
  q1TargetPct: "70.0%",
  q1DeltaPp: "+3.0%",
  q1ManualPct: "30.0%",
  q1SysErrPct: "0.058%",
  q2TargetPct: "75.0%",
  q2DeltaPp: "+8.0%",
  q2ManualPct: "25.0%",
  q2SysErrPct: "0.052%",
  q3TargetPct: "80.0%",
  q3DeltaPp: "+13.0%",
  q3ManualPct: "20.0%",
  q3SysErrPct: "0.047%",
  nearTargetPct: "75.0%",
  nearDeltaPp: "+8.0%",
  nearManualPct: "25.0%",
  farTargetPct: "80.0%",
  farDeltaPp: "+13.0%",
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
  severeU: "32,799 U",
  disciplinePeople: 176,
  disciplineU: "30,624 U",
} as const;

export interface AuditQuarterDatum {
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

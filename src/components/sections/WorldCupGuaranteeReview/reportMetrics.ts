export const HEADCOUNT = {
  baseline25Q4: 523,
  q1: 503,
  q2: 484,
  q3: 456,
  q4: 316,
  netDelta: -207,
  netPct: "-39.6%",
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

export const PER_CAPITA_ORDERS = {
  baseline25Q4: 8719,
  q1: 9066,
  q2: 9422,
  q3: 10001,
  q4: 14431,
  delta: "+5,712",
  pct: "+65.5%",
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
  rateQ4: 0.324,
  rateDelta: "-0.320",
  ratePct: "-49.7%",
  amountQ1: 13.92,
  amountQ2: 10.12,
  amountQ3: 14.48,
  amountQ4: 7.32,
  amountDelta: "-6.60",
  amountPct: "-47.4%",
  sysRateQ1: 0.217,
  sysRateQ4: 0.062,
} as const;

export const SYSTEM_RELEASE = {
  currentPct: "67.0%",
  currentManualPct: "33.0%",
  q1TargetPct: "70.0%",
  q1DeltaPct: "+3.0%",
  q1SysErrPct: "0.050%",
  q2TargetPct: "75.0%",
  q2DeltaPct: "+8.0%",
  q2SysErrPct: "0.045%",
  q3TargetPct: "80.0%",
  q3DeltaPct: "+13.0%",
  q3SysErrPct: "0.040%",
  q4SysErrPct: "0.035%",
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

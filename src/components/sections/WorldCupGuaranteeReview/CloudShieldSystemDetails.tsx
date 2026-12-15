import React from "react";
import { CloudShieldCoverageMatrix } from "./CloudShieldCoverageMatrix";

export const CloudShieldSystemDetails: React.FC = () => {
  return (
    <div className="report-subsection-stack">
      {/* 审核能力覆盖范围矩阵 */}
      <CloudShieldCoverageMatrix />
    </div>
  );
};
import { useEffect } from "react";
import { FA } from "./types";
import { ReportCover } from "./components/ReportCover";
import { ReportEndCover } from "./components/ReportEndCover";
import { ReportErrorBoundary } from "./components/ReportErrorBoundary";
import { ReportRunningHeader } from "./components/ReportRunningHeader";
import { WorldCupGuaranteeReview } from "./components/sections/WorldCupGuaranteeReview";

export default function App() {
  useEffect(() => {
    document.title = FA.pageTitle;
  }, []);

  return (
    <div className="report-shell min-h-screen overflow-x-clip bg-[#fcfcfb] text-[#141413] flex flex-col font-sans selection:bg-[#141413] selection:text-[#fcfcfb] antialiased print:bg-white">
      <ReportRunningHeader />
      <div className="flex-1 w-full print:p-0">
        <main className="report-main w-full max-w-[1320px] mx-auto px-4 sm:px-10 lg:px-14 pt-4 pb-6 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-12 flex flex-col gap-16 sm:gap-24 lg:gap-28 print:px-0 print:py-0 print:gap-0">
          {/* 封面与目录 */}
          <div id="cover" className="scroll-mt-16">
            <ReportCover />
          </div>

          {/* 报告主体 (0.0 - 6.0) */}
          <div id="fk-world-cup-review" className="scroll-mt-6">
            <ReportErrorBoundary>
              <WorldCupGuaranteeReview />
            </ReportErrorBoundary>
          </div>

          {/* 独立封底 */}
          <ReportEndCover />
        </main>
      </div>
    </div>
  );
}

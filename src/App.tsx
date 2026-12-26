import { useEffect } from "react";
import { FA } from "./types";
import { ReportCover } from "./components/ReportCover";
import { ReportEndCover } from "./components/ReportEndCover";
import { ReportChapterNav } from "./components/ReportChapterNav";
import { WorldCupGuaranteeReview } from "./components/sections/WorldCupGuaranteeReview";

export default function App() {
  useEffect(() => {
    document.title = FA.pageTitle;
  }, []);

  return (
    <div className="report-shell min-h-screen overflow-x-clip bg-[#fcfcfb] text-[#141413] flex flex-col font-sans selection:bg-[#141413] selection:text-[#fcfcfb] antialiased print:bg-white">
      <ReportChapterNav />

      <div className="flex-1 w-full print:p-0">
        <main className="report-main w-full max-w-[1320px] mx-auto px-4 sm:px-10 lg:px-14 py-6 sm:py-10 lg:py-12 flex flex-col gap-14 sm:gap-20 lg:gap-24 print:px-0 print:py-0 print:gap-0 text-base leading-relaxed">
          {/* 封面与目录 */}
          <div id="cover" className="scroll-mt-16">
            <ReportCover />
          </div>

          {/* 报告主体 (0.0 - 5.0) */}
          <div id="fk-world-cup-review" className="scroll-mt-16">
            <WorldCupGuaranteeReview />
          </div>

          {/* 独立封底 */}
          <ReportEndCover />
        </main>
      </div>
    </div>
  );
}

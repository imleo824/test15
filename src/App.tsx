import { useEffect } from "react";
import { FA } from "./types";
import { ReportCover } from "./components/ReportCover";
import { ReportChapterNav } from "./components/ReportChapterNav";
import { WorldCupGuaranteeReview } from "./components/sections/WorldCupGuaranteeReview";

export default function App() {
  useEffect(() => {
    document.title = FA.pageTitle;
  }, []);

  return (
    <div className="report-shell min-h-screen overflow-x-clip bg-[#faf9f6] text-[#141413] flex flex-col font-sans selection:bg-[#141413] selection:text-[#faf9f6] antialiased print:bg-white">
      <ReportChapterNav />

      <div className="flex-1 w-full print:p-0">
        <main className="report-main w-full max-w-[1360px] 2xl:max-w-[1480px] mx-auto px-5 sm:px-10 lg:px-16 py-8 sm:py-10 lg:py-10 flex flex-col gap-20 print:px-0 print:py-0 print:gap-12 text-base leading-relaxed">
          {/* 封面与目录 */}
          <div id="cover" className="scroll-mt-16">
            <ReportCover />
          </div>

          {/* 报告主体 (0.0 - 4.0) */}
          <div id="fk-world-cup-review" className="scroll-mt-16">
            <WorldCupGuaranteeReview />
          </div>

          {/* 极简封底 */}
          <footer className="report-end-page print:hidden mt-4 px-7 sm:px-9">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141413] tracking-tight">
                  汇报结束 · 感谢审阅
                </h2>
                <p className="text-sm sm:text-[15px] text-[#57534e] mt-1">
                  {FA.reportTitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm sm:text-[15px] text-[#57534e] tabular-nums">
                <span>
                  数据周期 <strong className="text-[#141413] font-semibold ml-1">{FA.navTitle}</strong>
                </span>
                <span>
                  归档日期 <strong className="text-[#141413] font-semibold ml-1">{FA.reportDate}</strong>
                </span>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

import { useEffect } from "react";
import { FA } from "./types";
import { ReportCover } from "./components/ReportCover";
import { ReportChapterNav } from "./components/ReportChapterNav";
import { WorldCupGuaranteeReview } from "./components/sections/WorldCupGuaranteeReview";

export default function App() {
  // Set document title
  useEffect(() => {
    document.title = FA.pageTitle;
  }, []);

  return (
    <div className="report-shell min-h-screen bg-[#f1f4f8] text-slate-900 flex flex-col font-sans selection:bg-slate-900 selection:text-white antialiased print:bg-white">
      {/* Minimal Sticky Presentation Chapter Navigation */}
      <ReportChapterNav />

      {/* Document Workspace Center Desk */}
      <div className="flex-1 flex justify-center w-full py-5 sm:py-7 px-1.5 sm:px-3 lg:px-4 print:p-0">
        {/* Executive Binder Folio Page */}
        <article className="w-full max-w-[1440px] bg-white border border-slate-200 print:border-none print:max-w-none print:w-full flex flex-col">
          {/* Main Content Area */}
          <main className="report-main flex-1 w-full px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-14 flex flex-col gap-16 print:px-0 print:py-0 print:gap-12 text-base leading-relaxed">
            {/* Cover & Directory */}
            <div id="cover" className="scroll-mt-16">
              <ReportCover />
            </div>

            {/* Strategic Risk & Governance Review (Chapters 0.0 - 6.0) */}
            <div id="fk-world-cup-review" className="scroll-mt-14">
              <WorldCupGuaranteeReview />
            </div>

            {/* Report End Page */}
            <footer className="report-end-page print:hidden mt-2">
              <div className="report-end-content">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
                  汇报结束 · 感谢审阅
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-4 text-base text-slate-600">
                  <span>
                    数据周期：<strong className="text-slate-950 font-semibold tabular-nums">{FA.navTitle}</strong>
                  </span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span>
                    归档日期：<strong className="text-slate-950 font-semibold tabular-nums">{FA.reportDate}</strong>
                  </span>
                </div>
              </div>
            </footer>
          </main>
        </article>
      </div>
    </div>
  );
}


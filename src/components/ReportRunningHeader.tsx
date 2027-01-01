import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { FA } from "../types";
import { TOC_CHAPTERS } from "./ReportCover";

interface TrackedChapter {
  id: string;
  code: string;
  title: string;
}

const TRACKED_CHAPTERS: TrackedChapter[] = [
  { id: "cover", code: "", title: "封面与目录" },
  ...TOC_CHAPTERS.map((ch) => ({
    id: ch.href.replace(/^#/, ""),
    code: ch.code,
    title: ch.title,
  })),
  { id: "end-cover", code: "", title: "封底" },
];

export const ReportRunningHeader: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("cover");
  const [progress, setProgress] = useState<number>(0);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      setScrolled(scrollTop > 180);

      // 根据当前视口顶部附近的位置确定所在章节
      const probeY = scrollTop + 140;
      let current = "cover";
      for (const ch of TRACKED_CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const top = el.getBoundingClientRect().top + scrollTop;
          if (top <= probeY) {
            current = ch.id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const activeChapter =
    TRACKED_CHAPTERS.find((c) => c.id === activeId) ?? TRACKED_CHAPTERS[0];

  return (
    <>
      <header
        aria-label="报告眉标导航"
        className={`print:hidden sticky top-0 z-40 w-full bg-[#fcfcfb]/95 backdrop-blur-[2px] border-b transition-colors ${
          scrolled ? "border-[#ebe8e1]" : "border-transparent"
        }`}
      >
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-10 lg:px-14 h-10 flex items-center justify-between gap-4 tabular-nums">
          {/* 左侧：刊名 · 当前章节坐标 */}
          <div className="flex items-baseline gap-2.5 min-w-0 text-[13px] leading-none">
            <a
              href="#cover"
              className="font-semibold text-[#141413] hover:text-[#1a365d] no-underline whitespace-nowrap shrink-0 tracking-[0.02em]"
            >
              {FA.reportTitle}
            </a>
            {scrolled && activeChapter.id !== "cover" && (
              <>
                <span aria-hidden="true" className="text-[#c7c4bc] shrink-0">
                  /
                </span>
                <span className="truncate text-[#52504c] font-medium">
                  {activeChapter.code && (
                    <span className="text-[#1a365d] font-semibold mr-1.5">
                      {activeChapter.code}
                    </span>
                  )}
                  {activeChapter.title}
                </span>
              </>
            )}
          </div>

          {/* 右侧：极简目录按钮 */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="report-toc-drawer"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52504c] hover:text-[#1a365d] cursor-pointer whitespace-nowrap shrink-0 py-1 px-1 -mr-1"
          >
            <Menu className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>目录</span>
          </button>
        </div>

        {/* 底部 1px 普鲁士蓝阅读进度细线 */}
        <div aria-hidden="true" className="relative h-[1px] w-full bg-transparent">
          <div
            className="absolute left-0 top-0 h-[1px] bg-[#1a365d]"
            style={{ width: `${(progress * 100).toFixed(2)}%` }}
          />
        </div>
      </header>

      {/* 极简纸面目录抽屉（零阴影、纯 1px 细线分隔） */}
      {drawerOpen && (
        <div
          id="report-toc-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="报告目录"
          className="print:hidden fixed inset-0 z-50 flex justify-end"
        >
          <div
            className="fixed inset-0 bg-[#141413]/20"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-full max-w-[360px] h-full bg-[#fcfcfb] border-l border-[#d6d3cc] flex flex-col tabular-nums">
            <div className="px-6 py-4 border-b border-[#141413] flex items-baseline justify-between gap-4">
              <h2 className="font-display text-[20px] font-bold text-[#141413] tracking-[-0.01em]">
                目录
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="关闭目录"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#52504c] hover:text-[#1a365d] cursor-pointer py-0.5"
              >
                <X className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                <span>关闭</span>
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              <a
                href="#cover"
                onClick={() => setDrawerOpen(false)}
                className={`block pb-2 border-b border-[#ebe8e1] text-[14px] no-underline ${
                  activeId === "cover"
                    ? "font-bold text-[#1a365d]"
                    : "text-[#52504c] hover:text-[#1a365d]"
                }`}
              >
                封面与总览
              </a>

              {TOC_CHAPTERS.map((ch) => {
                const chId = ch.href.replace(/^#/, "");
                const isActive = activeId === chId;
                return (
                  <div key={ch.code} className="space-y-1">
                    <a
                      href={ch.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-baseline justify-between gap-2 pb-1 border-b no-underline ${
                        isActive
                          ? "border-[#1a365d] text-[#1a365d]"
                          : "border-[#ebe8e1] text-[#141413] hover:text-[#1a365d]"
                      }`}
                    >
                      <span className="font-display text-[16px] font-bold tracking-[-0.01em]">
                        {ch.title}
                      </span>
                      <span
                        className={`text-[13px] font-semibold shrink-0 ${
                          isActive ? "text-[#1a365d]" : "text-[#66635e]"
                        }`}
                      >
                        {ch.code}
                      </span>
                    </a>
                    {ch.items.length > 0 && (
                      <ul className="pl-2 pt-0.5 space-y-0.5">
                        {ch.items.map((item) => (
                          <li key={item.code}>
                            <a
                              href={item.href}
                              onClick={() => setDrawerOpen(false)}
                              className="flex items-baseline gap-2.5 py-0.5 text-[13px] text-[#52504c] hover:text-[#1a365d] no-underline"
                            >
                              <span className="w-[26px] shrink-0 text-[#66635e] tabular-nums">
                                {item.code}
                              </span>
                              <span>{item.title}</span>
                            </a>
                            {item.children && item.children.length > 0 && (
                              <ul className="pl-3 ml-1 border-l border-[#ebe8e1] space-y-0.5 py-0.5">
                                {item.children.map((sub) => (
                                  <li key={sub.code}>
                                    <a
                                      href={sub.href}
                                      onClick={() => setDrawerOpen(false)}
                                      className="flex items-baseline gap-2 py-0.5 text-[13px] text-[#66635e] hover:text-[#1a365d] no-underline"
                                    >
                                      <span className="w-[38px] shrink-0 text-[#66635e] tabular-nums">
                                        {sub.code}
                                      </span>
                                      <span>{sub.title}</span>
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}

              <a
                href="#end-cover"
                onClick={() => setDrawerOpen(false)}
                className={`block pt-2 border-t border-[#ebe8e1] text-[14px] no-underline ${
                  activeId === "end-cover"
                    ? "font-bold text-[#1a365d]"
                    : "text-[#52504c] hover:text-[#1a365d]"
                }`}
              >
                封底与说明
              </a>
            </nav>

            <div className="px-6 py-3.5 border-t border-[#ebe8e1] text-[13px] text-[#66635e] flex items-center justify-between">
              <span>{FA.navTitle}</span>
              <span>{FA.reportDate}</span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

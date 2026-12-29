import React, { useEffect, useState } from "react";
import { FA } from "../types";

interface NavChapter {
  id: string;
  targetId: string;
  label: string;
}

const NAV_CHAPTERS: NavChapter[] = [
  { id: "cover", targetId: "cover", label: "目录" },
  { id: "0.0", targetId: "section-0.0", label: "0.0 年度总结" },
  { id: "1.0", targetId: "section-1.0", label: "1.0 组织升级" },
  { id: "2.0", targetId: "section-2.0", label: "2.0 会员云盾" },
  { id: "3.0", targetId: "section-3.0", label: "3.0 代理云盾" },
  { id: "4.0", targetId: "section-4.0", label: "4.0 信息安全" },
  { id: "5.0", targetId: "section-5.0", label: "5.0 后续计划" },
  { id: "appendix", targetId: "appendix-glossary", label: "附录" },
];

export const ReportChapterNav: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("cover");
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const elements = NAV_CHAPTERS.map((item) => document.getElementById(item.targetId)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      setScrollProgress(pct);

      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveId(NAV_CHAPTERS[NAV_CHAPTERS.length - 1].id);
        return;
      }

      const offset = 104;
      let current = "cover";
      for (const item of NAV_CHAPTERS) {
        const el = document.getElementById(item.targetId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = item.id;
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

  const scrollToTarget = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string, id: string) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "auto", block: "start" });
      setActiveId(id);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#fcfcfb] border-b border-[#d6d3cc] print:hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-10 lg:px-14 h-11 flex items-center justify-between gap-4 sm:gap-6 lg:gap-8">
        <a
          href="#cover"
          onClick={(e) => scrollToTarget(e, "cover", "cover")}
          className="font-display text-[13.5px] sm:text-[14px] font-bold text-[#141413] tracking-[0.02em] whitespace-nowrap shrink-0 no-underline"
        >
          {FA.reportTitle}
        </a>

        <nav
          aria-label="报告章节导航"
          className="flex items-center gap-4 sm:gap-7 overflow-x-auto no-scrollbar h-full"
        >
          {NAV_CHAPTERS.map((chapter) => {
            const isActive = activeId === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.targetId}`}
                onClick={(e) => scrollToTarget(e, chapter.targetId, chapter.id)}
                aria-current={isActive ? "location" : undefined}
                className={`text-[13px] whitespace-nowrap shrink-0 no-underline h-full inline-flex items-center -mb-px relative z-10 tabular-nums ${
                  isActive
                    ? "border-b-[1.5px] border-[#1a365d] text-[#1a365d] font-bold"
                    : "border-b border-transparent text-[#52504c] font-medium hover:text-[#141413]"
                }`}
              >
                {chapter.label}
              </a>
            );
          })}
        </nav>

        <span className="hidden lg:inline text-[12.5px] font-medium text-[#52504c] tabular-nums whitespace-nowrap shrink-0">
          统计周期 {FA.navTitle} · {FA.reportDate}
        </span>
      </div>

      {/* 1px 阅读进度基准线 */}
      <div
        aria-hidden="true"
        className="absolute bottom-[-1px] left-0 h-[1px] bg-[#141413] pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />
    </header>
  );
};

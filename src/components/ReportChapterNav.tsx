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
  { id: "2.0", targetId: "section-2.0", label: "2.0 数据概览" },
  { id: "3.0", targetId: "section-3.0", label: "3.0 安全合规" },
  { id: "4.0", targetId: "section-4.0", label: "4.0 云盾审核" },
  { id: "5.0", targetId: "section-5.0", label: "5.0 专项升级" },
  { id: "6.0", targetId: "section-6.0", label: "6.0 后续计划" },
];

export const ReportChapterNav: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("cover");

  useEffect(() => {
    const elements = NAV_CHAPTERS.map((item) => document.getElementById(item.targetId)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveId(NAV_CHAPTERS[NAV_CHAPTERS.length - 1].id);
        return;
      }

      const offset = 120;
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
    return () => window.removeEventListener("scroll", handleScroll);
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
    <header className="sticky top-0 z-30 bg-[#faf9f6]/95 border-b border-[#e5e2da] print:hidden">
      <div className="max-w-[1360px] 2xl:max-w-[1480px] mx-auto px-5 sm:px-10 lg:px-16 h-12 flex items-center justify-between gap-6 lg:gap-8">
        <a
          href="#cover"
          onClick={(e) => scrollToTarget(e, "cover", "cover")}
          className="text-sm font-bold text-[#141413] tracking-tight whitespace-nowrap shrink-0 no-underline"
        >
          {FA.reportTitle}
        </a>

        <nav
          aria-label="报告章节导航"
          className="flex items-center gap-5 overflow-x-auto no-scrollbar py-1"
        >
          {NAV_CHAPTERS.map((chapter) => {
            const isActive = activeId === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.targetId}`}
                onClick={(e) => scrollToTarget(e, chapter.targetId, chapter.id)}
                aria-current={isActive ? "location" : undefined}
                className={`text-[13.5px] whitespace-nowrap shrink-0 no-underline ${
                  isActive
                    ? "text-[#1b3b82] font-semibold"
                    : "text-[#57534e] font-medium hover:text-[#141413] hover:underline underline-offset-4"
                }`}
              >
                {chapter.label}
              </a>
            );
          })}
        </nav>

        <span className="hidden xl:inline text-[13px] text-[#57534e] tabular-nums whitespace-nowrap shrink-0">
          {FA.reportDate}
        </span>
      </div>
    </header>
  );
};

import React from "react";

interface ArchitectureBridgeProps {
  label: string;
  direction?: "up" | "down";
  tone?: "accent" | "ink";
}

/**
 * 架构图通用层间传导桥：
 * 桌面端将加粗箭头置于左侧第一列中轴（与层级标题居中对齐），说明文字紧贴第二列左侧起始处；
 * 移动端保持箭头与文字紧邻同行展示。
 */
export const ArchitectureBridge: React.FC<ArchitectureBridgeProps> = ({
  label,
  direction = "up",
  tone = "ink",
}) => {
  const strokeColor = tone === "accent" ? "#1a365d" : "#66635e";
  const textColor = tone === "accent" ? "text-[#1a365d]" : "text-[#52504c]";

  const arrowSvg = (
    <svg
      width="18"
      height="22"
      viewBox="0 0 18 22"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {direction === "down" ? (
        <>
          <line
            x1="9"
            y1="2"
            x2="9"
            y2="18.5"
            stroke={strokeColor}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M3.5 13.5L9 19.5L14.5 13.5"
            stroke={strokeColor}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      ) : (
        <>
          <line
            x1="9"
            y1="20"
            x2="9"
            y2="3.5"
            stroke={strokeColor}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M3.5 8.5L9 2.5L14.5 8.5"
            stroke={strokeColor}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      )}
    </svg>
  );

  return (
    <div className="px-4 sm:px-6 py-3 bg-[#fcfcfb]">
      {/* 移动端：箭头与文字紧邻同行 */}
      <div className="flex lg:hidden items-center gap-2 min-w-0">
        {arrowSvg}
        <span className={`text-[14px] font-semibold leading-[1.45] ${textColor}`}>
          {label}
        </span>
      </div>

      {/* 桌面端：加粗箭头居中于第一列（对齐层级标题中轴），说明文字左靠第二列起始处 */}
      <div className="hidden lg:grid lg:grid-cols-[164px_minmax(0,1fr)] items-center">
        <div className="lg:pr-5 flex items-center justify-center">
          {arrowSvg}
        </div>
        <div className="flex items-center justify-start min-w-0">
          <span className={`text-[14px] font-semibold leading-[1.45] ${textColor}`}>
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};

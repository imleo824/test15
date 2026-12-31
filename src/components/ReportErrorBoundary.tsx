import React from "react";

interface ReportErrorBoundaryProps {
  children: React.ReactNode;
}

interface ReportErrorBoundaryState {
  hasError: boolean;
}

export class ReportErrorBoundary extends React.Component<
  ReportErrorBoundaryProps,
  ReportErrorBoundaryState
> {
  state: ReportErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ReportErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error("Report rendering error:", error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="border-t-2 border-t-[#1a365d] border-b border-b-[#d6d3cc] bg-[#f5f3ef] px-6 py-10 text-center space-y-3"
        >
          <p className="text-[16px] font-bold text-[#141413]">
            报告部分内容加载异常
          </p>
          <p className="text-[14px] text-[#52504c]">
            图表或章节模块渲染失败，请刷新页面重试。
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-2 inline-flex items-center px-4 py-1.5 border border-[#141413] bg-[#fcfcfb] text-[13.5px] font-semibold text-[#141413] hover:bg-[#1a365d] hover:text-[#fcfcfb] hover:border-[#1a365d] transition-colors cursor-pointer"
          >
            刷新页面
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

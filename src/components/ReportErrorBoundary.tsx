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

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="border-t-2 border-t-[#1a365d] border-b border-b-[#d6d3cc] bg-[#f5f3ef] px-6 py-10 text-center space-y-3 tabular-nums"
        >
          <p className="text-[16px] font-bold text-[#141413]">
            报告部分内容加载异常
          </p>
          <p className="text-[14px] text-[#52504c]">
            图表或章节模块渲染失败，可先尝试恢复视图或刷新页面。
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center px-4 py-1.5 border border-[#d6d3cc] bg-[#fcfcfb] text-[13.5px] font-semibold text-[#262523] hover:border-[#141413] hover:text-[#141413] cursor-pointer whitespace-nowrap"
            >
              尝试恢复视图
            </button>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center px-4 py-1.5 border border-[#141413] bg-[#141413] text-[13.5px] font-semibold text-[#fcfcfb] hover:bg-[#1a365d] hover:border-[#1a365d] cursor-pointer whitespace-nowrap"
            >
              刷新页面
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

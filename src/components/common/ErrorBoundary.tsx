import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home, ShieldAlert } from 'lucide-react';

interface Props {
  children: ReactNode;
  moduleName?: string;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary bắt được lỗi trong phân hệ:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 max-w-4xl mx-auto my-8 bg-white rounded-2xl border border-rose-200 shadow-xl space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-rose-100">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Đã xảy ra sự cố trong phân hệ: {this.props.moduleName || 'Thành phần'}
              </h2>
              <p className="text-xs text-slate-500">
                Ứng dụng EDUNLS AI đã kích hoạt cơ chế bảo vệ phân hệ để không làm gián đoạn toàn bộ hệ thống.
              </p>
            </div>
          </div>

          <div className="p-3.5 bg-rose-50 rounded-xl border border-rose-200 text-xs font-mono text-rose-800 break-all leading-relaxed">
            {this.state.error?.toString() || 'Lỗi không xác định trong cây thành phần'}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={this.handleRetry}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer flex items-center gap-2 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              Thử tải lại phân hệ này
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer flex items-center gap-2 transition-all"
            >
              <Home className="w-4 h-4" />
              Tải lại toàn bộ trang
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

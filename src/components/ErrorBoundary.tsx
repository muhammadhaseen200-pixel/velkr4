import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] text-[#F5F5F5] flex items-center justify-center p-6">
          <div className="max-w-md w-full border border-white/[0.12] bg-[#0A0A0D] p-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#929292]">
              VELKR Studio
            </p>
            <h1 className="mt-3 font-display text-2xl font-semibold">
              Something interrupted the session.
            </h1>
            <p className="mt-3 text-sm text-[#A8A8B0] leading-relaxed">
              Please reload the page to restore the workspace.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex min-h-[44px] items-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] metallic-surface cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

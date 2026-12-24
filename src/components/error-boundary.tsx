"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("PropIT desk error", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl border border-line bg-elevated px-5 py-10 text-center">
          <h2 className="font-serif text-2xl tracking-tight">
            This view could not be rendered
          </h2>
          <p className="mt-2 text-sm text-inksoft">
            Reload the desk to restore Hot Topics, Daily Log, and Watchlist.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg"
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

import { Component, type ReactNode } from "react";
export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <main className="min-h-screen grid place-items-center p-6">
        <div role="alert" className="text-center space-y-4">
          <h1 className="font-serif text-3xl">Something went wrong</h1>
          <p>Please reload to continue browsing the studio.</p>
          <button onClick={() => window.location.reload()} className="btn-primary">
            Reload page
          </button>
        </div>
      </main>
    ) : (
      this.props.children
    );
  }
}

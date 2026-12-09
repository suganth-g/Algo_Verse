import React from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-white dark:bg-black text-black dark:text-white">
          <Card className="max-w-md w-full p-6 text-center space-y-4">
            <h1 className="text-lg font-bold">Something went wrong</h1>
            <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
              {this.state.error?.message || 'An unexpected rendering error occurred.'}
            </p>
            <Button onClick={() => window.location.reload()}>Reload Application</Button>
          </Card>
        </div>
      );
    }
    return this.props.children;
  }
}

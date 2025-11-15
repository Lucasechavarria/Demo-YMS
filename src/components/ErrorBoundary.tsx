import React from 'react';

interface State {
  hasError: boolean;
  error?: Error | null;
  info?: React.ErrorInfo | null;
}

export class ErrorBoundary extends React.Component<{
  children: React.ReactNode;
}, State> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // You can log the error to an external service here
    // console.error('Captured error in ErrorBoundary', error, info);
    this.setState({ error, info });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-red-50">
          <div className="max-w-3xl w-full bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-red-700 mb-3">Se ha producido un error en la aplicación</h2>
            <p className="text-sm text-gray-700 mb-4">Para depuración, mostramos el mensaje de error y el stack (si está disponible).</p>
            <div className="bg-gray-100 p-3 rounded mb-4 overflow-auto max-h-64">
              <pre className="text-xs text-red-800 whitespace-pre-wrap">{String(this.state.error?.message || this.state.error)}</pre>
              {this.state.info && (
                <pre className="text-xs text-gray-700 mt-2 whitespace-pre-wrap">{this.state.info.componentStack}</pre>
              )}
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => window.location.reload()}
                className="px-3 py-2 bg-blue-600 text-white rounded"
              >
                Recargar
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children as JSX.Element;
  }
}

export default ErrorBoundary;

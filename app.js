class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-base)] text-white">
          <div className="text-center card max-w-md">
            <h1 className="text-2xl font-bold text-[var(--danger)] mb-4 flex items-center justify-center gap-2">
                <div className="icon-triangle-alert"></div>
                System Failure
            </h1>
            <p className="text-[var(--text-secondary)] mb-6">The Nexus Shield UI encountered a critical error.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary w-full justify-center"
            >
              Reboot System
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    return (
      <SOCProvider>
        <div className="h-screen w-screen overflow-hidden flex flex-col" data-name="app" data-file="app.js">
          <Desktop />
        </div>
      </SOCProvider>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
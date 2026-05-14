function DetectionPage() {
    return (
        <div className="p-6 space-y-6 max-w-[1400px] mx-auto h-full flex flex-col" data-name="DetectionPage" data-file="detection-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Threat Detection Engine</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Rule-Based Analysis & Anomaly Scoring</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-primary" onClick={() => window.showToast('Initializing new detection rule template...', 'success')}>
                        <div className="icon-plus"></div>
                        Create Rule
                    </button>
                </div>
            </div>

            <DetectionPipeline />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
                <RuleManager />
                <LogicViewer />
            </div>
        </div>
    );
}

function App() {
  return (
    <SOCProvider>
      <div className="min-h-screen flex overflow-hidden cyber-grid">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
          <TopNav />
          <main className="flex-1 overflow-y-auto">
              <DetectionPage />
          </main>
        </div>
      </div>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
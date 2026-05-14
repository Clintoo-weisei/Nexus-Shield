function PredictionPage() {
    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto" data-name="PredictionPage" data-file="prediction-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Threat Prediction Engine</h1>
                    <p className="text-purple-400 text-xs uppercase tracking-widest mt-1">Next-Gen Predictive Risk Intelligence</p>
                </div>
                <div className="flex gap-2">
                    <button 
                        className="btn-primary border-purple-500/50 text-purple-400 bg-purple-500/10 hover:bg-purple-500/20 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                        onClick={() => window.showToast('Monte Carlo attack simulations executing. Gathering probabilities.', 'info')}
                    >
                        <div className="icon-refresh-cw"></div>
                        Run Simulations
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <ThreatForecastChart />
                <RiskHeatmap />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <PredictionFeed />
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
              <PredictionPage />
          </main>
        </div>
      </div>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
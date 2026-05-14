function GraphPage() {
    return (
        <div className="p-6 space-y-6 max-w-[1400px] mx-auto h-full flex flex-col" data-name="GraphPage" data-file="graph-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Threat Graph Intelligence</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Palantir-Grade Cyber Relationship Mapping</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-primary">
                        <div className="icon-list-filter"></div>
                        Filter Graph
                    </button>
                </div>
            </div>

            <ThreatGraphEngine />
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
              <GraphPage />
          </main>
        </div>
      </div>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
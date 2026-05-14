function ThreatsPage() {
    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto h-full flex flex-col" data-name="ThreatsPage" data-file="threats-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Live Threat Intelligence</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Real-time global attack vector analysis & Space Telemetry</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-primary" onClick={() => window.showToast('Intel exported successfully.', 'success')}>
                        <div className="icon-download"></div>
                        Export Intel
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
                {/* Left Column: Feeds & Charts */}
                <div className="lg:col-span-3 h-full flex flex-col gap-6">
                    <AlertFeed />
                    <div className="h-[250px]">
                        <SatelliteFeed 
                            title="Hubble Deep Field" 
                            imageUrl="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                            status="TRACKING"
                            coords="RA 03h 32m 39s | Dec -27° 47′ 29″"
                        />
                    </div>
                </div>

                {/* Center Column: Global Map */}
                <div className="lg:col-span-6 h-full flex flex-col">
                    <div className="card flex-1 min-h-[400px] flex flex-col p-0 border-[var(--accent-cyan)] shadow-[0_0_30px_var(--accent-cyan-20)]">
                        <div className="absolute top-0 left-0 w-full p-4 z-10 pointer-events-none flex justify-between items-start bg-gradient-to-b from-black/80 to-transparent">
                            <h2 className="text-lg font-bold flex items-center gap-2 text-white">
                                <div className="icon-globe text-[var(--accent-cyan)] animate-pulse"></div>
                                Global Cyber Attack Map - Centered
                            </h2>
                            <div className="text-[10px] font-mono text-[var(--accent-cyan)] border border-[var(--accent-cyan-50)] px-2 py-1 rounded bg-black/50">
                                SCANNING MULTIPLE VECTORS
                            </div>
                        </div>
                        <div className="flex-1 w-full bg-black relative overflow-hidden">
                            <CyberGlobe />
                            {/* Target reticle in the absolute center of the map */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-[var(--danger)]/30 rounded-full pointer-events-none flex items-center justify-center animate-[spin_10s_linear_infinite]">
                                <div className="w-2 h-2 bg-[var(--danger)]/50 rounded-full absolute -top-1"></div>
                                <div className="w-2 h-2 bg-[var(--danger)]/50 rounded-full absolute -bottom-1"></div>
                                <div className="w-2 h-2 bg-[var(--danger)]/50 rounded-full absolute -left-1"></div>
                                <div className="w-2 h-2 bg-[var(--danger)]/50 rounded-full absolute -right-1"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: More Feeds & Charts */}
                <div className="lg:col-span-3 h-full flex flex-col gap-6">
                    <div className="h-[250px]">
                        <SatelliteFeed 
                            title="ISS Earth Orbit" 
                            imageUrl="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                            status="NOMINAL"
                            coords="LAT 40.7128° | LNG -74.0060°"
                        />
                    </div>
                    <ThreatChart />
                </div>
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
              <ThreatsPage />
          </main>
        </div>
      </div>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
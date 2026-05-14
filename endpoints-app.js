function EndpointsPage() {
    const { selectedEndpointId } = useEDR();

    return (
        <div className="p-6 space-y-6 max-w-[1600px] mx-auto h-full flex flex-col" data-name="EndpointsPage" data-file="endpoints-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Endpoint Detection & Response</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Live Asset Monitoring & Deep Telemetry Inspection</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-primary" onClick={() => window.showToast('Global agent policy updated successfully.', 'success')}>
                        <div className="icon-shield-check"></div>
                        Push Policy
                    </button>
                </div>
            </div>

            <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
                {/* Left Column: Fleet Overview & Global Stream */}
                <div className="flex-[2] flex flex-col gap-6 min-h-0">
                    <div className="h-[50%] min-h-[300px]">
                        <EndpointList />
                    </div>
                    {!selectedEndpointId && (
                        <div className="h-[50%] min-h-[300px]">
                            <LiveTelemetryViewer />
                        </div>
                    )}
                </div>

                {/* Right Column: Deep Inspection Details */}
                <div className="flex-1 flex flex-col min-h-0">
                    {selectedEndpointId ? (
                        <div className="h-full flex flex-col gap-6">
                            <div className="flex-none">
                                <EndpointDetails />
                            </div>
                            <div className="flex-1 min-h-[300px]">
                                <LiveTelemetryViewer />
                            </div>
                        </div>
                    ) : (
                        <div className="card h-full flex flex-col items-center justify-center text-[var(--text-secondary)]">
                            <div className="icon-scan-search text-4xl mb-4 opacity-50"></div>
                            <p className="text-sm font-medium">Global Telemetry Active</p>
                            <p className="text-xs mt-2 text-center max-w-xs">Select an endpoint from the fleet to dive into process trees, memory analytics, and localized network flows.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function App() {
  return (
    <SOCProvider>
      <EDRProvider>
          <div className="min-h-screen flex overflow-hidden cyber-grid">
          <Sidebar />
          <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
              <TopNav />
              <main className="flex-1 overflow-y-auto">
                  <EndpointsPage />
              </main>
            </div>
          </div>
      </EDRProvider>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
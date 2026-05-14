function InfraPage() {
    const { metrics } = useInfra();

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto" data-name="InfraPage" data-file="infrastructure-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Infrastructure Ops</h1>
                    <p className="text-purple-400 text-xs uppercase tracking-widest mt-1">Global Cluster & Deployment Control</p>
                </div>
                <div className="flex gap-2">
                    <button 
                        className="btn-primary border-purple-500/50 text-purple-400 bg-purple-500/10 hover:bg-purple-500/20"
                        onClick={() => window.showToast('Opening CI/CD deployment pipeline configuration.', 'info')}
                    >
                        <div className="icon-plus"></div>
                        New Deployment
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard 
                    title="Active Pods" 
                    value={metrics.pods.toLocaleString()} 
                    change="Autoscaling" 
                    trend="up" 
                    icon="icon-box"
                    colorClass="text-blue-400"
                />
                <StatCard 
                    title="Avg CPU Load" 
                    value={`${metrics.cpu}%`} 
                    change="Nominal" 
                    trend="neutral" 
                    icon="icon-cpu"
                    colorClass="text-purple-400"
                />
                <StatCard 
                    title="Network I/O" 
                    value={`${metrics.network} MB/s`} 
                    change="Spiking" 
                    trend="up" 
                    icon="icon-arrow-up-down"
                    colorClass="text-[var(--accent-cyan)]"
                />
                <StatCard 
                    title="System Health" 
                    value="99.9%" 
                    change="Optimal" 
                    trend="neutral" 
                    icon="icon-heart-pulse"
                    colorClass="text-[var(--success)]"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <ClusterMap />
                <PipelineSimulator />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <ResourceMetrics />
            </div>
        </div>
    );
}

function App() {
  return (
    <SOCProvider>
      <InfraProvider>
        <div className="min-h-screen flex overflow-hidden cyber-grid">
          <Sidebar />
          <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
              <TopNav />
              <main className="flex-1 overflow-y-auto">
                  <InfraPage />
              </main>
          </div>
        </div>
      </InfraProvider>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
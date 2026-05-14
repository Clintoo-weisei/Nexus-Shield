function EPSChart() {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);
    const { stats } = useSIEM();
    const [history, setHistory] = React.useState(Array(20).fill(0));

    React.useEffect(() => {
        setHistory(prev => [...prev.slice(1), stats.eps]);
    }, [stats.eps]);

    React.useEffect(() => {
        if (!chartRef.current) return;
        const ctx = chartRef.current.getContext('2d');
        if (chartInstance.current) chartInstance.current.destroy();

        chartInstance.current = new ChartJS(ctx, {
            type: 'line',
            data: {
                labels: Array(20).fill(''),
                datasets: [{
                    label: 'Events Per Second',
                    data: history,
                    borderColor: '#00f3ff',
                    backgroundColor: 'rgba(0, 243, 255, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { display: false, min: 0, max: Math.max(...history, 50) + 10 },
                    x: { display: false }
                },
                animation: false
            }
        });

        return () => chartInstance.current && chartInstance.current.destroy();
    }, [history]);

    return (
        <div className="card h-48 flex flex-col relative" data-name="EPSChart" data-file="siem-app.js">
            <div className="flex justify-between items-center mb-2">
                <h3 className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-widest">Ingestion Rate</h3>
                <span className="text-[var(--accent-cyan)] font-mono font-bold">{stats.eps} EPS</span>
            </div>
            <div className="flex-1 w-full relative">
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
}

function SIEMPage() {
    const { stats } = useSIEM();

    return (
        <div className="p-6 space-y-6 max-w-[1600px] mx-auto h-full flex flex-col" data-name="SIEMPage" data-file="siem-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Security Information & Event Management</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Unified Threat Ingestion Pipeline</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-primary" onClick={() => window.location.href = 'investigation.html'}>
                        <div className="icon-search"></div>
                        Open Investigation
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard 
                    title="Events Ingested (Session)" 
                    value={stats.total.toLocaleString()} 
                    change="Streaming" 
                    trend="up" 
                    icon="icon-database"
                    colorClass="text-blue-400"
                />
                <StatCard 
                    title="Critical Detections" 
                    value={stats.critical.toLocaleString()} 
                    change="Needs Review" 
                    trend="up" 
                    icon="icon-skull"
                    colorClass="text-[var(--danger)]"
                />
                <StatCard 
                    title="High Alerts" 
                    value={stats.high.toLocaleString()} 
                    change="Monitored" 
                    trend="neutral" 
                    icon="icon-triangle-alert"
                    colorClass="text-[var(--warning)]"
                />
                <div className="col-span-1">
                    <EPSChart />
                </div>
            </div>

            <div className="flex-1 flex min-h-0">
                <LiveEventStream />
            </div>
        </div>
    );
}

function App() {
  return (
    <SOCProvider>
      <SIEMProvider>
          <div className="min-h-screen flex overflow-hidden cyber-grid">
          <Sidebar />
          <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
              <TopNav />
              <main className="flex-1 overflow-y-auto">
                  <SIEMPage />
              </main>
            </div>
          </div>
      </SIEMProvider>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
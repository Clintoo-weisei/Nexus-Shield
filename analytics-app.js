function AnalyticsChart({ type, labels, label, data, color, title, icon }) {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    React.useEffect(() => {
        if (!chartRef.current) return;
        const ctx = chartRef.current.getContext('2d');
        if (chartInstance.current) chartInstance.current.destroy();

        chartInstance.current = new ChartJS(ctx, {
            type,
            data: {
                labels,
                datasets: [{
                    label,
                    data,
                    backgroundColor: color + '33',
                    borderColor: color,
                    borderWidth: 2,
                    fill: type === 'line'
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: type === 'pie' } },
                scales: type === 'pie' ? {} : {
                    y: { grid: { color: '#374151', drawBorder: false }, ticks: { color: '#9ca3af' } },
                    x: { grid: { display: false }, ticks: { color: '#9ca3af' } }
                }
            }
        });

        return () => chartInstance.current && chartInstance.current.destroy();
    }, [type, labels, label, data, color]);

    return (
        <div className="card flex flex-col h-[300px]">
            <h2 className="text-sm font-bold flex items-center gap-2 mb-4 text-[var(--text-secondary)]">
                <div className={`${icon} text-[var(--accent-cyan)]`}></div>
                {title}
            </h2>
            <div className="flex-1 relative w-full">
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
}

function AnalyticsPage() {
    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto h-full flex flex-col" data-name="AnalyticsPage" data-file="analytics-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Security Analytics</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Attack Trends & Risk Statistics</p>
                </div>
                <button className="btn-primary">
                    <div className="icon-download"></div>
                    Export Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <AnalyticsChart 
                        type="line" 
                        title="Alert Trends (30 Days)" 
                        icon="icon-trending-up"
                        labels={['1', '5', '10', '15', '20', '25', '30']} 
                        label="Daily Alerts" 
                        data={[45, 52, 38, 95, 42, 35, 60]} 
                        color="#00f3ff" 
                    />
                </div>
                <div className="lg:col-span-1">
                    <AnalyticsChart 
                        type="pie" 
                        title="Attack Vectors" 
                        icon="icon-chart-pie"
                        labels={['Malware', 'Phishing', 'DDoS', 'Brute Force']} 
                        label="Vectors" 
                        data={[40, 25, 20, 15]} 
                        color="#a855f7" 
                    />
                </div>
                <div className="lg:col-span-3">
                    <AnalyticsChart 
                        type="bar" 
                        title="Mean Time to Resolve (MTTR) by Category - Minutes" 
                        icon="icon-clock"
                        labels={['Network', 'Endpoint', 'Cloud', 'Identity']} 
                        label="Minutes" 
                        data={[12, 45, 20, 8]} 
                        color="#00ff9d" 
                    />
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
          <main className="flex-1 overflow-y-auto"><AnalyticsPage /></main>
        </div>
      </div>
    </SOCProvider>
  );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
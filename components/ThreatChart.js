function ThreatChart() {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);
    const { chartData } = useSOC();

    React.useEffect(() => {
        if (!chartRef.current) return;
        
        const ctx = chartRef.current.getContext('2d');
        
        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        const labels = Array.from({length: 12}, (_, i) => `-${(11-i)*2}s`);
        
        chartInstance.current = new ChartJS(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [
                    {
                        label: 'Inbound Traffic (GB/s)',
                        data: chartData.inbound,
                        borderColor: '#06b6d4',
                        backgroundColor: 'rgba(6, 182, 212, 0.1)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 2
                    },
                    {
                        label: 'Anomalous Events',
                        data: chartData.anomalies,
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#9ca3af',
                            usePointStyle: true,
                            boxWidth: 8
                        }
                    }
                },
                scales: {
                    y: {
                        grid: {
                            color: '#374151',
                            drawBorder: false
                        },
                        ticks: { color: '#9ca3af' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#9ca3af' }
                    }
                },
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
            }
        });

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [chartData]);

    return (
        <div className="card col-span-2 h-[400px] flex flex-col" data-name="ThreatChart" data-file="components/ThreatChart.js">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <div className="icon-activity text-[var(--accent-cyan)]"></div>
                    Global Network Telemetry
                </h2>
                <select className="bg-[var(--bg-base)] border border-[var(--border-color)] rounded-md text-xs px-2 py-1 text-[var(--text-secondary)] focus:outline-none">
                    <option>Last 1 Hour</option>
                    <option>Last 24 Hours</option>
                    <option>Last 7 Days</option>
                </select>
            </div>
            <div className="flex-1 relative w-full">
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
}
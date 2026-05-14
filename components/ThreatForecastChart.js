function ThreatForecastChart() {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    React.useEffect(() => {
        if (!chartRef.current) return;
        const ctx = chartRef.current.getContext('2d');
        
        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        const labels = ['Now', '+15m', '+30m', '+45m', '+60m', '+75m', '+90m'];
        const lateralMovement = [10, 15, 35, 65, 82, 89, 95];
        const dataExfil = [5, 8, 12, 25, 45, 75, 98];

        chartInstance.current = new ChartJS(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [
                    {
                        label: 'Lateral Movement Probability (%)',
                        data: lateralMovement,
                        borderColor: '#a855f7',
                        backgroundColor: 'rgba(168, 85, 247, 0.15)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 2,
                        pointBackgroundColor: '#a855f7',
                    },
                    {
                        label: 'Data Exfiltration Risk (%)',
                        data: dataExfil,
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.15)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 2,
                        pointBackgroundColor: '#ef4444',
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { color: '#9ca3af', usePointStyle: true, boxWidth: 8 }
                    }
                },
                scales: {
                    y: {
                        min: 0, max: 100,
                        grid: { color: 'rgba(55, 65, 81, 0.3)', drawBorder: false },
                        ticks: { color: '#9ca3af' }
                    },
                    x: {
                        grid: { color: 'rgba(55, 65, 81, 0.3)', drawBorder: false },
                        ticks: { color: '#9ca3af' }
                    }
                },
                interaction: { mode: 'index', intersect: false }
            }
        });

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, []);

    return (
        <div className="card col-span-2 h-[350px] flex flex-col" data-name="ThreatForecastChart" data-file="components/ThreatForecastChart.js">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <div className="icon-chart-line text-purple-400"></div>
                AI Attack Probability Forecast
            </h2>
            <div className="flex-1 relative w-full">
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
}
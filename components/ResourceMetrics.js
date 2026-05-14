function ResourceMetrics() {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);
    const { chartData } = useInfra();

    React.useEffect(() => {
        if (!chartRef.current) return;
        
        const ctx = chartRef.current.getContext('2d');
        
        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        const labels = Array.from({length: 20}, (_, i) => `-${(19-i)*2}s`);
        
        chartInstance.current = new ChartJS(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [
                    {
                        label: 'Cluster CPU (%)',
                        data: chartData.cpu,
                        borderColor: '#a855f7',
                        backgroundColor: 'rgba(168, 85, 247, 0.1)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 0
                    },
                    {
                        label: 'Cluster Memory (%)',
                        data: chartData.memory,
                        borderColor: '#06b6d4',
                        backgroundColor: 'rgba(6, 182, 212, 0.1)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 0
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
                        min: 0,
                        max: 100,
                        grid: { color: '#374151', drawBorder: false },
                        ticks: { color: '#9ca3af' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { display: false }
                    }
                },
                interaction: { mode: 'index', intersect: false },
            }
        });

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [chartData]);

    return (
        <div className="card col-span-3 h-[300px] flex flex-col" data-name="ResourceMetrics" data-file="components/ResourceMetrics.js">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <div className="icon-activity text-purple-400"></div>
                Live Resource Utilization
            </h2>
            <div className="flex-1 relative w-full">
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
}
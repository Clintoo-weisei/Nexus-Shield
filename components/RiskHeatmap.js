function RiskHeatmap() {
    const [zones, setZones] = React.useState(
        Array.from({ length: 16 }, (_, i) => ({
            id: `Subnet 10.0.${i}.x`,
            risk: Math.floor(Math.random() * 100),
            trend: Math.random() > 0.5 ? 'up' : 'down'
        }))
    );

    React.useEffect(() => {
        const interval = setInterval(() => {
            setZones(prev => prev.map(zone => {
                let newRisk = zone.risk + (Math.random() * 10 - 5);
                return {
                    ...zone,
                    risk: Math.max(0, Math.min(100, newRisk)),
                    trend: newRisk > zone.risk ? 'up' : 'down'
                };
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const getColor = (risk) => {
        if (risk > 80) return 'bg-red-500/20 border-red-500 shadow-[inset_0_0_15px_rgba(239,68,68,0.3)]';
        if (risk > 50) return 'bg-amber-500/20 border-amber-500 shadow-[inset_0_0_10px_rgba(245,158,11,0.2)]';
        if (risk > 20) return 'bg-purple-500/20 border-purple-500 shadow-[inset_0_0_10px_rgba(168,85,247,0.2)]';
        return 'bg-[var(--accent-cyan-10)] border-[var(--accent-cyan-30)]';
    };

    return (
        <div className="card h-[350px] flex flex-col" data-name="RiskHeatmap" data-file="components/RiskHeatmap.js">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <div className="icon-grid text-[var(--accent-cyan)]"></div>
                    Predictive Infrastructure Heatmap
                </h2>
                <div className="flex gap-2">
                    <span className="w-3 h-3 bg-red-500/50 rounded"></span>
                    <span className="text-[10px] text-[var(--text-secondary)] uppercase">Critical Future Risk</span>
                </div>
            </div>
            
            <div className="flex-1 grid grid-cols-4 gap-2">
                {zones.map((zone, i) => (
                    <div key={i} className={`rounded-lg border flex flex-col items-center justify-center relative overflow-hidden transition-all duration-1000 ${getColor(zone.risk)}`}>
                        <span className="text-[10px] text-[var(--text-secondary)] font-mono">{zone.id}</span>
                        <span className="text-xl font-bold text-white mt-1">{Math.round(zone.risk)}%</span>
                        {zone.risk > 80 && (
                            <div className="absolute top-1 right-1">
                                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_5px_red]"></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
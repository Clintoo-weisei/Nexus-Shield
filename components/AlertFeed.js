function AlertFeed() {
    const { alerts } = useSOC();

    return (
        <div className="card col-span-1 h-[400px] flex flex-col" data-name="AlertFeed" data-file="components/AlertFeed.js">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <div className="icon-triangle-alert text-[var(--danger)]"></div>
                    Active Threat Intel
                </h2>
                <button className="text-xs text-[var(--accent-cyan)] hover:underline">View All</button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {alerts.map(alert => (
                    <div key={alert.id} className="p-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-base)] flex flex-col gap-2">
                        <div className="flex justify-between items-start">
                            <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase ${
                                alert.severity === 'critical' ? 'bg-red-500/20 text-[var(--danger)] border border-red-500/30' : 
                                alert.severity === 'warning' ? 'bg-amber-500/20 text-[var(--warning)] border border-amber-500/30' : 
                                'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            }`}>
                                {alert.severity || alert.type}
                            </span>
                            <span className="text-[10px] text-[var(--text-secondary)]">{alert.timestamp ? new Date(alert.timestamp).toLocaleTimeString() : 'Just now'}</span>
                        </div>
                        <p className="text-sm text-[var(--text-primary)]">{alert.message}</p>
                        <div className="flex justify-between items-center mt-1">
                            <span className="text-xs font-mono text-[var(--accent-cyan)]">AI Response: {alert.aiAction || 'Analyzing...'}</span>
                            <button className="text-[10px] bg-[var(--bg-surface-hover)] px-2 py-1 rounded text-[var(--text-secondary)] hover:text-white">Analyze</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
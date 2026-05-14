function Dashboard() {
    const { telemetry, alerts } = useSOC();
    const criticalAlertsCount = alerts.filter(a => a.severity === 'critical' && !a.resolved).length;

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto" data-name="Dashboard" data-file="components/Dashboard.js">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard 
                    title="Active Endpoints" 
                    value={telemetry.activeEndpoints.toLocaleString()} 
                    change="Live" 
                    trend="up" 
                    icon="icon-server"
                />
                <StatCard 
                    title="Threats Blocked" 
                    value={telemetry.threatsBlocked.toLocaleString()} 
                    change="Auto-mitigated" 
                    trend="up" 
                    icon="icon-shield-check"
                    colorClass="text-[var(--success)]"
                />
                <StatCard 
                    title="Critical Alerts" 
                    value={criticalAlertsCount.toString()} 
                    change={criticalAlertsCount > 0 ? "Action Required" : "All Clear"} 
                    trend={criticalAlertsCount > 0 ? "up" : "neutral"} 
                    icon="icon-triangle-alert"
                    colorClass="text-[var(--danger)]"
                />
                <StatCard 
                    title="AI Confidence Score" 
                    value="99.8%" 
                    change="Stable" 
                    trend="neutral" 
                    icon="icon-brain"
                    colorClass="text-purple-400"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <ThreatChart />
                <AlertFeed />
            </div>

            <div className="card">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <div className="icon-cpu text-[var(--accent-cyan)]"></div>
                    Autonomous Response Nodes
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-[var(--text-secondary)]">
                        <thead className="text-xs uppercase bg-[var(--bg-base)] border-b border-[var(--border-color)] text-[var(--text-primary)]">
                            <tr>
                                <th className="px-4 py-3 rounded-tl-lg">Service Node</th>
                                <th className="px-4 py-3">Region</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Load</th>
                                <th className="px-4 py-3 rounded-tr-lg">Actions Taken (24h)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {telemetry.nodes.length > 0 ? telemetry.nodes.map((node, i) => (
                                <tr key={i} className="border-b border-[var(--border-color)] hover:bg-[var(--bg-base)] transition-colors">
                                    <td className="px-4 py-3 font-medium text-white flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${node.status === 'Healthy' ? 'bg-[var(--success)]' : 'bg-[var(--warning)] animate-pulse'}`}></div>
                                        {node.name}
                                    </td>
                                    <td className="px-4 py-3 uppercase text-xs">{node.name.split('-').slice(-2).join('-')}</td>
                                    <td className="px-4 py-3">
                                        <span className={`${node.status === 'Healthy' ? 'text-[var(--success)] bg-emerald-500/10' : 'text-[var(--warning)] bg-amber-500/10'} px-2 py-1 rounded`}>
                                            {node.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 font-mono">{node.load}%</td>
                                    <td className="px-4 py-3 font-mono text-[var(--accent-cyan)] tracking-wider">Active</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-4 py-8 text-center text-[var(--text-secondary)]">
                                        <div className="icon-loader animate-spin mx-auto mb-2"></div>
                                        Synchronizing with global grid...
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
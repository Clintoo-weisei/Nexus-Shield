function Sidebar() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    
    const navItems = [
        { id: 'index.html', label: 'Command Center', icon: 'icon-layout-dashboard' },
        { id: 'siem.html', label: 'SIEM Overview', icon: 'icon-database' },
        { id: 'investigation.html', label: 'Investigation Workspace', icon: 'icon-search' },
        { id: 'alerts.html', label: 'Alert Center', icon: 'icon-bell-ring' },
        { id: 'incidents.html', label: 'Incidents', icon: 'icon-shield-alert' },
        { id: 'analytics.html', label: 'Analytics', icon: 'icon-chart-pie' },
        { id: 'detection.html', label: 'Detection Engine', icon: 'icon-scan-search' },
        { id: 'threats.html', label: 'Global Map', icon: 'icon-radar' },
        { id: 'graph.html', label: 'Threat Graph', icon: 'icon-share-2' },
        { id: 'endpoints.html', label: 'Endpoints', icon: 'icon-server' },
        { id: 'ai.html', label: 'AI Intelligence', icon: 'icon-brain' },
        { id: 'prediction.html', label: 'Threat Prediction', icon: 'icon-wand-sparkles' },
        { id: 'sandbox.html', label: 'Malware Sandbox', icon: 'icon-bug-play' },
        { id: 'agents.html', label: 'Autonomous Agents', icon: 'icon-users' },
        { id: 'workflows.html', label: 'Response Workflows', icon: 'icon-git-merge' },
        { id: 'replay.html', label: 'Attack Replay', icon: 'icon-circle-play' },
        { id: 'infrastructure.html', label: 'Infrastructure', icon: 'icon-server-cog' },
        { id: 'digital-twin.html', label: 'Digital Twin', icon: 'icon-boxes' },
        { id: 'audit.html', label: 'Audit Logs', icon: 'icon-list' },
        { id: 'settings.html', label: 'Settings', icon: 'icon-settings' }
    ];

    return (
        <aside className="w-64 border-r border-[var(--border-color)] bg-[var(--bg-surface)] backdrop-blur-xl h-screen flex flex-col z-20" data-name="Sidebar" data-file="components/Sidebar.js">
            <div className="p-6 flex items-center gap-3 border-b border-[var(--border-color)]/50">
                <div className="relative">
                    <div className="icon-shield text-3xl text-[var(--accent-cyan)] relative z-10"></div>
                    <div className="absolute inset-0 bg-[var(--accent-cyan)] blur-md opacity-50 rounded-full"></div>
                </div>
                <div>
                    <h1 className="font-bold text-xl tracking-wider text-white">NEXUS<span className="text-[var(--accent-cyan)]">SHIELD</span></h1>
                    <p className="text-[10px] text-[var(--accent-cyan)] tracking-widest uppercase opacity-80">Autonomous SOC</p>
                </div>
            </div>
            
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {navItems.map(item => {
                    const isActive = currentPath === item.id || (currentPath === '' && item.id === 'index.html');
                    return (
                        <a
                            key={item.label}
                            href={item.id}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                                isActive 
                                ? 'bg-[var(--accent-cyan-10)] text-[var(--accent-cyan)] border border-[var(--accent-cyan-30)] shadow-[inset_0_0_20px_rgba(0,243,255,0.1)]' 
                                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-white border border-transparent'
                            }`}
                        >
                            <div className={`${item.icon} text-lg ${isActive ? 'drop-shadow-[0_0_8px_var(--accent-cyan-glow)]' : ''}`}></div>
                            <span className="font-medium text-sm tracking-wide">{item.label}</span>
                        </a>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-[var(--border-color)]/50 bg-black/20">
                <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-[var(--border-color)]/30 bg-slate-800/30">
                    <div className="w-8 h-8 rounded-sm bg-[var(--accent-cyan-20)] border border-[var(--accent-cyan-50)] flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[var(--accent-cyan-10)] animate-pulse"></div>
                        <span className="text-xs font-bold text-[var(--accent-cyan)]">OP</span>
                    </div>
                    <div className="text-sm flex-1">
                        <p className="font-medium text-white text-xs">Operator: Nexus Shield</p>
                        <p className="font-medium text-white text-xs">Version: 1.0.0</p>

                        <p className="font-medium text-white text-xs">Developed by: Clinton Weisei</p>

                        <p className="text-[var(--success)] text-[10px] uppercase tracking-wider">System Online</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
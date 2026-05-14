function AgentLog({ logs }) {
    const endRef = React.useRef(null);
    
    React.useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    return (
        <div className="card h-[500px] flex flex-col" data-name="AgentLog" data-file="components/AgentLog.js">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--border-color)]/50 pb-4">
                <div className="icon-message-square text-purple-400"></div>
                Inter-Agent Uplink
            </h2>
            
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 text-sm font-mono">
                {logs.length === 0 ? (
                    <div className="text-[var(--text-secondary)] text-xs text-center mt-10">Initializing agent communication protocols...</div>
                ) : logs.map((log, i) => (
                    <div key={i} className="bg-black/30 border border-[var(--border-color)]/50 p-3 rounded-lg animate-[fadeIn_0.3s_ease-out]">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] text-[var(--text-secondary)]">[{log.time}]</span>
                            <span className={`text-[10px] font-bold uppercase tracking-wider text-${log.color}-400`}>
                                {log.agent}
                            </span>
                            {log.target && (
                                <React.Fragment>
                                    <div className="icon-arrow-right text-[10px] text-[var(--text-secondary)]"></div>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-cyan)]">{log.target}</span>
                                </React.Fragment>
                            )}
                        </div>
                        <p className="text-white text-xs whitespace-pre-wrap">{log.message}</p>
                    </div>
                ))}
                <div ref={endRef}></div>
            </div>
        </div>
    );
}
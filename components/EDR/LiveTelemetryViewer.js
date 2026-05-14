function LiveTelemetryViewer() {
    const { telemetryStream, selectedEndpointId } = useEDR();
    
    const displayEvents = selectedEndpointId 
        ? telemetryStream.filter(e => e.endpointId === selectedEndpointId)
        : telemetryStream;

    return (
        <div className="card flex-1 flex flex-col min-h-0" data-name="LiveTelemetryViewer" data-file="components/EDR/LiveTelemetryViewer.js">
            <div className="flex justify-between items-center mb-4 border-b border-[var(--border-color)]/50 pb-2">
                <h3 className="text-sm font-bold flex items-center gap-2 text-white">
                    <div className="icon-activity text-[var(--accent-cyan)]"></div>
                    Live Telemetry Stream {selectedEndpointId ? `(${selectedEndpointId})` : '(Global)'}
                </h3>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse"></div>
                    <span className="text-[10px] text-[var(--success)] font-mono uppercase tracking-widest">Streaming</span>
                </div>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 font-mono">
                {displayEvents.map(evt => (
                    <div key={evt.id} className="bg-black/30 border border-[var(--border-color)] p-2 rounded flex items-start gap-3 animate-[fadeIn_0.2s_ease-out]">
                        <span className="text-[10px] text-[var(--text-secondary)] whitespace-nowrap pt-0.5">
                            {new Date(evt.timestamp).toLocaleTimeString()}
                        </span>
                        
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold ${
                                    evt.severity === 'High' ? 'bg-red-500/20 text-[var(--danger)]' :
                                    evt.severity === 'Medium' ? 'bg-amber-500/20 text-[var(--warning)]' :
                                    'bg-blue-500/20 text-blue-400'
                                }`}>{evt.severity}</span>
                                
                                <span className="text-[10px] text-[var(--accent-cyan)] font-bold">{evt.category}</span>
                                {!selectedEndpointId && <span className="text-[10px] text-white opacity-50">| {evt.endpointId}</span>}
                            </div>
                            <div className="text-xs text-white truncate">{evt.description}</div>
                            <div className="text-[9px] text-[var(--text-secondary)] mt-1">PID: {evt.processId}</div>
                        </div>
                    </div>
                ))}
                {displayEvents.length === 0 && (
                    <div className="text-center text-[var(--text-secondary)] text-xs mt-10">Awaiting telemetry...</div>
                )}
            </div>
        </div>
    );
}
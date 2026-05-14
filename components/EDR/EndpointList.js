function EndpointList() {
    const { endpoints, selectedEndpointId, setSelectedEndpointId } = useEDR();

    return (
        <div className="card flex-1 flex flex-col min-h-0" data-name="EndpointList" data-file="components/EDR/EndpointList.js">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold flex items-center gap-2 text-white">
                    <div className="icon-laptop text-[var(--accent-cyan)]"></div>
                    Monitored Fleet
                </h2>
                <div className="flex items-center gap-3 text-xs">
                    <span className="text-[var(--text-secondary)]"><span className="text-white font-bold">{endpoints.length}</span> Total</span>
                    <span className="text-[var(--success)] font-bold">{endpoints.filter(e => e.status === 'Online').length} Online</span>
                </div>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {endpoints.map(ep => {
                        const isSelected = selectedEndpointId === ep.id;
                        return (
                            <div 
                                key={ep.id}
                                onClick={() => setSelectedEndpointId(ep.id)}
                                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                                    isSelected 
                                    ? 'bg-[var(--accent-cyan-10)] border-[var(--accent-cyan)] shadow-[0_0_15px_var(--accent-cyan-glow)]' 
                                    : 'bg-black/30 border-[var(--border-color)] hover:border-[var(--accent-cyan-50)] hover:bg-slate-800/50'
                                }`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <div className="font-bold text-white text-sm truncate">{ep.id}</div>
                                    <div className={`w-2 h-2 rounded-full mt-1 ${ep.status === 'Online' ? 'bg-[var(--success)] shadow-[0_0_5px_var(--success)]' : ep.status === 'Warning' ? 'bg-[var(--warning)] animate-pulse' : 'bg-slate-500'}`}></div>
                                </div>
                                <div className="text-[10px] font-mono text-[var(--text-secondary)] mb-3">{ep.ip}</div>
                                
                                <div className="flex justify-between items-center mt-auto">
                                    <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-300 border border-slate-700">{ep.os}</span>
                                    <span className={`text-xs font-bold ${ep.risk > 80 ? 'text-[var(--danger)]' : ep.risk > 40 ? 'text-[var(--warning)]' : 'text-[var(--success)]'}`}>
                                        Risk: {ep.risk}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
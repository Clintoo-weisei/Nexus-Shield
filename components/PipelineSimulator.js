function PipelineSimulator() {
    const { pipelines } = useInfra();

    return (
        <div className="card col-span-1 h-[400px] flex flex-col" data-name="PipelineSimulator" data-file="components/PipelineSimulator.js">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <div className="icon-git-branch text-purple-400"></div>
                Active Deployments
            </h2>
            
            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {pipelines.length > 0 ? pipelines.map((pipe) => (
                    <div key={pipe.id} className="p-3 rounded-lg border border-[var(--border-color)] bg-black/20 relative overflow-hidden group">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="font-bold text-sm text-white">{pipe.service}</h3>
                                <p className="text-[10px] font-mono text-[var(--text-secondary)]">{pipe.id}</p>
                            </div>
                            <span className={`text-[10px] uppercase px-2 py-0.5 rounded font-bold ${
                                pipe.status === 'running' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                                pipe.status === 'success' ? 'bg-emerald-500/20 text-[var(--success)] border border-emerald-500/30' :
                                'bg-red-500/20 text-[var(--danger)] border border-red-500/30'
                            }`}>
                                {pipe.stage}
                            </span>
                        </div>
                        
                        <div className="mt-3 relative">
                            <div className="flex justify-between text-[10px] text-[var(--text-secondary)] mb-1 uppercase tracking-wider">
                                <span>Progress</span>
                                <span>{pipe.progress}%</span>
                            </div>
                            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                                <div 
                                    className={`h-full rounded-full transition-all duration-500 ${
                                        pipe.status === 'success' ? 'bg-[var(--success)]' :
                                        pipe.status === 'failed' ? 'bg-[var(--danger)]' :
                                        'bg-blue-400'
                                    }`}
                                    style={{ width: `${pipe.progress}%` }}
                                ></div>
                            </div>
                        </div>
                        
                        {/* Glowing scan effect */}
                        {pipe.status === 'running' && (
                            <div className="absolute top-0 left-0 h-full w-[2px] bg-blue-400 shadow-[0_0_15px_blue] opacity-50 group-hover:animate-[ping_3s_infinite]"></div>
                        )}
                    </div>
                )) : (
                    <div className="h-full flex items-center justify-center text-[var(--text-secondary)] text-sm">
                        No active pipelines.
                    </div>
                )}
            </div>
        </div>
    );
}
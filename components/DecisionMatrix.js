function DecisionMatrix({ activePlaybooks }) {
    return (
        <div className="card h-full flex flex-col" data-name="DecisionMatrix" data-file="components/DecisionMatrix.js">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--border-color)]/50 pb-4">
                <div className="icon-git-branch text-[var(--success)]"></div>
                Collaborative Playbooks
            </h2>
            
            <div className="flex-1 overflow-y-auto space-y-4">
                {activePlaybooks.map((pb, i) => (
                    <div key={i} className="border border-[var(--border-color)] bg-[var(--bg-surface-hover)] rounded-lg p-4 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[var(--accent-cyan)]"></div>
                        
                        <div className="flex justify-between items-start mb-2 pl-2">
                            <div>
                                <h3 className="font-bold text-sm text-white">{pb.name}</h3>
                                <p className="text-xs text-[var(--text-secondary)]">{pb.desc}</p>
                            </div>
                            <span className="text-xs font-mono text-[var(--accent-cyan)] px-2 py-1 bg-[var(--accent-cyan-10)] rounded">
                                Conf: {pb.confidence}%
                            </span>
                        </div>
                        
                        <div className="pl-2 mt-4 space-y-2">
                            {pb.steps.map((step, j) => (
                                <div key={j} className="flex items-center gap-3">
                                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                                        step.status === 'done' ? 'bg-[var(--success)]/20 text-[var(--success)]' :
                                        step.status === 'active' ? 'bg-[var(--accent-cyan)]/20 text-[var(--accent-cyan)] animate-pulse' :
                                        'bg-slate-800 text-slate-500'
                                    }`}>
                                        {step.status === 'done' ? <div className="icon-check text-[10px]"></div> : 
                                         step.status === 'active' ? <div className="icon-loader text-[10px] animate-spin"></div> : 
                                         <div className="w-1.5 h-1.5 rounded-full bg-current"></div>}
                                    </div>
                                    <span className={`text-xs ${step.status === 'pending' ? 'text-[var(--text-secondary)]' : 'text-white'}`}>
                                        <span className="font-mono text-[10px] opacity-70 mr-2">{step.agent}</span>
                                        {step.action}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
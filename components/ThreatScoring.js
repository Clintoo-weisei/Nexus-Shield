function ThreatScoring() {
    const pipelines = [
        { name: 'Behavioral Anomaly Engine', status: 'Active', score: 98, type: 'PyTorch Model' },
        { name: 'Malware Signature Matching', status: 'Active', score: 100, type: 'Vector DB' },
        { name: 'Lateral Movement Predictor', status: 'Processing', score: 76, type: 'Graph Neural Net' },
        { name: 'Suspicious Login Detection', status: 'Active', score: 92, type: 'Heuristic' }
    ];

    return (
        <div className="card h-[500px] flex flex-col" data-name="ThreatScoring" data-file="components/ThreatScoring.js">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--border-color)]/50 pb-4">
                <div className="icon-target text-[var(--danger)]"></div>
                AI Threat Classification Pipelines
            </h2>
            
            <div className="space-y-4 overflow-y-auto flex-1">
                {pipelines.map((pipeline, i) => (
                    <div key={i} className="bg-black/20 border border-[var(--border-color)] p-4 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="font-semibold text-sm text-white">{pipeline.name}</h3>
                                <span className="text-[10px] text-[var(--accent-cyan)] uppercase tracking-wider font-mono">{pipeline.type}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-[var(--text-secondary)] uppercase">{pipeline.status}</span>
                                <div className={`w-2 h-2 rounded-full ${pipeline.status === 'Active' ? 'bg-[var(--success)]' : 'bg-[var(--warning)] animate-pulse'}`}></div>
                            </div>
                        </div>
                        
                        <div className="mt-3">
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-[var(--text-secondary)]">Confidence Score</span>
                                <span className="font-mono text-[var(--accent-cyan)]">{pipeline.score}%</span>
                            </div>
                            <div className="w-full bg-slate-800 rounded-full h-1.5">
                                <div 
                                    className="bg-gradient-to-r from-[var(--accent-cyan)] to-purple-500 h-1.5 rounded-full" 
                                    style={{ width: `${pipeline.score}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-4 border-t border-[var(--border-color)]/50">
                <div className="bg-purple-500/10 border border-purple-500/30 p-3 rounded-lg flex items-start gap-3">
                    <div className="icon-wand-sparkles text-purple-400 mt-0.5"></div>
                    <div>
                        <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider">Predictive Insights</h4>
                        <p className="text-[11px] text-[var(--text-secondary)] mt-1">
                            Graph intelligence suggests 3 compromised nodes are attempting beaconing behavior. Autonomous isolation protocol is ready to trigger.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
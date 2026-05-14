function WorkflowBuilder() {
    const { playbooks, togglePlaybook } = useSOAR();
    const [selectedPb, setSelectedPb] = React.useState(playbooks[0]);

    return (
        <div className="card h-full flex flex-col" data-name="WorkflowBuilder" data-file="components/WorkflowBuilder.js">
            <div className="flex justify-between items-center mb-4 border-b border-[var(--border-color)]/50 pb-2">
                <h2 className="text-sm font-bold flex items-center gap-2 text-white">
                    <div className="icon-git-merge text-[var(--accent-cyan)]"></div>
                    Playbook Orchestration
                </h2>
                <button className="btn-primary">
                    <div className="icon-plus"></div> New Playbook
                </button>
            </div>

            <div className="flex flex-1 min-h-0 gap-4">
                {/* Playbook List */}
                <div className="w-1/3 border-r border-[var(--border-color)]/50 pr-4 overflow-y-auto">
                    {playbooks.map(pb => (
                        <div 
                            key={pb.id}
                            onClick={() => setSelectedPb(pb)}
                            className={`p-3 rounded-lg mb-2 cursor-pointer transition-colors border ${selectedPb.id === pb.id ? 'bg-[var(--accent-cyan-10)] border-[var(--accent-cyan-30)]' : 'bg-slate-800/30 border-transparent hover:bg-slate-800/60'}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <h3 className="text-sm font-bold text-white">{pb.name}</h3>
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${pb.active ? 'bg-[var(--success)] animate-pulse' : 'bg-slate-600'}`}></div>
                                </div>
                            </div>
                            <div className="text-xs text-slate-400 mb-2">Trigger: {pb.trigger}</div>
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] uppercase font-bold text-slate-500">{pb.steps.length} Steps</span>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); togglePlaybook(pb.id); }}
                                    className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${pb.active ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}
                                >
                                    {pb.active ? 'Disable' : 'Enable'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Playbook Canvas */}
                <div className="w-2/3 pl-4 flex flex-col relative cyber-grid bg-black/20 rounded-lg overflow-y-auto p-6">
                    <div className="absolute top-4 right-4 text-xs font-mono text-[var(--accent-cyan)] opacity-50">
                        {selectedPb.id} :: Visual Canvas
                    </div>

                    <div className="flex flex-col items-center max-w-md mx-auto w-full">
                        {/* Trigger Node */}
                        <div className="bg-purple-500/10 border border-purple-500/50 rounded-lg p-3 w-full text-center shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                            <div className="text-[10px] text-purple-400 uppercase font-bold mb-1">Event Trigger</div>
                            <div className="text-sm text-white">{selectedPb.trigger}</div>
                        </div>

                        {/* Steps */}
                        {selectedPb.steps.map((step, idx) => (
                            <React.Fragment key={step.id}>
                                <div className="h-8 w-px bg-slate-600"></div>
                                <div className="bg-slate-800/80 border border-slate-600 rounded-lg p-3 w-full relative group">
                                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-900 border border-slate-600 flex items-center justify-center text-[10px] text-slate-400 font-mono z-10">
                                        {idx + 1}
                                    </div>
                                    <div className="pl-4">
                                        <div className="flex items-center gap-2 mb-1">
                                            <div className={`text-xs ${
                                                step.type === 'condition' ? 'text-amber-400 icon-help-circle' :
                                                step.type === 'notify' ? 'text-blue-400 icon-mail' :
                                                'text-[var(--danger)] icon-zap'
                                            }`}></div>
                                            <span className="text-[10px] uppercase font-bold text-slate-500">{step.type}</span>
                                        </div>
                                        <div className="text-sm text-white">{step.name}</div>
                                    </div>
                                </div>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
function WorkflowExecution() {
    const { executions } = useSOAR();

    return (
        <div className="card h-full flex flex-col" data-name="WorkflowExecution" data-file="components/WorkflowExecution.js">
            <h2 className="text-sm font-bold flex items-center gap-2 text-white mb-4 border-b border-[var(--border-color)]/50 pb-2">
                <div className="icon-activity text-[var(--accent-cyan)]"></div>
                Live Automation Activity
            </h2>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {executions.map(exec => (
                    <div key={exec.id} className="bg-slate-800/40 border border-[var(--border-color)]/50 rounded-lg p-3">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-mono text-[var(--accent-cyan)]">{exec.id}</span>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${
                                        exec.status === 'completed' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400 animate-pulse'
                                    }`}>
                                        {exec.status}
                                    </span>
                                </div>
                                <h3 className="text-sm font-bold text-white mt-1">{exec.playbookName}</h3>
                                <div className="text-xs text-slate-400">Target: <span className="text-slate-200">{exec.target}</span></div>
                            </div>
                            <div className="text-xs text-slate-500 font-mono">
                                {new Date(exec.startTime).toLocaleTimeString()}
                            </div>
                        </div>

                        <div className="mt-3 space-y-1">
                            {exec.steps.map(step => (
                                <div key={step.id} className="flex items-center gap-2 text-xs">
                                    {step.status === 'completed' ? (
                                        <div className="icon-circle-check text-[var(--success)] text-sm"></div>
                                    ) : (
                                        <div className="icon-loader text-slate-500 text-sm animate-spin"></div>
                                    )}
                                    <span className={step.status === 'completed' ? 'text-slate-300' : 'text-slate-500'}>
                                        {step.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                {executions.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-50">
                        <div className="icon-activity text-4xl mb-2"></div>
                        <p className="text-xs">Waiting for automation triggers...</p>
                    </div>
                )}
            </div>
        </div>
    );
}
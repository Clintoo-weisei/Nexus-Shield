function RuleManager() {
    const rules = [
        { id: 'AUTH-001', name: 'Multiple Failed Login Attempts', category: 'Authentication', type: 'Stateful', risk: 'High', status: 'Active' },
        { id: 'AUTH-002', name: 'Impossible Travel / Unusual Location', category: 'Authentication', type: 'Stateless', risk: 'Medium', status: 'Active' },
        { id: 'PROC-001', name: 'Suspicious Process Execution (vssadmin.exe)', category: 'Process', type: 'Stateless', risk: 'Critical', status: 'Active' },
        { id: 'PROC-002', name: 'Unknown/Unsigned Binary Execution', category: 'Process', type: 'Stateless', risk: 'Medium', status: 'Active' },
        { id: 'PROC-003', name: 'Privilege Escalation (Token Theft)', category: 'Process', type: 'Stateful', risk: 'Critical', status: 'Active' },
        { id: 'NET-001', name: 'Anomalous Outbound Traffic Spike', category: 'Network', type: 'Stateful', risk: 'High', status: 'Active' },
        { id: 'NET-002', name: 'Suspicious Port Scanning', category: 'Network', type: 'Stateful', risk: 'High', status: 'Active' },
        { id: 'NET-003', name: 'External Unknown IP Connection', category: 'Network', type: 'Stateless', risk: 'Medium', status: 'Active' },
        { id: 'BEHV-001', name: 'Abnormal System Usage Timing', category: 'Behavioral', type: 'ML Baseline', risk: 'Low', status: 'Learning' },
        { id: 'BEHV-002', name: 'High-Risk Activity Deviation', category: 'Behavioral', type: 'ML Baseline', risk: 'High', status: 'Active' },
    ];

    return (
        <div className="card col-span-2 h-[500px] flex flex-col" data-name="RuleManager" data-file="components/RuleManager.js">
            <div className="flex justify-between items-center mb-4 border-b border-[var(--border-color)]/50 pb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <div className="icon-list-check text-[var(--accent-cyan)]"></div>
                    Active Rule Base
                </h2>
                <div className="flex gap-2">
                    <select className="bg-black/40 border border-[var(--border-color)] rounded-lg py-1 px-3 text-xs text-white focus:outline-none focus:border-[var(--accent-cyan)]">
                        <option>All Categories</option>
                        <option>Authentication</option>
                        <option>Process</option>
                        <option>Network</option>
                        <option>Behavioral</option>
                    </select>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs uppercase bg-black/40 text-[var(--text-secondary)] sticky top-0 z-10">
                        <tr>
                            <th className="px-4 py-3 rounded-tl-lg">Rule ID</th>
                            <th className="px-4 py-3">Detection Name</th>
                            <th className="px-4 py-3">Category</th>
                            <th className="px-4 py-3">Evaluation</th>
                            <th className="px-4 py-3">Severity</th>
                            <th className="px-4 py-3 rounded-tr-lg">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-color)]">
                        {rules.map((rule, i) => (
                            <tr key={i} className="hover:bg-slate-800/30 transition-colors cursor-pointer group" onClick={() => window.showToast(`Loading rule details for ${rule.id}`, 'info')}>
                                <td className="px-4 py-3 font-mono text-[var(--accent-cyan)] text-xs">{rule.id}</td>
                                <td className="px-4 py-3 font-medium text-white">{rule.name}</td>
                                <td className="px-4 py-3 text-[var(--text-secondary)]">
                                    <span className="flex items-center gap-1">
                                        {rule.category === 'Authentication' && <div className="icon-key text-xs"></div>}
                                        {rule.category === 'Process' && <div className="icon-cpu text-xs"></div>}
                                        {rule.category === 'Network' && <div className="icon-network text-xs"></div>}
                                        {rule.category === 'Behavioral' && <div className="icon-brain text-xs"></div>}
                                        {rule.category}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-slate-800 text-slate-300 border border-slate-600">
                                        {rule.type}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`font-bold text-xs uppercase ${
                                        rule.risk === 'Critical' ? 'text-[var(--danger)]' :
                                        rule.risk === 'High' ? 'text-[var(--warning)]' :
                                        rule.risk === 'Medium' ? 'text-amber-300' : 'text-[var(--success)]'
                                    }`}>
                                        {rule.risk}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${rule.status === 'Active' ? 'bg-[var(--success)] shadow-[0_0_5px_var(--success)]' : 'bg-blue-400 animate-pulse'}`}></div>
                                        <span className="text-xs text-[var(--text-secondary)]">{rule.status}</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
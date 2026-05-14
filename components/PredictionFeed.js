function PredictionFeed() {
    const predictions = [
        { id: 'PRD-01', type: 'Ransomware Spread', target: 'Core Database Cluster', prob: 94, time: '+45m', icon: 'icon-bug', color: 'red' },
        { id: 'PRD-02', type: 'Lateral Movement', target: 'DMZ Gateway', prob: 82, time: '+12m', icon: 'icon-arrow-right', color: 'purple' },
        { id: 'PRD-03', type: 'Privilege Escalation', target: 'Active Directory Node', prob: 76, time: '+1h 20m', icon: 'icon-key', color: 'amber' },
        { id: 'PRD-04', type: 'Data Exfiltration', target: 'S3 Storage Backup', prob: 65, time: '+2h 15m', icon: 'icon-database', color: 'cyan' },
        { id: 'PRD-05', type: 'Insider Threat Activity', target: 'HR Analytics Server', prob: 58, time: '+4h 00m', icon: 'icon-user-x', color: 'indigo' },
    ];

    return (
        <div className="card col-span-1 lg:col-span-3 flex flex-col" data-name="PredictionFeed" data-file="components/PredictionFeed.js">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <div className="icon-cpu text-purple-400"></div>
                    AI Forecasting Matrix
                </h2>
                <span className="text-xs font-mono text-[var(--accent-cyan)] bg-[var(--accent-cyan-10)] px-2 py-1 rounded">Models Synchronized</span>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs uppercase bg-black/40 text-[var(--text-secondary)]">
                        <tr>
                            <th className="px-4 py-3 rounded-tl-lg">Vector ID</th>
                            <th className="px-4 py-3">Predicted Threat</th>
                            <th className="px-4 py-3">Vulnerable Target</th>
                            <th className="px-4 py-3">Estimated Timeline</th>
                            <th className="px-4 py-3">Confidence Score</th>
                            <th className="px-4 py-3 rounded-tr-lg text-right">Autonomous Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-color)]">
                        {predictions.map((pred, i) => (
                            <tr key={i} className="hover:bg-slate-800/30 transition-colors group">
                                <td className="px-4 py-3 font-mono text-[var(--text-secondary)]">{pred.id}</td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2 text-white">
                                        <div className={`${pred.icon} text-${pred.color}-400`}></div>
                                        {pred.type}
                                    </div>
                                </td>
                                <td className="px-4 py-3 font-mono text-xs">{pred.target}</td>
                                <td className="px-4 py-3 text-[var(--warning)] font-bold">{pred.time}</td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <span className={`font-mono text-xs ${pred.prob > 80 ? 'text-[var(--danger)]' : 'text-purple-400'}`}>
                                            {pred.prob}%
                                        </span>
                                        <div className="w-16 h-1.5 bg-slate-800 rounded-full">
                                            <div 
                                                className={`h-full rounded-full ${pred.prob > 80 ? 'bg-[var(--danger)]' : 'bg-purple-400'}`} 
                                                style={{ width: `${pred.prob}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <button className="text-[10px] border border-[var(--accent-cyan-50)] text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan-10)] px-3 py-1.5 rounded transition-colors uppercase tracking-wider font-semibold">
                                        Pre-Empt
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
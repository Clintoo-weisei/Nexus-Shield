function BehaviorTimeline() {
    const timeline = [
        { time: '00:00:00', event: 'Payload execution initialized via wscript.exe', risk: 'warning' },
        { time: '00:00:02', event: 'Process hollowing detected in svchost.exe', risk: 'critical' },
        { time: '00:00:05', event: 'Registry persistence key added in HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', risk: 'critical' },
        { time: '00:00:12', event: 'DNS query to unknown domain (update.sys-verify.net)', risk: 'warning' },
        { time: '00:00:15', event: 'Shadow volume copies deleted (vssadmin.exe)', risk: 'critical' },
        { time: '00:00:22', event: 'Mass file encryption initiated in C:\\Users\\Administrator\\Documents', risk: 'critical' },
    ];

    return (
        <div className="card col-span-1 lg:col-span-1 h-[400px] flex flex-col" data-name="BehaviorTimeline" data-file="components/BehaviorTimeline.js">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--border-color)]/50 pb-4">
                <div className="icon-clock text-[var(--accent-cyan)]"></div>
                Execution Timeline
            </h2>
            
            <div className="flex-1 overflow-y-auto pr-2 relative">
                <div className="absolute left-3 top-0 bottom-0 w-px bg-[var(--border-color)] z-0"></div>
                
                <div className="space-y-4 relative z-10">
                    {timeline.map((item, i) => (
                        <div key={i} className="flex gap-4 group">
                            <div className="flex flex-col items-center">
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center bg-[var(--bg-base)] ${item.risk === 'critical' ? 'border-[var(--danger)] text-[var(--danger)] shadow-[0_0_10px_rgba(255,0,60,0.5)]' : 'border-[var(--warning)] text-[var(--warning)]'}`}>
                                    <div className={`text-[10px] ${item.risk === 'critical' ? 'icon-triangle-alert' : 'icon-info'}`}></div>
                                </div>
                            </div>
                            <div className="bg-black/30 border border-[var(--border-color)] p-2 rounded-lg flex-1 group-hover:border-[var(--accent-cyan-50)] transition-colors">
                                <div className="text-[10px] font-mono text-[var(--accent-cyan)] mb-1">{item.time}</div>
                                <div className="text-xs text-white leading-relaxed">{item.event}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
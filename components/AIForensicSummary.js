function AIForensicSummary() {
    return (
        <div className="card lg:col-span-2 h-[350px] flex flex-col" data-name="AIForensicSummary" data-file="components/AIForensicSummary.js">
            <div className="flex justify-between items-center mb-4 border-b border-[var(--border-color)]/50 pb-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <div className="icon-brain text-purple-400"></div>
                    Forensic Intelligence Report
                </h2>
                <div className="flex items-center gap-2 px-2 py-1 rounded bg-purple-500/10 border border-purple-500/30">
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">Analysis Complete</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2 text-sm text-[var(--text-secondary)]">
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/30 p-3 rounded-lg border border-[var(--border-color)]">
                        <span className="text-[10px] uppercase font-bold text-purple-400 tracking-widest block mb-1">Malware Classification</span>
                        <div className="text-white font-bold flex items-center gap-2">
                            <div className="icon-bug text-[var(--danger)]"></div>
                            Ransomware / Wiper Variant (APT-29)
                        </div>
                    </div>
                    <div className="bg-black/30 p-3 rounded-lg border border-[var(--border-color)]">
                        <span className="text-[10px] uppercase font-bold text-purple-400 tracking-widest block mb-1">Threat Severity Score</span>
                        <div className="text-[var(--danger)] font-bold font-mono text-xl flex items-center gap-2">
                            9.8 <span className="text-xs text-[var(--text-secondary)]">/ 10 (Critical)</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <div>
                        <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Execution Behavior</h3>
                        <p className="bg-[var(--bg-surface-hover)] p-3 rounded-lg border-l-2 border-l-[var(--danger)] text-xs leading-relaxed">
                            The payload initiates by injecting shellcode into <span className="font-mono text-white">svchost.exe</span> to bypass initial EDR hooks. It then aggressively enumerates local shadow copies and executes <span className="font-mono text-white">vssadmin.exe delete shadows /all /quiet</span>. High-entropy file modifications detected targeting <span className="font-mono text-white">.docx, .xlsx, .pdf</span> extensions utilizing an AES-256 encryption routine.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-1">AI Mitigation Recommendations</h3>
                        <ul className="space-y-2 bg-[var(--bg-surface-hover)] p-3 rounded-lg border-l-2 border-l-[var(--success)] text-xs">
                            <li className="flex gap-2">
                                <div className="icon-check text-[var(--success)] text-sm"></div>
                                Trigger full sub-net isolation for affected VLANs immediately.
                            </li>
                            <li className="flex gap-2">
                                <div className="icon-check text-[var(--success)] text-sm"></div>
                                Kill associated parent processes matching PID hashes to halt encryption.
                            </li>
                            <li className="flex gap-2">
                                <div className="icon-check text-[var(--success)] text-sm"></div>
                                Block outbound C2 communication directed to IP <span className="font-mono text-white">185.15.22.19</span>.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
function DetectionPipeline() {
    return (
        <div className="card col-span-3 lg:col-span-3 flex flex-col relative" data-name="DetectionPipeline" data-file="components/DetectionPipeline.js">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-6 border-b border-[var(--border-color)]/50 pb-4">
                <div className="icon-workflow text-[var(--accent-cyan)]"></div>
                Alert Generation Architecture & Flow
            </h2>

            <div className="flex-1 flex flex-col md:flex-row items-center justify-between gap-4 py-4 relative z-10 px-8">
                {/* 1. Ingest */}
                <div className="flex flex-col items-center group">
                    <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border-2 border-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)] mb-3 relative overflow-hidden group-hover:scale-110 transition-transform">
                        <div className="absolute inset-0 bg-blue-500/20 animate-pulse"></div>
                        <div className="icon-download text-2xl text-blue-400 relative z-10"></div>
                    </div>
                    <span className="font-bold text-white text-sm uppercase tracking-wider">1. Ingest</span>
                    <span className="text-[10px] text-[var(--text-secondary)] text-center w-28 mt-1">Raw endpoint & network telemetry</span>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex flex-1 items-center justify-center relative h-8">
                    <div className="w-full h-1 bg-slate-800 absolute top-1/2 -translate-y-1/2"></div>
                    <div className="w-full h-1 bg-[var(--accent-cyan)] absolute top-1/2 -translate-y-1/2 animate-[flowDash_1s_linear_infinite]" style={{ strokeDasharray: 8 }}></div>
                    <div className="icon-chevron-right text-[var(--accent-cyan)] absolute right-[-10px] bg-[var(--bg-surface)]"></div>
                </div>

                {/* 2. Enrich */}
                <div className="flex flex-col items-center group">
                    <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border-2 border-purple-500 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.3)] mb-3 relative overflow-hidden group-hover:scale-110 transition-transform">
                        <div className="absolute inset-0 bg-purple-500/20 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="icon-layers text-2xl text-purple-400 relative z-10"></div>
                    </div>
                    <span className="font-bold text-white text-sm uppercase tracking-wider">2. Enrich</span>
                    <span className="text-[10px] text-[var(--text-secondary)] text-center w-28 mt-1">GeoIP, VT hashes, internal mapping</span>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex flex-1 items-center justify-center relative h-8">
                    <div className="w-full h-1 bg-slate-800 absolute top-1/2 -translate-y-1/2"></div>
                    <div className="w-full h-1 bg-[var(--accent-cyan)] absolute top-1/2 -translate-y-1/2 animate-[flowDash_1s_linear_infinite]" style={{ animationDelay: '0.2s' }}></div>
                    <div className="icon-chevron-right text-[var(--accent-cyan)] absolute right-[-10px] bg-[var(--bg-surface)]"></div>
                </div>

                {/* 3. Evaluate */}
                <div className="flex flex-col items-center group">
                    <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border-2 border-amber-500 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)] mb-3 relative overflow-hidden group-hover:scale-110 transition-transform">
                        <div className="absolute inset-0 bg-amber-500/20 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                        <div className="icon-cpu text-2xl text-amber-400 relative z-10"></div>
                    </div>
                    <span className="font-bold text-white text-sm uppercase tracking-wider">3. Evaluate</span>
                    <span className="text-[10px] text-[var(--text-secondary)] text-center w-32 mt-1">Stateful windows & stateless rules</span>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex flex-1 items-center justify-center relative h-8">
                    <div className="w-full h-1 bg-slate-800 absolute top-1/2 -translate-y-1/2"></div>
                    <div className="w-full h-1 bg-[var(--danger)] absolute top-1/2 -translate-y-1/2 animate-[flowDash_1s_linear_infinite]" style={{ animationDelay: '0.4s' }}></div>
                    <div className="icon-chevron-right text-[var(--danger)] absolute right-[-10px] bg-[var(--bg-surface)]"></div>
                </div>

                {/* 4. Score & Alert */}
                <div className="flex flex-col items-center group">
                    <div className="w-16 h-16 rounded-2xl bg-red-500/10 border-2 border-red-500 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.3)] mb-3 relative overflow-hidden group-hover:scale-110 transition-transform">
                        <div className="absolute inset-0 bg-red-500/20 animate-[ping_2s_ease-in-out_infinite]"></div>
                        <div className="icon-triangle-alert text-2xl text-red-400 relative z-10"></div>
                    </div>
                    <span className="font-bold text-white text-sm uppercase tracking-wider text-center">4. Alert</span>
                    <span className="text-[10px] text-[var(--text-secondary)] text-center w-28 mt-1">Risk severity classification</span>
                </div>
            </div>
        </div>
    );
}
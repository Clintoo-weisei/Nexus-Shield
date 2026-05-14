function TopNav() {
    return (
        <header className="h-16 border-b border-[var(--border-color)]/50 bg-[var(--bg-surface)] backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-10" data-name="TopNav" data-file="components/TopNav.js">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 px-3 py-1 rounded bg-[var(--danger)]/10 border border-[var(--danger)]/30 shadow-[0_0_10px_var(--danger-glow)]">
                    <div className="w-2 h-2 rounded-full bg-[var(--danger)] animate-pulse shadow-[0_0_5px_var(--danger)]"></div>
                    <span className="text-[10px] font-bold text-[var(--danger)] tracking-widest uppercase">DEFCON 3</span>
                </div>
                <div className="text-xs text-[var(--text-secondary)] flex items-center gap-2 uppercase tracking-widest">
                    <div className="icon-activity text-[var(--success)]"></div>
                    Global Grid: <span className="text-[var(--success)]">Nominal</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative p-2 rounded hover:bg-slate-800/50 transition-colors cursor-pointer" onClick={() => window.showToast('No new notifications.', 'info')}>
                    <div className="icon-bell text-[var(--text-secondary)] hover:text-white text-lg"></div>
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--danger)] rounded-full shadow-[0_0_5px_var(--danger)] animate-pulse"></span>
                </div>
                <button className="btn-primary text-xs" onClick={() => window.showToast('Global override protocol initiated.', 'error')}>
                    <div className="icon-shield-alert"></div>
                    Override Protocol
                </button>
            </div>
        </header>
    );
}

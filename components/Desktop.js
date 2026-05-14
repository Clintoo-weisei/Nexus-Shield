function Desktop() {
    const [windows, setWindows] = React.useState([
        { id: 'cmd', title: 'Command Center', icon: 'icon-terminal', component: <Dashboard />, x: 50, y: 50, w: 900, h: 600, isOpen: true },
        { id: 'alerts', title: 'Live Threats', icon: 'icon-triangle-alert', component: <AlertFeed />, x: 1000, y: 50, w: 400, h: 600, isOpen: true }
    ]);
    const [focusedWindow, setFocusedWindow] = React.useState('cmd');

    const handleClose = (id) => {
        setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: false } : w));
    };

    const handleFocus = (id) => {
        setFocusedWindow(id);
    };

    const handleOpen = (id) => {
        setWindows(prev => prev.map(w => w.id === id ? { ...w, isOpen: true } : w));
        setFocusedWindow(id);
    };

    const desktopIcons = [
        { id: 'cmd', label: 'Terminal', icon: 'icon-terminal' },
        { id: 'alerts', label: 'Threats', icon: 'icon-triangle-alert' },
        { id: 'map', label: 'Global Map', icon: 'icon-globe', link: 'threats.html' },
        { id: 'graph', label: 'Graph Intel', icon: 'icon-share-2', link: 'graph.html' },
        { id: 'infra', label: 'Infra Ops', icon: 'icon-server-cog', link: 'infrastructure.html' },
    ];

    return (
        <div className="flex-1 relative overflow-hidden cyber-grid" data-name="Desktop" data-file="components/Desktop.js">
            {/* Desktop Icons */}
            <div className="absolute top-4 left-4 flex flex-col gap-4 z-10">
                {desktopIcons.map(icon => (
                    <div 
                        key={icon.id} 
                        className="flex flex-col items-center gap-1 w-20 cursor-pointer group"
                        onClick={() => {
                            if (icon.link) window.location.href = icon.link;
                            else handleOpen(icon.id);
                        }}
                    >
                        <div className="w-12 h-12 rounded-lg bg-black/40 border border-[var(--border-color)] flex items-center justify-center group-hover:bg-[var(--accent-cyan-10)] group-hover:border-[var(--accent-cyan-50)] transition-all">
                            <div className={`${icon.icon} text-2xl text-[var(--accent-cyan)]`}></div>
                        </div>
                        <span className="text-[10px] text-white text-center font-bold tracking-wider drop-shadow-md">{icon.label}</span>
                    </div>
                ))}
            </div>

            {/* Windows */}
            {windows.filter(w => w.isOpen).map(w => (
                <DraggableWindow
                    key={w.id}
                    id={w.id}
                    title={w.title}
                    icon={w.icon}
                    initialX={w.x}
                    initialY={w.y}
                    initialWidth={w.w}
                    initialHeight={w.h}
                    onClose={handleClose}
                    onFocus={handleFocus}
                    isFocused={focusedWindow === w.id}
                >
                    {w.component}
                </DraggableWindow>
            ))}

            {/* Taskbar */}
            <div className="absolute bottom-0 left-0 w-full h-12 bg-[#020617]/90 backdrop-blur-md border-t border-[var(--border-color)] flex items-center px-4 z-[60] justify-between">
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-[var(--accent-cyan-10)] border border-[var(--accent-cyan)] rounded text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan-20)] transition-colors">
                        <div className="icon-shield text-lg"></div>
                        <span className="text-xs font-bold tracking-widest uppercase">Nexus OS</span>
                    </button>
                    
                    <div className="w-px h-6 bg-[var(--border-color)] mx-2"></div>
                    
                    {windows.filter(w => w.isOpen).map(w => (
                        <button 
                            key={w.id}
                            onClick={() => handleFocus(w.id)}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded border text-xs font-bold transition-colors ${focusedWindow === w.id ? 'bg-slate-800 border-[var(--accent-cyan-50)] text-white' : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-800/50'}`}
                        >
                            <div className={`${w.icon} ${focusedWindow === w.id ? 'text-[var(--accent-cyan)]' : ''}`}></div>
                            {w.title}
                        </button>
                    ))}
                </div>
                
                <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse"></div>
                        SYS: OPTIMAL
                    </div>
                    <div className="text-right">
                        <div>2026.05.09</div>
                        <div>21:58:10 UTC</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
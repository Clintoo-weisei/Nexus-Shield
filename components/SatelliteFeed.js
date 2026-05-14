function SatelliteFeed({ title, imageUrl, status, coords }) {
    const [scanLine, setScanLine] = React.useState(0);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setScanLine(prev => (prev >= 100 ? 0 : prev + 2));
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="card flex flex-col p-0 h-full overflow-hidden group" data-name="SatelliteFeed" data-file="components/SatelliteFeed.js">
            <div className="absolute top-0 left-0 w-full p-2 z-20 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-start">
                <div>
                    <h3 className="text-xs font-bold text-white flex items-center gap-2 tracking-widest uppercase">
                        <div className="icon-satellite text-[var(--accent-cyan)]"></div>
                        {title}
                    </h3>
                    <div className="text-[9px] font-mono text-[var(--accent-cyan)] mt-1">{coords}</div>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--danger)] animate-pulse"></div>
                    <span className="text-[8px] text-[var(--danger)] uppercase font-bold tracking-widest">Live REC</span>
                </div>
            </div>
            
            <div className="flex-1 relative bg-black">
                <img src={imageUrl} alt={title} className="w-full h-full object-cover opacity-70 mix-blend-screen filter contrast-125 saturate-150" />
                
                {/* Scanning line effect */}
                <div 
                    className="absolute left-0 w-full h-[2px] bg-[var(--accent-cyan)] shadow-[0_0_10px_var(--accent-cyan)] z-10 opacity-50"
                    style={{ top: `${scanLine}%` }}
                ></div>
                
                {/* HUD Overlays */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-[var(--accent-cyan-50)] rounded-full flex items-center justify-center">
                        <div className="w-1 h-1 bg-[var(--accent-cyan)] rounded-full"></div>
                        <div className="absolute w-full h-full border border-[var(--accent-cyan)] rounded-full animate-ping opacity-20"></div>
                    </div>
                    
                    {/* Corner brackets */}
                    <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[var(--accent-cyan-50)]"></div>
                    <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[var(--accent-cyan-50)]"></div>
                    <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[var(--accent-cyan-50)]"></div>
                    <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[var(--accent-cyan-50)]"></div>
                </div>
            </div>
            
            <div className="absolute bottom-0 left-0 w-full p-2 z-20 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex justify-between items-center text-[9px] font-mono">
                    <span className="text-[var(--text-secondary)] uppercase">Status: <span className="text-[var(--success)]">{status}</span></span>
                    <span className="text-[var(--accent-cyan)]">OPTICAL: NORMAL</span>
                </div>
            </div>
        </div>
    );
}
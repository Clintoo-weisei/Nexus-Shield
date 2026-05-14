const NODES = [
    { id: 'attacker', label: 'Attacker (APT-29)', x: 10, y: 50, icon: 'icon-user-x', isExternal: true },
    { id: 'firewall', label: 'DMZ Firewall', x: 30, y: 50, icon: 'icon-shield', isExternal: false },
    { id: 'web1', label: 'Web Server Alpha', x: 50, y: 30, icon: 'icon-server', isExternal: false },
    { id: 'web2', label: 'Web Server Beta', x: 50, y: 70, icon: 'icon-server', isExternal: false },
    { id: 'db', label: 'Core Database', x: 80, y: 50, icon: 'icon-database', isExternal: false }
];

const EDGES = [
    { source: 'attacker', target: 'firewall', id: 'e1' },
    { source: 'firewall', target: 'web1', id: 'e2' },
    { source: 'firewall', target: 'web2', id: 'e3' },
    { source: 'web1', target: 'db', id: 'e4' },
    { source: 'web2', target: 'db', id: 'e5' }
];

const TIMELINE_EVENTS = [
    { time: 0, node: null, edge: null, log: 'Initializing replay telemetry...', type: 'info' },
    { time: 10, node: 'attacker', edge: 'e1', log: 'External IP 185.15.x.x initiated port scan on DMZ.', type: 'warning' },
    { time: 25, node: 'firewall', edge: 'e2', log: 'Firewall rules bypassed via zero-day payload.', type: 'danger' },
    { time: 40, node: 'web1', edge: null, log: 'Web Server Alpha compromised. Reverse shell established.', type: 'danger', escalate: true },
    { time: 55, node: 'web1', edge: 'e4', log: 'Lateral movement detected towards Core Database.', type: 'warning' },
    { time: 70, node: 'db', edge: null, log: 'Privilege escalation on Core Database. Dumping schema.', type: 'critical', escalate: true },
    { time: 85, node: 'db', edge: 'e4', log: 'Data exfiltration commencing via covert channel.', type: 'critical' },
    { time: 100, node: null, edge: null, log: 'Attack simulation concluded.', type: 'info' }
];

function AttackReplayEngine() {
    const [progress, setProgress] = React.useState(0);
    const [isPlaying, setIsPlaying] = React.useState(false);
    const [speed, setSpeed] = React.useState(1);
    
    // Animation Loop
    React.useEffect(() => {
        let animationFrameId;
        let lastTime = performance.now();

        const update = (time) => {
            if (isPlaying) {
                const deltaTime = (time - lastTime) / 1000; // seconds
                setProgress((prev) => {
                    let next = prev + (deltaTime * 10 * speed); // 10 units per second at 1x
                    if (next >= 100) {
                        setIsPlaying(false);
                        return 100;
                    }
                    return next;
                });
            }
            lastTime = time;
            animationFrameId = requestAnimationFrame(update);
        };

        animationFrameId = requestAnimationFrame(update);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isPlaying, speed]);

    // Active state derivations
    const activeEvents = TIMELINE_EVENTS.filter(e => e.time <= progress);
    const latestEvent = activeEvents[activeEvents.length - 1];
    
    const activeNodes = new Set(activeEvents.map(e => e.node).filter(Boolean));
    const activeEdges = new Set(activeEvents.map(e => e.edge).filter(Boolean));
    const escalatedNodes = new Set(activeEvents.filter(e => e.escalate).map(e => e.node));

    const handlePlayPause = () => {
        if (progress >= 100) setProgress(0);
        setIsPlaying(!isPlaying);
    };

    return (
        <div className="h-full flex flex-col gap-6" data-name="AttackReplayEngine" data-file="components/AttackReplayEngine.js">
            {/* Main Cinema Canvas */}
            <div className="card flex-1 relative overflow-hidden bg-black/40">
                <div className="absolute inset-0 cyber-grid opacity-10"></div>
                
                {/* Visualizer */}
                <div className="absolute inset-0 p-8">
                    <svg className="w-full h-full absolute inset-0 z-0 pointer-events-none">
                        {EDGES.map(edge => {
                            const sourceNode = NODES.find(n => n.id === edge.source);
                            const targetNode = NODES.find(n => n.id === edge.target);
                            const isActive = activeEdges.has(edge.id);
                            
                            return (
                                <g key={edge.id}>
                                    {/* Base Line */}
                                    <line 
                                        x1={`${sourceNode.x}%`} y1={`${sourceNode.y}%`} 
                                        x2={`${targetNode.x}%`} y2={`${targetNode.y}%`}
                                        stroke="rgba(51, 65, 85, 0.5)" strokeWidth="2"
                                    />
                                    {/* Active Flow Line */}
                                    {isActive && (
                                        <line 
                                            x1={`${sourceNode.x}%`} y1={`${sourceNode.y}%`} 
                                            x2={`${targetNode.x}%`} y2={`${targetNode.y}%`}
                                            stroke="var(--danger)" strokeWidth="3"
                                            className="animate-flow drop-shadow-[0_0_8px_var(--danger)]"
                                        />
                                    )}
                                </g>
                            );
                        })}
                    </svg>

                    {NODES.map(node => {
                        const isActive = activeNodes.has(node.id);
                        const isEscalated = escalatedNodes.has(node.id);
                        
                        let nodeClasses = "bg-[var(--bg-surface)] border-[var(--border-color)] text-[var(--text-secondary)]";
                        let iconColor = "text-slate-400";
                        
                        if (isActive) {
                            nodeClasses = "bg-red-500/10 border-[var(--danger)] text-white shadow-[0_0_20px_var(--danger-glow)]";
                            iconColor = "text-[var(--danger)]";
                        }
                        if (isEscalated) {
                            nodeClasses = "bg-red-900/40 border-red-500 text-white shadow-[0_0_30px_red] animate-pulse";
                            iconColor = "text-white";
                        }

                        return (
                            <div 
                                key={node.id}
                                className={`absolute w-14 h-14 -ml-7 -mt-7 rounded-xl border-2 flex items-center justify-center z-10 transition-all duration-500 ${nodeClasses}`}
                                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                            >
                                <div className={`${node.icon} ${iconColor} text-2xl`}></div>
                                <div className="absolute -bottom-8 whitespace-nowrap bg-black/80 px-2 py-1 rounded text-[10px] uppercase font-mono tracking-widest border border-slate-800">
                                    {node.label}
                                </div>
                                {isEscalated && (
                                    <div className="absolute -top-3 -right-3 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-[10px] shadow-[0_0_10px_red]">
                                        <div className="icon-skull text-white"></div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Live Event Overlay */}
                <div className="absolute top-4 left-4 max-w-sm">
                    <div className="bg-black/60 backdrop-blur-md border border-[var(--border-color)] rounded-lg p-4">
                        <h3 className="text-xs text-[var(--accent-cyan)] uppercase tracking-widest font-bold mb-2">Live Telemetry</h3>
                        <div className="font-mono text-sm text-white min-h-[60px]">
                            {latestEvent ? (
                                <span className={latestEvent.type === 'danger' || latestEvent.type === 'critical' ? 'text-[var(--danger)]' : 'text-[var(--warning)]'}>
                                    &gt; {latestEvent.log}
                                </span>
                            ) : (
                                <span className="text-[var(--text-secondary)]">Awaiting playback...</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="card p-6">
                <div className="flex items-center gap-6">
                    <button 
                        onClick={handlePlayPause}
                        className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--accent-cyan-10)] border border-[var(--accent-cyan)] text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan-20)] hover:shadow-[0_0_15px_var(--accent-cyan-glow)] transition-all"
                    >
                        <div className={`text-xl ${isPlaying ? 'icon-pause' : 'icon-circle-play'}`}></div>
                    </button>
                    
                    <div className="flex-1">
                        <div className="flex justify-between text-xs text-[var(--text-secondary)] font-mono mb-2 uppercase">
                            <span>T-Minus 00:00</span>
                            <span>{Math.floor(progress)}%</span>
                            <span>Impact Point</span>
                        </div>
                        <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={progress}
                            onChange={(e) => {
                                setProgress(parseFloat(e.target.value));
                                setIsPlaying(false);
                            }}
                            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[var(--accent-cyan)]"
                        />
                    </div>

                    <div className="flex items-center gap-2 bg-black/40 border border-[var(--border-color)] rounded-lg p-1">
                        {[0.5, 1, 2].map(s => (
                            <button
                                key={s}
                                onClick={() => setSpeed(s)}
                                className={`px-3 py-1 rounded text-xs font-mono transition-colors ${speed === s ? 'bg-[var(--accent-cyan)] text-black font-bold' : 'text-[var(--text-secondary)] hover:text-white'}`}
                            >
                                {s}x
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
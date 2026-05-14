const TWIN_NODES = [
    { id: 'gw', label: 'Cloud Gateway', x: 50, y: 15, icon: 'icon-cloud', type: 'Gateway', ip: '192.168.1.1' },
    { id: 'lb', label: 'Load Balancer', x: 50, y: 35, icon: 'icon-network', type: 'Network', ip: '10.0.0.5' },
    { id: 'auth', label: 'Auth Service', x: 30, y: 55, icon: 'icon-key', type: 'Microservice', ip: '10.0.1.12' },
    { id: 'app1', label: 'App Server Alpha', x: 50, y: 55, icon: 'icon-server', type: 'Application', ip: '10.0.1.20' },
    { id: 'app2', label: 'App Server Beta', x: 70, y: 55, icon: 'icon-server', type: 'Application', ip: '10.0.1.21' },
    { id: 'db1', label: 'Primary DB', x: 40, y: 80, icon: 'icon-database', type: 'Data Store', ip: '10.0.2.50' },
    { id: 'db2', label: 'Replica DB', x: 60, y: 80, icon: 'icon-database', type: 'Data Store', ip: '10.0.2.51' },
    { id: 'edge1', label: 'Edge Node US', x: 15, y: 35, icon: 'icon-box', type: 'Edge Compute', ip: '172.16.0.1' },
    { id: 'edge2', label: 'Edge Node EU', x: 85, y: 35, icon: 'icon-box', type: 'Edge Compute', ip: '172.16.0.2' },
];

const TWIN_EDGES = [
    { source: 'gw', target: 'lb', id: 'l1' },
    { source: 'gw', target: 'edge1', id: 'l2' },
    { source: 'gw', target: 'edge2', id: 'l3' },
    { source: 'lb', target: 'auth', id: 'l4' },
    { source: 'lb', target: 'app1', id: 'l5' },
    { source: 'lb', target: 'app2', id: 'l6' },
    { source: 'auth', target: 'db1', id: 'l7' },
    { source: 'app1', target: 'db1', id: 'l8' },
    { source: 'app2', target: 'db1', id: 'l9' },
    { source: 'db1', target: 'db2', id: 'l10' }
];

function DigitalTwinEngine({ selectedNode, onSelectNode }) {
    const [nodes, setNodes] = React.useState(TWIN_NODES.map(n => ({ ...n, health: 100, risk: Math.random() * 10 })));
    const [activeFlows, setActiveFlows] = React.useState([]);

    React.useEffect(() => {
        const interval = setInterval(() => {
            // Randomly update health/risk and simulate flows
            setNodes(prev => prev.map(n => {
                let health = n.health;
                let risk = n.risk;
                
                if (Math.random() > 0.8) {
                    health = Math.max(40, Math.min(100, health + (Math.random() * 10 - 5)));
                    risk = Math.max(0, Math.min(100, risk + (Math.random() * 10 - 4)));
                }
                return { ...n, health, risk };
            }));

            // Generate random active flows
            const active = TWIN_EDGES.filter(() => Math.random() > 0.6).map(e => e.id);
            setActiveFlows(active);
            
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="card flex-1 relative overflow-hidden bg-black/40" data-name="DigitalTwinEngine" data-file="components/DigitalTwinEngine.js">
            <div className="absolute inset-0 cyber-grid opacity-10"></div>
            <div className="absolute top-4 left-4 z-20 flex gap-4">
                <div className="flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded border border-[var(--border-color)]">
                    <div className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse"></div>
                    <span className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider font-bold">Grid Active</span>
                </div>
            </div>

            <div className="absolute inset-0 p-8">
                <svg className="w-full h-full absolute inset-0 z-0 pointer-events-none">
                    {TWIN_EDGES.map(edge => {
                        const sourceNode = nodes.find(n => n.id === edge.source);
                        const targetNode = nodes.find(n => n.id === edge.target);
                        const isActive = activeFlows.includes(edge.id);
                        
                        return (
                            <g key={edge.id}>
                                <line 
                                    x1={`${sourceNode.x}%`} y1={`${sourceNode.y}%`} 
                                    x2={`${targetNode.x}%`} y2={`${targetNode.y}%`}
                                    stroke="rgba(51, 65, 85, 0.5)" strokeWidth="2"
                                />
                                {isActive && (
                                    <line 
                                        x1={`${sourceNode.x}%`} y1={`${sourceNode.y}%`} 
                                        x2={`${targetNode.x}%`} y2={`${targetNode.y}%`}
                                        stroke="var(--accent-cyan)" strokeWidth="2"
                                        className="animate-flow-slow drop-shadow-[0_0_5px_var(--accent-cyan)]"
                                    />
                                )}
                            </g>
                        );
                    })}
                </svg>

                {nodes.map(node => {
                    const isSelected = selectedNode?.id === node.id;
                    let statusClass = "bg-[var(--bg-surface)] border-[var(--border-color)] text-[var(--accent-cyan)]";
                    
                    if (node.health < 60) statusClass = "bg-red-500/10 border-[var(--danger)] text-[var(--danger)] shadow-[0_0_15px_var(--danger-glow)]";
                    else if (node.health < 80) statusClass = "bg-amber-500/10 border-[var(--warning)] text-[var(--warning)] shadow-[0_0_10px_rgba(255,176,0,0.2)]";

                    if (isSelected) {
                        statusClass += " ring-2 ring-[var(--accent-cyan)] ring-offset-2 ring-offset-[#020617] scale-110";
                    }

                    return (
                        <div 
                            key={node.id}
                            onClick={() => onSelectNode(node)}
                            className={`absolute w-14 h-14 -ml-7 -mt-7 rounded-xl border-2 flex items-center justify-center z-10 transition-all duration-300 cursor-pointer hover:scale-110 group ${statusClass}`}
                            style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        >
                            <div className={`${node.icon} text-2xl`}></div>
                            <div className="absolute -bottom-8 whitespace-nowrap bg-black/80 px-2 py-1 rounded text-[9px] uppercase font-mono tracking-widest border border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity">
                                {node.label}
                            </div>
                            
                            {/* Health indicator dot */}
                            <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border border-black ${node.health < 60 ? 'bg-[var(--danger)]' : node.health < 80 ? 'bg-[var(--warning)]' : 'bg-[var(--success)]'}`}></div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
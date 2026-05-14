function ThreatGraphEngine() {
    const svgRef = React.useRef(null);
    const containerRef = React.useRef(null);
    const [selectedNode, setSelectedNode] = React.useState(null);
    const simulationRef = React.useRef(null);

    React.useEffect(() => {
        if (!svgRef.current || !containerRef.current) return;

        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;

        const nodes = [
            { id: '185.15.x.x', group: 'attacker', type: 'IP', label: 'C2 Server (Russia)', icon: 'icon-skull' },
            { id: 'admin_creds', group: 'credential', type: 'Credential', label: 'Domain Admin', icon: 'icon-key' },
            { id: 'win-srv-04', group: 'system', type: 'Endpoint', label: 'WIN-SRV-04', icon: 'icon-server' },
            { id: 'dc-01', group: 'system', type: 'Domain Controller', label: 'DC-01', icon: 'icon-server-cog' },
            { id: 'db-cluster', group: 'data', type: 'Database', label: 'Core DB Cluster', icon: 'icon-database' },
            { id: 'payload.exe', group: 'malware', type: 'File', label: 'Cobalt Strike Payload', icon: 'icon-bug' },
            { id: 's3-backup', group: 'data', type: 'Cloud Storage', label: 'S3 Backup', icon: 'icon-cloud' },
            { id: 'hr-app', group: 'system', type: 'Application', label: 'HR App Server', icon: 'icon-server' },
        ];

        const links = [
            { source: '185.15.x.x', target: 'payload.exe', type: 'delivers', active: true },
            { source: 'payload.exe', target: 'win-srv-04', type: 'executes on', active: true },
            { source: 'win-srv-04', target: 'admin_creds', type: 'dumps', active: true },
            { source: 'admin_creds', target: 'dc-01', type: 'authenticates to', active: true },
            { source: 'dc-01', target: 'db-cluster', type: 'lateral movement', active: true },
            { source: 'db-cluster', target: '185.15.x.x', type: 'exfiltrates to', active: true },
            { source: 'admin_creds', target: 'hr-app', type: 'authenticates to', active: false },
            { source: 'hr-app', target: 's3-backup', type: 'accesses', active: false },
        ];

        const svg = d3.select(svgRef.current);
        svg.selectAll('*').remove();

        const zoom = d3.zoom()
            .scaleExtent([0.5, 4])
            .on('zoom', (event) => {
                g.attr('transform', event.transform);
            });

        svg.call(zoom);

        const g = svg.append('g');

        // Defines arrow markers
        svg.append("defs").selectAll("marker")
            .data(["active", "inactive"])
            .join("marker")
            .attr("id", d => `arrow-${d}`)
            .attr("viewBox", "0 -5 10 10")
            .attr("refX", 25) // Adjust based on node radius
            .attr("refY", 0)
            .attr("markerWidth", 6)
            .attr("markerHeight", 6)
            .attr("orient", "auto")
            .append("path")
            .attr("fill", d => d === 'active' ? '#ef4444' : '#334155')
            .attr("d", "M0,-5L10,0L0,5");

        const simulation = d3.forceSimulation(nodes)
            .force("link", d3.forceLink(links).id(d => d.id).distance(120))
            .force("charge", d3.forceManyBody().strength(-800))
            .force("center", d3.forceCenter(width / 2, height / 2))
            .force("collide", d3.forceCollide().radius(60));

        simulationRef.current = simulation;

        const link = g.append("g")
            .selectAll("g")
            .data(links)
            .join("g");

        link.append("path")
            .attr("class", d => d.active ? 'animate-flow-slow' : '')
            .attr("stroke", d => d.active ? '#ef4444' : '#334155')
            .attr("stroke-width", d => d.active ? 2 : 1)
            .attr("stroke-dasharray", d => d.active ? "5,5" : "none")
            .attr("fill", "none")
            .attr("marker-end", d => `url(#arrow-${d.active ? 'active' : 'inactive'})`);

        link.append("text")
            .attr("fill", d => d.active ? '#ef4444' : '#64748b')
            .attr("font-size", "10px")
            .attr("font-family", "monospace")
            .attr("text-anchor", "middle")
            .attr("dy", -5)
            .text(d => d.type);

        const node = g.append("g")
            .selectAll("g")
            .data(nodes)
            .join("g")
            .attr("class", "cursor-pointer")
            .on("click", (event, d) => {
                setSelectedNode(d);
            })
            .call(d3.drag()
                .on("start", dragstarted)
                .on("drag", dragged)
                .on("end", dragended));

        // Node background circles
        node.append("circle")
            .attr("r", 24)
            .attr("fill", d => {
                if (d.group === 'attacker') return '#ef4444'; // danger
                if (d.group === 'malware') return '#a855f7'; // purple
                if (d.group === 'credential') return '#f59e0b'; // warning
                return '#0f172a'; // slate-900
            })
            .attr("stroke", d => {
                if (d.group === 'attacker') return '#fca5a5';
                if (d.group === 'malware') return '#c084fc';
                if (d.group === 'credential') return '#fcd34d';
                return '#00f3ff'; // accent-cyan
            })
            .attr("stroke-width", 2)
            .attr("opacity", 0.9)
            .attr("class", "transition-all duration-300");

        // Use custom HTML foreignObject for icons to use Lucide static classes
        node.append("foreignObject")
            .attr("width", 24)
            .attr("height", 24)
            .attr("x", -12)
            .attr("y", -12)
            .append("xhtml:div")
            .attr("class", "w-full h-full flex items-center justify-center text-white")
            .html(d => `<div class="${d.icon} text-sm"></div>`);

        node.append("text")
            .attr("dy", 35)
            .attr("text-anchor", "middle")
            .attr("fill", "#f8fafc")
            .attr("font-size", "12px")
            .attr("font-weight", "bold")
            .text(d => d.label);

        simulation.on("tick", () => {
            link.select("path").attr("d", d => {
                const dx = d.target.x - d.source.x,
                      dy = d.target.y - d.source.y,
                      dr = Math.sqrt(dx * dx + dy * dy);
                // Straight lines instead of arcs for tech feel
                return `M${d.source.x},${d.source.y}L${d.target.x},${d.target.y}`;
            });

            link.select("text")
                .attr("x", d => (d.source.x + d.target.x) / 2)
                .attr("y", d => (d.source.y + d.target.y) / 2);

            node.attr("transform", d => `translate(${d.x},${d.y})`);
        });

        function dragstarted(event) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            event.subject.fx = event.subject.x;
            event.subject.fy = event.subject.y;
        }

        function dragged(event) {
            event.subject.fx = event.x;
            event.subject.fy = event.y;
        }

        function dragended(event) {
            if (!event.active) simulation.alphaTarget(0);
            event.subject.fx = null;
            event.subject.fy = null;
        }

        return () => {
            simulation.stop();
        };
    }, []);

    return (
        <div className="flex-1 flex gap-6 min-h-0" data-name="ThreatGraphEngine" data-file="components/ThreatGraphEngine.js">
            <div className="card flex-1 relative overflow-hidden bg-black/40 p-0" ref={containerRef}>
                <div className="absolute inset-0 cyber-grid opacity-10"></div>
                
                <div className="absolute top-4 left-4 z-10 flex gap-4">
                    <div className="bg-black/60 backdrop-blur-md border border-[var(--border-color)] rounded p-3">
                        <h3 className="text-[10px] text-[var(--accent-cyan)] font-bold uppercase tracking-widest mb-2">Graph Legend</h3>
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <span className="text-xs text-white">Attacker / C2</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                                <span className="text-xs text-white">Compromised Credentials</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                                <span className="text-xs text-white">Malware Payload</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full border-2 border-[var(--accent-cyan)] bg-slate-900"></div>
                                <span className="text-xs text-white">Infrastructure</span>
                            </div>
                        </div>
                    </div>
                </div>

                <svg ref={svgRef} className="w-full h-full relative z-0"></svg>
            </div>

            {/* Sidebar for selected node details */}
            <div className="w-80 h-full flex flex-col gap-6">
                <div className="card flex-1 flex flex-col">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--border-color)]/50 pb-4">
                        <div className="icon-target text-[var(--accent-cyan)]"></div>
                        Entity Intelligence
                    </h2>
                    
                    {selectedNode ? (
                        <div className="flex-1 space-y-6 animate-[fadeIn_0.3s_ease-out]">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-lg bg-black/40 border border-[var(--accent-cyan)] flex items-center justify-center">
                                    <div className={`${selectedNode.icon} text-2xl text-[var(--accent-cyan)]`}></div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-lg">{selectedNode.label}</h3>
                                    <span className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-mono">{selectedNode.type}</span>
                                </div>
                            </div>
                            
                            <div className="space-y-3 bg-black/20 p-4 rounded-lg border border-[var(--border-color)]">
                                <div className="flex justify-between">
                                    <span className="text-xs text-[var(--text-secondary)]">Entity ID</span>
                                    <span className="text-xs text-white font-mono">{selectedNode.id}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-xs text-[var(--text-secondary)]">Classification</span>
                                    <span className="text-xs text-purple-400 font-bold uppercase">{selectedNode.group}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-xs text-[var(--text-secondary)]">First Seen</span>
                                    <span className="text-xs text-white font-mono">2026-05-09 18:42:01</span>
                                </div>
                            </div>

                            <button className="w-full btn-primary justify-center">
                                <div className="icon-shield-alert"></div>
                                Analyze Relationships
                            </button>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-[var(--text-secondary)] text-sm text-center">
                            <div className="icon-mouse-pointer-click text-3xl mb-3 opacity-50"></div>
                            Select an entity on the graph to view intelligence context.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
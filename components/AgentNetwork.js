function AgentNetwork({ agents, activeCommunication }) {
    return (
        <div className="card lg:col-span-2 h-[500px] flex flex-col" data-name="AgentNetwork" data-file="components/AgentNetwork.js">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--border-color)]/50 pb-4">
                <div className="icon-network text-[var(--accent-cyan)]"></div>
                AI Swarm Topology
            </h2>
            <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-black/20 border border-[var(--border-color)]/30 rounded-lg">
                <div className="absolute inset-0 cyber-grid opacity-20"></div>
                
                <div className="relative w-full h-full max-w-lg max-h-lg flex items-center justify-center">
                    {/* Central Hub */}
                    <div className="absolute w-24 h-24 rounded-full border-2 border-[var(--accent-cyan)] bg-[var(--accent-cyan-10)] flex items-center justify-center z-20 shadow-[0_0_30px_var(--accent-cyan-glow)] animate-pulse">
                        <div className="icon-cpu text-4xl text-[var(--accent-cyan)]"></div>
                    </div>

                    {/* Nodes around center */}
                    {agents.map((agent, index) => {
                        const angle = (index / agents.length) * 2 * Math.PI;
                        const radius = 140; // distance from center
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;
                        
                        const isCommunicating = activeCommunication?.source === agent.id || activeCommunication?.target === agent.id;
                        
                        return (
                            <React.Fragment key={agent.id}>
                                {/* Connecting Line to Center */}
                                <div 
                                    className="absolute w-0.5 bg-gradient-to-t from-[var(--border-color)] to-[var(--accent-cyan)]/30 origin-bottom"
                                    style={{
                                        height: `${radius}px`,
                                        left: '50%',
                                        bottom: '50%',
                                        transform: `translateX(-50%) rotate(${angle + Math.PI/2}rad)`,
                                    }}
                                >
                                    {isCommunicating && (
                                        <div className="absolute top-0 left-[-2px] w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_8px_var(--accent-cyan)] animate-[ping_1s_ease-in-out_infinite]"></div>
                                    )}
                                </div>
                                
                                {/* Node */}
                                <div 
                                    className={`absolute w-12 h-12 rounded-xl flex items-center justify-center z-10 transition-all duration-300 ${
                                        isCommunicating 
                                        ? `border-2 border-${agent.color}-400 bg-${agent.color}-500/20 scale-110 shadow-[0_0_20px_rgba(var(--${agent.color}-rgb),0.5)]` 
                                        : `border border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[var(--accent-cyan)]`
                                    }`}
                                    style={{
                                        transform: `translate(${x}px, ${y}px)`,
                                    }}
                                    title={agent.name}
                                >
                                    <div className={`${agent.icon} ${isCommunicating ? `text-${agent.color}-400` : 'text-[var(--text-secondary)]'} text-xl`}></div>
                                    
                                    {/* Tooltip label */}
                                    <div className="absolute -bottom-6 whitespace-nowrap bg-black/80 px-2 py-0.5 rounded text-[9px] uppercase font-mono tracking-wider border border-[var(--border-color)]">
                                        {agent.name}
                                    </div>
                                </div>
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
const AGENTS = [
    { id: 'hunter', name: 'Threat Hunter', icon: 'icon-crosshair', color: 'red' },
    { id: 'malware', name: 'Malware Analyst', icon: 'icon-bug', color: 'purple' },
    { id: 'soc', name: 'SOC Analyst', icon: 'icon-eye', color: 'blue' },
    { id: 'netdef', name: 'Network Defense', icon: 'icon-shield', color: 'cyan' },
    { id: 'ir', name: 'Incident Response', icon: 'icon-zap', color: 'orange' },
    { id: 'infra', name: 'Infrastructure', icon: 'icon-server', color: 'emerald' },
    { id: 'predict', name: 'Threat Prediction', icon: 'icon-brain', color: 'indigo' },
    { id: 'compliance', name: 'Compliance', icon: 'icon-file-check', color: 'teal' }
];

function AgentsPage() {
    const [logs, setLogs] = React.useState([]);
    const [activeComm, setActiveComm] = React.useState(null);
    const [playbooks, setPlaybooks] = React.useState([
        {
            name: 'Operation: Midnight Shield',
            desc: 'Coordinated response to APT-29 lateral movement attempt',
            confidence: 94,
            steps: [
                { agent: 'Threat Hunter', action: 'Identified anomalous beaconing to 185.15.x.x', status: 'done' },
                { agent: 'Malware Analyst', action: 'Extracted memory payload matching Cobalt Strike', status: 'done' },
                { agent: 'Network Defense', action: 'Updating global firewall rules to block C2', status: 'active' },
                { agent: 'Incident Response', action: 'Isolating affected Windows Server nodes', status: 'pending' },
            ]
        }
    ]);

    React.useEffect(() => {
        // Simulation of agent chat
        const scenarios = [
            { source: 'hunter', target: 'malware', message: 'Detected suspicious PowerShell execution on WIN-SRV-04. Initiating memory dump for analysis.' },
            { source: 'malware', target: 'ir', message: 'Memory analysis confirms signature match for known ransomware variant. Requesting immediate isolation.' },
            { source: 'ir', target: 'infra', message: 'Executing containment playbook alpha-7. Isolating node WIN-SRV-04 from the internal subnet.' },
            { source: 'predict', target: 'netdef', message: 'Probability of secondary attack via SSH brute force is 82%. Recommending strict rate limiting on external interfaces.' },
            { source: 'soc', target: 'compliance', message: 'Security incident logged. Verifying PCI-DSS requirements for data exposure.' },
            { source: 'compliance', target: 'soc', message: 'No PII exposed in the current attack vector. Compliance posture remains nominal.' },
        ];

        let index = 0;
        const interval = setInterval(() => {
            const scenario = scenarios[index % scenarios.length];
            const sourceAgent = AGENTS.find(a => a.id === scenario.source);
            const targetAgent = AGENTS.find(a => a.id === scenario.target);
            
            const newLog = {
                time: new Date().toISOString().split('T')[1].slice(0,8),
                agent: sourceAgent.name,
                target: targetAgent.name,
                message: scenario.message,
                color: sourceAgent.color
            };

            setLogs(prev => [...prev.slice(-49), newLog]); // Keep last 50
            setActiveComm({ source: scenario.source, target: scenario.target });
            
            setTimeout(() => setActiveComm(null), 2000); // Clear communication visual after 2s
            
            index++;
            
            // Randomly update playbooks for simulation
            if (index % 4 === 0) {
                setPlaybooks(prev => {
                    const next = [...prev];
                    const activeStepIndex = next[0].steps.findIndex(s => s.status === 'active');
                    if (activeStepIndex !== -1) {
                        next[0].steps[activeStepIndex].status = 'done';
                        if (activeStepIndex + 1 < next[0].steps.length) {
                            next[0].steps[activeStepIndex + 1].status = 'active';
                        } else {
                            next[0].steps = next[0].steps.map(s => ({...s, status: 'pending'}));
                            next[0].steps[0].status = 'active'; // Reset loop for demo
                        }
                    }
                    return next;
                });
            }

        }, 4000); // New message every 4 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto h-full flex flex-col" data-name="AgentsPage" data-file="agents-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Autonomous AI Workforce</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Multi-Agent Collaborative Orchestration</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-primary border-[var(--danger)]/50 text-[var(--danger)] bg-[var(--danger)]/10 hover:bg-[var(--danger)]/20 hover:shadow-[0_0_15px_var(--danger-glow)]">
                        <div className="icon-power-off"></div>
                        Halt Swarm
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
                <AgentNetwork agents={AGENTS} activeCommunication={activeComm} />
                <div className="lg:col-span-1 h-full">
                    <AgentLog logs={logs} />
                </div>
                <div className="lg:col-span-3 h-[300px]">
                    <DecisionMatrix activePlaybooks={playbooks} />
                </div>
            </div>
        </div>
    );
}

function App() {
  return (
    <SOCProvider>
      <div className="min-h-screen flex overflow-hidden cyber-grid">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
          <TopNav />
          <main className="flex-1 overflow-y-auto">
              <AgentsPage />
          </main>
        </div>
      </div>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
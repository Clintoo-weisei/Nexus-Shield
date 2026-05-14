class SOARSimulationService {
    constructor() {
        this.playbooks = [
            {
                id: 'PB-001',
                name: 'Ransomware Containment',
                trigger: 'Behavior: Ransomware Heuristics',
                active: true,
                steps: [
                    { id: 'S1', type: 'condition', name: 'Check Severity > High', status: 'pending' },
                    { id: 'S2', type: 'action', name: 'Isolate Endpoint via EDR', status: 'pending' },
                    { id: 'S3', type: 'action', name: 'Create High-Pri Incident', status: 'pending' },
                    { id: 'S4', type: 'action', name: 'Block C2 IPs in Firewall', status: 'pending' },
                    { id: 'S5', type: 'notify', name: 'Page On-Call SOC Analyst', status: 'pending' }
                ]
            },
            {
                id: 'PB-002',
                name: 'Compromised Credential Revocation',
                trigger: 'Alert: Impossible Travel',
                active: true,
                steps: [
                    { id: 'S1', type: 'action', name: 'Force Session Termination', status: 'pending' },
                    { id: 'S2', type: 'action', name: 'Reset User Password', status: 'pending' },
                    { id: 'S3', type: 'notify', name: 'Email User Manager', status: 'pending' }
                ]
            },
            {
                id: 'PB-003',
                name: 'Malicious File Quarantine',
                trigger: 'Detection: Known Malware Hash',
                active: false,
                steps: [
                    { id: 'S1', type: 'action', name: 'Kill Malicious Process', status: 'pending' },
                    { id: 'S2', type: 'action', name: 'Delete File Artifacts', status: 'pending' },
                    { id: 'S3', type: 'action', name: 'Run Full AV Scan', status: 'pending' }
                ]
            }
        ];
    }

    generateExecution() {
        const playbook = this.playbooks[Math.floor(Math.random() * 2)]; // Only pick active ones
        return {
            id: `EXEC-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
            playbookId: playbook.id,
            playbookName: playbook.name,
            startTime: Date.now(),
            status: 'running',
            target: ['WIN-SRV-04', 'MAC-DEV-99', 'jsmith', 'ajohnson'][Math.floor(Math.random() * 4)],
            steps: JSON.parse(JSON.stringify(playbook.steps)) // deep copy
        };
    }
}

window.soarSimulation = new SOARSimulationService();
class EDRSimulationService {
    constructor() {
        this.endpoints = [
            { id: 'WIN-SRV-04', ip: '10.0.12.44', os: 'Windows Server 2022', status: 'Online', risk: 85, agent: 'v4.2.1', cpu: 45, mem: 62 },
            { id: 'UBUNTU-K8S-01', ip: '10.0.45.12', os: 'Ubuntu 22.04', status: 'Online', risk: 12, agent: 'v4.2.2', cpu: 22, mem: 48 },
            { id: 'MAC-DEV-99', ip: '10.0.100.8', os: 'macOS Sonoma', status: 'Warning', risk: 65, agent: 'v4.2.1', cpu: 78, mem: 89 },
            { id: 'WIN-DESK-42', ip: '10.0.12.19', os: 'Windows 11', status: 'Online', risk: 5, agent: 'v4.2.2', cpu: 15, mem: 35 },
            { id: 'CENTOS-DB-02', ip: '10.0.50.2', os: 'CentOS 8', status: 'Online', risk: 18, agent: 'v4.2.1', cpu: 55, mem: 72 },
            { id: 'UBUNTU-WEB-05', ip: '10.0.45.18', os: 'Ubuntu 22.04', status: 'Offline', risk: 42, agent: 'v4.2.0', cpu: 0, mem: 0 },
        ];
        
        this.eventTypes = [
            { type: 'Process', desc: 'Process Creation', proc: ['powershell.exe', 'cmd.exe', 'bash', 'curl', 'svchost.exe', 'python3'] },
            { type: 'Network', desc: 'Outbound Connection', proc: ['443', '80', '22', '3389', '8080'] },
            { type: 'Auth', desc: 'Login Attempt', proc: ['Admin', 'Root', 'System', 'Guest'] },
            { type: 'File', desc: 'File Modification', proc: ['C:\\Windows\\System32', '/etc/shadow', '~/.ssh/config'] }
        ];
    }

    start() {
        // High-frequency telemetry stream (every 1 second)
        setInterval(() => {
            // Update endpoint metrics
            this.endpoints = this.endpoints.map(ep => {
                if (ep.status === 'Offline') return ep;
                return {
                    ...ep,
                    cpu: Math.max(0, Math.min(100, ep.cpu + (Math.random() * 10 - 5))),
                    mem: Math.max(0, Math.min(100, ep.mem + (Math.random() * 4 - 2)))
                };
            });
            window.kafkaBus.publish('edr.endpoints.update', this.endpoints);

            // Generate 1-3 random telemetry events
            const eventCount = Math.floor(Math.random() * 3) + 1;
            for (let i = 0; i < eventCount; i++) {
                const ep = this.endpoints[Math.floor(Math.random() * this.endpoints.length)];
                if (ep.status === 'Offline') continue;

                const evType = this.eventTypes[Math.floor(Math.random() * this.eventTypes.length)];
                const detail = evType.proc[Math.floor(Math.random() * evType.proc.length)];
                
                const isSuspicious = Math.random() > 0.85;
                
                const event = {
                    id: `EVT-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
                    endpointId: ep.id,
                    timestamp: Date.now(),
                    category: evType.type,
                    description: `${evType.desc}: ${detail}`,
                    severity: isSuspicious ? (Math.random() > 0.5 ? 'High' : 'Medium') : 'Info',
                    processId: Math.floor(Math.random() * 10000) + 1000
                };
                
                window.kafkaBus.publish('edr.telemetry.stream', event);
            }
        }, 1000);
    }
}

window.edrSimulation = new EDRSimulationService();
setTimeout(() => window.edrSimulation.start(), 1000);
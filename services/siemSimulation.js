class SIEMSimulationService {
    constructor() {
        this.hosts = ['WIN-SRV-04', 'UBUNTU-K8S-01', 'MAC-DEV-99', 'DC-01', 'HR-DB-02', 'FW-DMZ-01'];
        this.users = ['admin', 'root', 'system', 'jsmith', 'ajohnson', 'svc_account'];
        this.ips = ['192.168.1.10', '10.0.12.44', '172.16.0.5', '185.15.22.19', '45.33.22.11'];
        
        this.eventTypes = [
            { id: 4624, source: 'Security', type: 'AuthSuccess', desc: 'An account was successfully logged on' },
            { id: 4625, source: 'Security', type: 'AuthFailed', desc: 'An account failed to log on' },
            { id: 4688, source: 'Security', type: 'ProcessStart', desc: 'A new process has been created' },
            { id: 5156, source: 'Filtering Platform', type: 'NetworkConn', desc: 'The Windows Filtering Platform has allowed a connection' },
            { id: 4104, source: 'PowerShell', type: 'PowerShellExec', desc: 'Executing Pipeline' },
            { id: 4657, source: 'Security', type: 'RegistryModify', desc: 'A registry value was modified' }
        ];

        this.processes = ['svchost.exe', 'powershell.exe', 'cmd.exe', 'explorer.exe', 'nginx', 'sshd'];
    }

    generateEvent() {
        const evType = this.eventTypes[Math.floor(Math.random() * this.eventTypes.length)];
        const host = this.hosts[Math.floor(Math.random() * this.hosts.length)];
        const user = this.users[Math.floor(Math.random() * this.users.length)];
        
        let severity = 'Info';
        let detail = '';

        if (evType.type === 'AuthFailed') {
            severity = 'Warning';
            detail = `User ${user} failed auth from IP ${this.ips[Math.floor(Math.random() * this.ips.length)]}`;
        } else if (evType.type === 'PowerShellExec') {
            severity = Math.random() > 0.8 ? 'High' : 'Medium';
            detail = `Command: powershell.exe -ExecutionPolicy Bypass -enc JABz...`;
        } else if (evType.type === 'ProcessStart') {
            const proc = this.processes[Math.floor(Math.random() * this.processes.length)];
            severity = proc === 'powershell.exe' || proc === 'cmd.exe' ? 'Medium' : 'Info';
            detail = `Process ${proc} started by ${user}`;
        } else {
            detail = evType.desc;
        }

        // Occasional critical event
        if (Math.random() > 0.98) {
            severity = 'Critical';
            detail = `Mimikatz signature detected in memory space of lsass.exe`;
            evType.type = 'MalwareDetection';
        }

        return {
            id: `LOG-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
            timestamp: Date.now(),
            eventId: evType.id || 9999,
            source: evType.source || 'Sysmon',
            type: evType.type,
            host: host,
            user: user,
            severity: severity,
            message: detail,
            raw: JSON.stringify({ EventID: evType.id, Hostname: host, User: user, Data: detail })
        };
    }

    start() {
        setInterval(() => {
            // Generate 2-5 events per tick
            const count = Math.floor(Math.random() * 4) + 2;
            const events = [];
            for (let i = 0; i < count; i++) {
                events.push(this.generateEvent());
            }
            window.kafkaBus.publish('siem.events.stream', events);
        }, 800);
    }
}

window.siemSimulation = new SIEMSimulationService();
setTimeout(() => window.siemSimulation.start(), 1000);
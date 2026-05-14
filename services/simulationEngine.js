// Mock Enterprise Data Generators
const generateIP = () => `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;
const nodeNames = ['alpha-cluster-us-east', 'beta-cluster-eu-west', 'gamma-cluster-ap-south', 'delta-node-tokyo', 'omega-gateway-syd'];
const threatTypes = ['Ransomware Activity', 'Lateral Movement', 'Data Exfiltration', 'Brute Force', 'Zero-Day Exploit', 'DDoS Attempt'];

// 1. Telemetry Ingestion Service
class TelemetryService {
    start() {
        setInterval(() => {
            const telemetry = {
                timestamp: Date.now(),
                inboundTraffic: Math.floor(Math.random() * 100) + 20, // GB/s
                anomalies: Math.random() > 0.7 ? Math.floor(Math.random() * 5) + 1 : 0,
                activeEndpoints: 14200 + Math.floor(Math.random() * 50) - 25,
                nodes: nodeNames.map(name => ({
                    name,
                    load: Math.floor(Math.random() * 60) + 20,
                    status: Math.random() > 0.95 ? 'Degraded' : 'Healthy'
                }))
            };
            window.kafkaBus.publish('telemetry.stream', telemetry);
            
            if (telemetry.anomalies > 0) {
                window.kafkaBus.publish('threat.detected', {
                    id: Math.random().toString(36).substr(2, 9),
                    type: threatTypes[Math.floor(Math.random() * threatTypes.length)],
                    sourceIp: generateIP(),
                    targetNode: nodeNames[Math.floor(Math.random() * nodeNames.length)],
                    severity: telemetry.anomalies > 3 ? 'critical' : 'warning',
                    timestamp: Date.now()
                });
            }
        }, 2000);
    }
}

// 2. AI Intelligence Service
class AIService {
    constructor() {
        window.kafkaBus.subscribe('threat.detected', this.analyzeThreat.bind(this));
    }

    analyzeThreat(threat) {
        setTimeout(() => {
            const enrichedThreat = {
                ...threat,
                message: `${threat.type} detected from ${threat.sourceIp} targeting ${threat.targetNode}`,
                confidence: (85 + Math.random() * 14).toFixed(1),
                aiAction: 'Analyzing...'
            };
            window.kafkaBus.publish('alert.new', enrichedThreat);
            
            // Trigger autonomous response
            window.kafkaBus.publish('autonomous.trigger', enrichedThreat);
        }, 500); // Simulate processing time
    }
}

// 3. Autonomous Response Service
class AutonomousResponseService {
    constructor() {
        window.kafkaBus.subscribe('autonomous.trigger', this.mitigate.bind(this));
    }

    mitigate(threat) {
        setTimeout(() => {
            const actions = {
                'critical': ['Isolated Endpoint', 'Terminated Connection', 'Blocked Subnet'],
                'warning': ['Monitoring', 'Rate Limited', 'Challenged via Captcha']
            };
            const possibleActions = actions[threat.severity] || actions['warning'];
            
            window.kafkaBus.publish('alert.update', {
                id: threat.id,
                aiAction: possibleActions[Math.floor(Math.random() * possibleActions.length)],
                resolved: true
            });
        }, 2000); // Time to mitigate
    }
}

// Start simulation
window.telemetryService = new TelemetryService();
window.aiService = new AIService();
window.autonomousService = new AutonomousResponseService();

setTimeout(() => {
    window.telemetryService.start();
}, 1000);
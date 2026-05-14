class InfraService {
    constructor() {
        this.pipelines = [
            { id: 'deploy-auth-v2', service: 'Authentication API', stage: 'Testing', progress: 45, status: 'running' },
            { id: 'ai-model-update', service: 'Threat Engine', stage: 'Deploying', progress: 82, status: 'running' },
            { id: 'db-migration', service: 'PostgreSQL Cluster', stage: 'Complete', progress: 100, status: 'success' }
        ];
    }

    start() {
        // Resource Metrics Simulation
        setInterval(() => {
            const metrics = {
                cpu: Math.floor(Math.random() * 40) + 30, // 30-70%
                memory: Math.floor(Math.random() * 20) + 60, // 60-80%
                network: Math.floor(Math.random() * 500) + 200, // MB/s
                pods: 1240 + Math.floor(Math.random() * 50) - 25
            };
            window.kafkaBus.publish('infra.metrics', metrics);
            
            // Generate resource chart data point
            window.kafkaBus.publish('infra.chart.tick', {
                cpu: metrics.cpu,
                memory: metrics.memory
            });
        }, 2000);

        // Pipeline Simulation
        setInterval(() => {
            this.pipelines = this.pipelines.map(pipe => {
                if (pipe.status === 'running') {
                    const nextProgress = pipe.progress + Math.floor(Math.random() * 10);
                    if (nextProgress >= 100) {
                        return { ...pipe, progress: 100, stage: 'Complete', status: 'success' };
                    }
                    
                    let stage = pipe.stage;
                    if (nextProgress < 30) stage = 'Building';
                    else if (nextProgress < 60) stage = 'Testing';
                    else if (nextProgress < 90) stage = 'Deploying';
                    else stage = 'Verifying';
                    
                    // Simulate random failure (1% chance)
                    if (Math.random() > 0.99) {
                        return { ...pipe, status: 'failed', stage: 'Rollback' };
                    }
                    
                    return { ...pipe, progress: nextProgress, stage };
                }
                return pipe;
            });
            
            window.kafkaBus.publish('infra.pipelines', this.pipelines);
        }, 1500);
    }
}

window.infraService = new InfraService();
setTimeout(() => {
    window.infraService.start();
}, 1000);
const SOCContext = React.createContext(null);

function SOCProvider({ children }) {
    const [telemetry, setTelemetry] = React.useState({
        activeEndpoints: 14208,
        threatsBlocked: 2845,
        nodes: []
    });
    const [alerts, setAlerts] = React.useState([
        { id: 'SYS-1', type: 'Ransomware Activity', targetNode: 'WIN-SRV-04', severity: 'critical', timestamp: Date.now() - 60000, message: 'Ransomware behavioral pattern detected on endpoint WIN-SRV-04', aiAction: 'Isolated', resolved: false },
        { id: 'SYS-2', type: 'Network Anomaly', targetNode: 'DMZ-Gateway', severity: 'warning', timestamp: Date.now() - 180000, message: 'Anomalous outbound traffic spike (7.2 GB) to unknown IP', aiAction: 'Monitoring', resolved: false },
        { id: 'SYS-3', type: 'Authentication', targetNode: 'Master-Control', severity: 'warning', timestamp: Date.now() - 360000, message: 'Multiple failed login attempts detected from external VPN', aiAction: 'Rate Limited', resolved: true }
    ]);
    const [chartData, setChartData] = React.useState({
        inbound: Array(12).fill(50),
        anomalies: Array(12).fill(0)
    });

    React.useEffect(() => {
        const unsubTelemetry = window.kafkaBus.subscribe('telemetry.stream', (data) => {
            setTelemetry(prev => ({
                ...prev,
                activeEndpoints: data.activeEndpoints,
                nodes: data.nodes
            }));

            setChartData(prev => {
                const newInbound = [...prev.inbound.slice(1), data.inboundTraffic];
                const newAnomalies = [...prev.anomalies.slice(1), data.anomalies];
                return { inbound: newInbound, anomalies: newAnomalies };
            });
        });

        const unsubNewAlert = window.kafkaBus.subscribe('alert.new', (alert) => {
            setAlerts(prev => [alert, ...prev].slice(0, 50)); // Keep last 50
        });

        const unsubUpdateAlert = window.kafkaBus.subscribe('alert.update', (update) => {
            setAlerts(prev => prev.map(a => a.id === update.id ? { ...a, ...update } : a));
            if (update.resolved) {
                setTelemetry(prev => ({
                    ...prev,
                    threatsBlocked: prev.threatsBlocked + 1
                }));
            }
        });

        return () => {
            unsubTelemetry();
            unsubNewAlert();
            unsubUpdateAlert();
        };
    }, []);

    return (
        <SOCContext.Provider value={{ telemetry, alerts, chartData }}>
            {children}
        </SOCContext.Provider>
    );
}

const useSOC = () => React.useContext(SOCContext);

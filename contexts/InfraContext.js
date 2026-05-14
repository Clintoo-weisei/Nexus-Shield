const InfraContext = React.createContext(null);

function InfraProvider({ children }) {
    const [metrics, setMetrics] = React.useState({
        cpu: 45,
        memory: 65,
        network: 450,
        pods: 1250
    });
    
    const [pipelines, setPipelines] = React.useState([]);
    
    const [chartData, setChartData] = React.useState({
        cpu: Array(20).fill(45),
        memory: Array(20).fill(65)
    });

    React.useEffect(() => {
        const unsubMetrics = window.kafkaBus.subscribe('infra.metrics', (data) => {
            setMetrics(data);
        });

        const unsubChart = window.kafkaBus.subscribe('infra.chart.tick', (data) => {
            setChartData(prev => ({
                cpu: [...prev.cpu.slice(1), data.cpu],
                memory: [...prev.memory.slice(1), data.memory]
            }));
        });
        
        const unsubPipelines = window.kafkaBus.subscribe('infra.pipelines', (data) => {
            setPipelines(data);
        });

        return () => {
            unsubMetrics();
            unsubChart();
            unsubPipelines();
        };
    }, []);

    return (
        <InfraContext.Provider value={{ metrics, chartData, pipelines }}>
            {children}
        </InfraContext.Provider>
    );
}

const useInfra = () => React.useContext(InfraContext);

const SIEMContext = React.createContext(null);

function SIEMProvider({ children }) {
    const [logs, setLogs] = React.useState([]);
    const [stats, setStats] = React.useState({
        total: 0,
        critical: 0,
        high: 0,
        eps: 0 // Events per second
    });

    React.useEffect(() => {
        let lastCount = 0;
        let currentTickCount = 0;

        const unsubStream = window.kafkaBus.subscribe('siem.events.stream', (events) => {
            setLogs(prev => {
                const newLogs = [...events, ...prev].slice(0, 500); // Keep last 500 in memory
                return newLogs;
            });

            currentTickCount += events.length;

            setStats(prev => {
                let criticalAdd = events.filter(e => e.severity === 'Critical').length;
                let highAdd = events.filter(e => e.severity === 'High').length;
                return {
                    ...prev,
                    total: prev.total + events.length,
                    critical: prev.critical + criticalAdd,
                    high: prev.high + highAdd
                };
            });
        });

        // Calculate EPS every second
        const epsInterval = setInterval(() => {
            setStats(prev => ({ ...prev, eps: currentTickCount }));
            currentTickCount = 0;
        }, 1000);

        return () => {
            unsubStream();
            clearInterval(epsInterval);
        };
    }, []);

    return (
        <SIEMContext.Provider value={{ logs, stats }}>
            {children}
        </SIEMContext.Provider>
    );
}

const useSIEM = () => React.useContext(SIEMContext);
const SOARContext = React.createContext(null);

function SOARProvider({ children }) {
    const [playbooks, setPlaybooks] = React.useState(window.soarSimulation.playbooks);
    const [executions, setExecutions] = React.useState([]);

    React.useEffect(() => {
        // Simulate a workflow execution every 8-15 seconds
        const interval = setInterval(() => {
            const newExec = window.soarSimulation.generateExecution();
            
            setExecutions(prev => [newExec, ...prev].slice(0, 20));

            // Simulate step progression
            let stepIndex = 0;
            const stepInterval = setInterval(() => {
                setExecutions(currentExecs => {
                    return currentExecs.map(ex => {
                        if (ex.id === newExec.id) {
                            const updatedSteps = [...ex.steps];
                            if (stepIndex < updatedSteps.length) {
                                updatedSteps[stepIndex].status = 'completed';
                                updatedSteps[stepIndex].time = Date.now();
                            }
                            const isDone = stepIndex >= updatedSteps.length - 1;
                            return { ...ex, steps: updatedSteps, status: isDone ? 'completed' : 'running' };
                        }
                        return ex;
                    });
                });
                
                stepIndex++;
                if (stepIndex >= newExec.steps.length) {
                    clearInterval(stepInterval);
                }
            }, 1500);

        }, 12000);

        return () => clearInterval(interval);
    }, []);

    const togglePlaybook = (id) => {
        setPlaybooks(prev => prev.map(pb => pb.id === id ? { ...pb, active: !pb.active } : pb));
    };

    return (
        <SOARContext.Provider value={{ playbooks, executions, togglePlaybook }}>
            {children}
        </SOARContext.Provider>
    );
}

const useSOAR = () => React.useContext(SOARContext);
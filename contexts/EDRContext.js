const EDRContext = React.createContext(null);

function EDRProvider({ children }) {
    const [endpoints, setEndpoints] = React.useState([]);
    const [telemetryStream, setTelemetryStream] = React.useState([]);
    const [selectedEndpointId, setSelectedEndpointId] = React.useState(null);

    React.useEffect(() => {
        const unsubEndpoints = window.kafkaBus.subscribe('edr.endpoints.update', (data) => {
            setEndpoints([...data]);
        });

        const unsubTelemetry = window.kafkaBus.subscribe('edr.telemetry.stream', (event) => {
            setTelemetryStream(prev => [event, ...prev].slice(0, 100)); // keep last 100
        });

        return () => {
            unsubEndpoints();
            unsubTelemetry();
        };
    }, []);

    const selectedEndpoint = endpoints.find(e => e.id === selectedEndpointId);
    const endpointTelemetry = telemetryStream.filter(e => e.endpointId === selectedEndpointId);

    return (
        <EDRContext.Provider value={{ 
            endpoints, 
            telemetryStream, 
            selectedEndpointId, 
            setSelectedEndpointId,
            selectedEndpoint,
            endpointTelemetry
        }}>
            {children}
        </EDRContext.Provider>
    );
}

const useEDR = () => React.useContext(EDRContext);
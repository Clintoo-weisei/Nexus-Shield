function DigitalTwinPage() {
    const [selectedNode, setSelectedNode] = React.useState(null);

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto h-full flex flex-col" data-name="DigitalTwinPage" data-file="digital-twin-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Digital Twin Topology</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Palantir-Grade Infrastructure Mapping</p>
                </div>
                <div className="flex gap-2">
                    <button 
                        className="btn-primary"
                        onClick={() => window.showToast('Synchronizing digital twin with physical grid...', 'success')}
                    >
                        <div className="icon-refresh-cw"></div>
                        Sync Grid
                    </button>
                </div>
            </div>

            <div className="flex-1 min-h-0 flex gap-6">
                <DigitalTwinEngine selectedNode={selectedNode} onSelectNode={setSelectedNode} />
                <NodeDetailsSidebar node={selectedNode} />
            </div>
        </div>
    );
}

function App() {
  return (
    <SOCProvider>
      <div className="min-h-screen flex overflow-hidden cyber-grid">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
          <TopNav />
          <main className="flex-1 overflow-y-auto">
              <DigitalTwinPage />
          </main>
        </div>
      </div>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
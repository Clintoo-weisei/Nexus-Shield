function WorkflowsPage() {
    return (
        <div className="p-6 space-y-6 max-w-[1600px] mx-auto h-full flex flex-col" data-name="WorkflowsPage" data-file="workflows-app.js">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Response Workflows</h1>
                    <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">SOAR & Orchestration Engine</p>
                </div>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
                <div className="lg:col-span-2 h-full min-h-0">
                    <WorkflowBuilder />
                </div>
                <div className="lg:col-span-1 h-full min-h-0">
                    <WorkflowExecution />
                </div>
            </div>
        </div>
    );
}

function App() {
  return (
    <SOCProvider>
      <SOARProvider>
          <div className="min-h-screen flex overflow-hidden cyber-grid">
          <Sidebar />
          <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
              <TopNav />
              <main className="flex-1 overflow-y-auto">
                  <WorkflowsPage />
              </main>
            </div>
          </div>
      </SOARProvider>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
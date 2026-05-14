function SettingsPage() {
    return (
        <div className="p-6 space-y-6 max-w-4xl mx-auto h-full flex flex-col" data-name="SettingsPage" data-file="settings-app.js">
            <div>
                <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Platform Configuration</h1>
                <p className="text-[var(--accent-cyan)] text-xs uppercase tracking-widest mt-1">Global System Parameters</p>
            </div>

            <div className="card space-y-8">
                <div>
                    <h2 className="text-lg font-bold text-white mb-4 border-b border-[var(--border-color)] pb-2 flex items-center gap-2">
                        <div className="icon-shield-check text-[var(--success)]"></div>
                        Defense Protocols
                    </h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold text-sm">Autonomous AI Remediation</h3>
                                <p className="text-xs text-[var(--text-secondary)]">Allow the AI to automatically isolate threats without human approval.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--accent-cyan)]"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold text-sm">Global Defcon Level</h3>
                                <p className="text-xs text-[var(--text-secondary)]">Current readiness state for infrastructure defenses.</p>
                            </div>
                            <select defaultValue="DEFCON 3" className="bg-black/40 border border-[var(--border-color)] rounded-lg py-1.5 px-3 text-sm focus:outline-none text-[var(--danger)] font-bold">
                                <option value="DEFCON 1">DEFCON 1</option>
                                <option value="DEFCON 2">DEFCON 2</option>
                                <option value="DEFCON 3">DEFCON 3</option>
                                <option value="DEFCON 4">DEFCON 4</option>
                                <option value="DEFCON 5">DEFCON 5</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-lg font-bold text-white mb-4 border-b border-[var(--border-color)] pb-2 flex items-center gap-2">
                        <div className="icon-brain text-purple-400"></div>
                        AI Models
                    </h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold text-sm">Predictive Threat Modeling</h3>
                                <p className="text-xs text-[var(--text-secondary)]">Use LangGraph inference to predict lateral movements.</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
                            </label>
                        </div>
                    </div>
                </div>
                
                <div className="pt-4 flex justify-end">
                    <button className="btn-primary" onClick={() => window.showToast('Global configuration parameters saved successfully.', 'success')}>Save Configuration</button>
                </div>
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
              <SettingsPage />
          </main>
        </div>
      </div>
    </SOCProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
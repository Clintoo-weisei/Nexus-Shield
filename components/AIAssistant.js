function AIAssistant() {
    const { alerts } = useSOC();
    const [messages, setMessages] = React.useState([
        { role: 'ai', content: 'Nexus AI initialized. LangGraph inference active. How can I assist with threat analysis today?' }
    ]);
    const [input, setInput] = React.useState('');
    const [isTyping, setIsTyping] = React.useState(false);
    const messagesEndRef = React.useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    React.useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            let aiResponse = "";
            const lowerInput = userMsg.toLowerCase();
            
            if (lowerInput.includes('alert') || lowerInput.includes('why')) {
                const latestAlert = alerts[0];
                aiResponse = latestAlert 
                    ? `The alert regarding "${latestAlert.type}" on ${latestAlert.targetNode} was triggered by anomalous packet payloads matching known APT-29 signatures. I have isolated the endpoint with 98.4% confidence.`
                    : `I am currently analyzing the telemetry stream, but no critical alerts are active right now.`;
            } else if (lowerInput.includes('remediate') || lowerInput.includes('fix')) {
                aiResponse = "Autonomous remediation is active. I recommend a full password rotation for affected service accounts and applying the updated zero-day patch to the DMZ nodes. Shall I execute this playbook?";
            } else if (lowerInput.includes('predict') || lowerInput.includes('future')) {
                aiResponse = "Predictive analysis indicates a 76% probability of a secondary lateral movement attempt targeting the internal PostgreSQL cluster within the next 4 hours. Hardening firewall rules now.";
            } else {
                aiResponse = "Processing query through neural threat models... Analysis complete. No immediate IOCs detected for that specific parameter. Monitoring for behavioral anomalies.";
            }

            setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="card h-[500px] flex flex-col" data-name="AIAssistant" data-file="components/AIAssistant.js">
            <div className="flex items-center gap-3 mb-4 border-b border-[var(--border-color)]/50 pb-4">
                <div className="relative">
                    <div className="icon-brain text-2xl text-purple-400"></div>
                    <div className="absolute inset-0 bg-purple-500 blur-md opacity-30 rounded-full"></div>
                </div>
                <div>
                    <h2 className="text-lg font-bold">Nexus  Security Assistant</h2>
                    <p className="text-xs text-[var(--accent-cyan)] font-mono">Neural Net Active | LangGraph Orchestration</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4 text-sm">
                {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-3 rounded-lg border ${
                            msg.role === 'user' 
                            ? 'bg-[var(--accent-cyan-10)] border-[var(--accent-cyan-30)] text-[var(--accent-cyan)] rounded-br-none' 
                            : 'bg-slate-800/50 border-[var(--border-color)] text-[var(--text-primary)] rounded-bl-none'
                        }`}>
                            {msg.content}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex justify-start">
                        <div className="bg-slate-800/50 border border-[var(--border-color)] p-3 rounded-lg rounded-bl-none flex gap-1">
                            <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce"></span>
                            <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                            <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="relative mt-auto">
                <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask AI to analyze threats, predict attacks, or remediate..."
                    className="w-full bg-black/40 border border-[var(--border-color)] rounded-lg py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-[var(--accent-cyan-50)] transition-colors text-white"
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[var(--accent-cyan)] hover:text-white transition-colors">
                    <div className="icon-send"></div>
                </button>
            </form>
        </div>
    );
}
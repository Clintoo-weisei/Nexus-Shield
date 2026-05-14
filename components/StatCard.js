function StatCard({ title, value, change, trend, icon, colorClass = "text-[var(--accent-cyan)]" }) {
    const isPositive = trend === 'up';
    return (
        <div className="card flex flex-col gap-2" data-name="StatCard" data-file="components/StatCard.js">
            <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium text-[var(--text-secondary)]">{title}</h3>
                <div className={`${icon} ${colorClass} text-lg`}></div>
            </div>
            <div className="flex items-end justify-between mt-2">
                <span className="text-3xl font-bold">{value}</span>
                <span className={`text-xs font-semibold px-2 py-1 rounded-md flex items-center gap-1 ${
                    trend === 'neutral' ? 'bg-gray-500/10 text-gray-400' : 
                    isPositive ? 'bg-red-500/10 text-[var(--danger)]' : 'bg-emerald-500/10 text-[var(--success)]'
                }`}>
                    {trend === 'up' ? <div className="icon-trending-up"></div> : trend === 'down' ? <div className="icon-trending-down"></div> : <div className="icon-minus"></div>}
                    {change}
                </span>
            </div>
        </div>
    );
}
function DraggableWindow({ id, title, icon, children, initialX = 100, initialY = 100, initialWidth = 600, initialHeight = 400, onClose, onFocus, isFocused }) {
    const [position, setPosition] = React.useState({ x: initialX, y: initialY });
    const [size, setSize] = React.useState({ width: initialWidth, height: initialHeight });
    const [isDragging, setIsDragging] = React.useState(false);
    const [dragOffset, setDragOffset] = React.useState({ x: 0, y: 0 });
    const [isMaximized, setIsMaximized] = React.useState(false);
    
    const windowRef = React.useRef(null);

    const handleMouseDown = (e) => {
        if (onFocus) onFocus(id);
        if (e.target.closest('.window-control') || isMaximized) return;
        
        setIsDragging(true);
        const rect = windowRef.current.getBoundingClientRect();
        setDragOffset({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        });
    };

    React.useEffect(() => {
        const handleMouseMove = (e) => {
            if (isDragging) {
                setPosition({
                    x: e.clientX - dragOffset.x,
                    y: e.clientY - dragOffset.y
                });
            }
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, dragOffset]);

    const toggleMaximize = () => {
        setIsMaximized(!isMaximized);
    };

    const style = isMaximized ? {
        top: 0,
        left: 0,
        width: '100%',
        height: 'calc(100% - 48px)', // Leave space for taskbar
        zIndex: isFocused ? 50 : 40
    } : {
        top: position.y,
        left: position.x,
        width: size.width,
        height: size.height,
        zIndex: isFocused ? 50 : 40
    };

    return (
        <div 
            ref={windowRef}
            className={`absolute flex flex-col bg-[var(--bg-base)] border border-[var(--border-color)] rounded-lg shadow-2xl overflow-hidden transition-shadow ${isFocused ? 'shadow-[0_0_30px_rgba(0,243,255,0.15)] border-[var(--accent-cyan-50)]' : ''}`}
            style={style}
            onClick={() => onFocus && onFocus(id)}
            data-name="DraggableWindow"
            data-file="components/DraggableWindow.js"
        >
            {/* Window Header */}
            <div 
                className={`h-8 flex items-center justify-between px-3 select-none ${isFocused ? 'bg-slate-800' : 'bg-slate-900'} border-b border-[var(--border-color)] cursor-move`}
                onMouseDown={handleMouseDown}
                onDoubleClick={toggleMaximize}
            >
                <div className="flex items-center gap-2 text-white text-xs font-bold tracking-wider">
                    {icon && <div className={`${icon} text-[var(--accent-cyan)]`}></div>}
                    {title}
                </div>
                <div className="flex items-center gap-2 window-control">
                    <button onClick={toggleMaximize} className="text-slate-400 hover:text-white transition-colors">
                        <div className={isMaximized ? "icon-minimize-2 text-xs" : "icon-maximize-2 text-xs"}></div>
                    </button>
                    <button onClick={() => onClose && onClose(id)} className="text-slate-400 hover:text-[var(--danger)] transition-colors">
                        <div className="icon-x text-sm"></div>
                    </button>
                </div>
            </div>

            {/* Window Content */}
            <div className="flex-1 overflow-auto bg-black/40 relative">
                {children}
            </div>
        </div>
    );
}
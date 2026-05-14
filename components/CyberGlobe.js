function CyberGlobe() {
    const globeContainerRef = React.useRef(null);
    const globeInstance = React.useRef(null);

    // Mock coordinates for major tech hubs
    const LOCATIONS = [
        { lat: 37.7749, lng: -122.4194, name: 'San Francisco' },
        { lat: 40.7128, lng: -74.0060, name: 'New York' },
        { lat: 51.5074, lng: -0.1278, name: 'London' },
        { lat: 48.8566, lng: 2.3522, name: 'Paris' },
        { lat: 55.7558, lng: 37.6173, name: 'Moscow' },
        { lat: 39.9042, lng: 116.4074, name: 'Beijing' },
        { lat: 35.6895, lng: 139.6917, name: 'Tokyo' },
        { lat: 1.3521, lng: 103.8198, name: 'Singapore' },
        { lat: -33.8688, lng: 151.2093, name: 'Sydney' },
        { lat: -23.5505, lng: -46.6333, name: 'Sao Paulo' },
    ];

    React.useEffect(() => {
        if (!globeContainerRef.current) return;
        
        // Initialize Globe
        const myGlobe = window.Globe()(globeContainerRef.current)
            .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-dark.jpg')
            .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
            .backgroundColor('rgba(0,0,0,0)') // Transparent to show container background
            .showAtmosphere(true)
            .atmosphereColor('#00f3ff')
            .atmosphereAltitude(0.15)
            .pointOfView({ lat: 20, lng: 0, altitude: 1.8 });

        // Base points
        myGlobe.pointsData(LOCATIONS)
            .pointColor(() => '#00f3ff')
            .pointAltitude(0.01)
            .pointRadius(0.5);

        // Custom render loop for rotation and simulating attacks
        let animationFrameId;
        let lastAttackTime = 0;
        
        const arcsData = [];
        const ringsData = [];

        const simulateAttack = () => {
            const source = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
            let target = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
            while (target === source) {
                target = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
            }

            const isCritical = Math.random() > 0.8;
            const color = isCritical ? ['rgba(255, 0, 60, 0.1)', 'rgba(255, 0, 60, 1)'] : ['rgba(168, 85, 247, 0.1)', 'rgba(0, 243, 255, 1)'];

            const arc = {
                startLat: source.lat,
                startLng: source.lng,
                endLat: target.lat,
                endLng: target.lng,
                color: color
            };

            arcsData.push(arc);
            // Keep max 20 arcs
            if (arcsData.length > 20) arcsData.shift();

            myGlobe.arcsData([...arcsData])
                .arcColor('color')
                .arcDashLength(0.4)
                .arcDashGap(0.2)
                .arcDashInitialGap(() => Math.random())
                .arcDashAnimateTime(isCritical ? 1000 : 2000)
                .arcStroke(isCritical ? 0.8 : 0.4);

            // Add impact ring
            const ring = { lat: target.lat, lng: target.lng, color: isCritical ? '#ff003c' : '#00f3ff', maxR: isCritical ? 5 : 3 };
            ringsData.push(ring);
            if (ringsData.length > 10) ringsData.shift();
            
            myGlobe.ringsData([...ringsData])
                .ringColor('color')
                .ringMaxRadius('maxR')
                .ringPropagationSpeed(2)
                .ringRepeatPeriod(isCritical ? 500 : 1000);
        };

        const tick = (time) => {
            // Rotate globe
            const controls = myGlobe.controls();
            controls.autoRotate = true;
            controls.autoRotateSpeed = 1.2;

            if (time - lastAttackTime > 800) {
                simulateAttack();
                lastAttackTime = time;
            }
            
            animationFrameId = requestAnimationFrame(tick);
        };

        tick(performance.now());
        
        // Handle resize using ResizeObserver for more robust containment tracking
        const resizeObserver = new ResizeObserver((entries) => {
            if (!globeContainerRef.current) return;
            for (let entry of entries) {
                myGlobe.width(entry.contentRect.width);
                myGlobe.height(entry.contentRect.height);
            }
        });
        resizeObserver.observe(globeContainerRef.current);

        globeInstance.current = myGlobe;

        return () => {
            cancelAnimationFrame(animationFrameId);
            resizeObserver.disconnect();
            if (globeContainerRef.current) {
                globeContainerRef.current.innerHTML = '';
            }
        };
    }, []);

    return (
        <div className="w-full h-full relative" data-name="CyberGlobe" data-file="components/CyberGlobe.js">
            <div ref={globeContainerRef} className="absolute inset-0 cursor-move"></div>
            
            {/* Overlay UI elements */}
            <div className="absolute top-4 right-4 bg-black/60 border border-[var(--border-color)] rounded p-3 pointer-events-none">
                <h3 className="text-[10px] text-[var(--accent-cyan)] font-bold uppercase tracking-widest mb-2">Live Nodes</h3>
                <div className="space-y-1">
                    <div className="flex items-center justify-between gap-4 text-xs font-mono">
                        <span className="text-[var(--text-secondary)]">Targeted (US)</span>
                        <span className="text-[var(--danger)] font-bold">14,204</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 text-xs font-mono">
                        <span className="text-[var(--text-secondary)]">Targeted (EU)</span>
                        <span className="text-[var(--warning)] font-bold">8,591</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 text-xs font-mono">
                        <span className="text-[var(--text-secondary)]">Targeted (AP)</span>
                        <span className="text-[var(--accent-cyan)] font-bold">2,109</span>
                    </div>
                </div>
            </div>
            
            <div className="absolute bottom-4 left-4 bg-black/60 border border-[var(--border-color)] rounded p-2 pointer-events-none flex gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[var(--danger)] shadow-[0_0_5px_var(--danger)]"></div>
                    <span className="text-[10px] text-[var(--text-secondary)] uppercase">Critical Impact</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_5px_var(--accent-cyan)]"></div>
                    <span className="text-[10px] text-[var(--text-secondary)] uppercase">Lateral Movement</span>
                </div>
            </div>
        </div>
    );
}
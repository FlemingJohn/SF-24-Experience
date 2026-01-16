import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CirclePlus, X } from 'lucide-react';

const Hotspot = ({ x, y, label, description, activeId, setActiveId, id }) => {
    const isOpen = activeId === id;

    return (
        <>
            {/* Trigger Point */}
            <button
                className={`absolute z-30 flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${isOpen ? 'bg-[#e10600] rotate-45' : 'bg-white/10 hover:bg-[#e10600] animate-pulse hover:animate-none'
                    }`}
                style={{ top: `${y}%`, left: `${x}%` }}
                onClick={() => setActiveId(isOpen ? null : id)}
            >
                <CirclePlus size={20} className="text-white" />
            </button>

            {/* Info Card */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="absolute z-40 w-64 p-4 bg-black/90 backdrop-blur-xl border-l-4 border-[#e10600] rounded text-left shadow-2xl"
                        style={{
                            top: `${y + 6}%`,
                            left: `${Math.min(x, 70)}%`, // Prevent overflow on right
                            transform: 'translateX(-50%)'
                        }}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-white uppercase italic tracking-wider">{label}</h3>
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed font-mono">
                            {description}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

const InteractiveHotspots = ({ progress }) => {
    const [activeId, setActiveId] = useState(null);

    // Only show when fully exploded (near end of scroll)
    if (progress < 0.95) return null;

    const hotspots = [
        {
            id: 1,
            x: 35,
            y: 55,
            label: 'Power Unit',
            description: '1.6L V6 Turbo Hybrid. 1000+ HP thermal efficiency > 50%. The beating heart of the SF-24.'
        },
        {
            id: 2,
            x: 65,
            y: 45,
            label: 'Aerodynamics',
            description: 'Redesigned sidepods and floor edges to maximize downforce while minimizing drag coefficient.'
        },
        {
            id: 3,
            x: 82,
            y: 60,
            label: 'Suspension',
            description: 'Pull-rod rear suspension geometry optimized for better traction and tire management.'
        }
    ];

    return (
        <div className="absolute inset-0 w-full h-full pointer-events-auto">
            {hotspots.map((h) => (
                <Hotspot
                    key={h.id}
                    {...h}
                    activeId={activeId}
                    setActiveId={setActiveId}
                />
            ))}
        </div>
    );
};

export default InteractiveHotspots;

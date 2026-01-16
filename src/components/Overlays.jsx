import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Overlays = ({ progress }) => {
    // Define phases based on progress
    const phases = [
        {
            start: 0,
            end: 0.15,
            content: (
                <div key="p1" className="absolute top-[15%] left-[5%] md:top-[20%] md:left-[10%] max-w-[80%] md:max-w-lg">
                    <motion.h1
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -20, opacity: 0 }}
                        className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none"
                    >
                        SF-24 <br /> <span className="text-[#e10600]">Scuderia</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xs md:text-sm mt-2 md:mt-4 tracking-widest text-gray-400 font-bold uppercase"
                    >
                        Engineering Excellence • 2024 Season
                    </motion.p>
                </div>
            )
        },
        {
            start: 0.3,
            end: 0.5,
            content: (
                <div key="p2" className="absolute bottom-[25%] right-[5%] md:bottom-[20%] md:right-[10%] text-right max-w-[70%] ml-auto">
                    <motion.h2
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 20, opacity: 0 }}
                        className="text-4xl md:text-5xl font-bold italic tracking-tighter uppercase"
                    >
                        Modular <span className="text-[#e10600]">Systems</span>
                    </motion.h2>
                    <motion.p className="text-xs md:text-base text-gray-400 mt-2">
                        Propulsion, Aerodynamics, and Suspension integration.
                    </motion.p>
                </div>
            )
        },
        {
            start: 0.7,
            end: 0.95,
            content: (
                <div key="p3" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-4">
                    <motion.h2
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 1.2, opacity: 0 }}
                        className="text-4xl md:text-6xl lg:text-8xl font-black italic uppercase tracking-widest"
                    >
                        EXPLODED <br /> <span className="text-[#e10600]">VIEW</span>
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        className="h-1 bg-[#e10600] mt-4 mx-auto"
                    />
                </div>
            )
        }
    ];

    return (
        <div className="absolute inset-0 pointer-events-none container mx-auto px-4">
            <AnimatePresence mode="wait">
                {phases.map((phase, idx) => {
                    if (progress >= phase.start && progress <= phase.end) {
                        return phase.content;
                    }
                    return null;
                })}
            </AnimatePresence>

            {/* Persistent Stats (Fake F1 style list) */}
            <div className="absolute bottom-10 left-10 text-[10px] font-mono opacity-40">
                <div>LAT G-FORCE: {(progress * 5.2).toFixed(1)}</div>
                <div>RPM: {Math.floor(12000 + progress * 3000)}</div>
                <div>ERS: {Math.floor(100 - progress * 100)}%</div>
            </div>
        </div>
    );
};

export default Overlays;

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TelemetryHUD = ({ scrollParams }) => {
    const { velocity, progress } = scrollParams;

    // Simulate telemetry data based on scroll interactions
    const speed = Math.min(350, Math.floor(Math.abs(velocity * 5000)));
    const rpm = Math.min(15000, Math.floor(4000 + Math.abs(velocity * 10000) + (progress * 8000)));
    const gear = speed === 0 ? 'N' : Math.min(8, Math.ceil(speed / 45));
    const drs = progress > 0.8 ? 'OPEN' : 'CLOSED';

    return (
        <div className="fixed top-24 right-5 md:top-10 md:right-10 z-40 bg-black/80 backdrop-blur-md border border-gray-800 p-4 rounded-lg font-mono text-xs md:text-sm text-[#e10600] w-[180px]">
            <div className="flex justify-between items-center border-b border-gray-700 pb-2 mb-2">
                <span className="text-gray-400">TELEMETRY</span>
                <div className="animate-pulse w-2 h-2 rounded-full bg-green-500"></div>
            </div>

            <div className="grid grid-cols-2 gap-y-3">
                <div className="flex flex-col">
                    <span className="text-gray-500 scale-75 origin-top-left">VELOCITY</span>
                    <span className="text-xl text-white">{speed} <span className="text-[10px] text-gray-500">KM/H</span></span>
                </div>

                <div className="flex flex-col items-end">
                    <span className="text-gray-500 scale-75 origin-top-right">GEAR</span>
                    <span className="text-xl text-white">{gear}</span>
                </div>

                <div className="col-span-2">
                    <div className="flex justify-between mb-1">
                        <span className="text-gray-500 scale-75 origin-top-left">RPM</span>
                        <span className="text-white">{rpm}</span>
                    </div>
                    <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                        <div
                            className="h-full transition-all duration-75 ease-out"
                            style={{
                                width: `${(rpm / 15000) * 100}%`,
                                backgroundColor: rpm > 12000 ? '#e10600' : '#ffffff' // Redline logic
                            }}
                        />
                    </div>
                </div>

                <div className="col-span-2 flex justify-between items-center pt-2 border-t border-gray-700 mt-1">
                    <span className="text-gray-500">DRS</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${drs === 'OPEN' ? 'bg-[#e10600] text-white' : 'bg-gray-800 text-gray-500'
                        }`}>
                        {drs}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default TelemetryHUD;

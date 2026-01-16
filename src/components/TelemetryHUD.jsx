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
        <div className="fixed top-24 right-5 md:top-10 md:right-10 z-40 bg-black/80 backdrop-blur-md border border-gray-800 p-4 rounded-lg font-f1 italic text-xs md:text-sm text-[#e10600] w-[200px] shadow-2xl shadow-red-900/10 uppercase">
            <div className="flex justify-between items-center border-b border-gray-700 pb-2 mb-3">
                <span className="text-gray-400 font-bold tracking-widest">LIVE DATA</span>
                <div className="flex gap-1">
                    <div className={`w-2 h-2 rounded-full ${speed > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-y-4">
                {/* Speed & Gear */}
                <div className="flex flex-col">
                    <span className="text-gray-500 text-[10px] scale-90 origin-top-left font-bold">SPEED</span>
                    <span className="text-2xl font-black text-white tabular-nums tracking-tighter">{speed} <span className="text-[10px] text-gray-500 font-normal">KM/H</span></span>
                </div>

                <div className="flex flex-col items-end">
                    <span className="text-gray-500 text-[10px] scale-90 origin-top-right font-bold">GEAR</span>
                    <span className="text-3xl font-black text-white tabular-nums bg-gray-900 px-2 rounded leading-none">{gear}</span>
                </div>

                {/* RPM Bar */}
                <div className="col-span-2">
                    <div className="flex justify-between mb-1">
                        <span className="text-gray-500 text-[10px] font-bold">RPM</span>
                        <span className="text-white text-[10px] tabular-nums font-bold">{rpm}</span>
                    </div>
                    <div className="w-full bg-gray-800 h-2 rounded-sm overflow-hidden flex transform skew-x-[-12deg]">
                        {/* Green band */}
                        <div className="h-full bg-green-500 transition-all duration-75" style={{ width: `${Math.min(33, (rpm / 15000) * 100)}%` }}></div>
                        {/* Red band (Power) */}
                        <div className="h-full bg-red-600 transition-all duration-75" style={{ width: `${Math.max(0, Math.min(66, ((rpm - 5000) / 10000) * 100))}%` }}></div>
                    </div>
                </div>

                {/* Inputs */}
                <div className="col-span-2 grid grid-cols-2 gap-2 mt-1">
                    <div className="flex flex-col gap-1">
                        <span className="text-[9px] text-gray-500 font-bold">THR</span>
                        <div className="h-1 bg-gray-800 w-full rounded-full overflow-hidden transform skew-x-[-12deg]">
                            <div className="h-full bg-green-500 transition-all duration-75" style={{ width: `${Math.min(100, (scrollParams.velocity * 500))}%` }}></div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-[9px] text-gray-500 font-bold">BRK</span>
                        <div className="h-1 bg-gray-800 w-full rounded-full overflow-hidden transform skew-x-[-12deg]">
                            <div className="h-full bg-red-500 transition-all duration-75" style={{ width: `${Math.max(0, 100 - (scrollParams.velocity * 10000))}%` }}></div>
                        </div>
                    </div>
                </div>

                {/* System Status */}
                <div className="col-span-2 flex justify-between items-center pt-2 border-t border-gray-700 mt-2">
                    <span className="text-gray-500 text-[10px] font-bold">ERS</span>
                    <span className="text-white text-[10px] animate-pulse font-bold tracking-wider">DEPLOYING</span>
                </div>

                <div className="col-span-2 flex justify-between items-center">
                    <span className="text-gray-500 text-[10px] font-bold">DRS</span>
                    <span className={`px-1.5 py-0.5 rounded-[2px] text-[9px] font-bold tracking-wider ${drs === 'OPEN' ? 'bg-[#e10600] text-white shadow-[0_0_10px_rgba(225,6,0,0.6)]' : 'bg-gray-800 text-gray-600'
                        }`}>
                        {drs}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default TelemetryHUD;

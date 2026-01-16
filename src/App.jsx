import React, { useState, useEffect } from 'react';
import F1ScrollAnimation from './components/F1ScrollAnimation';
import Overlays from './components/Overlays';

function App() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const winScroll = window.pageYOffset || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = winScroll / height;
            setScrollProgress(scrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <main className="relative bg-[#15151e]">
            {/* Scroll Indicator */}
            <div className="fixed top-0 left-0 w-full h-1 z-50 bg-[#38383f]">
                <div
                    className="h-full bg-[#e10600] transition-all duration-75"
                    style={{ width: `${scrollProgress * 100}%` }}
                />
            </div>

            {/* Hero Section */}
            <section className="h-[500vh] relative">
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    <F1ScrollAnimation progress={scrollProgress} />
                    <Overlays progress={scrollProgress} />
                </div>
            </section>

            {/* Interaction Indicator */}
            <div className="fixed bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll to Explore Engineering</span>
                <div className="w-px h-10 bg-white/30" />
            </div>

            {/* Footer / End State */}
            <section className="h-screen flex items-center justify-center relative z-10 bg-black/40 backdrop-blur-sm">
                <div className="text-center p-8 border-l-4 border-[#e10600]">
                    <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase mb-2">
                        SF-24 <span className="text-[#e10600]">Evolution</span>
                    </h2>
                    <p className="text-gray-400 max-w-md mx-auto font-medium">
                        Discover the synergy between weight reduction and aerodynamic efficiency in the 2024 powerhouse.
                    </p>
                </div>
            </section>
        </main>
    );
}

export default App;

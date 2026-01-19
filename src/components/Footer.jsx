import React from 'react';

const Footer = () => {
    return (
        <div className="w-full relative shadow-inner mt-auto transition-colors duration-300">
            <div className="bg-blue-800 dark:bg-slate-900 p-8 text-white relative flex items-center justify-between border-t border-blue-700 dark:border-slate-800 overflow-hidden">
                {/* Left Side: Logo/Branding */}
                <div className="flex items-center gap-4 z-10">
                    <div className="w-12 h-12 border-2 border-white/30 rounded-full flex items-center justify-center text-xl font-serif backdrop-blur-sm bg-white/10 text-white">
                        NG
                    </div>
                    <div>
                        <h2 className="text-xl font-bold tracking-wide">NexGen Systems</h2>
                        <p className="text-blue-200 text-xs font-medium">Empowering Business Growth</p>
                    </div>
                </div>

                {/* Right Side: Address & Phone */}
                <div className="hidden md:flex flex-col items-end gap-1 text-sm text-blue-100 z-10">
                    <div className="flex items-center gap-2">
                        <span>123 Business Park, Tech City, Innovation Hub, 560100</span>
                        <span className="opacity-70">📍</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="font-semibold tracking-wide text-white">+91 98479 97755</span>
                        <span className="opacity-70">📞</span>
                    </div>
                </div>

                {/* Decorative Circles Overlay */}
                <div className="absolute top-0 right-0 w-64 h-full bg-white/5 shadow-inner -skew-x-12 pointer-events-none"></div>

                {/* Dot pattern imitation */}
                <div className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                </div>
            </div>
        </div>
    );
};

export default Footer;

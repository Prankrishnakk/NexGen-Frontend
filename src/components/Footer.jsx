import React from 'react';

const Footer = () => {
    return (
        <div className="w-full relative shadow-inner mt-auto transition-colors duration-300">
            <div className="bg-blue-800 dark:bg-slate-900 px-4 py-1 text-white relative flex items-center justify-between border-t border-blue-700 dark:border-slate-800 overflow-hidden">
                {/* Left Side: Logo/Branding */}
                <div className="flex items-center gap-2 z-10">
                    <h2 className="text-[10px] font-bold tracking-tight opacity-80 italic">NexGen ERP</h2>
                </div>

                {/* Right Side: Address & Phone */}
                <div className="hidden md:flex items-center gap-4 text-[9px] text-blue-200 z-10 opacity-70">
                    <div className="flex items-center gap-1">
                        <span>123 Business Park, Bangalore</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="font-semibold text-white">+91 98479 97755</span>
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

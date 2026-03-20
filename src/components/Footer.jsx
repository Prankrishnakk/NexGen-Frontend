import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-blue-950/20 backdrop-blur-md border-t border-white/10 py-3 px-6 text-center">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-7xl mx-auto">
                <p className="text-[10px] font-black text-blue-900/40 dark:text-white/20 uppercase tracking-[0.4em]">
                    &copy; 2026 NexGenErp Systems • All Rights Reserved
                </p>
                <div className="flex gap-6">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Support</span>
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Documentation</span>
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Privacy Policy</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] font-black text-green-600/60 uppercase tracking-widest">Server: Online</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

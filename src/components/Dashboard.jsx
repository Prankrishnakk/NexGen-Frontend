import React from 'react';
import {
    Users,
    Wallet,
    Receipt,
    Database,
    Calculator,
    Download,
    Calendar,
    Filter,
    BarChart3,
    PieChart,
    Activity,
    TrendingUp,
    Search
} from 'lucide-react';

const Dashboard = () => {
    const cards = [
        { label: 'Inventory', icon: <Database />, desc: 'Stock Management' },
        { label: 'Sales', icon: <TrendingUp />, desc: 'Revenue Tracker' },
        { label: 'Customers', icon: <Users />, desc: 'Client Database' },
        { label: 'Finance', icon: <Wallet />, desc: 'Cash Flow' },
    ];

    return (
        <div className="w-full mx-auto flex flex-col justify-center flex-1 relative z-10">
            {/* Quick Search Section */}
            <div className="mb-8 flex flex-col items-center">
                <div className="w-full max-w-2xl relative group">
                    <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-blue-600">
                        <Search size={24} strokeWidth={3} />
                    </div>
                    <input
                        type="text"
                        placeholder="Quick Search: Modules, Records, or System Data..."
                        className="w-full bg-white/40 backdrop-blur-xl border-2 border-white rounded-[2rem] py-6 pl-16 pr-32 text-lg font-black text-blue-950 placeholder:text-blue-900/30 outline-none focus:ring-8 focus:ring-blue-600/5 focus:bg-white transition-all shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)]"
                    />
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 bg-blue-600/10 rounded-xl border border-blue-600/20">
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">System Active</span>
                    </div>
                </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10 w-full">
                {cards.map((card, idx) => (
                    <div
                        key={idx}
                        className="group relative backdrop-blur-md bg-white/40 dark:bg-slate-900/40 rounded-[2.5rem] p-8 border border-white/60 dark:border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.04)] hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col items-center overflow-hidden active:scale-95"
                    >
                        {/* Interactive Background Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-transparent to-blue-600/0 group-hover:from-blue-600/5 group-hover:to-blue-600/5 transition-all duration-500"></div>

                        {/* Decorative Patterns */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-blue-600/10 transition-colors"></div>

                        {/* Icon Container with multi-layered shadow */}
                        <div className="relative mb-8">
                            <div className="absolute inset-0 bg-blue-600 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
                            <div className="relative w-20 h-20 bg-gradient-to-tr from-blue-600 to-blue-500 rounded-3xl flex items-center justify-center text-white shadow-[0_15px_30px_-5px_rgba(37,99,235,0.4)] group-hover:scale-110 transition-transform duration-500 ease-out border border-white/20">
                                {React.cloneElement(card.icon, { size: 36, strokeWidth: 2.5 })}
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="relative z-10 text-center space-y-2">
                            <h3 className="text-xl font-black text-blue-900 dark:text-white uppercase tracking-tight group-hover:text-blue-600 transition-colors">
                                {card.label}
                            </h3>
                            <p className="text-xs font-bold text-blue-900/40 dark:text-white/40 uppercase tracking-[0.2em]">
                                {card.desc}
                            </p>
                        </div>

                        {/* Action Footer */}
                        <div className="mt-8 flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                            <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Access Module</span>
                            <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>

                        {/* Subtle Corner Accent */}
                        <div className="absolute bottom-4 right-4 w-1 h-1 bg-blue-600/20 rounded-full"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;

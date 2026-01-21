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
    TrendingUp
} from 'lucide-react';

const Dashboard = () => {
    const cards = [
        { label: 'Inventory', icon: <Database />, desc: 'Stock Management' },
        { label: 'Sales', icon: <TrendingUp />, desc: 'Revenue Tracker' },
        { label: 'Customers', icon: <Users />, desc: 'Client Database' },
        { label: 'Finance', icon: <Wallet />, desc: 'Cash Flow' },
        { label: 'Invoices', icon: <Receipt />, desc: 'Billing' },
        { label: 'Reports', icon: <BarChart3 />, desc: 'Performance' },
        { label: 'Analytics', icon: <PieChart />, desc: 'Data Insights' },
        { label: 'Production', icon: <Activity />, desc: 'Work Orders' },
        { label: 'Orders', icon: <Download />, desc: 'System Logs' },
        { label: 'Schedule', icon: <Calendar />, desc: 'Time Management' },
        { label: 'Filters', icon: <Filter />, desc: 'Data Sorting' },
        { label: 'Accounting', icon: <Calculator />, desc: 'Ledgers' },
    ];

    return (
        <div className="w-full max-w-[95%] mx-auto space-y-2 p-2 flex flex-col justify-center flex-1 overflow-hidden">
            {/* Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 relative z-10 w-full">
                {cards.map((card, idx) => (
                    <div
                        key={idx}
                        className="rounded-lg p-2 shadow-md bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-slate-900 flex flex-col items-center text-center cursor-pointer hover:scale-[1.02] transition-transform duration-300 relative overflow-hidden group border border-white/10 dark:border-white/5"
                    >
                        {/* Top Accent */}
                        <div className="absolute top-0 left-0 w-full h-0.5 bg-blue-600/30 dark:bg-blue-400/20"></div>

                        {/* Content */}
                        <div className="flex flex-col items-center gap-1.5 z-10 text-gray-800 dark:text-gray-200">
                            <div className="p-1.5 bg-blue-600 rounded-lg text-white shadow-sm group-hover:bg-blue-700 transition-colors duration-300">
                                {React.cloneElement(card.icon, { size: 18 })}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-bold tracking-tighter text-blue-900 dark:text-blue-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors uppercase leading-none">{card.label}</span>
                                <span className="text-[7px] font-medium text-gray-500 dark:text-gray-400 tracking-tight opacity-70 leading-tight">VIEW DATA</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;

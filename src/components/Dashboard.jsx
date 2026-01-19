import { Users, Wallet, Receipt, Database, Calculator, Download, Calendar, Filter, ChevronDown, BarChart3, PieChart, Activity, TrendingUp } from 'lucide-react';
const Dashboard = () => {
    const cards = [
        { label: 'Ledger/Registration', icon: <Users size={32} />, desc: 'Manage accounts & groups' },
        { label: 'Payment', icon: <Wallet size={32} />, desc: 'Direct cash/bank payments' },
        { label: 'Receipt', icon: <Receipt size={32} />, desc: 'Record incoming payments' },
        { label: 'Backup', icon: <Database size={32} />, desc: 'Cloud & local data sync' },
        { label: 'Calculator', icon: <Calculator size={32} />, desc: 'Financial calculations tool' },
        { label: 'Reports', icon: <Calendar size={32} />, desc: 'View statement & analytics' },
    ];

    return (
        <div className="w-full max-w-5xl mx-auto space-y-8 p-6 flex flex-col justify-center min-h-[80vh] relative">
            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                {cards.map((card, idx) => (
                    <div
                        key={idx}
                        className="rounded-2xl p-8 shadow-xl bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-slate-900 flex items-center justify-between cursor-pointer hover:scale-[1.02] transition-transform duration-300 relative overflow-hidden group border border-white/20 dark:border-white/10 dark:shadow-blue-500/10"
                    >
                        {/* Simple Detailing: Left Accent */}
                        <div className="absolute top-0 left-0 w-1 h-full bg-blue-600/30 dark:bg-blue-400/20"></div>

                        {/* Content */}
                        <div className="flex items-center gap-5 z-10 text-gray-800 dark:text-gray-200">
                            <div className="p-3.5 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-200 dark:shadow-none group-hover:bg-blue-700 transition-colors duration-300 group-hover:rotate-3">
                                {card.icon}
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <span className="text-2xl font-bold tracking-tight text-blue-900 dark:text-blue-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{card.label}</span>
                                <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400 tracking-wide opacity-80">{card.desc}</span>
                            </div>
                        </div>

                        {/* Arrow Icon */}
                        <div className="text-gray-300 group-hover:translate-x-1.5 transition-all z-10 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            <span className="text-2xl font-serif opacity-40 group-hover:opacity-100">›</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;

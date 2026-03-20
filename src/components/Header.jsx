import React from 'react';
import { Search, Bell, Cloud, ChevronDown, Sun, Moon } from 'lucide-react';

const Header = () => {
    const [darkMode, setDarkMode] = React.useState(false);

    React.useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <div className="bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 px-8 py-4 flex items-center justify-between z-30 sticky top-0">
            {/* Search/Breadcrumb Placeholder */}
            <div className="flex items-center gap-4 flex-1">
                <div className="text-xs font-bold text-blue-900/40 uppercase tracking-widest flex items-center gap-2">
                    Dashboard <span className="opacity-30">/</span> <span className="text-blue-600">Overview</span>
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-4 text-blue-900 dark:text-gray-100">
                    <div
                        className="p-2 hover:bg-blue-600/10 rounded-full cursor-pointer transition-colors"
                        onClick={() => setDarkMode(!darkMode)}
                    >
                        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </div>
                    <div className="p-2 hover:bg-blue-600/10 rounded-full cursor-pointer transition-colors">
                        <Bell size={20} />
                    </div>
                    <div className="p-2 hover:bg-blue-600/10 rounded-full cursor-pointer transition-colors">
                        <Cloud size={20} className="text-blue-600 dark:text-blue-400" />
                    </div>
                </div>

                {/* User Profile */}
                <div className="flex items-center gap-2 pl-4 border-l border-blue-100 dark:border-slate-800 cursor-pointer text-blue-900 dark:text-gray-100">
                    <img
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        alt="User"
                        className="w-7 h-7 rounded-full ring-1 ring-white/30 shadow-sm"
                    />
                    <div className="flex flex-col">
                        <span className="text-[11px] font-semibold flex items-center gap-1">
                            ADMIN <ChevronDown size={12} className="opacity-70" />
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;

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
        <div className="bg-blue-600 border-b border-blue-500 shadow-md px-4 md:px-8 py-3 flex items-center justify-between z-30 sticky top-0">
            {/* Branding */}
            <div className="flex items-center gap-4 flex-1">
                <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-1 cursor-pointer">
                    NexGen <span className="bg-white/20 text-white px-2 py-0.5 rounded-md text-base backdrop-blur-sm border border-white/30">ERP</span>
                </h1>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-4 text-white">
                    <div
                        className="p-2 hover:bg-white/10 rounded-full cursor-pointer transition-colors"
                        onClick={() => setDarkMode(!darkMode)}
                    >
                        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </div>
                    <div className="p-2 hover:bg-white/10 rounded-full cursor-pointer transition-colors">
                        <Bell size={20} />
                    </div>
                    <div className="p-2 hover:bg-white/10 rounded-full cursor-pointer transition-colors">
                        <Cloud size={20} className="text-blue-100" />
                    </div>
                </div>

                {/* User Profile */}
                <div className="flex items-center gap-3 pl-6 border-l border-white/20 cursor-pointer text-white">
                    <img
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        alt="User"
                        className="w-9 h-9 rounded-full ring-2 ring-white/30 shadow-md"
                    />
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold flex items-center gap-1">
                            NexGen ERP ADMIN <ChevronDown size={14} className="opacity-70" />
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;

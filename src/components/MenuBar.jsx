import React, { useState } from 'react';
import { ChevronDown, ChevronRight, LayoutDashboard, Database, Receipt, BarChart3, Settings, HelpCircle, Monitor, ShieldCheck, FileText, Package } from 'lucide-react';

const MenuBar = ({ onViewChange }) => {
    const [openMenu, setOpenMenu] = useState(null);

    const toggleMenu = (item) => {
        setOpenMenu(openMenu === item ? null : item);
    };

    const handleSubItemClick = (subItem) => {
        if (subItem === 'Product Master') {
            onViewChange('product-master');
        } else if (subItem === 'New Company' || subItem === 'Company Master') {
            onViewChange('company-master');
        } else if (subItem === 'Employee Master') {
            onViewChange('employee-master');
        }
    };

    const menuIcons = {
        "File": <FileText size={18} />,
        "Master": <Database size={18} />,
        "Entry": <Receipt size={18} />,
        "Records List": <LayoutDashboard size={18} />,
        "Inventory Reports": <Package size={18} />,
        "Accounts Reports": <BarChart3 size={18} />,
        "Tools": <Settings size={18} />,
        "System": <Monitor size={18} />,
        "Help": <HelpCircle size={18} />,
        "Windows": <ShieldCheck size={18} />
    };

    const menuStructure = {
        "File": ["New Company", "Open Company", "Close Company", "Import Data", "Export Data", "Backup to Cloud", "Exit"],
        "Master": ["Company Master", "Employee Master", "Account Group", "Account Ledger", "Product Group", "Product Category", "Product Master", "Unit Master"],
        "Entry": ["Sales Invoice", "Purchase Invoice", "Receipt Voucher", "Payment Voucher", "Journal Voucher"],
        "Records List": ["Sales Register", "Purchase Register", "Pending Bills", "Cancelled Vouchers"],
        "Inventory Reports": ["Stock Summary", "Movement Analysis", "Stock Valuation", "Negative Stock"],
        "Accounts Reports": ["Balance Sheet", "Profit & Loss", "Trial Balance", "Day Book", "Cash Flow"],
        "Tools": ["Calculator", "Backup Data", "Restore Data", "User Management", "Audit Trail"],
        "System": ["Configuration", "Printer Settings", "Email Settings", "Theme Settings"],
        "Help": ["Documentation", "About", "Check for Updates", "Contact Support"],
        "Windows": ["Cascade", "Tile Horizontal", "Close All", "Refresh"]
    };

    return (
        <div className="w-64 h-full bg-[#f4f6f9] dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 flex flex-col z-50 transition-all duration-300">
            {/* Sidebar Header/Branding */}
            <div className="p-6 mb-4">
                <div className="flex items-center gap-2 text-[#0A1137] dark:text-white">
                    <Monitor size={24} className="text-[#0A1137] dark:text-white" />
                    <h1 className="text-xl font-bold tracking-tight">OrderSys</h1>
                </div>
            </div>

            {/* Navigation Items */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-3 space-y-1">
                {Object.keys(menuStructure).map((item, index) => (
                    <div key={index} className="space-y-1">
                        <button
                            onClick={() => toggleMenu(item)}
                            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-none transition-all duration-200 group ${openMenu === item
                                ? 'bg-[#0A1137] text-white'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-[#0A1137] dark:hover:text-white'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <span className={`${openMenu === item ? 'text-white' : 'text-gray-500 group-hover:text-[#0A1137]'}`}>
                                    {menuIcons[item]}
                                </span>
                                <span className="text-[13px] font-semibold">{item}</span>
                            </div>
                            {openMenu === item
                                ? <ChevronDown size={14} className="opacity-70" />
                                : <ChevronRight size={14} className="opacity-40" />
                            }
                        </button>

                        {/* Simplified Clean Dropdown Content */}
                        {openMenu === item && (
                            <div className="ml-9 mt-1 space-y-1 animate-in fade-in duration-200">
                                {menuStructure[item].map((subItem, subIdx) => (
                                    <div
                                        key={subIdx}
                                        onClick={() => handleSubItemClick(subItem)}
                                        className="group px-4 py-2 text-[13px] font-medium text-gray-500 dark:text-gray-400 hover:text-[#0A1137] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 cursor-pointer transition-all duration-150 flex items-center gap-2 overflow-hidden"
                                    >
                                        <ChevronRight size={10} className="opacity-0 group-hover:opacity-70 transition-all -ml-1 group-hover:ml-0 overflow-hidden" />
                                        <span className="truncate">{subItem}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Sidebar Footer */}
            <div className="p-6 mt-auto">
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400 cursor-pointer hover:text-[#0A1137] transition-colors">
                    <Monitor size={18} className="rotate-180" />
                    <span className="text-[13px] font-semibold">Log out</span>
                </div>
            </div>
        </div>
    );
};

export default MenuBar;

import React, { useState } from 'react';
import {
    Home, Save, ArrowLeft, Search, Edit3, Trash2, XCircle, Printer,
    ChevronRight, ChevronLeft, MoreVertical, Database, Settings,
    History, FileText, DollarSign, Package, ClipboardList, Activity
} from 'lucide-react';

const ProductMaster = ({ onBack }) => {
    const [activePrimaryTab, setActivePrimaryTab] = useState('Material Planning');
    const [activeSecondaryTab, setActiveSecondaryTab] = useState('Settings');

    const primaryTabs = ['Material Planning', 'Cost Tiers', 'Cost Tier Usage', 'Alternate Descriptions'];
    const secondaryTabs = ['Basics', 'Settings', '@', 'History', '# Lot', '# Serial', 'OHF', 'CN Part', 'Notes', 'Pricing', 'BOM Availability', 'Usage', 'UpSell'];

    return (
        <div className="flex w-full h-full bg-[#f0f0f0] dark:bg-slate-950 overflow-hidden text-gray-800 dark:text-gray-100 animate-in fade-in duration-300 font-sans">
            {/* Main Container */}
            <div className="flex-1 flex flex-col h-full relative">

                {/* Top Item Master Header */}
                <div className="bg-blue-800 dark:bg-slate-900 px-4 py-1.5 flex items-center gap-4 text-white shadow-md z-30 transition-colors duration-300">
                    <div className="flex items-center gap-2">
                        <ArrowLeft size={16} className="cursor-pointer hover:text-blue-200" onClick={onBack} />
                        <h1 className="text-xs font-black uppercase tracking-tighter">Item Master</h1>
                    </div>

                    <div className="flex-1 flex gap-2 items-center">
                        <div className="flex items-center gap-1">
                            <label className="text-[10px] font-bold opacity-70 uppercase">Item</label>
                            <input
                                type="text"
                                defaultValue="PAN1512032ALGR"
                                className="bg-white/10 border border-white/20 rounded px-2 py-0.5 text-[11px] font-bold text-white w-40 outline-none focus:bg-white/20"
                            />
                        </div>
                        <input
                            type="text"
                            defaultValue="BS1512 PANEL - .032 ALUMINUM - KELLY GREEN"
                            className="bg-white/10 border border-white/20 rounded px-2 py-0.5 text-[11px] font-bold text-white flex-1 outline-none focus:bg-white/20"
                        />
                    </div>

                    <div className="flex items-center gap-1">
                        <div className="flex bg-white/10 rounded overflow-hidden">
                            <button className="p-1 hover:bg-white/20"><ChevronLeft size={14} /></button>
                            <button className="p-1 hover:bg-white/20"><ChevronRight size={14} /></button>
                        </div>
                    </div>
                </div>

                {/* Navigation Tabs Area */}
                <div className="bg-gray-200 dark:bg-slate-900 border-b border-gray-300 dark:border-slate-800 z-20">
                    {/* Primary Tabs */}
                    <div className="flex px-1 pt-1 gap-px">
                        {primaryTabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActivePrimaryTab(tab)}
                                className={`px-4 py-1 text-[10px] font-bold rounded-t-sm transition-all ${activePrimaryTab === tab
                                        ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 border-x border-t border-gray-300 dark:border-slate-700'
                                        : 'text-gray-500 hover:bg-gray-300 dark:hover:bg-slate-800/50'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    {/* Secondary Tabs */}
                    <div className="bg-white dark:bg-slate-800 flex px-1 py-0.5 gap-px border-t border-gray-300 dark:border-slate-700 overflow-x-auto no-scrollbar">
                        {secondaryTabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveSecondaryTab(tab)}
                                className={`px-2 py-1 text-[9px] font-bold rounded-sm whitespace-nowrap transition-all ${activeSecondaryTab === tab
                                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 shadow-inner'
                                        : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-700'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Content Area - 3 Column Grid */}
                <div className="flex-1 p-2 gap-2 overflow-hidden flex bg-white dark:bg-slate-800">

                    {/* Left Column: Units & Calc */}
                    <div className="w-[30%] space-y-2 overflow-y-auto no-scrollbar pr-1">
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                            <div className="flex flex-col gap-0.5">
                                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter leading-none">Unit Group</label>
                                <select className="bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded p-1 text-[11px] font-bold outline-none">
                                    <option>LENGTH</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter leading-none">Pack Code</label>
                                <select className="bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded p-1 text-[11px] font-bold outline-none">
                                    <option></option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-0.5 col-span-2 border-t border-gray-200 dark:border-slate-700 pt-1 mt-1">
                                <div className="grid grid-cols-2 gap-1">
                                    <label className="text-[9px] font-bold text-gray-500">Purchase Unit</label>
                                    <select className="bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded p-0.5 text-[11px] font-bold outline-none"><option>FT</option></select>

                                    <label className="text-[9px] font-bold text-gray-500">Stock Unit</label>
                                    <select className="bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded p-0.5 text-[11px] font-bold outline-none"><option>FT</option></select>

                                    <label className="text-[9px] font-bold text-gray-500">Sell Unit</label>
                                    <select className="bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded p-0.5 text-[11px] font-bold outline-none"><option>EA</option></select>
                                </div>
                            </div>

                            {[
                                { l: 'War. Length', v: '' },
                                { l: 'Misc Code', v: '' },
                                { l: 'Unit Weight', v: '0.47812500' },
                                { l: 'Cubes', v: '0.00000000' },
                                { l: 'Sq. Ft.', v: '1.00000000' },
                                { l: 'Qty Dec', v: '0' }
                            ].map((field, idx) => (
                                <div key={idx} className="flex flex-col gap-0.5">
                                    <label className="text-[9px] font-bold text-gray-500 uppercase leading-none">{field.l}</label>
                                    <input type="text" defaultValue={field.v} className="bg-gray-50 dark:bg-slate-700/50 border border-gray-200 dark:border-slate-700 rounded p-1 text-[11px] font-medium outline-none" />
                                </div>
                            ))}
                        </div>

                        {/* Usage Calculation Box */}
                        <div className="bg-gray-100 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 p-2 rounded-sm space-y-1">
                            <span className="text-[9px] font-black text-gray-400 uppercase border-b w-full block mb-1">Usage Calculation</span>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-1 text-[10px] font-bold text-blue-700 dark:text-blue-400">
                                    <input type="radio" name="usage" defaultChecked className="w-3 h-3" /> Trend
                                </label>
                                <label className="flex items-center gap-1 text-[10px] font-bold text-gray-500">
                                    <input type="radio" name="usage" className="w-3 h-3" /> Seasonal
                                </label>
                            </div>
                            <label className="flex items-center gap-1 text-[10px] font-bold text-gray-500 mt-1">
                                <input type="checkbox" className="w-3 h-3" /> Allocate at Order
                            </label>
                        </div>
                    </div>

                    {/* Middle Column: Codings & Flags */}
                    <div className="w-[30%] space-y-2 overflow-y-auto no-scrollbar pr-1 border-x border-gray-100 dark:border-slate-700 px-2">
                        <div className="space-y-1">
                            {[
                                { l: 'Price Group', v: 'PANEL' },
                                { l: 'CommCode', v: 'PANEL' },
                                { l: 'Prod Grp', v: 'MATERIAL' },
                                { l: 'ItemCat', v: 'DEF' },
                                { l: 'Class', v: 'TALYA' },
                                { l: 'ABC Code', v: 'A' },
                                { l: 'Search Code', v: 'TALYA' }
                            ].map((field, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                    <label className="text-[9px] font-bold text-gray-500 w-20 text-right uppercase tracking-tighter">{field.l}</label>
                                    <input type="text" defaultValue={field.v} className="flex-1 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-700 rounded p-0.5 text-[11px] font-bold outline-none" />
                                </div>
                            ))}
                            <div className="flex items-center gap-2 py-1 border-y border-dashed border-gray-200 dark:border-slate-700 my-1">
                                <label className="text-[9px] font-bold text-gray-500 w-20 text-right uppercase tracking-tighter">PackQty</label>
                                <input type="text" defaultValue="0.00000" className="flex-1 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 rounded p-0.5 text-[11px] font-bold text-blue-700 dark:text-blue-400 outline-none" />
                            </div>
                            {[
                                { l: 'Commission Group', v: '' },
                                { l: 'C2L Fac', v: '0.00000' },
                                { l: 'UPC', v: '' }
                            ].map((field, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                    <label className="text-[9px] font-bold text-gray-500 w-20 text-right uppercase tracking-tighter">{field.l}</label>
                                    <input type="text" defaultValue={field.v} className="flex-1 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-700 rounded p-0.5 text-[11px] font-bold outline-none" />
                                </div>
                            ))}
                        </div>

                        {/* Flags Grid (Checkboxes) */}
                        <div className="grid grid-cols-2 gap-1 pt-2">
                            {[
                                { l: 'Master-Track', c: false },
                                { l: 'Stock Item', c: false },
                                { l: 'Sales Tax', c: true },
                                { l: 'Resell', c: true },
                                { l: 'Misc Item', c: false },
                                { l: 'Consumable', c: false },
                                { l: 'Serialized', c: false },
                                { l: 'Lot# Control', c: false },
                                { l: 'Hold for Insp.', c: false },
                                { l: 'Produce', c: true },
                                { l: 'Active', c: true }
                            ].map((flag, idx) => (
                                <label key={idx} className={`flex items-center gap-1.5 text-[9px] font-bold cursor-pointer transition-colors ${flag.c ? 'text-blue-700 dark:text-blue-400' : 'text-gray-400'}`}>
                                    <input type="checkbox" defaultChecked={flag.c} className="w-3 h-3 rounded" /> {flag.l}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Costing, Pricing & Notes */}
                    <div className="flex-1 space-y-2 overflow-y-auto no-scrollbar">
                        <div className="flex items-center justify-between border-b dark:border-slate-700 pb-1">
                            <label className="text-[10px] font-black uppercase text-gray-400 px-2 border-l-4 border-blue-600">Costing</label>
                            <select className="bg-blue-600 text-white rounded px-2 py-0.5 text-[10px] font-bold outline-none">
                                <option>Average</option>
                            </select>
                        </div>

                        <div className="space-y-0.5">
                            {[
                                { l: 'Base', v: '0.0000' },
                                { l: 'Direct', v: '0.0000' },
                                { l: 'Indirect', v: '0.0000' },
                                { l: 'Freight In', v: '0.0000' },
                                { l: 'Freight out', v: '0.0000' }
                            ].map((field, idx) => (
                                <div key={idx} className="flex items-center justify-between border-b border-gray-100 dark:border-slate-700 py-0.5 text-[11px]">
                                    <span className="text-[9px] font-bold text-gray-500 uppercase">{field.l}</span>
                                    <div className="flex gap-1 items-center">
                                        <span className="font-bold text-gray-400">{field.v}</span>
                                        <span className="text-[9px] font-black text-gray-300">FT</span>
                                    </div>
                                </div>
                            ))}
                            <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900/20 p-1 rounded-sm border border-blue-100 dark:border-blue-900/30">
                                <span className="text-[9px] font-black text-blue-700 dark:text-blue-300 underline">AVG COST</span>
                                <div className="flex gap-1 items-center">
                                    <span className="font-black text-blue-700 dark:text-blue-200">25,800.0000</span>
                                    <span className="text-[9px] font-black text-blue-400">FT</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-1">
                                <span className="text-[9px] font-bold text-gray-500 italic underline">Std Cost</span>
                                <div className="flex gap-1 items-center">
                                    <span className="font-bold text-gray-400">0.0000</span>
                                    <span className="text-[9px] font-black text-gray-300">FT</span>
                                </div>
                            </div>
                        </div>

                        {/* Pricing Grid */}
                        <div className="bg-gray-50 dark:bg-slate-900/50 p-2 rounded grid grid-cols-2 gap-2 border border-gray-200 dark:border-slate-700">
                            <div className="flex flex-col gap-0.5">
                                <label className="text-[9px] font-black text-gray-500 leading-none">List Sale Price</label>
                                <input type="text" defaultValue="3.8500" className="bg-white dark:bg-slate-700 border-2 border-blue-500/20 rounded p-1 text-[12px] font-black text-blue-700 dark:text-blue-400 outline-none" />
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <label className="text-[9px] font-black text-gray-500 leading-none">Sale Pricing Unit</label>
                                <select className="bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded p-1 text-[11px] font-bold outline-none"><option>FT</option></select>
                            </div>
                            <div className="flex flex-col gap-0.5 col-span-2">
                                <label className="text-[9px] font-black text-gray-500 leading-none">Pur Cost Unit</label>
                                <select className="bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded p-1 text-[11px] font-bold outline-none"><option>FT</option></select>
                            </div>
                        </div>

                        {/* Text Area Description Section */}
                        <textarea
                            className="w-full flex-1 min-h-[60px] bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded p-2 text-[11px] font-mono leading-tight outline-none focus:ring-1 focus:ring-blue-500"
                            defaultValue={`Bill of Material Item\nConfigurable Item\nColdform`}
                        />

                        {/* Plant Section */}
                        <div className="grid grid-cols-2 gap-2">
                            <div className="flex items-center gap-1">
                                <span className="text-[9px] font-bold text-gray-400 uppercase">Plant 1</span>
                                <input type="text" className="flex-1 bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded p-0.5 text-[10px]" />
                            </div>
                            <div className="flex items-center gap-1">
                                <span className="text-[9px] font-bold text-gray-400 uppercase">Plant 2</span>
                                <input type="text" className="flex-1 bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded p-0.5 text-[10px]" />
                            </div>
                        </div>
                    </div>

                    {/* Right Vertical Action Sidebar */}
                    <div className="w-10 bg-gray-100 dark:bg-slate-900 border-l border-gray-200 dark:border-slate-800 flex flex-col items-center py-2 gap-3 shadow-xl">
                        {[
                            { i: <Search size={16} />, t: 'Search', color: 'text-blue-600' },
                            { i: <Edit3 size={16} />, t: 'Edit', color: 'text-orange-500' },
                            { i: <Trash2 size={16} />, t: 'Delete', color: 'text-red-500' },
                            { i: <Save size={16} />, t: 'Save', color: 'text-green-600' },
                            { i: <XCircle size={16} />, t: 'Cancel', color: 'text-gray-400' },
                            { i: <Printer size={16} />, t: 'Print', color: 'text-blue-400' },
                            { i: <FileText size={16} />, t: 'Notes', color: 'text-purple-400' },
                            { i: <Settings size={16} />, t: 'Workflow', color: 'text-slate-400' },
                            { i: <MoreVertical size={16} />, t: 'More', color: 'text-gray-500' },
                        ].map((btn, idx) => (
                            <button
                                key={idx}
                                className={`p-1.5 rounded transition-all hover:bg-white dark:hover:bg-slate-800 hover:scale-110 shadow-sm ${btn.color}`}
                                title={btn.t}
                            >
                                {btn.i}
                            </button>
                        ))}
                        <div className="mt-auto p-1 bg-gray-300 dark:bg-slate-800 rounded text-[10px] font-black text-gray-600 dark:text-gray-400">RC</div>
                    </div>

                </div>

                {/* Bottom Status Inventory Bar */}
                <div className="bg-blue-800 dark:bg-slate-950 px-4 py-1 flex items-center gap-6 text-[11px] font-bold text-white z-30 transition-colors duration-300 border-t border-blue-700 dark:border-slate-800 overflow-x-auto no-scrollbar">
                    <div className="flex items-center gap-2">
                        <span className="uppercase opacity-70 text-[9px]">CID</span>
                        <select className="bg-white text-blue-800 rounded px-1 text-[10px] font-bold outline-none"><option>DEMO</option></select>
                        <span className="text-yellow-400 font-black tracking-widest pl-2">155511</span>
                    </div>

                    {[
                        { l: 'On Hand', v: '0', c: 'text-white' },
                        { l: 'On Order', v: '6797', c: 'text-blue-300' },
                        { l: 'Allocated', v: '314', c: 'text-orange-300' },
                        { l: 'Projected', v: '6483', c: 'text-green-300' },
                        { l: 'Available', v: '-314', c: 'text-red-400' },
                    ].map((stat, idx) => (
                        <div key={idx} className="flex items-center gap-2 px-3 border-l border-white/10">
                            <span className="uppercase opacity-60 text-[8px] whitespace-nowrap leading-tight text-center underline decoration-blue-400/50">{stat.l}</span>
                            <span className={`text-[12px] font-black ${stat.c}`}>{stat.v}</span>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default ProductMaster;

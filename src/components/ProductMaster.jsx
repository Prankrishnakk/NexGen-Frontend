import React from 'react';
import { Home, Save, ArrowLeft } from 'lucide-react';

const ProductMaster = ({ onBack }) => {
    return (
        <div className="flex w-full h-full bg-blue-50/30 dark:bg-slate-900/50 overflow-hidden text-gray-800 dark:text-gray-100 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex-1 flex flex-col h-full relative">
                {/* Header */}
                <div className="bg-blue-600 dark:bg-slate-800 px-6 py-3 flex items-center justify-between text-white shadow-md z-10 transition-colors duration-300">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBack}
                            className="p-1.5 hover:bg-white/20 rounded-full transition-colors"
                            title="Back to Dashboard"
                        >
                            <ArrowLeft size={18} />
                        </button>
                        <h1 className="text-lg font-bold tracking-wide">Add New Item</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <Home size={20} className="cursor-pointer hover:text-blue-100 transition-colors" onClick={onBack} />
                    </div>
                </div>

                {/* Scrollable Form */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar pb-32">

                    {/* Section: Classification */}
                    <div className="flex gap-6 items-stretch">
                        <div className="w-32 bg-blue-500 dark:bg-blue-600 text-white text-[10px] font-black p-3 text-center rounded-xl flex items-center justify-center leading-tight shadow-md shadow-blue-200 dark:shadow-none uppercase tracking-wider transition-colors duration-300">
                            Product Classification
                        </div>
                        <div className="flex-1 grid grid-cols-3 gap-6 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-blue-100 dark:border-slate-700 shadow-sm transition-colors duration-300">
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Item Group</label>
                                <select className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-slate-700 dark:text-white font-semibold outline-none transition-all">
                                    <option>CONSUMABLES</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Select Item Category</label>
                                <select className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-slate-700 dark:text-white font-semibold outline-none transition-all">
                                    <option>CONSUMABLES</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Select Code Type</label>
                                <select className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-slate-700 dark:text-white font-semibold outline-none transition-all">
                                    <option>High Value Items</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Section: Details */}
                    <div className="flex gap-6 items-stretch">
                        <div className="w-32 bg-blue-500 dark:bg-blue-600 text-white text-[10px] font-black p-3 text-center rounded-xl flex items-center justify-center leading-tight shadow-md shadow-blue-200 dark:shadow-none uppercase tracking-wider transition-colors duration-300">
                            Product Details
                        </div>
                        <div className="flex-1 grid grid-cols-12 gap-x-6 gap-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-blue-100 dark:border-slate-700 shadow-sm transition-colors duration-300">
                            <div className="col-span-4 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Enter Item Code</label>
                                <input type="text" defaultValue="TOOL91" className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 font-bold text-blue-900 dark:text-blue-100 bg-transparent outline-none transition-all" />
                            </div>
                            <div className="col-span-8 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Item Description</label>
                                <input type="text" defaultValue="A25 TELSTOCK DRILL COLLET DIA 4.30 MM" className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 font-bold text-blue-900 dark:text-blue-100 bg-transparent outline-none transition-all" />
                            </div>

                            <div className="col-span-4 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Sales UoM</label>
                                <select className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 dark:text-white outline-none">
                                    <option>Number</option>
                                </select>
                            </div>
                            <div className="col-span-4 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Purchasing UoM</label>
                                <select className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 dark:text-white outline-none">
                                    <option>Number</option>
                                </select>
                            </div>
                            <div className="col-span-4 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Inventory UoM</label>
                                <select className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 dark:text-white outline-none">
                                    <option>Number</option>
                                </select>
                            </div>

                            <div className="col-span-3 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Qty per Pack Unit</label>
                                <input type="number" defaultValue="12" className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-transparent dark:text-white outline-none" />
                            </div>
                            <div className="col-span-3 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Item per Purchase Unit</label>
                                <input type="number" defaultValue="12" className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-transparent dark:text-white outline-none" />
                            </div>
                            <div className="col-span-6 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">HSN No.</label>
                                <input type="text" defaultValue="1201" className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-transparent font-bold dark:text-white outline-none" />
                            </div>

                            <div className="col-span-3 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Sales Price</label>
                                <input type="text" defaultValue="1200" className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-transparent font-bold text-blue-600 dark:text-blue-400 outline-none" />
                            </div>
                            <div className="col-span-3 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">MRP Price</label>
                                <input type="text" defaultValue="1500" className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-transparent font-bold text-blue-600 dark:text-blue-400 outline-none" />
                            </div>
                            <div className="col-span-6 space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/40 dark:text-gray-400 tracking-widest">Currency</label>
                                <select className="w-full text-xs p-2 border border-gray-200 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 dark:text-white outline-none">
                                    <option>Rs</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Section: Product Specification */}
                    <div className="flex gap-6 items-stretch">
                        <div className="w-32 bg-blue-500 dark:bg-blue-600 text-white text-[10px] font-black p-3 text-center rounded-xl flex items-center justify-center leading-tight shadow-md shadow-blue-200 dark:shadow-none uppercase tracking-wider transition-colors duration-300">
                            Product Specification
                        </div>
                        <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl border border-blue-100 dark:border-slate-700 overflow-hidden shadow-sm transition-colors duration-300">
                            <table className="w-full text-[11px] text-left">
                                <thead className="bg-blue-700 dark:bg-slate-900 text-white uppercase font-black tracking-widest">
                                    <tr>
                                        <th className="px-4 py-3 border-r border-blue-600 dark:border-slate-700">Parameter</th>
                                        <th className="px-4 py-3 border-r border-blue-600 dark:border-slate-700">Value</th>
                                        <th className="px-4 py-3 border-r border-blue-600 dark:border-slate-700 text-center">Apply</th>
                                        <th className="px-4 py-3 border-r border-blue-600 dark:border-slate-700 text-center">FIX</th>
                                        <th className="px-4 py-3 text-center">Print</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-slate-700 font-medium">
                                    {[
                                        { p: 'Old Item Code', v: 'TOOL91' },
                                        { p: 'DIAMETER', v: '12MM' },
                                        { p: 'DRAWING NO', v: '201' },
                                        { p: 'MATERIAL GRADE', v: 'A' }
                                    ].map((row, i) => (
                                        <tr key={i} className="hover:bg-blue-50/50 dark:hover:bg-slate-700/50 transition-colors">
                                            <td className="px-4 py-2 border-r border-gray-100 dark:border-slate-700 text-blue-900/60 dark:text-gray-400 uppercase">{row.p}</td>
                                            <td className="px-4 py-2 border-r border-gray-100 dark:border-slate-700">
                                                <input type="text" defaultValue={row.v} className="w-full border-none focus:ring-0 text-xs p-0 bg-transparent font-bold text-blue-900 dark:text-blue-100" />
                                            </td>
                                            <td className="px-4 py-2 border-r border-gray-100 dark:border-slate-700 text-center cursor-pointer">
                                                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 dark:border-slate-600 text-blue-600 dark:bg-slate-700 focus:ring-blue-500" />
                                            </td>
                                            <td className="px-4 py-2 border-r border-gray-100 dark:border-slate-700 text-center cursor-pointer">
                                                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 dark:border-slate-600 text-blue-600 dark:bg-slate-700 focus:ring-blue-500" />
                                            </td>
                                            <td className="px-4 py-2 text-center font-black text-blue-300 italic dark:text-blue-400">{i + 1}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Section: Item Vs Charges */}
                    <div className="flex gap-6 items-stretch">
                        <div className="w-32 bg-blue-500 dark:bg-blue-600 text-white text-[10px] font-black p-3 text-center rounded-xl flex items-center justify-center leading-tight shadow-md shadow-blue-200 dark:shadow-none uppercase tracking-wider transition-colors duration-300">
                            Item Vs Charges
                        </div>
                        <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl border border-blue-100 dark:border-slate-700 overflow-hidden shadow-sm transition-colors duration-300">
                            <table className="w-full text-[11px] text-left">
                                <thead className="bg-blue-700 dark:bg-slate-900 text-white uppercase font-black tracking-widest">
                                    <tr>
                                        <th className="px-3 py-3 border-r border-blue-600 dark:border-slate-700">Tax Code</th>
                                        <th className="px-3 py-3 border-r border-blue-600 dark:border-slate-700">Tax Type</th>
                                        <th className="px-3 py-3 border-r border-blue-600 dark:border-slate-700">Default Value</th>
                                        <th className="px-3 py-3 border-r border-blue-600 dark:border-slate-700">Description</th>
                                        <th className="px-3 py-3 border-r border-blue-600 dark:border-slate-700">Tax On</th>
                                        <th className="px-3 py-3 border-r border-blue-600 dark:border-slate-700">Tax On Amount</th>
                                        <th className="px-3 py-3 border-r border-blue-600 dark:border-slate-700">+/-</th>
                                        <th className="px-3 py-3 text-center">Apply</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-slate-700 font-medium">
                                    {[
                                        { code: 'SGST', type: 'Percentage', val: '9', desc: 'State GST' },
                                        { code: 'CGST', type: 'Percentage', val: '9', desc: 'Central GST' },
                                        { code: 'IGST', type: 'Percentage', val: '18', desc: 'Interstate GST' }
                                    ].map((row, i) => (
                                        <tr key={i} className="hover:bg-blue-50/50 dark:hover:bg-slate-700/50 transition-colors">
                                            <td className="px-3 py-3 border-r border-gray-100 dark:border-slate-700 font-black text-blue-900 dark:text-blue-100 uppercase">{row.code}</td>
                                            <td className="px-3 py-3 border-r border-gray-100 dark:border-slate-700 text-gray-400">{row.type}</td>
                                            <td className="px-3 py-3 border-r border-gray-100 dark:border-slate-700">
                                                <input type="text" defaultValue={row.val} className="w-14 text-center border border-gray-200 dark:border-slate-600 rounded-lg p-1.5 focus:ring-1 focus:ring-blue-400 bg-transparent dark:text-white outline-none font-bold" />
                                            </td>
                                            <td className="px-3 py-3 border-r border-gray-100 dark:border-slate-700 text-blue-900/70 dark:text-gray-400">{row.desc}</td>
                                            <td className="px-3 py-3 border-r border-gray-100 dark:border-slate-700 italic dark:text-gray-500">Basic Amount</td>
                                            <td className="px-3 py-3 border-r border-gray-100 dark:border-slate-700 font-bold dark:text-gray-300">100</td>
                                            <td className="px-3 py-3 border-r border-gray-100 dark:border-slate-700 text-green-600 dark:text-green-400 font-bold">Plus</td>
                                            <td className="px-3 py-3 text-center">
                                                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 dark:border-slate-600 text-blue-600 dark:bg-slate-700 focus:ring-blue-500" />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Section: Additional Information */}
                    <div className="flex gap-6 items-stretch">
                        <div className="w-32 bg-blue-500 dark:bg-blue-600 text-white text-[10px] font-black p-3 text-center rounded-xl flex items-center justify-center leading-tight shadow-md shadow-blue-200 dark:shadow-none uppercase tracking-wider transition-colors duration-300">
                            Additional Information
                        </div>
                        <div className="flex-1 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-blue-100 dark:border-slate-700 shadow-sm grid grid-cols-3 gap-x-8 gap-y-4 transition-colors duration-300">
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/30 dark:text-gray-500 tracking-widest">Reorder Level</label>
                                <input type="text" defaultValue="2" className="w-full text-xs p-2 border border-gray-100 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-700 rounded-lg outline-none font-bold dark:text-white" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/30 dark:text-gray-500 tracking-widest">Re-order Qty</label>
                                <input type="text" defaultValue="2" className="w-full text-xs p-2 border border-gray-100 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-700 rounded-lg outline-none font-bold dark:text-white" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/30 dark:text-gray-500 tracking-widest">Lead Time (Days)</label>
                                <input type="text" defaultValue="5" className="w-full text-xs p-2 border border-gray-100 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-700 rounded-lg outline-none font-bold dark:text-white" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/30 dark:text-gray-500 tracking-widest">Min Inventory</label>
                                <input type="text" defaultValue="200" className="w-full text-xs p-2 border border-gray-100 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-700 rounded-lg outline-none font-bold text-red-500 dark:text-red-400" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/30 dark:text-gray-500 tracking-widest">Max Inventory</label>
                                <input type="text" defaultValue="500" className="w-full text-xs p-2 border border-gray-100 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-700 rounded-lg outline-none font-bold text-green-500 dark:text-green-400" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-blue-900/30 dark:text-gray-500 tracking-widest">BIN Code</label>
                                <input type="text" defaultValue="7809" className="w-full text-xs p-2 border border-gray-100 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-700 rounded-lg outline-none font-bold dark:text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Action Bar */}
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-t border-blue-100 dark:border-slate-700 px-8 py-4 flex items-center justify-end gap-4 absolute bottom-0 left-0 right-0 z-20 shadow-2xl transition-colors duration-300">
                    <button
                        onClick={onBack}
                        className="bg-white dark:bg-slate-700 border-2 border-red-500 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 px-8 py-2.5 rounded-xl font-black text-[11px] shadow-lg shadow-red-100 dark:shadow-none transition-all hover:scale-105 active:scale-95 tracking-widest"
                    >
                        DISCARD
                    </button>
                    <button className="bg-green-600 hover:bg-green-700 text-white px-10 py-2.5 rounded-xl font-black text-[11px] shadow-xl shadow-green-200 dark:shadow-none transition-all hover:scale-105 active:scale-95 flex items-center gap-2 tracking-widest">
                        <Save size={16} /> SAVE ITEM
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductMaster;

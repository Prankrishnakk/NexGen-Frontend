import React from 'react';
import { X } from 'lucide-react';

const ProductMaster = ({ onBack }) => {
    return (
        <div className="w-full h-full bg-white dark:bg-slate-900 flex flex-col pt-8 px-10 relative overflow-y-auto custom-scrollbar">
            {/* Header */}
            <div className="flex justify-between items-center pb-6 border-b border-gray-200 dark:border-slate-800">
                <h1 className="text-[28px] font-bold text-[#0A1137] dark:text-white tracking-tight">Add new product</h1>
                <button
                    onClick={onBack}
                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors dark:hover:bg-slate-800"
                >
                    <X size={24} />
                </button>
            </div>

            {/* Form Content */}
            <div className="flex flex-col lg:flex-row gap-16 mt-8">

                {/* Left Column */}
                <div className="flex-1 space-y-6">
                    {/* Product Type Radios */}
                    <div className="flex items-center gap-8 mb-4">
                        <label className="text-[14px] text-gray-500 font-medium w-24">Product type</label>
                        <div className="flex items-center gap-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="productType" className="w-4 h-4 text-[#0A1137] border-gray-300 focus:ring-[#0A1137]" />
                                <span className="text-[14px] text-gray-800 dark:text-gray-200">Services</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="productType" defaultChecked className="w-4 h-4 text-[#0A1137] border-gray-300 focus:ring-[#0A1137]" />
                                <span className="text-[14px] text-gray-800 dark:text-gray-200">Goods</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="productType" className="w-4 h-4 text-[#0A1137] border-gray-300 focus:ring-[#0A1137]" />
                                <span className="text-[14px] text-gray-800 dark:text-gray-200">Other</span>
                            </label>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[14px] text-gray-500 font-medium">Product name</label>
                        <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg px-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[14px] text-gray-500 font-medium">Type</label>
                        <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg px-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[14px] text-gray-500 font-medium">Item number</label>
                        <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg px-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[14px] text-gray-500 font-medium">Source</label>
                        <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg px-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[14px] text-gray-500 font-medium">Tax</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">%</span>
                            <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg pl-8 pr-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[14px] text-gray-500 font-medium">Description</label>
                        <textarea className="w-full h-24 bg-white border border-gray-200 rounded-lg p-4 text-sm outline-none focus:border-[#0A1137] transition-colors resize-none dark:bg-slate-800 dark:border-slate-700 dark:text-white"></textarea>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[14px] text-gray-500 font-medium">Amount</label>
                        <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg px-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                    </div>
                </div>

                {/* Right Column */}
                <div className="flex-1 flex flex-col pt-1">
                    {/* Sales Information */}
                    <div className="mb-10">
                        <h3 className="text-[18px] font-bold text-[#0A1137] mb-6 dark:text-white">Sales information</h3>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[14px] text-gray-500 font-medium">Selling price</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                                    <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg pl-8 pr-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[14px] text-gray-500 font-medium">Account</label>
                                <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg px-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[14px] text-gray-500 font-medium">Tax</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">%</span>
                                    <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg pl-8 pr-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Purchase Information */}
                    <div className="mb-10">
                        <h3 className="text-[18px] font-bold text-[#0A1137] mb-6 dark:text-white">Purchase information</h3>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[14px] text-gray-500 font-medium">Cost price</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                                    <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg pl-8 pr-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[14px] text-gray-500 font-medium">Account</label>
                                <input type="text" className="w-full h-11 bg-white border border-gray-200 rounded-lg px-4 text-sm outline-none focus:border-[#0A1137] transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-auto pt-8 pb-10 flex items-center justify-end gap-4">
                        <button className="px-8 py-3 bg-[#0A1137] text-white text-[14px] font-medium rounded-lg hover:bg-opacity-90 transition-colors">
                            List new product
                        </button>
                        <button
                            onClick={onBack}
                            className="px-8 py-3 bg-white text-gray-700 text-[14px] font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors dark:bg-slate-800 dark:text-gray-200 dark:border-slate-700 dark:hover:bg-slate-700"
                        >
                            Cancel action
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductMaster;

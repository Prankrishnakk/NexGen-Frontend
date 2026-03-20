import React from 'react';

const CompanyMaster = ({ onBack }) => {
    return (
        <div className="w-full h-full bg-white dark:bg-slate-900 flex flex-col pt-0 px-10 relative overflow-y-auto custom-scrollbar">
            {/* Form Content - Stacked Top and Bottom */}
            <div className="flex flex-col gap-8 mt-0 pb-6">

                {/* ----------------- TOP HALF: COMPANY MASTER ----------------- */}
                <div className="w-full space-y-6 border-b border-gray-200 dark:border-slate-800 pb-8">

                    <h2 className="text-[20px] font-bold text-[#0A1137] border-b border-gray-100 pb-3 dark:border-slate-800 dark:text-white">
                        Company Details
                    </h2>

                    {/* Section: General Info */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-6 mb-2">
                            <label className="text-[13px] text-gray-500 font-medium w-32">Status</label>
                            <div className="flex items-center gap-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="companyStatus" defaultChecked className="w-4 h-4 text-[#0A1137] border-gray-300 focus:ring-[#0A1137]" />
                                    <span className="text-[13px] text-gray-800 dark:text-gray-200">Active</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="companyStatus" className="w-4 h-4 text-[#0A1137] border-gray-300 focus:ring-[#0A1137]" />
                                    <span className="text-[13px] text-gray-800 dark:text-gray-200">Inactive</span>
                                </label>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[13px] text-gray-500 font-medium">Company Name</label>
                            <input type="text" defaultValue="ABC Trading LLC" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Operational Start</label>
                                <input type="date" defaultValue="2024-04-01" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Operational End</label>
                                <input type="date" defaultValue="2026-03-31" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Section: Financial Year */}
                    <div className="space-y-4 pt-2">
                        <h3 className="text-[15px] font-bold text-[#0A1137] dark:text-white">Financial Year</h3>
                        <div className="space-y-1">
                            <label className="text-[13px] text-gray-500 font-medium">Financial Year Name</label>
                            <input type="text" defaultValue="FY 2024-25" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">FY Start Date</label>
                                <input type="date" defaultValue="2024-04-01" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">FY End Date</label>
                                <input type="date" defaultValue="2025-03-31" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Section: Tax Information */}
                    <div className="space-y-4 pt-2">
                        <h3 className="text-[15px] font-bold text-[#0A1137] dark:text-white">Tax Information</h3>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-[2]">
                                <label className="text-[13px] text-gray-500 font-medium">Tax Name</label>
                                <input type="text" defaultValue="Sales Tax" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Percentage</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">%</span>
                                    <input type="text" defaultValue="8" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg pl-7 pr-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">GST number</label>
                                <input type="text" defaultValue="GST29ABCDE1234F1Z5" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">TRN number</label>
                                <input type="text" defaultValue="TRN100234567890003" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Company Action Buttons */}
                    <div className="pt-4 flex items-center justify-end gap-3">
                        <button className="px-5 py-2 bg-[#0A1137] text-white text-[13px] font-medium rounded-lg hover:bg-opacity-90 transition-colors">
                            Save Company
                        </button>
                        <button
                            onClick={onBack}
                            className="px-5 py-2 bg-white text-gray-700 text-[13px] font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors dark:bg-slate-800 dark:text-gray-200 dark:border-slate-700 dark:hover:bg-slate-700"
                        >
                            Cancel
                        </button>
                    </div>
                </div>

                {/* ----------------- BOTTOM HALF: BRANCH MASTER ----------------- */}
                <div className="w-full space-y-6 flex flex-col h-full">

                    <h2 className="text-[20px] font-bold text-[#0A1137] border-b border-gray-100 pb-3 dark:border-slate-800 dark:text-white">
                        Branch Creation
                    </h2>

                    <div className="space-y-4 flex-1">
                        <div className="flex items-center gap-6 mb-2">
                            <label className="text-[13px] text-gray-500 font-medium w-32">Status</label>
                            <div className="flex items-center gap-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="branchStatus" defaultChecked className="w-4 h-4 text-[#0A1137] border-gray-300 focus:ring-[#0A1137]" />
                                    <span className="text-[13px] text-gray-800 dark:text-gray-200">Active</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="branchStatus" className="w-4 h-4 text-[#0A1137] border-gray-300 focus:ring-[#0A1137]" />
                                    <span className="text-[13px] text-gray-800 dark:text-gray-200">Inactive</span>
                                </label>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[13px] text-gray-500 font-medium">Company</label>
                            <div className="relative">
                                <select className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg pl-3 pr-10 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white appearance-none cursor-pointer">
                                    <option value="">Select a company</option>
                                    <option value="1">ABC Trading LLC</option>
                                    <option value="2">XYZ Global Corp</option>
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><polyline points="6 9 12 15 18 9"></polyline></svg>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[13px] text-gray-500 font-medium">Branch Name</label>
                            <input type="text" placeholder="Main HQ Branch" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                        </div>

                        <div className="space-y-1">
                            <label className="text-[13px] text-gray-500 font-medium">Address Line 1</label>
                            <input type="text" placeholder="123 Corporate Blvd." className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                        </div>

                        <div className="space-y-1">
                            <label className="text-[13px] text-gray-500 font-medium">Address Line 2</label>
                            <input type="text" placeholder="Suite 400" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">City</label>
                                <input type="text" placeholder="New York" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Country</label>
                                <input type="text" placeholder="USA" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Phone</label>
                                <input type="text" placeholder="+1 555-1234" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Email</label>
                                <input type="email" placeholder="branch@abc.com" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Branch Action Buttons */}
                    <div className="pt-2 border-t border-gray-100 dark:border-slate-800 flex items-center justify-end gap-3 mt-auto">
                        <button className="px-5 py-2 bg-[#0A1137] text-white text-[13px] font-medium rounded-lg hover:bg-opacity-90 transition-colors">
                            Save Branch
                        </button>
                        <button
                            onClick={onBack}
                            className="px-5 py-2 bg-white text-gray-700 text-[13px] font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors dark:bg-slate-800 dark:text-gray-200 dark:border-slate-700 dark:hover:bg-slate-700"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompanyMaster;

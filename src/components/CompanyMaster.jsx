import React, { useState } from 'react';
import {
    Building2, Save, ArrowLeft, Search, Edit3, Trash2, XCircle, Printer,
    ChevronRight, ChevronLeft, MoreVertical, Globe, ShieldCheck,
    CreditCard, Settings, Image as ImageIcon, Briefcase, FileText,
    MapPin, Mail, Phone, Calendar, Hash, Landmark, Clock, Languages, CheckCircle2
} from 'lucide-react';

const CompanyMaster = ({ onBack }) => {
    const [activePrimaryTab, setActivePrimaryTab] = useState('General Info');
    const [selectedCompanyId, setSelectedCompanyId] = useState(null);

    // Demo Database
    const [companies, setCompanies] = useState([
        { id: 'NG001', name: 'NexGen Technologies Pvt Ltd', email: 'admin@nexgen.com', city: 'Mumbai', phone: '+91 22 2345 6789' },
        { id: 'SA002', name: 'Sheracc Solutions', email: 'contact@sheracc.com', city: 'Delhi', phone: '+91 11 9876 5432' }
    ]);

    const primaryTabs = [
        'General Info',
        'Contact & Address',
        'Tax & Statutory',
        'Financial Settings',
        'Bank Details',
        'Branding'
    ];

    return (
        <div className="flex w-full h-full bg-[#f0f0f0] dark:bg-slate-950 overflow-hidden text-gray-800 dark:text-gray-100 animate-in fade-in duration-300 font-sans">

            {/* Left Sidebar: Records List */}
            <div className="w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 flex flex-col shadow-xl z-20">
                <div className="p-3 border-b border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/50">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black uppercase text-blue-600 tracking-tighter">Existing Companies</span>
                        <div className="p-1 hover:bg-gray-200 dark:hover:bg-slate-700 rounded cursor-pointer"><Search size={12} /></div>
                    </div>
                    <div className="relative">
                        <input type="text" placeholder="Search records..." className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded px-2 py-1 text-[10px] outline-none" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto no-scrollbar">
                    {companies.map(comp => (
                        <div
                            key={comp.id}
                            onClick={() => setSelectedCompanyId(comp.id)}
                            className={`p-3 border-b border-gray-50 dark:border-slate-800/50 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors ${selectedCompanyId === comp.id ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-600' : ''}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-[10px] font-black text-gray-400 uppercase">{comp.id}</span>
                                <CheckCircle2 size={10} className="text-green-500" />
                            </div>
                            <h4 className="text-[11px] font-bold text-gray-700 dark:text-gray-200 leading-tight uppercase line-clamp-1">{comp.name}</h4>
                            <div className="flex items-center gap-1 mt-1 opacity-60">
                                <MapPin size={8} />
                                <span className="text-[9px] font-bold">{comp.city}</span>
                            </div>
                        </div>
                    ))}
                    <div className="p-4 text-center">
                        <button className="text-[10px] font-black text-blue-600 uppercase hover:underline">+ Add New Company</button>
                    </div>
                </div>
                <div className="p-2 bg-gray-50 dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 text-[9px] font-bold text-gray-500 flex justify-between">
                    <span>Records: {companies.length}</span>
                    <span className="text-green-600 underline">Refresh</span>
                </div>
            </div>

            {/* Main Container */}
            <div className="flex-1 flex flex-col h-full relative">

                {/* Top Header */}
                <div className="bg-blue-800 dark:bg-slate-900 px-4 py-1.5 flex items-center gap-4 text-white shadow-md z-30 transition-colors duration-300 border-b border-blue-700 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                        <ArrowLeft size={16} className="cursor-pointer hover:text-blue-200" onClick={onBack} />
                        <h1 className="text-xs font-black uppercase tracking-tighter">Company Details</h1>
                    </div>

                    <div className="flex-1 flex gap-2 items-center">
                        <div className="flex items-center gap-1">
                            <label className="text-[10px] font-bold opacity-70 uppercase tracking-tighter">ID</label>
                            <input
                                type="text"
                                value={selectedCompanyId || 'NEW'}
                                readOnly
                                className="bg-white/10 border border-white/20 rounded px-2 py-0.5 text-[11px] font-bold text-white w-20 outline-none"
                            />
                        </div>
                        <input
                            type="text"
                            placeholder="Enter Company Name..."
                            value={selectedCompanyId ? companies.find(c => c.id === selectedCompanyId)?.name : ''}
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

                {/* Tabs Area */}
                <div className="bg-gray-200 dark:bg-slate-900 border-b border-gray-300 dark:border-slate-800 z-20">
                    <div className="flex px-1 pt-1 gap-px overflow-x-auto no-scrollbar">
                        {primaryTabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActivePrimaryTab(tab)}
                                className={`px-4 py-1 text-[10px] font-bold rounded-t-sm transition-all whitespace-nowrap ${activePrimaryTab === tab
                                    ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 border-x border-t border-gray-300 dark:border-slate-700'
                                    : 'text-gray-500 hover:bg-gray-300 dark:hover:bg-slate-800/50'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex bg-white dark:bg-slate-800 overflow-hidden">
                    {/* Left Scrollable Form area */}
                    <div className="flex-1 p-4 overflow-y-auto no-scrollbar">
                        {activePrimaryTab === 'General Info' && (
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <SectionTitle title="Identity" icon={<Building2 size={14} />} />
                                    <InputField label="company_code" placeholder="NG00X" value={selectedCompanyId} />
                                    <InputField label="company_name" placeholder="Full legal name" />
                                    <InputField label="legal_name" placeholder="As per official documents" />
                                    <div className="grid grid-cols-2 gap-2">
                                        <SelectField label="business_type" options={['Private Limited', 'Public Limited', 'Partnership', 'Proprietorship', 'NGO', 'LLP']} />
                                        <SelectField label="industry_type" options={['Manufacturing', 'Services', 'Retail', 'Technology', 'Healthcare', 'Construction', 'Finance']} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <InputField label="incorporation_date" type="date" />
                                        <InputField label="Registration No." placeholder="Reg ID..." />
                                    </div>
                                    <div className="flex items-center gap-6 pt-2">
                                        <CheckboxField label="is_active" defaultChecked={true} />
                                        <CheckboxField label="Parent Company" defaultChecked={false} />
                                    </div>
                                    <div className="pt-2 border-t border-gray-100 dark:border-slate-700">
                                        <SectionTitle title="Primary Contact (Quick View)" icon={<Mail size={14} />} />
                                        <div className="grid grid-cols-2 gap-2">
                                            <InputField label="email" placeholder="admin@company.com" />
                                            <InputField label="phone" placeholder="+91 XXXXX XXXXX" />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <SectionTitle title="Branding & Resources" icon={<ImageIcon size={14} />} />
                                    <div className="bg-blue-50/50 dark:bg-blue-900/10 rounded-xl p-8 border border-dashed border-blue-200 dark:border-blue-900/30 flex flex-col items-center justify-center text-center">
                                        <div className="w-24 h-24 bg-white dark:bg-slate-700 rounded-2xl shadow-md border-2 border-dashed border-gray-200 dark:border-slate-600 flex items-center justify-center mb-4 cursor-pointer hover:border-blue-400 transition-all group">
                                            <ImageIcon size={32} className="text-gray-300 group-hover:text-blue-400" />
                                        </div>
                                        <p className="text-[11px] font-black uppercase text-blue-600 dark:text-blue-400">Company Logo Upload</p>
                                        <p className="text-[9px] text-gray-400 mt-1">Click to browse or drag & drop</p>
                                    </div>
                                    <InputField label="logo_path" placeholder="e.g. C:\ERP\Assets\branding\logo.png" />
                                    <div className="bg-gray-50 dark:bg-slate-900/50 p-3 rounded-lg border border-gray-100 dark:border-slate-800">
                                        <h4 className="text-[10px] font-black text-gray-400 uppercase mb-2">System Path Info</h4>
                                        <div className="text-[9px] font-mono text-gray-500">
                                            Storage: C:\Users\HP ELITEBOOK 845\.gemini\data\v1
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activePrimaryTab === 'Contact & Address' && (
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <SectionTitle title="Communication" icon={<Mail size={14} />} />
                                    <InputField label="email" placeholder="admin@company.com" />
                                    <InputField label="phone" placeholder="+91 XXXXX XXXXX" />
                                    <InputField label="website" placeholder="www.yourcompany.com" />
                                </div>
                                <div className="space-y-4">
                                    <SectionTitle title="Physical Location" icon={<MapPin size={14} />} />
                                    <InputField label="address_line1" placeholder="Building/Street 1" />
                                    <InputField label="address_line2" placeholder="Street 2 / Area" />
                                    <div className="grid grid-cols-2 gap-3">
                                        <InputField label="city" placeholder="City" />
                                        <InputField label="state" placeholder="State/Region" />
                                        <InputField label="country" placeholder="Country" />
                                        <InputField label="pincode" placeholder="Postal Code" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activePrimaryTab === 'Tax & Statutory' && (
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <SectionTitle title="Tax Identities" icon={<ShieldCheck size={14} />} />
                                    <InputField label="gstin" placeholder="GST Number" />
                                    <div className="grid grid-cols-2 gap-3">
                                        <CheckboxField label="gst_registered" defaultChecked={true} />
                                        <InputField label="gst_reg_date" type="date" />
                                    </div>
                                    <InputField label="pan" placeholder="Income Tax PAN" />
                                    <InputField label="tan" placeholder="Tax Deduction Account No." />
                                </div>
                                <div className="space-y-4">
                                    <SectionTitle title="Government Registration" icon={<FileText size={14} />} />
                                    <InputField label="cin" placeholder="Corporate Identity Number" />
                                    <InputField label="MSME Registration" placeholder="Udyam ID" />
                                    <InputField label="Importer Exporter Code" placeholder="IEC Number" />
                                </div>
                            </div>
                        )}

                        {activePrimaryTab === 'Financial Settings' && (
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <SectionTitle title="Fiscal Policy" icon={<Calendar size={14} />} />
                                    <div className="grid grid-cols-2 gap-3">
                                        <InputField label="financial_year_start" type="date" defaultValue="2024-04-01" />
                                        <InputField label="financial_year_end" type="date" defaultValue="2025-03-31" />
                                    </div>
                                    <SelectField label="base_currency" options={['INR (₹)', 'USD ($)', 'EUR (€)']} />
                                </div>
                                <div className="space-y-4">
                                    <SectionTitle title="System Accounts" icon={<Hash size={14} />} />
                                    <SelectField label="accounting_method" options={['Accrual Basis', 'Cash Basis']} />
                                    <SelectField label="decimal_precision" options={['2 Places', '3 Places', '4 Places']} />
                                </div>
                            </div>
                        )}

                        {activePrimaryTab === 'Bank Details' && (
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <SectionTitle title="Main Bank Account" icon={<Landmark size={14} />} />
                                    <InputField label="bank_name" placeholder="Bank Name" />
                                    <InputField label="branch_name" placeholder="Branch location/code" />
                                    <InputField label="account_no" placeholder="Bank account number" />
                                </div>
                                <div className="space-y-4">
                                    <SectionTitle title="Wire & Identification" icon={<CreditCard size={14} />} />
                                    <InputField label="ifsc_code" placeholder="IFS Code" />
                                    <InputField label="swift_code" placeholder="SWIFT/BIC Code" />
                                    <div className="pt-2">
                                        <CheckboxField label="is_default_bank" defaultChecked={true} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activePrimaryTab === 'Branding' && (
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <SectionTitle title="Reporting Texts" icon={<Briefcase size={14} />} />
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-[9px] font-bold text-gray-500 uppercase tracking-tight">invoice_header</label>
                                        <textarea className="w-full h-24 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded p-1.5 text-[11px] font-semibold outline-none focus:ring-1 focus:ring-blue-500" placeholder="Top of invoice text..."></textarea>
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-[9px] font-bold text-gray-500 uppercase tracking-tight">invoice_footer</label>
                                        <textarea className="w-full h-24 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded p-1.5 text-[11px] font-semibold outline-none focus:ring-1 focus:ring-blue-500" placeholder="Bottom of invoice details..."></textarea>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <SectionTitle title="Authorization" icon={<ShieldCheck size={14} />} />
                                    <InputField label="signatory_name" placeholder="Full name of authorized person" />
                                    <InputField label="signatory_designation" placeholder="e.g. CEO / Director" />
                                    <div className="bg-gray-100 dark:bg-slate-900 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-lg h-32 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-200 transition-all">
                                        <ImageIcon size={20} />
                                        <span className="text-[9px] font-black mt-2 uppercase">Signature Stamp Area</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Action Sidebar */}
                    <div className="w-10 bg-gray-100 dark:bg-slate-900 border-l border-gray-200 dark:border-slate-800 flex flex-col items-center py-4 gap-4 shadow-xl h-full z-10">
                        <ActionButton icon={<Search size={16} />} title="Search Records" color="text-blue-600" />
                        <ActionButton icon={<Edit3 size={16} />} title="Edit Mode" color="text-orange-500" />
                        <ActionButton icon={<Trash2 size={16} />} title="Delete Item" color="text-red-500" />
                        <ActionButton icon={<Save size={16} />} title="Save Record" color="text-green-600" />
                        <ActionButton icon={<XCircle size={16} />} title="Cancel" color="text-gray-400" />
                        <ActionButton icon={<Printer size={16} />} title="Print Preview" color="text-blue-400" />
                        <div className="mt-auto p-1 bg-gray-300 dark:bg-slate-800 rounded text-[10px] font-black text-gray-600 dark:text-gray-400">RC</div>
                    </div>
                </div>

                {/* Status Bar */}
                <div className="bg-blue-800 dark:bg-slate-950 px-4 py-1 flex items-center gap-6 text-[11px] font-bold text-white z-40 transition-colors duration-300 border-t border-blue-700 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                        <span className="uppercase opacity-70 text-[9px]">CID</span>
                        <select className="bg-white text-blue-800 rounded px-1 text-[10px] font-bold outline-none cursor-pointer"><option>DEMO</option><option>PROD</option></select>
                        <span className="text-yellow-400 font-black tracking-widest pl-2 uppercase">Entry Status</span>
                    </div>
                    <div className="flex-1"></div>
                    <div className="flex items-center gap-4 opacity-70 text-[10px] uppercase">
                        <span className="flex items-center gap-1"><Globe size={12} /> Cloud Sync</span>
                        <span className="flex items-center gap-1"><ShieldCheck size={12} /> SSL Encrypted</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Sub-components for cleaner structure
const SectionTitle = ({ title, icon }) => (
    <div className="flex items-center gap-2 border-b-2 border-gray-100 dark:border-slate-700 pb-1.5 mb-2">
        <span className="text-blue-600 dark:text-blue-400">{icon}</span>
        <h3 className="text-[10px] font-black uppercase text-gray-700 dark:text-gray-300 tracking-tighter">{title}</h3>
    </div>
);

const InputField = ({ label, placeholder, type = 'text', value }) => (
    <div className="flex flex-col gap-0.5">
        <label className="text-[9px] font-bold text-gray-500 dark:text-gray-400 uppercase leading-none tracking-tight">{label}</label>
        <input
            type={type}
            value={value}
            placeholder={placeholder}
            className="bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded p-1.5 text-[11px] font-bold outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-600 transition-all text-gray-800 dark:text-white"
        />
    </div>
);

const SelectField = ({ label, options }) => (
    <div className="flex flex-col gap-0.5">
        <label className="text-[9px] font-bold text-gray-500 dark:text-gray-400 uppercase leading-none tracking-tight">{label}</label>
        <select className="bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded p-1.5 text-[11px] font-bold outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-600 transition-all text-gray-800 dark:text-white cursor-pointer">
            {options.map(opt => <option key={opt}>{opt}</option>)}
        </select>
    </div>
);

const CheckboxField = ({ label, defaultChecked }) => (
    <label className="flex items-center gap-2 cursor-pointer group py-1">
        <input type="checkbox" defaultChecked={defaultChecked} className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
        <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase group-hover:text-blue-600 transition-colors tracking-tight">{label}</span>
    </label>
);

const ActionButton = ({ icon, title, color }) => (
    <button className={`p-1.5 rounded transition-all hover:bg-white dark:hover:bg-slate-800 hover:scale-110 shadow-sm ${color}`} title={title}>
        {icon}
    </button>
);

export default CompanyMaster;

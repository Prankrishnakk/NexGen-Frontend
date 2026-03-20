import React, { useState } from 'react';
import { X, Plus, Trash2, Check, XCircle, Edit2 } from 'lucide-react';

const EmployeeMaster = ({ onBack }) => {
    const [documents, setDocuments] = useState([
        { id: 1, type: 'ID Proof', name: 'Aadhar Card', number: '1234 5678 9012', date: '2024-01-15', status: 'Active', isEditing: false }
    ]);

    const addDocument = () => {
        setDocuments([...documents, { id: Date.now(), type: '', name: '', number: '', date: new Date().toISOString().split('T')[0], status: 'Active', isEditing: true }]);
    };

    const removeDocument = (id) => {
        setDocuments(documents.filter(doc => doc.id !== id));
    };

    const toggleEdit = (id) => {
        setDocuments(documents.map(doc => doc.id === id ? { ...doc, isEditing: !doc.isEditing } : doc));
    };

    const saveDocument = (id) => {
        setDocuments(documents.map(doc => doc.id === id ? { ...doc, isEditing: false } : doc));
        // Automatically add a new row after successfully saving (simulate "show next row")
        if (id === documents[documents.length - 1].id) {
            addDocument();
        }
    };

    const updateDoc = (id, field, value) => {
        setDocuments(documents.map(doc => doc.id === id ? { ...doc, [field]: value } : doc));
    };

    return (
        <div className="w-full h-full bg-white dark:bg-slate-900 flex flex-col pt-8 px-10 relative overflow-y-auto custom-scrollbar">

            <div className="flex justify-between items-center pb-6 border-b border-gray-200 dark:border-slate-800">
                <h1 className="text-[28px] font-bold text-[#0A1137] dark:text-white tracking-tight">Employee Master</h1>
                <button
                    onClick={onBack}
                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors dark:hover:bg-slate-800"
                >
                    <X size={24} />
                </button>
            </div>

            {/* Form Content */}
            <div className="flex flex-col gap-8 mt-4 pb-6">

                {/* 1. PERSONAL INFO & CONTACT */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-b border-gray-200 dark:border-slate-800 pb-8">

                    {/* Personal Information */}
                    <div className="space-y-4">
                        <h2 className="text-[18px] font-bold text-[#0A1137] border-b border-gray-100 pb-2 dark:border-slate-800 dark:text-white">
                            Personal Information
                        </h2>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Employee Code</label>
                                <input type="text" placeholder="EMP-001" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Date of Birth</label>
                                <input type="date" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">First Name</label>
                                <input type="text" placeholder="John" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Last Name</label>
                                <input type="text" placeholder="Doe" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-[1]">
                                <label className="text-[13px] text-gray-500 font-medium">Gender</label>
                                <select className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white appearance-none cursor-pointer">
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div className="space-y-1 flex-[1]">
                                <label className="text-[13px] text-gray-500 font-medium">Blood Group</label>
                                <select className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white appearance-none cursor-pointer">
                                    <option>O+</option><option>A+</option><option>B+</option><option>AB+</option><option>O-</option>
                                </select>
                            </div>
                            <div className="space-y-1 flex-[1]">
                                <label className="text-[13px] text-gray-500 font-medium">Nationality</label>
                                <input type="text" placeholder="Indian" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Contact & Address */}
                    <div className="space-y-4">
                        <h2 className="text-[18px] font-bold text-[#0A1137] border-b border-gray-100 pb-2 dark:border-slate-800 dark:text-white">
                            Contact Information
                        </h2>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Mobiles</label>
                                <input type="text" placeholder="+1 234 567" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Emails (Pers. / Off.)</label>
                                <input type="email" placeholder="john.doe@company.com" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white mb-2" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[13px] text-gray-500 font-medium">Address Line 1</label>
                            <input type="text" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">City</label>
                                <input type="text" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-[1]">
                                <label className="text-[13px] text-gray-500 font-medium">State / District</label>
                                <input type="text" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 w-24">
                                <label className="text-[13px] text-gray-500 font-medium">Pincode</label>
                                <input type="text" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. EMPLOYMENT & STATUTORY INFO */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-b border-gray-200 dark:border-slate-800 pb-8">

                    {/* Employment Details */}
                    <div className="space-y-4">
                        <h2 className="text-[18px] font-bold text-[#0A1137] border-b border-gray-100 pb-2 dark:border-slate-800 dark:text-white">
                            Employment Details
                        </h2>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Department</label>
                                <input type="text" placeholder="Engineering" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Designation</label>
                                <input type="text" placeholder="Senior Developer" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Employment Type</label>
                                <select className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white appearance-none cursor-pointer">
                                    <option>Full-time</option><option>Part-time</option><option>Contract</option>
                                </select>
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Branch</label>
                                <input type="text" placeholder="Main HQ Branch" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Joining Date</label>
                                <input type="date" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Notice Period (Days)</label>
                                <input type="number" defaultValue="30" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Bank & Statutory Info */}
                    <div className="space-y-4">
                        <h2 className="text-[18px] font-bold text-[#0A1137] border-b border-gray-100 pb-2 dark:border-slate-800 dark:text-white">
                            Bank & Statutory Info
                        </h2>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Bank Name</label>
                                <input type="text" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Account Number</label>
                                <input type="text" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 w-28">
                                <label className="text-[13px] text-gray-500 font-medium">IFSC Code</label>
                                <input type="text" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">PAN Number</label>
                                <input type="text" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Aadhar Number</label>
                                <input type="text" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Passport Number</label>
                                <input type="text" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                            <div className="space-y-1 flex-1">
                                <label className="text-[13px] text-gray-500 font-medium">Passport Expiry</label>
                                <input type="date" className="w-full h-10 bg-gray-50/50 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#0A1137] focus:bg-white transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. DOCUMENTS INFO (GRID) */}
                <div className="w-full space-y-4">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-slate-800">
                        <h2 className="text-[18px] font-bold text-[#0A1137] dark:text-white">
                            Employee Documents
                        </h2>
                        <button
                            onClick={addDocument}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0A1137] text-white text-[13px] font-medium rounded-md hover:bg-opacity-90 transition-colors shadow-sm"
                        >
                            <Plus size={16} /> Add Document Row
                        </button>
                    </div>

                    <div className="w-full overflow-x-auto border border-gray-200 dark:border-slate-800 rounded-lg bg-gray-50/30 dark:bg-slate-800/20">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 dark:bg-slate-800/60 border-b border-gray-200 dark:border-slate-800 text-[13px] text-gray-600 font-semibold tracking-wide">
                                    <th className="px-4 py-3 whitespace-nowrap">Document Type</th>
                                    <th className="px-4 py-3 whitespace-nowrap">Document Name</th>
                                    <th className="px-4 py-3 whitespace-nowrap">Document Number</th>
                                    <th className="px-4 py-3 whitespace-nowrap">Upload Date</th>
                                    <th className="px-4 py-3 whitespace-nowrap">File (URL)</th>
                                    <th className="px-4 py-3 whitespace-nowrap text-center">Status</th>
                                    <th className="px-4 py-3 whitespace-nowrap text-center min-w-[120px]">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {documents.map((doc, idx) => (
                                    <tr key={doc.id} className={`group ${idx !== documents.length - 1 ? 'border-b border-gray-100 dark:border-slate-800/60' : ''} hover:bg-white dark:hover:bg-slate-800 transition-colors`}>
                                        <td className="px-4 py-3 align-middle">
                                            {doc.isEditing ? (
                                                <select value={doc.type} onChange={(e) => updateDoc(doc.id, 'type', e.target.value)} className="w-full h-8 bg-white text-[13px] outline-none border border-gray-300 focus:border-[#0A1137] rounded px-2 dark:bg-slate-900 dark:border-slate-600 dark:text-white shadow-sm appearance-none cursor-pointer">
                                                    <option value="" disabled>Select</option>
                                                    <option value="ID Proof">ID Proof</option>
                                                    <option value="Address Proof">Address Proof</option>
                                                    <option value="Certificate">Certificate</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                            ) : (
                                                <span className="text-[13px] font-medium dark:text-gray-200">{doc.type || '-'}</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 align-middle">
                                            {doc.isEditing ? (
                                                <input type="text" value={doc.name} onChange={(e) => updateDoc(doc.id, 'name', e.target.value)} placeholder="Name" className="w-40 h-8 bg-white text-[13px] outline-none border border-gray-300 focus:border-[#0A1137] rounded px-3 dark:bg-slate-900 dark:border-slate-600 dark:text-white shadow-sm" />
                                            ) : (
                                                <span className="text-[13px] text-gray-700 dark:text-gray-300">{doc.name || '-'}</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 align-middle">
                                            {doc.isEditing ? (
                                                <input type="text" value={doc.number} onChange={(e) => updateDoc(doc.id, 'number', e.target.value)} placeholder="Number" className="w-40 h-8 bg-white text-[13px] outline-none border border-gray-300 focus:border-[#0A1137] rounded px-3 dark:bg-slate-900 dark:border-slate-600 dark:text-white shadow-sm" />
                                            ) : (
                                                <span className="text-[13px] text-gray-700 dark:text-gray-300">{doc.number || '-'}</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 align-middle">
                                            {doc.isEditing ? (
                                                <input type="date" value={doc.date} onChange={(e) => updateDoc(doc.id, 'date', e.target.value)} className="w-32 h-8 bg-white text-[13px] outline-none border border-gray-300 focus:border-[#0A1137] rounded px-3 dark:bg-slate-900 dark:border-slate-600 dark:text-white shadow-sm" />
                                            ) : (
                                                <span className="text-[13px] text-gray-700 dark:text-gray-300">{doc.date || '-'}</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 align-middle">
                                            {doc.isEditing ? (
                                                <input type="text" value={doc.url || ''} onChange={(e) => updateDoc(doc.id, 'url', e.target.value)} placeholder="/path/to/file.pdf" className="w-40 h-8 bg-white text-[13px] outline-none border border-gray-300 focus:border-[#0A1137] rounded px-3 text-blue-500 placeholder:text-gray-400 dark:bg-slate-900 dark:border-slate-600 shadow-sm" />
                                            ) : (
                                                <span className="text-[13px] text-blue-600 dark:text-blue-400 font-medium cursor-pointer hover:underline">{doc.url || 'Not Uploaded'}</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 align-middle text-center">
                                            {doc.isEditing ? (
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={doc.status === 'Active'}
                                                        onChange={(e) => updateDoc(doc.id, 'status', e.target.checked ? 'Active' : 'Inactive')}
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-[#0A1137]"></div>
                                                </label>
                                            ) : (
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${doc.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'}`}>
                                                    {doc.status}
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 align-middle text-center">
                                            {doc.isEditing ? (
                                                <div className="flex items-center justify-center gap-2">
                                                    <button onClick={() => saveDocument(doc.id)} className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors dark:hover:bg-green-900/30" title="Save">
                                                        <Check size={16} strokeWidth={2.5} />
                                                    </button>
                                                    <button onClick={() => { doc.name ? toggleEdit(doc.id) : removeDocument(doc.id) }} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors dark:hover:bg-slate-800" title="Cancel">
                                                        <X size={16} strokeWidth={2.5} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={() => toggleEdit(doc.id)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors dark:hover:bg-blue-900/30" title="Edit">
                                                        <Edit2 size={16} />
                                                    </button>
                                                    <button onClick={() => removeDocument(doc.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors dark:hover:bg-red-900/30 font-medium" title="Delete">
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {documents.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="px-4 py-8 text-center text-[13px] text-gray-500 dark:text-gray-400 bg-white dark:bg-slate-900">
                                            No documents uploaded yet. Click "Add Document Row" to begin.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Submit / Action Buttons */}
                <div className="pt-6 border-t border-gray-100 dark:border-slate-800 flex items-center justify-end gap-3 mt-4">
                    <button className="px-6 py-2.5 bg-[#0A1137] text-white text-[13px] font-medium rounded-lg hover:bg-opacity-90 transition-colors">
                        Save Employee Profile
                    </button>
                    <button
                        onClick={onBack}
                        className="px-6 py-2.5 bg-white text-gray-700 text-[13px] font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors dark:bg-slate-800 dark:text-gray-200 dark:border-slate-700 dark:hover:bg-slate-700"
                    >
                        Cancel
                    </button>
                </div>

            </div>
        </div>
    );
};

export default EmployeeMaster;

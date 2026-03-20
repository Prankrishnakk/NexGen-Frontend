import React, { useState } from 'react';
import { User, Lock, ArrowRight, ShieldCheck, Fingerprint, Sparkles } from 'lucide-react';

const Login = ({ onLogin }) => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin();
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden font-sans bg-[#f4f6f9] dark:bg-slate-950">
            {/* Aesthetic Dynamic Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute top-[20%] -right-[5%] w-[35%] h-[35%] bg-indigo-200/20 dark:bg-indigo-900/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
                <div className="absolute -bottom-[10%] left-[20%] w-[45%] h-[45%] bg-[#0A1137]/10 dark:bg-[#0A1137]/30 rounded-full blur-[130px] animate-pulse delay-1000"></div>
            </div>

            {/* Login Container */}
            <div className="relative z-10 w-full max-w-[900px] flex flex-col md:flex-row bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden mx-4 border border-gray-100 dark:border-slate-800">

                {/* Left Side: Branding/Visuals */}
                <div className="w-full md:w-5/12 p-10 flex flex-col justify-between relative overflow-hidden bg-[#0A1137]">
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-6 border border-white/10">
                            <ShieldCheck size={24} className="text-white" />
                        </div>
                        <h2 className="text-[28px] font-bold text-white leading-tight mb-2 tracking-tight">
                            NexGen-Erp <br /> Enterprise <br /> Solutions.
                        </h2>
                        <p className="text-blue-100/60 text-[11px] font-medium uppercase tracking-wider mt-2">Next-Generation ERP Platform</p>
                    </div>

                    <div className="relative z-10 space-y-4 mt-12">
                        <div className="flex items-center gap-3 text-white/90">
                            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/5">
                                <Sparkles size={16} />
                            </div>
                            <span className="text-[12px] font-medium tracking-wide">AI-Driven Insights</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/90">
                            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/5">
                                <Fingerprint size={16} />
                            </div>
                            <span className="text-[12px] font-medium tracking-wide">Biometric Security</span>
                        </div>
                    </div>

                    {/* Decorative glow */}
                    <div className="absolute -bottom-[20%] -right-[20%] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                </div>

                {/* Right Side: Form */}
                <div className="w-full md:w-7/12 p-12 flex flex-col justify-center bg-white dark:bg-slate-900">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="mb-4">
                            <h3 className="text-[22px] font-bold text-[#0A1137] dark:text-white mb-1 tracking-tight">Welcome back</h3>
                            <p className="text-[13px] text-gray-500 dark:text-gray-400">Please enter your credentials to access the system.</p>
                        </div>

                        {/* Username Field */}
                        <div className="space-y-1.5">
                            <label className="text-[13px] text-gray-500 dark:text-gray-400 font-medium block">Username</label>
                            <div className="relative group">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0A1137] dark:group-focus-within:text-white transition-colors">
                                    <User size={18} />
                                </span>
                                <input
                                    type="text"
                                    placeholder="Enter username"
                                    className="w-full h-[42px] bg-gray-50/50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700 rounded-lg pl-10 pr-3 text-[13px] text-gray-900 dark:text-white outline-none focus:border-[#0A1137] dark:focus:border-slate-500 focus:bg-white dark:focus:bg-slate-800 transition-colors"
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-1.5">
                            <label className="text-[13px] text-gray-500 dark:text-gray-400 font-medium block">Security Password</label>
                            <div className="relative group">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0A1137] dark:group-focus-within:text-white transition-colors">
                                    <Lock size={18} />
                                </span>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full h-[42px] bg-gray-50/50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700 rounded-lg pl-10 pr-3 text-[13px] text-gray-900 dark:text-white outline-none focus:border-[#0A1137] dark:focus:border-slate-500 focus:bg-white dark:focus:bg-slate-800 transition-colors"
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                className="w-full bg-[#0A1137] hover:bg-opacity-90 text-white font-medium text-[13px] h-[42px] rounded-lg transition-colors flex items-center justify-center gap-2 group"
                            >
                                Authenticate Access <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </form>

                    <div className="mt-10 flex justify-center">
                        <p className="text-[11px] font-medium text-gray-400 dark:text-gray-600 tracking-wider">
                            SYSTEM V4.0.2 • SECURE CONNECTION
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

import React, { useState } from 'react';
import { User, Lock, Building2, MapPin, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

const Login = ({ onLogin }) => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        company: '',
        branch: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // For demo purposes, we just call onLogin
        onLogin();
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden font-sans">
            {/* Dynamic Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] hover:scale-110"
                style={{ backgroundImage: `url('/erp_login_background.png')` }}
            >
                <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-[2px] dark:bg-slate-950/60"></div>
            </div>

            {/* Animated Particles/Shapes */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            {/* Login Card */}
            <div className="relative z-10 w-full max-w-md p-8 sm:p-10 mx-4">
                <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-white/20 dark:border-white/10 p-8 sm:p-10 transition-all duration-500 hover:shadow-blue-500/20">

                    {/* Header/Branding */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/40 mb-4 animate-bounce-slow">
                            <ShieldCheck size={32} className="text-white" />
                        </div>
                        <h1 className="text-2xl font-black text-blue-900 dark:text-blue-100 tracking-tight uppercase">NexGen ERP</h1>
                        <p className="text-blue-600/60 dark:text-blue-400/60 text-[10px] font-bold uppercase tracking-[0.2em]">Secure Enterprise Access</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Company Name */}
                        <div className="relative group">
                            <label className="text-[9px] font-black text-blue-900/40 dark:text-blue-100/40 uppercase tracking-widest ml-1 mb-1 block">Company Name</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500/50 group-focus-within:text-blue-600 transition-colors">
                                    <Building2 size={18} />
                                </span>
                                <input
                                    type="text"
                                    required
                                    placeholder="Enter company name..."
                                    className="w-full pl-12 pr-4 py-3 bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all font-semibold text-sm text-blue-900 dark:text-white"
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Branch Name */}
                        <div className="relative group">
                            <label className="text-[9px] font-black text-blue-900/40 dark:text-blue-100/40 uppercase tracking-widest ml-1 mb-1 block">Branch Office</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500/50 group-focus-within:text-blue-600 transition-colors">
                                    <MapPin size={18} />
                                </span>
                                <input
                                    type="text"
                                    required
                                    placeholder="Select branch..."
                                    className="w-full pl-12 pr-4 py-3 bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all font-semibold text-sm text-blue-900 dark:text-white"
                                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="h-px bg-gradient-to-r from-transparent via-blue-100 dark:via-slate-700 to-transparent my-4"></div>

                        {/* Username */}
                        <div className="relative group">
                            <label className="text-[9px] font-black text-blue-900/40 dark:text-blue-100/40 uppercase tracking-widest ml-1 mb-1 block">User Identification</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500/50 group-focus-within:text-blue-600 transition-colors">
                                    <User size={18} />
                                </span>
                                <input
                                    type="text"
                                    required
                                    placeholder="Username"
                                    className="w-full pl-12 pr-4 py-3 bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all font-semibold text-sm text-blue-900 dark:text-white"
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="relative group">
                            <label className="text-[9px] font-black text-blue-900/40 dark:text-blue-100/40 uppercase tracking-widest ml-1 mb-1 block">Security Password</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500/50 group-focus-within:text-blue-600 transition-colors">
                                    <Lock size={18} />
                                </span>
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-3 bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all font-semibold text-sm text-blue-900 dark:text-white"
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Action Bar */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-black uppercase text-xs tracking-[0.2em] shadow-lg shadow-blue-500/40 flex items-center justify-center gap-2 group transition-all hover:scale-[1.02] active:scale-95"
                            >
                                Authenticate and Enter <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </form>

                    {/* Footer Links */}
                    <div className="mt-8 flex items-center justify-between text-[10px] font-bold text-blue-900/40 dark:text-blue-100/40 uppercase tracking-wider">
                        <button type="button" className="hover:text-blue-600 transition-colors flex items-center gap-1">
                            <Globe size={12} /> Language
                        </button>
                        <button type="button" className="hover:text-blue-600 transition-colors">Forgot Credentials?</button>
                    </div>
                </div>

                {/* Bottom Credits */}
                <div className="mt-6 text-center">
                    <p className="text-[10px] font-bold text-white/50 uppercase tracking-[0.3em]">
                        &copy; 2026 NexGen Systems • Powered by AI
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;

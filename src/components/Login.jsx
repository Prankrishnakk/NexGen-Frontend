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
        <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden font-sans bg-blue-50">
            {/* Aesthetic Dynamic Background (Same as Dashboard) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-400/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute top-[20%] -right-[5%] w-[35%] h-[35%] bg-blue-400/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
                <div className="absolute -bottom-[10%] left-[20%] w-[45%] h-[45%] bg-blue-400/15 rounded-full blur-[130px] animate-pulse delay-1000"></div>


            </div>

            {/* Login Container */}
            <div className="relative z-10 w-full max-w-[1000px] flex flex-col md:flex-row backdrop-blur-xl bg-white/40 rounded-[3rem] border border-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden mx-4">

                {/* Left Side: Branding/Visuals */}
                <div className="w-full md:w-1/2 p-12 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-blue-700 to-blue-900 border-r border-white/20">
                    <div className="relative z-10">
                        <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
                            <ShieldCheck size={28} className="text-white" />
                        </div>
                        <h2 className="text-4xl font-black text-white leading-tight mb-4 uppercase tracking-tighter">
                            NexGen-Erp <br /> Enterprise <br /> <span className="text-blue-300">Solutions.</span>
                        </h2>
                        <p className="text-blue-100/60 text-[10px] font-black uppercase tracking-[0.3em]">Next-Generation ERP Platform</p>
                    </div>

                    <div className="relative z-10 space-y-6">
                        <div className="flex items-center gap-4 text-white/90">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10">
                                <Sparkles size={18} />
                            </div>
                            <span className="text-[11px] font-black uppercase tracking-widest">AI-Driven Insights</span>
                        </div>
                        <div className="flex items-center gap-4 text-white/90">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10">
                                <Fingerprint size={18} />
                            </div>
                            <span className="text-[11px] font-black uppercase tracking-widest">Biometric Security</span>
                        </div>
                    </div>

                    <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                </div>

                {/* Right Side: Form */}
                <div className="w-full md:w-1/2 p-12 flex flex-col justify-center bg-white/20">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Username Field */}
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-blue-950/40 uppercase tracking-[0.2em] ml-1">Username</label>
                            <div className="relative group">
                                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-900/30 group-focus-within:text-blue-600 transition-colors">
                                    <User size={20} />
                                </span>
                                <input
                                    type="text"
                                    placeholder="Enter username"
                                    className="w-full bg-white/50 border border-white rounded-[1.5rem] py-5 pl-14 pr-6 text-blue-950 font-bold text-sm outline-none focus:ring-4 focus:ring-blue-600/10 focus:bg-white transition-all placeholder:text-blue-900/20 shadow-sm"
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-blue-950/40 uppercase tracking-[0.2em] ml-1">Security Password</label>
                            <div className="relative group">
                                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-900/30 group-focus-within:text-blue-600 transition-colors">
                                    <Lock size={20} />
                                </span>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full bg-white/50 border border-white rounded-[1.5rem] py-5 pl-14 pr-6 text-blue-950 font-bold text-sm outline-none focus:ring-4 focus:ring-blue-600/10 focus:bg-white transition-all placeholder:text-blue-900/20 shadow-sm"
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black uppercase text-xs tracking-[0.2em] py-5 rounded-[1.5rem] shadow-[0_20px_40px_-10px_rgba(37,99,235,0.3)] transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 group border border-white/20"
                            >
                                Authenticate Access <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </form>

                    <div className="mt-12 flex justify-center">
                        <p className="text-[9px] font-black text-blue-950/20 uppercase tracking-[0.4em]">
                            System v4.0.2 • Secure Connection
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

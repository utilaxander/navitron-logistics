'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { Ship, Mail, Lock, User, ArrowRight, Github, Chrome } from 'lucide-react';

const LoginPage = () => {
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);
    const [error, setError] = useState('');
    const [isLoadingAuth, setIsLoadingAuth] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoadingAuth(true);

        const endpoint = isLogin ? 'login' : 'signup';

        try {
            const res = await fetch(`http://127.0.0.1:8000/api/auth/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    full_name: formData.name
                })
            });

            if (res.ok) {
                // In a real app we'd save a JWT here. For this demo, we'll redirect.
                router.push('/dashboard');
            } else {
                const data = await res.json();
                setError(data.detail || 'Authentication failed');
            }
        } catch (err) {
            setError('Could not connect to authentication server');
        } finally {
            setIsLoadingAuth(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-white">
            {/* Visual Side - Hidden on small mobile for better focus */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden items-center justify-center p-12">
                <Image
                    src="/images/service-hero.png"
                    alt="Auth Background"
                    fill
                    className="object-cover opacity-20 grayscale brightness-50"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-transparent to-slate-950/80" />

                <div className="relative z-10 max-w-lg text-center lg:text-left">
                    <Link href="/" className="inline-flex items-center gap-3 mb-12 group">
                        <div className="bg-orange-500 p-3 rounded-2xl group-hover:rotate-12 transition-transform shadow-2xl">
                            <Ship className="h-8 w-8 text-slate-950" />
                        </div>
                        <span className="text-3xl font-black text-white tracking-tighter uppercase italic">
                            Navitron<span className="text-orange-500">Logistics</span>
                        </span>
                    </Link>

                    <h2 className="text-5xl font-black text-white mb-8 uppercase italic tracking-tighter leading-none">
                        Control Your <span className="text-orange-500">Global</span> Fleet
                    </h2>
                    <p className="text-slate-300 text-xl font-medium leading-relaxed mb-10">
                        Join the world's most advanced logistics network. Real-time tracking, AI optimization, and ethical shipping at your fingertips.
                    </p>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                            <p className="text-orange-500 font-black text-3xl mb-1">50+</p>
                            <p className="text-white text-xs font-black uppercase tracking-widest">Nations Served</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                            <p className="text-orange-500 font-black text-3xl mb-1">24/7</p>
                            <p className="text-white text-xs font-black uppercase tracking-widest">Ops Support</p>
                        </div>
                    </div>
                </div>

                {/* Decorative Accents */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
            </div>

            {/* Form Side */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 lg:p-24 bg-white">
                <div className="w-full max-w-md">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex justify-center mb-10">
                        <Link href="/" className="flex items-center gap-2">
                            <Ship className="h-8 w-8 text-orange-500" />
                            <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">
                                Navitron<span className="text-orange-500">Logistics</span>
                            </span>
                        </Link>
                    </div>

                    <div className="mb-10 text-center lg:text-left">
                        <h1 className="text-4xl font-black text-slate-900 mb-3 uppercase italic tracking-tighter">
                            {isLogin ? 'Welcome Back' : 'Create Account'}
                        </h1>
                        <p className="text-slate-500 font-medium">
                            {isLogin
                                ? 'Enter your credentials to access your global dashboard.'
                                : 'Start your journey with the world\'s smartest logistics platform.'}
                        </p>
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-1 gap-4 mb-8">
                        <button
                            onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
                            className="flex items-center justify-center gap-3 w-full bg-white border-2 border-slate-100 py-4 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-200 transition-all shadow-sm group"
                        >
                            <div className="bg-slate-100 p-1.5 rounded-full group-hover:bg-white transition-colors">
                                <Chrome size={20} className="text-slate-700" />
                            </div>
                            Continue with Google
                        </button>
                    </div>

                    <div className="relative flex items-center mb-8">
                        <div className="flex-grow border-t border-slate-100"></div>
                        <span className="flex-shrink mx-4 text-xs font-black text-slate-400 uppercase tracking-widest">or via email</span>
                        <div className="flex-grow border-t border-slate-100"></div>
                    </div>

                    {/* Errors */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold animate-in fade-in slide-in-from-top-2">
                            <Lock size={18} /> {error}
                        </div>
                    )}

                    {/* Auth Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {!isLogin && (
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                                    <input
                                        required
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-slate-900 font-medium"
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                                <input
                                    required
                                    type="email"
                                    placeholder="ops@company.com"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-slate-900 font-medium"
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-2">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Password</label>
                                {isLogin && (
                                    <Link href="#" className="text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors">Forgot?</Link>
                                )}
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                                <input
                                    required
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-slate-900 font-medium"
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoadingAuth}
                            className={`w-full bg-slate-900 text-white rounded-2xl py-5 font-black text-lg uppercase tracking-widest hover:bg-orange-500 hover:text-slate-900 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 shadow-xl mt-4 ${isLoadingAuth ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {isLoadingAuth ? 'Validating...' : (isLogin ? 'Access Dashboard' : 'Create My Account')}
                            <ArrowRight size={20} />
                        </button>
                    </form>

                    {/* Toggle Auth Mode */}
                    <p className="mt-10 text-center text-slate-500 font-medium">
                        {isLogin ? "New to the network?" : "Already have an account?"}{' '}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-orange-500 font-black hover:text-orange-600 underline decoration-2 underline-offset-4 transition-colors"
                        >
                            {isLogin ? 'Sign Up for Free' : 'Login Now'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

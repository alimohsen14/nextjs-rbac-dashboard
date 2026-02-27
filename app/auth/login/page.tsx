'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    MdEmail,
    MdLock,
    MdVisibility,
    MdVisibilityOff,
    MdCheckBoxOutlineBlank,
    MdCheckBox,
} from 'react-icons/md';
import { HiArrowRight } from 'react-icons/hi';

export default function LoginPage() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);

    const validate = () => {
        let valid = true;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError('Please enter a valid email address.');
            valid = false;
        } else {
            setEmailError('');
        }
        if (password.length < 6) {
            setPasswordError('Password must be at least 6 characters.');
            valid = false;
        } else {
            setPasswordError('');
        }
        return valid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setApiError('');
        if (!validate()) return;

        setLoading(true);
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setApiError(data.message || 'Login failed. Please try again.');
                return;
            }

            // Persist user in localStorage
            localStorage.setItem('user', JSON.stringify(data.user));

            // Role-based redirect
            const role: string = data.user.role;
            if (role === 'ADMIN') router.push('/dashboard/admin');
            else if (role === 'HR') router.push('/dashboard/hr');
            else router.push('/dashboard/user');
        } catch {
            setApiError('Network error. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-4 py-12">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-slate-100 p-8 sm:p-10">

                {/* Brand */}
                <div className="mb-8 text-center">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-600 mb-4">
                        <MdLock className="text-white text-2xl" />
                    </span>
                    <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Welcome back</h1>
                    <p className="mt-1 text-sm text-slate-500">Sign in to your TaskFlow account</p>
                </div>

                {/* API-level error banner */}
                {apiError && (
                    <div className="mb-5 flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3">
                        <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        <p className="text-sm text-red-600">{apiError}</p>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} noValidate className="space-y-5">

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                            Email address
                        </label>
                        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200
              ${emailError
                                ? 'border-red-400 bg-red-50 ring-2 ring-red-100'
                                : 'border-slate-200 bg-slate-50 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:bg-white'
                            }`}>
                            <MdEmail className={`text-xl flex-shrink-0 ${emailError ? 'text-red-400' : 'text-slate-400'}`} />
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@company.com"
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                                className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
                            />
                        </div>
                        {emailError && <p className="mt-1 text-xs text-red-500">{emailError}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                                Password
                            </label>
                            <Link href="#" className="text-xs text-indigo-600 hover:text-indigo-800 font-medium transition-colors">
                                Forgot password?
                            </Link>
                        </div>
                        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200
              ${passwordError
                                ? 'border-red-400 bg-red-50 ring-2 ring-red-100'
                                : 'border-slate-200 bg-slate-50 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:bg-white'
                            }`}>
                            <MdLock className={`text-xl flex-shrink-0 ${passwordError ? 'text-red-400' : 'text-slate-400'}`} />
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
                                className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((v) => !v)}
                                className="text-slate-400 hover:text-slate-600 transition-colors"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <MdVisibilityOff className="text-xl" /> : <MdVisibility className="text-xl" />}
                            </button>
                        </div>
                        {passwordError && <p className="mt-1 text-xs text-red-500">{passwordError}</p>}
                    </div>

                    {/* Remember me */}
                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            role="checkbox"
                            aria-checked={rememberMe}
                            onClick={() => setRememberMe((v) => !v)}
                            className="text-xl text-indigo-600 transition-transform active:scale-95"
                        >
                            {rememberMe ? <MdCheckBox /> : <MdCheckBoxOutlineBlank className="text-slate-400" />}
                        </button>
                        <span className="text-sm text-slate-600 select-none">Remember me for 30 days</span>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-indigo-600 text-white font-semibold text-sm
              hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300
              disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 mt-2"
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                </svg>
                                Signing in…
                            </>
                        ) : (
                            <>Sign in <HiArrowRight className="text-base" /></>
                        )}
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 my-7">
                    <span className="flex-1 h-px bg-slate-100" />
                    <span className="text-xs text-slate-400 font-medium">OR</span>
                    <span className="flex-1 h-px bg-slate-100" />
                </div>

                <p className="text-center text-sm text-slate-500">
                    Don&apos;t have an account?{' '}
                    <Link href="/auth/signup" className="font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                        Create one free
                    </Link>
                </p>
            </div>
        </main>
    );
}

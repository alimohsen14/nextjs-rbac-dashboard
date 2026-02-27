'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    MdEmail,
    MdLock,
    MdPerson,
    MdVisibility,
    MdVisibilityOff,
} from 'react-icons/md';
import { HiArrowRight } from 'react-icons/hi';

export default function SignupPage() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

    const [nameError, setNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmError, setConfirmError] = useState('');
    const [apiError, setApiError] = useState('');
    const [loading, setLoading] = useState(false);

    const validate = () => {
        let valid = true;
        if (name.trim().length < 2) {
            setNameError('Full name must be at least 2 characters.'); valid = false;
        } else setNameError('');

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError('Please enter a valid email address.'); valid = false;
        } else setEmailError('');

        if (password.length < 8) {
            setPasswordError('Password must be at least 8 characters.'); valid = false;
        } else setPasswordError('');

        if (confirm !== password || confirm.length === 0) {
            setConfirmError('Passwords do not match.'); valid = false;
        } else setConfirmError('');

        return valid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setApiError('');
        if (!validate()) return;

        setLoading(true);
        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setApiError(data.message || 'Signup failed. Please try again.');
                return;
            }

            // New users are always 'USER' — redirect immediately to user dashboard
            localStorage.setItem('user', JSON.stringify(data.user));
            router.push('/dashboard/user');
        } catch {
            setApiError('Network error. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    const inputBase = (hasError: string) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 ${hasError
            ? 'border-red-400 bg-red-50 ring-2 ring-red-100'
            : 'border-slate-200 bg-slate-50 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:bg-white'
        }`;

    const iconClass = (hasError: string) =>
        `text-xl flex-shrink-0 ${hasError ? 'text-red-400' : 'text-slate-400'}`;

    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-4 py-12">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-slate-100 p-8 sm:p-10">

                {/* Brand */}
                <div className="mb-8 text-center">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-600 mb-4">
                        <MdPerson className="text-white text-2xl" />
                    </span>
                    <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Create your account</h1>
                    <p className="mt-1 text-sm text-slate-500">Start managing tasks smarter today</p>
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

                    {/* Full Name */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">Full name</label>
                        <div className={inputBase(nameError)}>
                            <MdPerson className={iconClass(nameError)} />
                            <input
                                id="name"
                                type="text"
                                autoComplete="name"
                                placeholder="Jane Doe"
                                value={name}
                                onChange={(e) => { setName(e.target.value); setNameError(''); }}
                                className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
                            />
                        </div>
                        {nameError && <p className="mt-1 text-xs text-red-500">{nameError}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
                        <div className={inputBase(emailError)}>
                            <MdEmail className={iconClass(emailError)} />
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
                        <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                        <div className={inputBase(passwordError)}>
                            <MdLock className={iconClass(passwordError)} />
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="new-password"
                                placeholder="Min. 8 characters"
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
                                className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
                            />
                            <button type="button" onClick={() => setShowPassword((v) => !v)}
                                className="text-slate-400 hover:text-slate-600 transition-colors"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}>
                                {showPassword ? <MdVisibilityOff className="text-xl" /> : <MdVisibility className="text-xl" />}
                            </button>
                        </div>
                        {passwordError && <p className="mt-1 text-xs text-red-500">{passwordError}</p>}
                    </div>

                    {/* Password strength bar */}
                    {password.length > 0 && (
                        <div className="flex gap-1.5 items-center -mt-1">
                            {[1, 2, 3, 4].map((seg) => (
                                <span key={seg} className={`h-1 flex-1 rounded-full transition-all duration-300 ${password.length >= seg * 3
                                        ? password.length < 6 ? 'bg-red-400' : password.length < 10 ? 'bg-amber-400' : 'bg-emerald-500'
                                        : 'bg-slate-200'
                                    }`} />
                            ))}
                            <span className="ml-1 text-xs text-slate-400 whitespace-nowrap">
                                {password.length < 6 ? 'Weak' : password.length < 10 ? 'Fair' : 'Strong'}
                            </span>
                        </div>
                    )}

                    {/* Confirm Password */}
                    <div>
                        <label htmlFor="confirm" className="block text-sm font-medium text-slate-700 mb-1.5">Confirm password</label>
                        <div className={inputBase(confirmError)}>
                            <MdLock className={iconClass(confirmError)} />
                            <input
                                id="confirm"
                                type={showConfirm ? 'text' : 'password'}
                                autoComplete="new-password"
                                placeholder="Re-enter your password"
                                value={confirm}
                                onChange={(e) => { setConfirm(e.target.value); setConfirmError(''); }}
                                className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
                            />
                            <button type="button" onClick={() => setShowConfirm((v) => !v)}
                                className="text-slate-400 hover:text-slate-600 transition-colors"
                                aria-label={showConfirm ? 'Hide password' : 'Show password'}>
                                {showConfirm ? <MdVisibilityOff className="text-xl" /> : <MdVisibility className="text-xl" />}
                            </button>
                        </div>
                        {confirmError && <p className="mt-1 text-xs text-red-500">{confirmError}</p>}
                    </div>

                    {/* Terms */}
                    <p className="text-xs text-slate-500 leading-relaxed">
                        By creating an account you agree to our{' '}
                        <Link href="#" className="text-indigo-600 hover:underline font-medium">Terms of Service</Link>
                        {' '}and{' '}
                        <Link href="#" className="text-indigo-600 hover:underline font-medium">Privacy Policy</Link>.
                    </p>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-indigo-600 text-white font-semibold text-sm
              hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300
              disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100"
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                </svg>
                                Creating account…
                            </>
                        ) : (
                            <>Create account <HiArrowRight className="text-base" /></>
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
                    Already have an account?{' '}
                    <Link href="/auth/login" className="font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                        Sign in
                    </Link>
                </p>
            </div>
        </main>
    );
}

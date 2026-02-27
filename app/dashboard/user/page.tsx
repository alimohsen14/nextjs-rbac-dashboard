'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    MdCheckCircle,
    MdRadioButtonUnchecked,
    MdPerson,
    MdLogout,
    MdTask,
    MdAccessTime,
} from 'react-icons/md';

interface User {
    id: string;
    name: string;
    email: string;
    role: 'USER' | 'ADMIN' | 'HR';
}

const mockTasks = [
    { id: 1, title: 'Review project requirements', done: true, due: 'Feb 25' },
    { id: 2, title: 'Prepare weekly status report', done: false, due: 'Mar 1' },
    { id: 3, title: 'Update team documentation', done: false, due: 'Mar 3' },
    { id: 4, title: 'Join sprint planning meeting', done: true, due: 'Feb 27' },
];

export default function UserDashboard() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem('user');
        if (!stored) { router.push('/auth/login'); return; }
        const parsed: User = JSON.parse(stored);
        if (parsed.role !== 'USER') {
            router.push(parsed.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/hr');
            return;
        }
        setUser(parsed);
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        router.push('/auth/login');
    };

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const done = mockTasks.filter((t) => t.done).length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
            {/* Top Nav */}
            <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-10">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                            <MdTask className="text-white text-lg" />
                        </span>
                        <span className="font-bold text-slate-800 text-lg tracking-tight">TaskFlow</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            USER
                        </span>
                        <button onClick={handleLogout}
                            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-red-500 transition-colors font-medium">
                            <MdLogout className="text-base" /> Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 py-10 space-y-8">

                {/* Welcome */}
                <section>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Welcome back, <span className="text-indigo-600">{user.name}</span> 👋
                    </h1>
                    <p className="mt-1 text-slate-500 text-sm">Here's your task overview for today.</p>
                </section>

                {/* Stats row */}
                <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                        { label: 'Total Tasks', value: mockTasks.length, color: 'bg-indigo-600', light: 'bg-indigo-50 text-indigo-700' },
                        { label: 'Completed', value: done, color: 'bg-emerald-500', light: 'bg-emerald-50 text-emerald-700' },
                        { label: 'Pending', value: mockTasks.length - done, color: 'bg-amber-500', light: 'bg-amber-50 text-amber-700' },
                    ].map((stat) => (
                        <div key={stat.label}
                            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
                            <span className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center text-white text-2xl font-bold`}>
                                {stat.value}
                            </span>
                            <div>
                                <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">{stat.label}</p>
                                <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-semibold ${stat.light}`}>
                                    Tasks
                                </span>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Task list + Profile side by side */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* My Tasks */}
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-base font-semibold text-slate-800">My Tasks</h2>
                            <span className="text-xs text-slate-400">{done}/{mockTasks.length} done</span>
                        </div>

                        <ul className="space-y-3">
                            {mockTasks.map((task) => (
                                <li key={task.id}
                                    className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${task.done ? 'bg-slate-50 border-slate-100' : 'bg-white border-slate-200 hover:border-indigo-200'
                                        }`}>
                                    {task.done
                                        ? <MdCheckCircle className="text-emerald-500 text-xl flex-shrink-0" />
                                        : <MdRadioButtonUnchecked className="text-slate-300 text-xl flex-shrink-0" />
                                    }
                                    <span className={`flex-1 text-sm ${task.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                                        {task.title}
                                    </span>
                                    <span className="flex items-center gap-1 text-xs text-slate-400">
                                        <MdAccessTime className="text-sm" /> {task.due}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Profile card */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col items-center text-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-indigo-200">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="font-semibold text-slate-800">{user.name}</p>
                            <p className="text-xs text-slate-400 mt-0.5">{user.email}</p>
                            <span className="inline-block mt-2 text-xs font-semibold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-100">
                                {user.role}
                            </span>
                        </div>
                        <div className="w-full border-t border-slate-100 pt-4 space-y-2 text-left">
                            {[
                                { label: 'Member since', value: 'Feb 2026' },
                                { label: 'Tasks assigned', value: mockTasks.length },
                                { label: 'Completion rate', value: `${Math.round((done / mockTasks.length) * 100)}%` },
                            ].map((r) => (
                                <div key={r.label} className="flex justify-between text-xs">
                                    <span className="text-slate-400">{r.label}</span>
                                    <span className="font-semibold text-slate-700">{r.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

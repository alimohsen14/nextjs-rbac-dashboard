'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    MdPeople,
    MdLogout,
    MdTask,
    MdWork,
    MdTrendingUp,
    MdCalendarToday,
    MdCheckCircle,
    MdSupervisorAccount,
} from 'react-icons/md';

interface User {
    id: string;
    name: string;
    email: string;
    role: 'USER' | 'ADMIN' | 'HR';
}

const mockEmployees = [
    { id: 1, name: 'Alice Johnson', dept: 'Engineering', status: 'Active', joined: 'Jan 2026' },
    { id: 2, name: 'Bob Smith', dept: 'Marketing', status: 'Active', joined: 'Feb 2026' },
    { id: 3, name: 'Carol White', dept: 'Design', status: 'Active', joined: 'Feb 2026' },
    { id: 4, name: 'David Lee', dept: 'Engineering', status: 'Onboarding', joined: 'Feb 2026' },
    { id: 5, name: 'Emma Davis', dept: 'HR', status: 'Active', joined: 'Dec 2025' },
];

const STATUS_COLORS: Record<string, string> = {
    Active: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    Onboarding: 'bg-amber-50 text-amber-700 border-amber-100',
};

const hiringStats = [
    { label: 'Open Positions', value: 4, icon: MdWork, color: 'bg-blue-500', shadow: 'shadow-blue-100' },
    { label: 'Applications', value: 27, icon: MdPeople, color: 'bg-indigo-500', shadow: 'shadow-indigo-100' },
    { label: 'Interviews Scheduled', value: 8, icon: MdCalendarToday, color: 'bg-purple-500', shadow: 'shadow-purple-100' },
    { label: 'Hires This Month', value: 3, icon: MdCheckCircle, color: 'bg-emerald-500', shadow: 'shadow-emerald-100' },
];

export default function HRDashboard() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem('user');
        if (!stored) { router.push('/auth/login'); return; }
        const parsed: User = JSON.parse(stored);
        if (parsed.role !== 'HR') {
            router.push(parsed.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/user');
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
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const deptCounts: Record<string, number> = {};
    mockEmployees.forEach((e) => { deptCounts[e.dept] = (deptCounts[e.dept] ?? 0) + 1; });

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
            {/* Top Nav */}
            <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                            <MdTask className="text-white text-lg" />
                        </span>
                        <span className="font-bold text-slate-800 text-lg tracking-tight">TaskFlow</span>
                        <span className="text-slate-300 text-xl font-light ml-1">|</span>
                        <span className="text-sm text-slate-500 font-medium">HR Portal</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100">
                            <MdSupervisorAccount className="text-sm" /> HR
                        </span>
                        <button onClick={handleLogout}
                            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-red-500 transition-colors font-medium">
                            <MdLogout className="text-base" /> Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">

                {/* Welcome */}
                <section>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Welcome, <span className="text-blue-600">{user.name}</span> 🤝
                    </h1>
                    <p className="mt-1 text-slate-500 text-sm">Manage your employees and track hiring activity.</p>
                </section>

                {/* Hiring stats */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {hiringStats.map(({ label, value, icon: Icon, color, shadow }) => (
                        <div key={label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
                            <span className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shadow-lg ${shadow} flex-shrink-0`}>
                                <Icon className="text-white text-xl" />
                            </span>
                            <div>
                                <p className="text-2xl font-bold text-slate-800">{value}</p>
                                <p className="text-xs text-slate-400 font-medium mt-0.5">{label}</p>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Employees table + Department breakdown */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Employees */}
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-base font-semibold text-slate-800">Employee Overview</h2>
                            <span className="text-xs text-slate-400">{mockEmployees.length} employees</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-slate-100">
                                        <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Name</th>
                                        <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Department</th>
                                        <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Joined</th>
                                        <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockEmployees.map((emp) => (
                                        <tr key={emp.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                                            <td className="py-3 pr-4">
                                                <div className="flex items-center gap-2.5">
                                                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-blue-700 font-bold text-xs flex-shrink-0">
                                                        {emp.name.charAt(0)}
                                                    </span>
                                                    <span className="font-medium text-slate-700">{emp.name}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 pr-4 text-slate-500">{emp.dept}</td>
                                            <td className="py-3 pr-4 text-slate-500">{emp.joined}</td>
                                            <td className="py-3">
                                                <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_COLORS[emp.status]}`}>
                                                    {emp.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Department breakdown */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
                        <h2 className="text-base font-semibold text-slate-800">Teams</h2>
                        {Object.entries(deptCounts).map(([dept, count]) => (
                            <div key={dept}>
                                <div className="flex justify-between items-center mb-1.5">
                                    <span className="text-sm font-medium text-slate-600">{dept}</span>
                                    <span className="text-sm font-bold text-slate-800">{count}</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-500 rounded-full transition-all duration-500"
                                        style={{ width: `${(count / mockEmployees.length) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                        <div className="pt-2 border-t border-slate-100">
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                                <MdTrendingUp className="text-emerald-500 text-base" />
                                3 new hires this month
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

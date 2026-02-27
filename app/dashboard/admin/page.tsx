'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    MdPeople,
    MdAdminPanelSettings,
    MdLogout,
    MdTask,
    MdSupervisorAccount,
    MdPersonAdd,
    MdTrendingUp,
} from 'react-icons/md';

interface User {
    id: string;
    name: string;
    email: string;
    role: 'USER' | 'ADMIN' | 'HR';
}

// Simulated snapshot of the in-memory users list for display purposes
const mockUsersList: User[] = [
    { id: '1', name: 'Admin User', email: 'admin@taskflow.com', role: 'ADMIN' },
    { id: '2', name: 'HR Manager', email: 'hr@taskflow.com', role: 'HR' },
    { id: '3', name: 'Alice Johnson', email: 'alice@taskflow.com', role: 'USER' },
    { id: '4', name: 'Bob Smith', email: 'bob@taskflow.com', role: 'USER' },
    { id: '5', name: 'Carol White', email: 'carol@taskflow.com', role: 'USER' },
];

const ROLE_COLORS: Record<string, string> = {
    ADMIN: 'bg-purple-50 text-purple-700 border-purple-100',
    HR: 'bg-blue-50 text-blue-700 border-blue-100',
    USER: 'bg-emerald-50 text-emerald-700 border-emerald-100',
};

export default function AdminDashboard() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem('user');
        if (!stored) { router.push('/auth/login'); return; }
        const parsed: User = JSON.parse(stored);
        if (parsed.role !== 'ADMIN') {
            router.push(parsed.role === 'HR' ? '/dashboard/hr' : '/dashboard/user');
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
                <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const adminCount = mockUsersList.filter((u) => u.role === 'ADMIN').length;
    const hrCount = mockUsersList.filter((u) => u.role === 'HR').length;
    const userCount = mockUsersList.filter((u) => u.role === 'USER').length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50">
            {/* Top Nav */}
            <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center">
                            <MdTask className="text-white text-lg" />
                        </span>
                        <span className="font-bold text-slate-800 text-lg tracking-tight">TaskFlow</span>
                        <span className="text-slate-300 text-xl font-light ml-1">|</span>
                        <span className="text-sm text-slate-500 font-medium">Admin Panel</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold bg-purple-50 text-purple-700 px-3 py-1 rounded-full border border-purple-100">
                            <MdAdminPanelSettings className="text-sm" /> ADMIN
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
                        Welcome, <span className="text-purple-600">{user.name}</span> 👑
                    </h1>
                    <p className="mt-1 text-slate-500 text-sm">Manage your team and platform users from here.</p>
                </section>

                {/* Stats */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: 'Total Users', value: mockUsersList.length, icon: MdPeople, color: 'bg-purple-600', ring: 'shadow-purple-100' },
                        { label: 'Admins', value: adminCount, icon: MdAdminPanelSettings, color: 'bg-indigo-500', ring: 'shadow-indigo-100' },
                        { label: 'HR Members', value: hrCount, icon: MdSupervisorAccount, color: 'bg-blue-500', ring: 'shadow-blue-100' },
                        { label: 'Regular Users', value: userCount, icon: MdPersonAdd, color: 'bg-emerald-500', ring: 'shadow-emerald-100' },
                    ].map(({ label, value, icon: Icon, color, ring }) => (
                        <div key={label} className={`bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4`}>
                            <span className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shadow-lg ${ring} flex-shrink-0`}>
                                <Icon className="text-white text-xl" />
                            </span>
                            <div>
                                <p className="text-2xl font-bold text-slate-800">{value}</p>
                                <p className="text-xs text-slate-400 font-medium mt-0.5">{label}</p>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Role breakdown + Users table */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Role breakdown */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
                        <h2 className="text-base font-semibold text-slate-800">Role Breakdown</h2>
                        {[
                            { role: 'ADMIN', count: adminCount, color: 'bg-purple-500' },
                            { role: 'HR', count: hrCount, color: 'bg-blue-500' },
                            { role: 'USER', count: userCount, color: 'bg-emerald-500' },
                        ].map(({ role, count, color }) => (
                            <div key={role}>
                                <div className="flex justify-between items-center mb-1.5">
                                    <span className="text-sm font-medium text-slate-600">{role}</span>
                                    <span className="text-sm font-bold text-slate-800">{count}</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full ${color} rounded-full transition-all duration-500`}
                                        style={{ width: `${(count / mockUsersList.length) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                        <div className="flex items-center gap-2 pt-2 text-xs text-slate-400">
                            <MdTrendingUp className="text-emerald-500 text-base" />
                            {userCount} regular users registered
                        </div>
                    </div>

                    {/* Users table */}
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        <h2 className="text-base font-semibold text-slate-800 mb-5">Users Management</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-slate-100">
                                        <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Name</th>
                                        <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Email</th>
                                        <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Role</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockUsersList.map((u) => (
                                        <tr key={u.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                                            <td className="py-3 pr-4">
                                                <div className="flex items-center gap-2.5">
                                                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-slate-600 font-bold text-xs flex-shrink-0">
                                                        {u.name.charAt(0)}
                                                    </span>
                                                    <span className="font-medium text-slate-700">{u.name}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 pr-4 text-slate-500">{u.email}</td>
                                            <td className="py-3">
                                                <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full border ${ROLE_COLORS[u.role]}`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

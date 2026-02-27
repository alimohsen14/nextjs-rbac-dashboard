import { NextRequest, NextResponse } from 'next/server';
import { users, User } from '@/app/lib/data';

export async function POST(req: NextRequest) {
    try {
        const { name, email, password } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json(
                { message: 'Name, email and password are required.' },
                { status: 400 }
            );
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { message: 'Invalid email format.' },
                { status: 400 }
            );
        }

        if (password.length < 8) {
            return NextResponse.json(
                { message: 'Password must be at least 8 characters.' },
                { status: 400 }
            );
        }

        const exists = users.find((u) => u.email === email);
        if (exists) {
            return NextResponse.json(
                { message: 'An account with this email already exists.' },
                { status: 409 }
            );
        }

        // Every new signup always gets role 'USER'
        const newUser: User = {
            id: String(Date.now()),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
            role: 'USER',
        };

        users.push(newUser);

        const { password: _pw, ...safeUser } = newUser;

        return NextResponse.json(
            { message: 'Account created successfully.', user: safeUser },
            { status: 201 }
        );
    } catch {
        return NextResponse.json(
            { message: 'Internal server error.' },
            { status: 500 }
        );
    }
}

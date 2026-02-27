import { NextRequest, NextResponse } from 'next/server';
import { users } from '@/app/lib/data';

export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { message: 'Email and password are required.' },
                { status: 400 }
            );
        }

        const user = users.find(
            (u) => u.email === email && u.password === password
        );

        if (!user) {
            return NextResponse.json(
                { message: 'Invalid email or password.' },
                { status: 401 }
            );
        }

        // Return user WITHOUT the password field
        const { password: _pw, ...safeUser } = user;

        return NextResponse.json(
            { message: 'Login successful.', user: safeUser },
            { status: 200 }
        );
    } catch {
        return NextResponse.json(
            { message: 'Internal server error.' },
            { status: 500 }
        );
    }
}

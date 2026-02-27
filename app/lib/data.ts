export type Role = 'ADMIN' | 'HR' | 'USER';

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role: Role;
}

// In-memory users store (simulates a database)
export const users: User[] = [
    {
        id: '1',
        name: 'Admin User',
        email: 'admin@taskflow.com',
        password: 'admin123',
        role: 'ADMIN',
    },
    {
        id: '2',
        name: 'HR Manager',
        email: 'hr@taskflow.com',
        password: 'hr123456',
        role: 'HR',
    },
];

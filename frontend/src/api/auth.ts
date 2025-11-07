import { useMutation } from '@tanstack/react-query'

type AuthPayload = {
    email: string,
    password: string
}

const url = 'http://localhost:5000/api';

export function useRegisterMutation() {
    return useMutation({
        mutationFn: async (data: AuthPayload) => {
            const res = await fetch(`${url}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })

            if (!res.ok) throw new Error('Registration failed');
            
            return res.json();
        },
    });
}

export function useLogindMutation() {
    return useMutation({
        mutationFn: async (data: AuthPayload) => {
            const res = await fetch(`${url}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })

            if (!res.ok) throw new Error('Login failed');

            return res.json();
        }
    });
}
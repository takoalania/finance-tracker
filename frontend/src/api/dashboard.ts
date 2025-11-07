import { useQuery } from '@tanstack/react-query';
import { API_BASE_URL } from '../config';
import { getAuthHeaders } from '../helpers/auth';

export function useBalanceQuery() {
    return useQuery({
        queryKey: ['balance'],
        queryFn: async () => {
            const res = await fetch(`${API_BASE_URL}/balances`, {
                headers: getAuthHeaders(),
            });

            if (!res.ok) throw new Error('Failed to fetch balances');

            return res.json();
        },
    });
};

export function useTopCategoriesQuery() {
    return useQuery({
        queryKey: ['top-categories'],
        queryFn: async () => {
            const res = await fetch(`${API_BASE_URL}/dashboard?page=1&limit=10`, {
                headers: getAuthHeaders(),
            });

            if (!res.ok) throw new Error('Failted to fetch top categories');

            const data = await res.json();

            return data.data;
        },
    });
};

export function useWeeklySummaryQuery() {
    return useQuery({
        queryKey: ['weekly-summary'],
        queryFn: async () => {
            const res = await fetch(`${API_BASE_URL}/weekly-summary`, {
                headers: getAuthHeaders(),
            });

            if (!res.ok) throw new Error('Failted to fetch weekly summary');

            const data = await res.json();

            return data.data;
        },
    });
};

export function useMonthlySummaryQuery() {
    return useQuery({
        queryKey: ['monthly-summary'],
        queryFn: async () => {
            const res = await fetch(`${API_BASE_URL}/monthly-summary`, {
                headers: getAuthHeaders(),
            });

            if (!res.ok) throw new Error('Failted to fetch monthly summary');

            const data = await res.json();

            return data.data;
        },
    });
};
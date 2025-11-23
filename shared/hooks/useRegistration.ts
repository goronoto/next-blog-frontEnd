/* eslint-disable  @typescript-eslint/no-explicit-any */
'use client';

import { useRouter } from 'next/navigation';
import React from 'react';
import { registerUser } from '../services/register';
import { UsersData } from '../types/index';

export const useRegistration = () => {
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [error, setError] = React.useState<string | null>(null);
    const [success, setSuccess] = React.useState<string | null>(null);
    const router = useRouter();

    const register = async (userData: UsersData) => {
        setIsLoading(true);
        setError(null);
        setSuccess(null);

        try {
            await registerUser(userData);
            setSuccess('Registration successful! Redirecting...');

            setTimeout(() => {
                router.push('/login');
            }, 2000);
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                error.message ||
                'Something went wrong';
            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    return { isLoading, error, success, register };
};

/* eslint-disable  @typescript-eslint/no-explicit-any */
'use client';

import { useRouter } from 'next/navigation';
import React from 'react';
import { loginData } from '../types';
import { loginUser } from '../services/login';
import { useAuth } from '../context/authContext';

export const useLogin = () => {
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [error, setError] = React.useState<string | null>(null);
    const [success, setSuccess] = React.useState<string | null>(null);
    const router = useRouter();
    const { login: authLogin } = useAuth();

    const login = async (userData: loginData) => {
        setIsLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const response = await loginUser(userData);

            console.log('Login Response:', response);

            const token = response.token;
            const user = response;

            authLogin(token, user);

            setSuccess('Login successful! Redirecting...');

            setTimeout(() => {
                router.push('/');
            });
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

    return { isLoading, error, success, login };
};

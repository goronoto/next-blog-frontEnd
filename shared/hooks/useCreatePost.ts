/* eslint-disable  @typescript-eslint/no-explicit-any */
'use client';

import { useRouter } from 'next/navigation';
import React from 'react';
import { postData } from '../types';
import { createPost } from '../services/createPost';

export const UseCreatePost = () => {
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [error, setError] = React.useState<string | null>(null);
    const [success, setSuccess] = React.useState<string | null>(null);
    const router = useRouter();

    const CreatePost = (postData: postData) => {
        setIsLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const response = createPost(postData);

            console.log('Login Response:', response);

            setSuccess('Create post successful! Redirecting...');

            setTimeout(() => {
                router.push('/');
            }, 1000);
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

    return { isLoading, error, success, CreatePost };
};

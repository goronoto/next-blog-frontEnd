'use client';

import { CreatePostForm } from '@/components/shared/createPostForm';
import { useAuth } from '@/shared/context/authContext';
import { UseCreatePost } from '@/shared/hooks/index';
import { postData } from '@/shared/types';
import { useRouter } from 'next/navigation';
import React from 'react';

const WritePostPage = () => {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const {
        isLoading: postIsLoading,
        error,
        success,
        CreatePost,
    } = UseCreatePost();

    React.useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading]);

    if (isLoading || !user) {
        return <div className="text-center mt-10">Loading...</div>;
    }

    const handleCreatePost = (data: postData) => {
        CreatePost(data);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="w-full max-w-md p-8 space-y-4">
                <h1 className="text-2xl font-semibold text-center">
                    Create Post
                </h1>

                <CreatePostForm
                    onSubmit={handleCreatePost}
                    isLoading={postIsLoading}
                ></CreatePostForm>

                {error && (
                    <p className="text-red-500 text-center mt-4">{error}</p>
                )}
                {success && (
                    <p className="text-green-500 text-center mt-4">{success}</p>
                )}
            </div>
        </div>
    );
};

export default WritePostPage;

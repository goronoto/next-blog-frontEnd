'use client';

import Link from 'next/link';
import React from 'react';
import { Button } from '../ui';
import { useAuth } from '@/shared/context/authContext';
import Image from 'next/image';

export const Header: React.FC = () => {
    const { user, logout } = useAuth();
    return (
        <div className="flex items-center justify-between p-4 border-b border-gray-300">
            <div className="flex items-center justify-between">
                <Link href={'/'}>
                    <h1 className="font-bold text-2xl mr-10">MyBloG</h1>
                </Link>
                <div className="flex items-center">
                    <Link href="/">
                        <Button className="bg-white text-gray-500 font-normal text-xl hover:bg-gray-300 hover:text-black rounded-3xl">
                            Posts
                        </Button>
                    </Link>
                </div>
            </div>
            {!user && (
                <div className="flex items-center gap-4">
                    <Link href={'/register'}>
                        <Button className="bg-white text-black border-2 text-xl hover:bg-gray-200">
                            Register
                        </Button>
                    </Link>
                    <Link href={'/login'}>
                        <Button className="text-xl hover:bg-gray-800">
                            Login
                        </Button>
                    </Link>
                    <div className="rounded-full bg-black block w-7 h-7"></div>
                </div>
            )}

            {user && (
                <div className="flex items-center gap-4">
                    <Button
                        onClick={logout}
                        className="bg-white text-black border-2 text-xl hover:bg-gray-200"
                    >
                        Logout
                    </Button>
                    <Link href="write">
                        <Button className="border-2 text-xl hover:bg-gray-700">
                            Create Post
                        </Button>
                    </Link>

                    <div className="w-10 h-10 rounded-full bg-gray-200 border overflow-hidden flex items-center justify-center">
                        {user.avatarUrl ? (
                            <Image
                                src={user.avatarUrl}
                                alt="Avatar"
                                className="w-full h-full object-cover"
                                width={10}
                                height={10}
                            />
                        ) : (
                            <span className="font-bold text-gray-600">
                                {user.name?.[0]?.toUpperCase() || 'U'}
                            </span>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

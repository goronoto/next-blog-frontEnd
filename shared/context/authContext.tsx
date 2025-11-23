'use client';

import React from 'react';
import instance from '../services/api';
import { authContextType, User } from '../types';

export const AuthContext = React.createContext<authContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = React.useState<User | null>(null);
    const [isLoading, setIsLoading] = React.useState<boolean>(true);

    const handleLogin = (token: string, userData: User) => {
        localStorage.setItem('authToken', token);
        setUser(userData);
        instance.defaults.headers.common['Authorization'] = 'Bearer ' + token;
    };

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        setUser(null);
        delete instance.defaults.headers.common['Authorization'];
    };

    React.useEffect(() => {
        const token = localStorage.getItem('authToken');

        if (!token) {
            setIsLoading(false);
            return;
        }

        instance.defaults.headers.common['Authorization'] = 'Bearer ' + token;

        const getCurrentUser = async () => {
            try {
                await instance.get('api/users/current').then((response) => {
                    setUser(response.data);
                });
            } catch (error) {
                console.log(error);
                handleLogout();
            } finally {
                setIsLoading(false);
            }
        };

        getCurrentUser();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user: user,
                login: handleLogin,
                logout: handleLogout,
                isLoading: isLoading,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = React.useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

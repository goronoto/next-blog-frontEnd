'use client';

import LoginForm from '@/components/shared/loginForm';
import { useLogin } from '@/shared/hooks/index';
import { LoginSchema } from '@/shared/schemas';

export const LoginPage = () => {
    const {
        isLoading,
        error: apiError,
        success,
        login: loginUser,
    } = useLogin();

    const handleLogin = (data: LoginSchema) => {
        loginUser(data);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="w-full max-w-md p-8 space-y-8">
                <h1 className="text-2xl font-semibold text-center">Login</h1>
                <LoginForm onSubmit={handleLogin} isLoading={isLoading} />

                {apiError && (
                    <p className="text-red-500 text-center mt-4">{apiError}</p>
                )}
                {success && (
                    <p className="text-green-500 text-center mt-4">{success}</p>
                )}
            </div>
        </div>
    );
};

export default LoginPage;

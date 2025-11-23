'use client';

import React from 'react';
import { useRegistration } from '@/shared/hooks/index';
import { RegistrationSchema } from '@/shared/schemas/index';
import { RegisterForm } from '@/components/shared/registerForm';

const RegisterPage: React.FC = () => {
    const {
        isLoading,
        error: apiError,
        success,
        register: registerUser,
    } = useRegistration();

    const handleRegistration = (data: RegistrationSchema) => {
        registerUser(data);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="w-full max-w-md p-8 space-y-4">
                <h1 className="text-2xl font-semibold text-center">
                    Create an Account
                </h1>

                <RegisterForm
                    onSubmit={handleRegistration}
                    isLoading={isLoading}
                />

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

export default RegisterPage;

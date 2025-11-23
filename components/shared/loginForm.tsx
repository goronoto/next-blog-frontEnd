'use client';

import { cn } from '@/lib/utils';
import { loginSchema, LoginSchema } from '@/shared/schemas/index';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Button, Input, Label } from '@/components/ui/index';
import { useForm } from 'react-hook-form';

interface RegistrationFormProps {
    className?: string;
    onSubmit: (data: LoginSchema) => void;
    isLoading: boolean;
}

const LoginForm: React.FC<RegistrationFormProps> = ({
    className,
    onSubmit,
    isLoading,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
    });

    return (
        <form
            className={cn(
                'border-2 p-4 flex flex-col gap-4 max-w-[500px] m-auto',
                className
            )}
            onSubmit={handleSubmit(onSubmit)}
        >
            <h1>Login</h1>
            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                    id="email"
                    {...register('email')}
                    disabled={isLoading}
                    type="email"
                    placeholder="Email"
                ></Input>
                {errors.email && (
                    <p className="text-red-500 text-sm">
                        {errors.email.message}
                    </p>
                )}
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                    id="password"
                    {...register('password')}
                    disabled={isLoading}
                    type="password"
                    placeholder="Password"
                ></Input>
                {errors.password && (
                    <p className="text-red-500 text-sm">
                        {errors.password.message}
                    </p>
                )}
            </div>

            <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
            </Button>
        </form>
    );
};

export default LoginForm;

import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Button, Input, Label } from '@/components/ui/index';
import { useForm } from 'react-hook-form';
import { registerSchema, RegistrationSchema } from '@/shared/schemas/index';
import { cn } from '@/lib/utils';

interface RegistrationFormProps {
    onSubmit: (data: RegistrationSchema) => void;
    isLoading: boolean;
    className?: string;
}

export const RegisterForm: React.FC<RegistrationFormProps> = ({
    className,
    onSubmit,
    isLoading,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegistrationSchema>({
        resolver: zodResolver(registerSchema),
    });

    return (
        <form
            className={cn(
                'border-2 p-4 flex flex-col gap-4 max-w-[500px] m-auto',
                className
            )}
            onSubmit={handleSubmit(onSubmit)}
        >
            <h1>Register Form</h1>
            <div className="grid w-full items-center gap-1.5">
                <label htmlFor="email">Email</label>
                <Input
                    id="email"
                    disabled={isLoading}
                    {...register('email')}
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
                    disabled={isLoading}
                    {...register('password')}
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
                {isLoading ? 'Registering...' : 'Register'}
            </Button>
        </form>
    );
};

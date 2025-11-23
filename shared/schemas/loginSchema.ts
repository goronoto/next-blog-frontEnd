import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().min(5, 'Email must be at lest 6 characters long'),
    password: z.string().min(6, 'Password must be at lest 6 characters long'),
});

export type LoginSchema = z.infer<typeof loginSchema>;

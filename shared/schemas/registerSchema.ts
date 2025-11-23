import {z} from 'zod'

export const registerSchema = z.object({
    email: z.string().min(5,'Email must be at lest 6 characters long'),
    password: z.string().min(6,'Password must be at lest 6 characters long')
})

export type RegistrationSchema = z.infer<typeof registerSchema>
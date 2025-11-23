import { cn } from '@/lib/utils';
import { createPostSchema, CreatePostSchema } from '@/shared/schemas/index';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Input, Label, Textarea } from '@/components/ui/index';

interface Props {
    className?: string;
    onSubmit: (data: CreatePostSchema) => void;
    isLoading: boolean;
}

export const CreatePostForm: React.FC<Props> = ({
    className,
    onSubmit,
    isLoading,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreatePostSchema>({ resolver: zodResolver(createPostSchema) });

    return (
        <form
            className={cn(
                'border-2 p-4 flex flex-col gap-4 max-w-[500px] m-auto',
                className
            )}
            onSubmit={handleSubmit(onSubmit)}
        >
            <h1>Create Post</h1>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="title">Title</Label>
                <Input
                    id="title"
                    {...register('title')}
                    disabled={isLoading}
                    type="text"
                    placeholder="Title"
                ></Input>
                {errors.title && (
                    <p className="text-red-500 text-sm">
                        {errors.title.message}
                    </p>
                )}
            </div>

            <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="content">Content</Label>
                <Textarea
                    id="content"
                    {...register('content')}
                    disabled={isLoading}
                    placeholder="Content"
                ></Textarea>
                {errors.content && (
                    <p className="text-red-500 text-sm">
                        {errors.content.message}
                    </p>
                )}
            </div>

            <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Creating...' : 'Create Post'}
            </Button>
        </form>
    );
};

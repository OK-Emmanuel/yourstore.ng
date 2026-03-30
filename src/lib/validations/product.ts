import { z } from 'zod';

export const productSchema = z.object({
    name: z.string().min(2, 'Product name must be at least 2 characters'),
    description: z.string().optional(),
    price: z.number().positive('Price must be greater than 0'),
    stock: z.number().int().nonnegative('Stock must be 0 or greater'),
    categoryId: z.string().optional(),
    images: z.array(z.string()).default([]),
    isActive: z.boolean().default(true),
});

export const updateProductSchema = productSchema.partial();

export type ProductInput = z.infer<typeof productSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;

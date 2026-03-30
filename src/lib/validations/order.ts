import { z } from 'zod';

export const orderSchema = z.object({
    customerId: z.string().optional(),
    customerName: z.string().min(2, 'Name must be at least 2 characters'),
    customerEmail: z.string().email().optional().or(z.literal('')),
    customerPhone: z.string().min(10, 'Phone number must be at least 10 characters'),
    customerAddress: z.string().optional(),
    items: z.array(z.object({
        productId: z.string(),
        quantity: z.number().int().positive('Quantity must be at least 1'),
        price: z.number().positive(),
    })).min(1, 'Order must have at least one item'),
    discountCode: z.string().optional(),
    customerNotes: z.string().optional(),
});

export const updateOrderStatusSchema = z.object({
    status: z.enum(['PENDING', 'PAID', 'SHIPPED', 'COMPLETED', 'CANCELLED']),
    vendorNotes: z.string().optional(),
});

export type OrderInput = z.infer<typeof orderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;

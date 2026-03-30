import { z } from 'zod';

export const storeSchema = z.object({
    name: z.string().min(2, 'Store name must be at least 2 characters'),
    description: z.string().optional(),
    logo: z.string().optional(),
    phone: z.string().min(10).optional(),
    email: z.string().email().optional().or(z.literal('')),
    bankName: z.string().optional(),
    accountNumber: z.string().optional(),
    accountName: z.string().optional(),
    customDomain: z.string().optional(),
});

export const updateStoreSchema = storeSchema.partial();

export type StoreInput = z.infer<typeof storeSchema>;
export type UpdateStoreInput = z.infer<typeof updateStoreSchema>;

import {z} from 'zod';
import { is } from 'zod/locales';
import { formatNumberWithDecimal } from './utils';
const currency =z
    .string()
    .refine(
        (value) => /^\d+(\.\d{2})?$/.test(formatNumberWithDecimal(Number(value))),'Price must have exactly 2 decimal places');
 
// Schema for inserting products
export const insertProductSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    slug: z.string().min(3, "Slug must be at least 3 characters"),
    category: z.string().min(10, "Category must be at least 10 characters"),
    brand: z.string().min(0, "Brand must be a positive number"),
    description: z.string().min(0, "Description must be a positive number"),
    stock: z.coerce.number(),
    images: z.array(z.string()).min(1, "At least one image is required"),
    isFeatured: z.boolean().optional(),
    banner: z.string().nullable(),
    price: currency,
});
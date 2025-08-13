import { z } from "zod";
import { checkNameExists } from "./product.service";

export const ProductSchema = z.object({
    id: z.number(),
    name: z.string(),
    price: z.number().positive()
});

export type Product = z.infer<typeof ProductSchema>;

export const getProductFormSchema = (productIdToExclude?: number) =>
    z.object({
        name: z
         .string()
         .min(3, "Name must be at least 3 characters")
         .refine(
            async (name) => {
                const isTaken = await checkNameExists(name, productIdToExclude);
                return !isTaken;
            },
            {message: 'This Product name is already taken'}
         ),
         price: z
            .number()
            .positive('Price must be greater than zero')
            .max(10000000, 'Price must be less than $10.000.000')
    });
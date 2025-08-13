import axios from "axios";
import { ProductSchema } from "./product.model";
import type { Product } from "./product.model";
import { z } from "zod";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL
});

// Define DTO using ZOD schemas
export const CreateProductDto = ProductSchema.omit({ id: true });
export type CreateProductDto = z.infer<typeof CreateProductDto>;

export const UpdateProductDto = ProductSchema.omit({ id: true});
export type UpdateProductDto = z.infer<typeof UpdateProductDto>;

// API functions
export const getProducts = async (): Promise<Product[]> => {
    const { data } = await api.get('/products');
    return data;
}

export const createProduct = async (product: CreateProductDto): Promise<Product> => {
    const { data } = await api.post('/products', product);
    return data;
}

export const updateProduct = async ({id, product}: {id: number, product: UpdateProductDto}): Promise<Product> => {
    const { data } = await api.put(`/products/${id}`, product);
    return data;
}

export const deleteProduct = async (id: number): Promise<void> =>
{
    await api.delete(`/products/${id}`);
}

export const checkNameExists = async (name: string, excludeId?: number): Promise<boolean> => {
    const { data  } = await api.get('/products/check-name', {
        params: { name, excludeId}
    });
    return data.exists;
}


import { z } from "zod";
import { getProductFormSchema, type Product } from "../product.model";
import type { CreateProductDto } from "../product.service";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

type FormValues = z.infer<ReturnType<typeof getProductFormSchema>>;

type ProductFormProps = {
    productToEdit?: Product | null;
    onSubmit: (data: CreateProductDto) => void;
    onClose: () => void;
    isSubmitting: boolean;
}

export default function ProductForm({ productToEdit, onSubmit, onClose, isSubmitting}: ProductFormProps) {
    const isEditMode = !!productToEdit;
    const productFormSchema = getProductFormSchema(productToEdit?.id);

    const {
        register,
        handleSubmit,
        formState: {errors, isValid, isDirty },
    } = useForm<FormValues>({
        resolver: zodResolver(productFormSchema),
        mode: 'onBlur',
        defaultValues: {
            name: productToEdit?.name || '',
            price: productToEdit?.price || undefined,
        },
    });

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-lg p-6 w-full max-w-md space-y-4"
          >
            <h2 className="text-2xl font-bold">{isEditMode ? 'Edit Product' : 'Add New Product'}</h2>
            
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input {...register('name')} id="name" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>
    
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price</label>
              <input {...register('price', { valueAsNumber: true })} id="price" type="number" step="0.01" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
              {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>}
            </div>
            
            <div className="flex justify-end space-x-3">
              <button type="button" onClick={onClose} className="bg-gray-200 px-4 py-2 rounded-md">Cancel</button>
              <button type="submit" disabled={!isDirty || !isValid || isSubmitting} className="bg-blue-600 text-white px-4 py-2 rounded-md disabled:bg-blue-300">
                {isSubmitting ? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      );    
}
import { useState } from "react";
import type { Product } from "../product.model";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createProduct, CreateProductDto, deleteProduct, getProducts, updateProduct } from "../product.service";
import toast from "react-hot-toast";
import ProductForm from "./ProductForm";
import { useProducts } from "../useProducts";

export default function ProductList() {
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const queryClient = useQueryClient();
  
    // Correctly call the custom hook at the top level of the component
    const { products, isLoading, isError } = useProducts();

    // Mutations
    const invalidateAndClose = {
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['products']});
            setIsFormOpen(false);
            setEditingProduct(null);
        }
    }

    const createMutation = useMutation({
        mutationFn: createProduct,
        ...invalidateAndClose,
        onSuccess: () => {
            invalidateAndClose.onSuccess();
            toast.success('Product created succesfully!');
        }
    });

    const updateMutation = useMutation({
        mutationFn: updateProduct,
        ...invalidateAndClose,
        onSuccess: () => {
          invalidateAndClose.onSuccess();
          toast.success('Product updated successfully!');
        },
      });
      
      const deleteMutation = useMutation({
        mutationFn: deleteProduct,
        ...invalidateAndClose,
        onSuccess: () => {
          invalidateAndClose.onSuccess();
          toast.success('Product deleted successfully!');
        },
      });
      
      // Event Handlers
      const handleFormSubmit = (data: CreateProductDto) => {
        if (editingProduct) {
            updateMutation.mutate({id: editingProduct.id, product: data})
        } else {
            createMutation.mutate(data);
        }
      };

      const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this produce?')) {
            deleteMutation.mutate(id);
        }
      };

      if (isLoading) return <div className="p-4">Loading...</div>
      if (isError) return <div className="p-4 text-red-600">Failed to load products.</div>;

      return (
        <div className="container mx-auto p-4">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold">Products</h1>
            <button onClick={() => setIsFormOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-md">
              Add Product
            </button>
          </div>
    
          {isFormOpen && (
            <ProductForm
              productToEdit={editingProduct}
              onSubmit={handleFormSubmit}
              onClose={() => {
                setIsFormOpen(false);
                setEditingProduct(null);
              }}
              isSubmitting={createMutation.isPending || updateMutation.isPending}
            />
          )}
    
          <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products?.map((product) => (
                  <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap">{product.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">${product.price.toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                      <button onClick={() => { setEditingProduct(product); setIsFormOpen(true); }} className="text-indigo-600 hover:text-indigo-900">Edit</button>
                      <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-900">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
}
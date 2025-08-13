import { useQuery } from "@tanstack/react-query";
import { getProducts } from "./product.service";

export const useProducts = () => {
  const { data: products, isLoading, isError } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  return { products, isLoading, isError };
};
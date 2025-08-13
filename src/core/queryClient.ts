import { QueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const queryClient = new QueryClient({
    defaultOptions: {
        mutations:  {
            onError: (error) => {                
                const message = error instanceof Error ? error.message : 'An unknown error has happened'
                toast.error(`Something went wrong: ${message}`);
            }
        }
    }
});
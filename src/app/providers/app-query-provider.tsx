import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";

const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60,
        refetchOnWindowFocus: false,
      },
    },
  });

type TAppQueryProviderProps = {
  children: (queryClient: QueryClient) => React.ReactNode;
};

export const AppQueryProvider = ({ children }: TAppQueryProviderProps) => {
  const [queryClient] = React.useState(createQueryClient);

  return <QueryClientProvider client={queryClient}>{children(queryClient)}</QueryClientProvider>;
};

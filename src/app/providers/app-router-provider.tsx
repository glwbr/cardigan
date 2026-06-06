import type { QueryClient } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import React from "react";

import { createAppRouter } from "@/app/router";

type TAppRouterProviderProps = {
  queryClient: QueryClient;
};

export const AppRouterProvider = ({ queryClient }: TAppRouterProviderProps) => {
  const [router] = React.useState(() => createAppRouter(queryClient));

  return <RouterProvider router={router} />;
};

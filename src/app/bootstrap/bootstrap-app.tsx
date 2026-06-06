import React from "react";

import { AppQueryProvider } from "@/app/providers/app-query-provider";
import { AppRouterProvider } from "@/app/providers/app-router-provider";

export const BootstrapApp = () => {
  return (
    <React.Suspense fallback={null}>
      <AppQueryProvider>{(queryClient) => <AppRouterProvider queryClient={queryClient} />}</AppQueryProvider>
    </React.Suspense>
  );
};

import type { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "@/generated/routeTree.gen";
import { deLocalizeUrl, localizeUrl } from "@/shared/i18n/routing";
import { ErrorFallback } from "@/shared/ui/error-fallback/error-fallback";
import { NotFound } from "@/shared/ui/not-found/not-found";
import { Spinner } from "@/shared/ui/spinner/spinner";

export const createAppRouter = (queryClient: QueryClient) =>
  createRouter({
    routeTree,
    context: { queryClient },
    defaultPendingComponent: Spinner,
    defaultErrorComponent: ErrorFallback,
    defaultNotFoundComponent: NotFound,
    rewrite: {
      input: ({ url }) => deLocalizeUrl(url),
      output: ({ url }) => localizeUrl(url),
    },
  });

export type TAppRouter = ReturnType<typeof createAppRouter>;

declare module "@tanstack/react-router" {
  interface Register {
    router: TAppRouter;
  }
}

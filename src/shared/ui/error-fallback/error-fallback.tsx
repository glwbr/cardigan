import type { ErrorComponentProps } from "@tanstack/react-router";
import { useRouter } from "@tanstack/react-router";
import * as m from "@/generated/paraglide/messages.js";
import { ApiError } from "@/shared/api/http-client";
import { Button } from "@/shared/ui/button/button";
import { PageShell } from "@/shared/ui/page-shell/page-shell";

export const ErrorFallback = ({ error }: ErrorComponentProps) => {
  const router = useRouter();

  const isNotFound = error instanceof ApiError && error.status === 404;

  return (
    <PageShell>
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-destructive">{isNotFound ? m.common_not_found() : m.common_error()}</h2>
        <p className="text-sm text-muted-foreground">{error.message}</p>
        {!isNotFound && (
          <Button
            variant="outline"
            onClick={() => {
              router.invalidate();
            }}
          >
            {m.common_retry()}
          </Button>
        )}
      </div>
    </PageShell>
  );
};

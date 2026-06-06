import { Link } from "@tanstack/react-router";
import * as m from "@/generated/paraglide/messages.js";
import { Button } from "@/shared/ui/button/button";
import { PageShell } from "@/shared/ui/page-shell/page-shell";

export const NotFound = () => {
  return (
    <PageShell>
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-foreground">{m.common_not_found()}</h2>
        <p className="text-sm text-muted-foreground">{m.common_not_found_description()}</p>
        <Link to="/">
          <Button variant="outline">{m.common_back_to_home()}</Button>
        </Link>
      </div>
    </PageShell>
  );
};

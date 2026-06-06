import { Toaster as SonnerToaster } from "sonner";

export { toast } from "sonner";

export const Toaster = () => {
  return <SonnerToaster position="bottom-right" richColors closeButton />;
};

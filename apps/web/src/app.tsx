import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { StatusScreen } from "./scopes/status/index.ts";

/** A screen shows a failed call at once, with an action, so the client does not retry in silence. */
const createQueryClient = () => new QueryClient({ defaultOptions: { queries: { retry: false } } });

/** The web app: the shell and the screens of the scopes. */
export function App() {
  const [queryClient] = useState(createQueryClient);
  return (
    <QueryClientProvider client={queryClient}>
      <main className="mx-auto max-w-3xl p-6">
        <StatusScreen />
      </main>
    </QueryClientProvider>
  );
}

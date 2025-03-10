import React from 'react';

import { QueryClientProvider } from '@tanstack/react-query';

import { api, queryClient, trpc } from '@/shared/lib/trpc';

export function Providers({ children }: { children: React.ReactNode }) {
   return (
      <trpc.Provider client={api} queryClient={queryClient}>
         <QueryClientProvider client={queryClient}>
            {children}
         </QueryClientProvider>
      </trpc.Provider>
   );
}

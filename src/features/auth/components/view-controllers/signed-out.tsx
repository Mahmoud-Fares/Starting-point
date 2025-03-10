import { ReactNode } from 'react';

import { useAuth } from '@/features/auth';

type SignedOutProps = {
   children: ReactNode;
};

export function SignedOut({ children }: SignedOutProps) {
   const { isAuthenticated } = useAuth();

   return !isAuthenticated && <>{children}</>;
}

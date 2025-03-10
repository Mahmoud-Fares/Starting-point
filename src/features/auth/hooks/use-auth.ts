import { authClient } from '@/shared/lib/auth-client';

export const useAuth = () => {
   const { data, isPending, refetch, error } = authClient.useSession();

   const isAuthenticated =
      data &&
      data.user &&
      data.session &&
      data.session.expiresAt > new Date() &&
      !isPending &&
      !error;

   const logout = async () => {
      const res = await authClient.signOut();
      console.log('res', res);

      refetch();
   };

   return {
      currentUser: data?.user,
      session: data?.session,

      isAuthenticated: !!isAuthenticated,
      logout,

      refetch,
      isPending,
      error,
   };
};

import { Navigate, Outlet, ScrollRestoration } from 'react-router-dom';

import { useAuth } from '@/features/auth';

export default function AuthLayout() {
   const { isAuthenticated, isPending } = useAuth();

   if (isPending) return <div>Loading...</div>;

   if (isAuthenticated) return <Navigate to='/' replace />;

   return (
      <>
         <ScrollRestoration />

         <div className='animate-fade-in flex min-h-screen flex-col justify-center px-3 py-12 sm:px-6 lg:px-8'>
            <div className='sm:mx-auto sm:w-full sm:max-w-md'>
               <h2 className='gradient-text animate-fade-in mt-6 text-center text-3xl font-extrabold'>
                  Logo | Site Name
               </h2>
            </div>

            <div className='mt-8 sm:mx-auto sm:w-full sm:max-w-md'>
               <Outlet />
            </div>
         </div>
      </>
   );
}

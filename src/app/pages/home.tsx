import { useNavigate } from 'react-router-dom';

import { Button } from '@/shared/components/ui/button';
import { authClient } from '@/shared/lib/auth-client';
import { api } from '@/shared/lib/trpc';

import { SignedIn, SignedOut } from '@/features/auth';
import { useAuth } from '@/features/auth/hooks/use-auth';

async function getGreeting() {
   const greetingResult = await api.greeting.query('John');
   console.log('greetingResult', greetingResult);
}

export default function Home() {
   getGreeting();

   const res = authClient.useSession();

   const { logout, isPending } = useAuth();
   const navigate = useNavigate();

   if (isPending) return <div>Loading...</div>;

   return (
      <div className='flex h-screen w-screen flex-col items-center justify-center gap-4'>
         <h1 className='text-3xl font-bold underline'>Hello world!</h1>

         <div>
            <pre>{JSON.stringify(res, null, 2)}</pre>
         </div>

         <SignedIn>
            <Button onClick={logout}>Logout</Button>
         </SignedIn>

         <SignedOut>
            <Button onClick={() => navigate('/login')}>Login</Button>
         </SignedOut>
      </div>
   );
}

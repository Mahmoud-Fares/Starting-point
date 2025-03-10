import { Link } from 'react-router-dom';

import {
   Card,
   CardContent,
   CardDescription,
   CardFooter,
   CardHeader,
   CardTitle,
} from '@/shared/components/ui/card';

import LoginForm from '@/features/auth/components/login-form';

export default function Login() {
   return (
      <Card className='animate-fade-in mx-auto w-full max-w-md'>
         <CardHeader>
            <CardTitle className='text-2xl font-bold'>Login</CardTitle>
            <CardDescription>
               Enter your credentials to access your account
            </CardDescription>
         </CardHeader>

         <CardContent>
            <LoginForm />
         </CardContent>

         <CardFooter className='flex justify-center'>
            <p className='text-center text-sm text-muted-foreground'>
               Don't have an account?{' '}
               <Link
                  to='/signup'
                  className='text-primary transition-colors hover:underline'
               >
                  Register here
               </Link>
            </p>
         </CardFooter>
      </Card>
   );
}

'use no memo';

import { Link } from 'react-router-dom';

import {
   Card,
   CardContent,
   CardDescription,
   CardFooter,
   CardHeader,
   CardTitle,
} from '@/shared/components/ui/card';

import RegisterForm from '@/features/auth/components/register-form';

export default function SignupForm() {
   return (
      <Card className='animate-fade-in mx-auto w-full max-w-md'>
         <CardHeader>
            <CardTitle className='text-2xl font-bold'>Register</CardTitle>
            <CardDescription>Create an account to get started</CardDescription>
         </CardHeader>

         <CardContent>
            <RegisterForm />
         </CardContent>

         <CardFooter className='flex justify-center'>
            <p className='text-center text-sm text-muted-foreground'>
               Already have an account?{' '}
               <Link
                  to='/login'
                  className='text-primary transition-colors hover:underline'
               >
                  Login here
               </Link>
            </p>
         </CardFooter>
      </Card>
   );
}

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Button } from '@/shared/components/ui/button';
import {
   Form,
   FormControl,
   FormField,
   FormItem,
   FormLabel,
   FormMessage,
} from '@/shared/components/ui/form';
import { Input } from '@/shared/components/ui/input';
import { PasswordField } from '@/shared/components/ui/password-field';

import { GoogleButton } from '@/features/auth/components/google-button';
import { OrSeparator } from '@/features/auth/components/or-separator';
import { useLogin } from '@/features/auth/hooks';
import { loginSchema } from '@/features/auth/schema';
import { LoginPayload } from '@/features/auth/types';

export default function LoginForm() {
   const { login, isPending } = useLogin();

   const form = useForm<LoginPayload>({
      resolver: zodResolver(loginSchema),
      defaultValues: {
         email: 'john@example.com',
         password: 'password',
      },
   });

   return (
      <Form {...form}>
         <form
            onSubmit={form.handleSubmit((values) => login(values))}
            className='space-y-6'
         >
            <FormField
               control={form.control}
               name='email'
               render={({ field }) => (
                  <FormItem>
                     <FormLabel>Email</FormLabel>
                     <FormControl>
                        <Input
                           placeholder='john.doe@example.com'
                           {...field}
                           type='email'
                           autoComplete='email'
                        />
                     </FormControl>
                     <FormMessage />
                  </FormItem>
               )}
            />

            <PasswordField
               control={form.control}
               name='password'
               label='Password'
               showPasswordLabel
               isLoginForm
            />

            <div className='flex flex-col gap-3'>
               <Button type='submit' className='w-full' disabled={isPending}>
                  {isPending ? 'Logging in...' : 'Login'}
               </Button>

               <OrSeparator />

               <GoogleButton />
            </div>
         </form>
      </Form>
   );
}

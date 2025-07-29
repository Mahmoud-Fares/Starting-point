'use no memo';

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

import { useRegister } from '@/features/auth/hooks';
import { registerSchema } from '@/features/auth/schema';
import { RegisterPayload } from '@/features/auth/types';

export default function RegisterForm() {
   const { register, isPending } = useRegister();

   const form = useForm<RegisterPayload>({
      resolver: zodResolver(registerSchema),
      defaultValues: {
         name: '',
         email: '',
         password: '',
         password_confirmation: '',
      },
   });

   return (
      <Form {...form}>
         <form onSubmit={form.handleSubmit(register)} className='space-y-8'>
            <div className='grid gap-4'>
               <FormField
                  control={form.control}
                  name='name'
                  render={({ field }) => (
                     <FormItem className='grid gap-2'>
                        <FormLabel htmlFor='name'>Full Name</FormLabel>
                        <FormControl>
                           <Input id='name' placeholder='John Doe' {...field} />
                        </FormControl>
                        <FormMessage />
                     </FormItem>
                  )}
               />

               <FormField
                  control={form.control}
                  name='email'
                  render={({ field }) => (
                     <FormItem className='grid gap-2'>
                        <FormLabel htmlFor='email'>Email</FormLabel>
                        <FormControl>
                           <Input
                              id='email'
                              placeholder='johndoe@mail.com'
                              type='email'
                              autoComplete='email'
                              {...field}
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
               />

               <PasswordField
                  control={form.control}
                  name='password_confirmation'
                  label='Confirm Password'
                  showPasswordLabel
               />

               <Button type='submit' className='w-full' disabled={isPending}>
                  {isPending ? 'Registering...' : 'Register'}
               </Button>
            </div>
         </form>
      </Form>
   );
}

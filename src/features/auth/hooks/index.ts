import { useState } from 'react';

import { authClient } from '@/shared/lib/auth-client';

import { LoginPayload, RegisterPayload } from '@/features/auth/types';

import { env } from '@/env';

export const useLogin = () => {
   const [isPending, setIsPending] = useState<boolean>(false);

   const login = async (values: LoginPayload) => {
      console.log('values', values);

      const res = await authClient.signIn.email(
         {
            email: values.email,
            password: values.password,

            callbackURL: '/dashboard',
         },
         {
            onRequest: (ctx) => {
               setIsPending(true);
               console.log('onRequest', ctx);
            },
            onSuccess: (ctx) => {
               setIsPending(false);
               console.log('onSuccess', ctx);
            },
            onError: (ctx) => {
               setIsPending(false);
               alert(ctx.error.message);
            },
         }
      );

      console.log('res', res);
      console.log('res.data', res.data);
      console.log('res.data.user', res.data?.user);

      return res;
   };

   return {
      login,
      isPending,
   };
};

export const useGoogleLogin = () => {
   const [isPending, setIsPending] = useState<boolean>(false);

   const login = async () => {
      const res = await authClient.signIn.social(
         {
            provider: 'google',

            callbackURL: env.VITE_CALLBACK_URL,
            errorCallbackURL: env.VITE_ERROR_CALLBACK_URL,
            newUserCallbackURL: env.VITE_NEW_USER_CALLBACK_URL,
         },
         {
            onRequest: (ctx) => {
               setIsPending(true);
               console.log('onRequest', ctx);
            },
            onSuccess: (ctx) => {
               setIsPending(false);
               console.log('onSuccess', ctx);
            },
            onError: (ctx) => {
               setIsPending(false);
               alert(ctx.error.message);
            },
         }
      );

      console.log('res', res);
      console.log('res.data', res.data);

      return res;
   };

   return {
      login,
      isPending,
   };
};

export const useRegister = () => {
   const [isPending, setIsPending] = useState<boolean>(false);

   const register = async (values: RegisterPayload) => {
      console.log('values', values);

      const res = await authClient.signUp.email(
         {
            email: values.email,
            password: values.password,
            name: values.name,

            callbackURL: '/dashboard',
         },
         {
            onRequest: (ctx) => {
               // show loading
               console.log('onRequest', ctx);
               setIsPending(true);
            },
            onSuccess: (ctx) => {
               //redirect to the dashboard or sign in page
               console.log('onSuccess', ctx);
               setIsPending(false);
            },
            onError: (ctx) => {
               // display the error message
               setIsPending(false);
               alert(ctx.error.message);
            },
         }
      );

      console.log('res', res);

      return res;
   };

   return {
      register,
      isPending,
   };
};

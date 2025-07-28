import { Button } from '@/shared/components/ui/button';
import { authClient } from '@/shared/lib/auth-client';
import { api } from '@/shared/lib/trpc';

async function getGreeting() {
   const greetingResult = await api.greeting.query('John');
   console.log('greetingResult', greetingResult);
}

export default function App() {
   getGreeting();

   return (
      <div className='flex h-screen flex-col items-center justify-center gap-4'>
         <h1 className='text-3xl font-bold underline'>Hello world!</h1>
         <Button>Click me</Button>
         <SignUp />
      </div>
   );
}

export const SignUp = () => {
   const handleSignUp = async (
      e: React.MouseEvent<HTMLButtonElement, MouseEvent>
   ) => {
      e.preventDefault();
      const { email, password, name, image } = {
         email: 'john@example.com',
         password: 'password',
         name: 'John Doe',
         image: 'https://example.com/john.jpg',
      };

      const res = await authClient.signUp.email(
         {
            email, // user email address
            password, // user password -> min 8 characters by default
            name, // user display name
            image, // User image URL (optional)
            callbackURL: '/dashboard', // A URL to redirect to after the user verifies their email (optional)
         },
         {
            onRequest: (ctx) => {
               //show loading
               console.log('onRequest', ctx);
            },
            onSuccess: (ctx) => {
               //redirect to the dashboard or sign in page
               console.log('onSuccess', ctx);
            },
            onError: (ctx) => {
               // display the error message
               alert(ctx.error.message);
            },
         }
      );

      console.log('res', res);
   };

   return (
      <Button variant='ghost' onClick={(e) => handleSignUp(e)}>
         Sign Up
      </Button>
   );
};

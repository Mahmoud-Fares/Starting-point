import { Button } from '@/shared/components/ui/button';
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
      </div>
   );
}

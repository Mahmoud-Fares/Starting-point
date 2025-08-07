import { Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
   const navigate = useNavigate();
   return (
      <div className='flex min-h-[80vh] items-center justify-center p-8'>
         <div className='mx-auto max-w-2xl text-center'>
            <div className='rounded-3xl border border-gray-100 bg-white p-12 shadow-xl'>
               <div className='mb-8'>
                  <div className='inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600'>
                     <Sparkles className='h-8 w-8 text-white' />
                  </div>
               </div>

               <h1 className='mb-6 text-4xl font-bold text-gray-900'>
                  Hello & Welcome! 👋
               </h1>

               <p className='mb-8 text-lg leading-relaxed text-gray-600'>
                  This is a dummy page that should be rendered to new users
                  only. You're seeing this because your account was just created
                  successfully.
               </p>

               <button
                  className='inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-blue-700'
                  onClick={() => navigate('/dashboard')}
               >
                  Get Started
               </button>
            </div>
         </div>
      </div>
   );
};

export default Welcome;

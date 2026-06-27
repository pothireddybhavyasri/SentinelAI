import React from 'react';

const Home: React.FC = () => {
  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {[1, 2, 3].map((i) => (
          <div key={i} className='bg-gray-800 p-6 rounded-xl border border-gray-700'>
            <h3 className='text-gray-400 text-sm font-medium'>Stat Card {i}</h3>
            <p className='text-2xl font-bold mt-2'>1,234</p>
            <span className='text-green-500 text-xs mt-1 block'>+12% from last month</span>
          </div>
        ))}
      </div>

      <div className='bg-gray-800 p-8 rounded-xl border border-gray-700 min-h-[400px] flex items-center justify-center'>
        <div className='text-center'>
          <h1 className='text-3xl font-bold text-blue-500 mb-4'>SentinelAI Foundation</h1>
          <p className='text-gray-400 max-w-md mx-auto'>
            The feature-based architecture is now active. This dashboard layout includes a sidebar, top navigation, and responsive components.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;

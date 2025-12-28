import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className=' flex justify-center items-center py-12'>
    
      <div className='animate-spin rounded-full w-12 h-12 border-t-4 border-red-600'></div>
    </div>
  );
};

export default LoadingSpinner;

import React from 'react';

export function MobileContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center sm:py-8">
      <div className="w-full h-[100dvh] sm:h-[850px] sm:w-[400px] bg-white sm:rounded-[2.5rem] sm:shadow-2xl overflow-hidden relative flex flex-col sm:border-[8px] sm:border-gray-900">
        {children}
      </div>
    </div>
  );
}

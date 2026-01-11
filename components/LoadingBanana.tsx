import React from 'react';
import { BananaLogo } from './BananaLogo';

export const LoadingBanana: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4 animate-pulse">
      <div className="animate-bounce">
        <BananaLogo className="w-16 h-16 text-banana-500" />
      </div>
      <p className="text-banana-700 dark:text-banana-300 font-medium transition-colors">Peeling your pixels...</p>
    </div>
  );
};
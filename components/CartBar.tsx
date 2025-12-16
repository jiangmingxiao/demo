import React from 'react';
import { ShoppingCart } from './Icons';

interface CartBarProps {
  totalCount: number;
  totalPrice: number;
}

export const CartBar: React.FC<CartBarProps> = ({ totalCount, totalPrice }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-14 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] flex z-50">
       {/* Cart Icon & Price Area */}
       <div className="flex-1 flex items-center px-4 relative">
          <div className={`
             relative flex items-center justify-center w-12 h-12 rounded-full border-4 border-white -mt-6
             ${totalCount > 0 ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}
          `}>
             <ShoppingCart className="w-6 h-6" />
             {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] min-w-[16px] h-4 flex items-center justify-center rounded-full px-1">
                  {totalCount}
                </span>
             )}
          </div>
          <div className="ml-3">
             <div className="text-lg font-bold text-gray-900">
               {totalPrice.toFixed(2)}
             </div>
          </div>
       </div>

       {/* Action Button */}
       <button className="bg-blue-600 text-white w-32 font-medium text-base hover:bg-blue-700 transition-colors">
          选好了
       </button>
    </div>
  );
};
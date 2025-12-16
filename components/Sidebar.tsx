import React from 'react';

const categories = [
  "休闲食品", "酒水饮料", "米面粮油", "饼干蛋糕", "邪恶车厘子", "柿柿如意", "文具", "服装箱包", "日常家用小电器"
];

export const Sidebar: React.FC = () => {
  return (
    <div className="w-24 bg-gray-50 h-[calc(100vh-160px)] overflow-y-auto no-scrollbar pb-20">
      <div className="flex flex-col">
        {categories.map((cat, idx) => (
          <button
            key={cat}
            className={`
              w-full py-4 px-2 text-xs text-left
              ${idx === 1 ? 'bg-white text-gray-900 font-medium border-l-4 border-blue-500' : 'text-gray-500 border-l-4 border-transparent hover:bg-gray-100'}
            `}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};
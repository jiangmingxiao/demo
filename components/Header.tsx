import React from 'react';
import { ChevronLeft, Search, ScanLine, Plus, Filter, ChevronDown } from './Icons';

export const Header: React.FC = () => {
  return (
    <div className="bg-white sticky top-0 z-20 shadow-sm">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <ChevronLeft className="w-6 h-6 text-gray-700" />
        <h1 className="text-lg font-bold text-gray-900">选择商品</h1>
        <div className="w-6"></div> {/* Spacer for centering */}
      </div>

      {/* Search Bar */}
      <div className="px-3 py-2">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="条码/编码/名称/规格型号/别名/品牌"
              className="w-full bg-gray-100 rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <ScanLine className="w-6 h-6 text-gray-600" />
          <div className="bg-blue-600 rounded-full p-1">
             <Plus className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      {/* Sort & Filter */}
      <div className="flex items-center justify-between px-4 py-2 text-sm text-gray-600 border-b border-gray-100">
        <div className="flex items-center gap-1">
          <span>按编码升序</span>
          <ChevronDown className="w-3 h-3" />
        </div>
        <div className="flex items-center gap-1">
          <span>筛选</span>
          <Filter className="w-3 h-3" />
        </div>
      </div>

      {/* Quick Filters */}
      <div className="flex items-center gap-2 px-3 py-2 overflow-x-auto no-scrollbar bg-white">
         <button className="whitespace-nowrap px-4 py-1.5 text-blue-600 font-medium text-xs border-b-2 border-blue-600">
            全部分类
         </button>
         <button className="whitespace-nowrap px-4 py-1.5 text-gray-600 text-xs border border-blue-500 rounded bg-blue-50">
            近期购买
         </button>
         <button className="whitespace-nowrap px-4 py-1.5 text-gray-600 text-xs bg-gray-100 rounded">
            常用
         </button>
         <button className="whitespace-nowrap px-4 py-1.5 text-gray-600 text-xs bg-gray-100 rounded">
            新品
         </button>
      </div>
    </div>
  );
};
import React, { useState, useEffect, useRef } from 'react';
import { Product, CartItem, Unit } from '../types';
import { Plus, Minus, ChevronDown, ChevronUp, ArrowUp } from './Icons';

interface ProductItemProps {
  product: Product;
  cartItem?: CartItem;
  onUpdateCart: (
    productId: string, 
    quantities: Record<string, number>, 
    isGift: boolean, 
    giftQuantities?: Record<string, number>,
    priceOverrides?: Record<string, number>
  ) => void;
}

export const ProductItem: React.FC<ProductItemProps> = ({ product, cartItem, onUpdateCart }) => {
  // Local state to manage the selected active unit tab (visual only, real data is in quantities)
  const [activeUnitTab, setActiveUnitTab] = useState<string>(product.units[0].name);
  
  // Changed default to false (collapsed) per requirement
  const [isGiftExpanded, setIsGiftExpanded] = useState(false);

  // Price Editing State
  const [isEditingPrice, setIsEditingPrice] = useState(false);
  const [priceInputValue, setPriceInputValue] = useState('');
  const priceInputRef = useRef<HTMLInputElement>(null);

  // Initialize quantities from props or default to 0
  const quantities: Record<string, number> = cartItem?.quantities || {};
  const giftQuantities: Record<string, number> = cartItem?.giftQuantities || {};
  const isGift = cartItem?.isGift || false;
  const priceOverrides = cartItem?.priceOverrides || {};

  // Determine current active unit info
  const currentUnit = product.units.find(u => u.name === activeUnitTab);

  // Determine current effective price to display based on ACTIVE TAB
  // We check for an override for the active unit, otherwise use the active unit's default price
  const displayPrice = priceOverrides[activeUnitTab] ?? currentUnit?.price ?? 0;

  // Calculate total count to determine if we show the "After Entry" view
  const totalQuantity = Object.values(quantities).reduce((a: number, b: number) => a + b, 0);
  const hasEntry = totalQuantity > 0;

  useEffect(() => {
    if (isEditingPrice && priceInputRef.current) {
      priceInputRef.current.focus();
    }
  }, [isEditingPrice]);

  const handleQuantityChange = (unitName: string, delta: number, isGiftItem: boolean = false) => {
    const currentMap = isGiftItem ? giftQuantities : quantities;
    const currentQty = currentMap[unitName] || 0;
    const newQty = Math.max(0, currentQty + delta);

    if (isGiftItem) {
      onUpdateCart(product.id, quantities, isGift, { ...giftQuantities, [unitName]: newQty }, priceOverrides);
    } else {
      onUpdateCart(product.id, { ...quantities, [unitName]: newQty }, isGift, giftQuantities, priceOverrides);
    }
  };

  const toggleGift = () => {
    onUpdateCart(product.id, quantities, !isGift, giftQuantities, priceOverrides);
  };

  const handlePriceClick = () => {
    setPriceInputValue(displayPrice.toString());
    setIsEditingPrice(true);
  };

  const handlePriceBlur = () => {
    setIsEditingPrice(false);
    const newPrice = parseFloat(priceInputValue);
    
    if (!isNaN(newPrice) && newPrice >= 0) {
      // Update the price override for the CURRENT active unit
      const newOverrides = { ...priceOverrides, [activeUnitTab]: newPrice };
      onUpdateCart(product.id, quantities, isGift, giftQuantities, newOverrides);
    } else {
      // Revert if invalid (optional: or clear override?)
      // For now we just don't update if invalid
    }
  };

  const handlePriceKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handlePriceBlur();
    }
  };

  const primaryUnit = product.units.find(u => u.isPrimary) || product.units[0];

  return (
    <div className="bg-white p-3 mb-2 rounded-lg shadow-sm">
      <div className="flex gap-3">
        {/* Product Image */}
        <div className="w-20 h-20 shrink-0 bg-gray-200 rounded-md overflow-hidden relative">
           <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
           {/* Placeholder for realistic image effect */}
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-800 leading-snug break-words">
            {product.name}
          </h3>
          
          <div className="flex items-center gap-2 mt-1">
             {product.tags?.map(tag => (
               <span key={tag} className="text-[10px] text-gray-500 bg-gray-100 px-1 rounded">
                 {tag}
               </span>
             ))}
          </div>

          <div className="text-xs text-gray-500 mt-1 space-x-2">
            <span>{product.inventory}</span>
            <span>{product.available}</span>
          </div>

          {/* Unit Tabs (Visible if multiple units) */}
          {product.units.length > 1 && (
            <div className="flex gap-2 mt-2">
              {product.units.map(unit => {
                // Determine if this unit is active in the "tabs" OR has a quantity
                const isActive = activeUnitTab === unit.name;
                const qty = quantities[unit.name] || 0;
                
                return (
                  <button
                    key={unit.name}
                    onClick={() => setActiveUnitTab(unit.name)}
                    className={`
                      px-3 py-0.5 text-xs rounded border transition-colors relative
                      ${isActive ? 'border-blue-500 text-blue-600 bg-blue-50' : 'border-gray-200 text-gray-600 bg-white'}
                    `}
                  >
                    {unit.name}
                    {/* Only show up arrow if it's the secondary unit and has conversion info logic visually */}
                    {unit.name !== primaryUnit.name && isActive && (
                        <span className="absolute -top-1 right-0 text-blue-500"><ArrowUp size={8} /></span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Price & Primary Quantity Row */}
          <div className="flex items-end justify-between mt-3">
             <div className="flex flex-col">
                <div 
                  className={`flex items-baseline gap-1 h-6 w-fit ${!isEditingPrice ? 'border-b border-[#666] cursor-pointer' : ''}`}
                  onClick={!isEditingPrice ? handlePriceClick : undefined}
                >
                    <span className="text-xs text-gray-500">
                      {product.id === 'microwave' ? '历史' : '历史'}
                    </span>
                    
                    {/* Editable Price Area */}
                    {isEditingPrice ? (
                      <input
                        ref={priceInputRef}
                        type="number"
                        value={priceInputValue}
                        onChange={(e) => setPriceInputValue(e.target.value)}
                        onBlur={handlePriceBlur}
                        onKeyDown={handlePriceKeyDown}
                        className="w-16 text-blue-600 font-medium bg-white border border-blue-300 rounded px-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        onClick={(e) => e.stopPropagation()} 
                      />
                    ) : (
                      <span className="text-blue-600 font-medium">
                        {displayPrice}
                      </span>
                    )}

                    <span className="text-xs text-gray-500">
                      /{activeUnitTab}
                    </span>
                </div>
                {/* Conversion Text */}
                 {activeUnitTab && (
                    <div className="text-[10px] text-gray-400 mt-0.5">
                       {product.units.find(u => u.name === activeUnitTab)?.conversion}
                    </div>
                 )}
             </div>

             {/* Quantity Control or SN Button */}
             {product.isSN ? (
               <button className="border border-blue-500 text-blue-500 text-xs px-3 py-1 rounded bg-white">
                 录SN
                 {hasEntry && <span className="ml-1 bg-red-500 text-white rounded-full text-[8px] px-1 absolute -top-1 -right-1">3</span>}
               </button>
             ) : (
                <div className="flex items-center bg-gray-50 rounded border border-gray-200 h-7">
                  <button 
                    onClick={() => handleQuantityChange(activeUnitTab, -1)}
                    className={`w-8 h-full flex items-center justify-center ${quantities[activeUnitTab] > 0 ? 'text-blue-600' : 'text-gray-300'}`}
                  >
                    <Minus size={14} />
                  </button>
                  <input 
                    type="number"
                    value={quantities[activeUnitTab] || 0}
                    readOnly
                    className="w-8 bg-transparent text-center text-sm font-medium focus:outline-none"
                  />
                  <button 
                    onClick={() => handleQuantityChange(activeUnitTab, 1)}
                    className="w-8 h-full flex items-center justify-center text-blue-600 bg-blue-100 hover:bg-blue-200 border-l border-gray-200"
                  >
                    <Plus size={14} />
                  </button>
                </div>
             )}
          </div>
        </div>
      </div>

      {/* Gift Section - Always visible now (removed hasEntry check) */}
      {!product.isSN && (
        <div className="mt-3 border-t border-gray-100 pt-2">
           {/* Gift Checkbox */}
           <div className="flex items-center gap-2 mb-2">
              <input 
                type="checkbox" 
                checked={isGift}
                onChange={toggleGift}
                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              />
              <span className="text-xs text-gray-700">赠品</span>
              
              {/* Same Product Gift Toggle */}
              {product.hasSameProductGift && (
                <button 
                  onClick={() => setIsGiftExpanded(!isGiftExpanded)}
                  className="flex items-center gap-1 ml-4 text-xs text-gray-500"
                >
                  同品赠送
                  {isGiftExpanded ? <ChevronUp size={12}/> : <ChevronDown size={12}/>}
                </button>
              )}
           </div>
           
           {/* Same Product Gift Section - Collapsed by default */}
           {product.hasSameProductGift && isGiftExpanded && (
             <div className="bg-gray-50 p-2 rounded">
                {product.units.map(unit => (
                   <div key={`gift-${unit.name}`} className="flex items-center justify-between mb-2 last:mb-0">
                      <span className="text-sm font-medium text-gray-700">{unit.name}</span>
                      <div className="flex items-center bg-white rounded border border-gray-200 h-7">
                        <button 
                          onClick={() => handleQuantityChange(unit.name, -1, true)}
                          className={`w-8 h-full flex items-center justify-center ${giftQuantities[unit.name] > 0 ? 'text-blue-600' : 'text-gray-300'}`}
                        >
                          <Minus size={14} />
                        </button>
                        <input 
                          type="number"
                          value={giftQuantities[unit.name] || 0}
                          readOnly
                          className="w-8 bg-transparent text-center text-sm font-medium focus:outline-none"
                        />
                        <button 
                          onClick={() => handleQuantityChange(unit.name, 1, true)}
                          className="w-8 h-full flex items-center justify-center text-white bg-blue-500 hover:bg-blue-600 rounded-r-sm"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                   </div>
                ))}
             </div>
           )}
        </div>
      )}

      {/* Last Sale Date */}
      <div className="text-[10px] text-gray-400 mt-2">
        上次销售: {product.lastSaleDate}
      </div>
    </div>
  );
};
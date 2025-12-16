import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ProductItem } from './components/ProductItem';
import { CartBar } from './components/CartBar';
import { MOCK_PRODUCTS } from './constants';
import { CartItem } from './types';

function App() {
  const [cart, setCart] = useState<Record<string, CartItem>>({});

  const handleUpdateCart = (
    productId: string, 
    quantities: Record<string, number>, 
    isGift: boolean,
    giftQuantities?: Record<string, number>,
    priceOverrides?: Record<string, number>
  ) => {
    setCart(prev => {
      // Calculate if item effectively has 0 quantity everywhere
      const totalQty = Object.values(quantities).reduce((a, b) => a + b, 0);
      const totalGiftQty = giftQuantities ? Object.values(giftQuantities).reduce((a, b) => a + b, 0) : 0;
      
      // If no quantities and no specific price overrides (though we usually keep item if it has overrides? 
      // For now, let's stick to quantity based removal logic to keep it simple, 
      // but maybe if user just edited price we should keep it? 
      // The current logic removes it if quantities are 0. 
      // User flow: usually adds quantity first. If they edit price but qty is 0, it might disappear.
      // Let's allow item to exist if it has overrides OR quantities OR isGift.
      const hasOverrides = priceOverrides && Object.keys(priceOverrides).length > 0;
      
      if (totalQty === 0 && totalGiftQty === 0 && !isGift && !hasOverrides) {
         // Remove from cart if empty
         const newCart = { ...prev };
         delete newCart[productId];
         return newCart;
      }

      return {
        ...prev,
        [productId]: {
          productId,
          quantities,
          isGift,
          giftQuantities,
          priceOverrides
        }
      };
    });
  };

  // Calculate Totals
  const { totalCount, totalPrice } = useMemo(() => {
    let count = 0;
    let price = 0;

    Object.values(cart).forEach((item: CartItem) => {
      const product = MOCK_PRODUCTS.find(p => p.id === item.productId);
      if (!product) return;

      // Regular Items
      Object.entries(item.quantities).forEach(([unitName, qty]) => {
         count += qty;
         
         // Determine Unit Price
         // 1. Check for specific override for this unit
         // 2. Fallback to product default price
         let unitPrice = item.priceOverrides?.[unitName];
         
         if (unitPrice === undefined) {
             unitPrice = product.units.find(u => u.name === unitName)?.price || 0;
         }
         
         price += unitPrice * qty;
      });

      // Gift Items (Count but price is 0)
      if (item.giftQuantities) {
        Object.values(item.giftQuantities).forEach((qty) => {
           count += qty;
           // Gifts have 0 price usually
        });
      }
    });

    return { totalCount: count, totalPrice: price };
  }, [cart]);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <div className="flex-1 overflow-y-auto pb-20 px-2 pt-2 scroll-smooth">
          {MOCK_PRODUCTS.map(product => (
            <ProductItem 
              key={product.id} 
              product={product} 
              cartItem={cart[product.id]}
              onUpdateCart={handleUpdateCart}
            />
          ))}
          {/* Spacer for bottom bar */}
          <div className="h-20"></div>
        </div>
      </div>

      <CartBar totalCount={totalCount} totalPrice={totalPrice} />
    </div>
  );
}

export default App;
import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  MessageCircle, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  MapPin 
} from 'lucide-react';
import { CartItem } from '../types';
import { formatINR, generateWhatsAppOrderUrl } from '../utils/nutritionUtils';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, flavor: string | undefined, delta: number) => void;
  onRemoveItem: (productId: string, flavor: string | undefined) => void;
  onClearCart: () => void;
  onExploreProducts: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onExploreProducts
}) => {
  const [deliveryType, setDeliveryType] = useState<'center-pickup' | 'home-delivery'>('center-pickup');
  const [customerNotes, setCustomerNotes] = useState('');

  if (!isOpen) return null;

  const totalAmount = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalMrp = cart.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);
  const totalSavings = totalMrp - totalAmount;

  const handleWhatsAppCheckout = () => {
    const fullNotes = `Preference: ${
      deliveryType === 'center-pickup' ? 'Pickup at Jaunpur Center (Bhonda)' : 'Express Home Delivery'
    }${customerNotes ? `\nNotes: ${customerNotes}` : ''}`;
    
    const waUrl = generateWhatsAppOrderUrl(cart, fullNotes);
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#0f3822]" />
            <h3 className="text-base font-bold text-gray-900">Your Consultation Cart</h3>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded-full">
              {cart.reduce((s, i) => s + i.quantity, 0)} Items
            </span>
          </div>

          <button
            onClick={onClose}
            id="cart-drawer-close-btn"
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto" />
              <p className="text-sm font-bold text-gray-800">Your cart is currently empty</p>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Add Formula 1 Shakes, Afresh energy mixes, or personalized stacks to build your transformation plan.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onExploreProducts();
                  }}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#0f3822] text-white hover:bg-[#14532d]"
                >
                  Browse Nutrition Products
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                {cart.map((item, idx) => (
                  <div 
                    key={`${item.product.id}-${item.selectedFlavor || ''}-${idx}`}
                    className="flex gap-3 p-3 rounded-2xl bg-[#fbfbf9] border border-gray-200/80"
                  >
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="w-16 h-16 object-cover rounded-xl flex-shrink-0 bg-white"
                    />

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-gray-900 truncate">
                          {item.product.name}
                        </h4>
                        {item.selectedFlavor && (
                          <p className="text-[11px] text-emerald-800 font-semibold truncate">
                            Flavor: {item.selectedFlavor}
                          </p>
                        )}
                        <p className="text-xs font-black text-[#0f3822] mt-0.5">
                          {formatINR(item.product.price)}
                        </p>
                      </div>

                      {/* Quantity & Delete */}
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg px-1 py-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.selectedFlavor, -1)}
                            className="p-1 text-gray-500 hover:text-gray-900"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold px-1.5 min-w-[16px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.selectedFlavor, 1)}
                            className="p-1 text-gray-500 hover:text-gray-900"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedFlavor)}
                          className="text-gray-400 hover:text-red-600 p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Preference */}
              <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-gray-600 block">
                  Delivery / Pickup Preference:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('center-pickup')}
                    className={`p-2 rounded-xl text-left text-xs font-bold border transition-all ${
                      deliveryType === 'center-pickup'
                        ? 'bg-emerald-900 text-white border-emerald-900'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>Jaunpur Center Pickup</span>
                    </div>
                    <p className={`text-[10px] mt-0.5 ${deliveryType === 'center-pickup' ? 'text-emerald-200' : 'text-gray-500'}`}>
                      Vill-Bhonda (Free)
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryType('home-delivery')}
                    className={`p-2 rounded-xl text-left text-xs font-bold border transition-all ${
                      deliveryType === 'home-delivery'
                        ? 'bg-emerald-900 text-white border-emerald-900'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <Truck className="w-3 h-3" />
                      <span>Doorstep Courier</span>
                    </div>
                    <p className={`text-[10px] mt-0.5 ${deliveryType === 'home-delivery' ? 'text-emerald-200' : 'text-gray-500'}`}>
                      Pan-India Express
                    </p>
                  </button>
                </div>
              </div>

              {/* Special Instructions / Notes */}
              <div>
                <label className="text-[11px] font-bold text-gray-600 block mb-1">
                  Delivery Address / Notes for Aman Sir (optional):
                </label>
                <input
                  type="text"
                  placeholder="e.g. Please add personalized diet chart for weight loss"
                  value={customerNotes}
                  onChange={(e) => setCustomerNotes(e.target.value)}
                  className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer / Checkout */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-gray-100 bg-gray-50/80 space-y-3">
            
            {/* Price Summary */}
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal (MRP):</span>
                <span className="line-through">{formatINR(totalMrp)}</span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Club Member Discount:</span>
                  <span>- {formatINR(totalSavings)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-extrabold text-[#0f3822] pt-1 border-t border-gray-200">
                <span>Estimated Total:</span>
                <span>{formatINR(totalAmount)}</span>
              </div>
            </div>

            {/* WhatsApp Checkout Button */}
            <button
              onClick={handleWhatsAppCheckout}
              id="cart-whatsapp-checkout-btn"
              className="w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-[#0f3822] to-[#166534] hover:from-[#14532d] hover:to-[#15803d] text-white flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/15 transition-all"
            >
              <MessageCircle className="w-4 h-4 text-emerald-300" />
              <span>Send Order to Aman Sir on WhatsApp</span>
            </button>

            <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                100% Genuine Sealed
              </span>
              <button
                onClick={onClearCart}
                className="text-red-600 hover:underline font-semibold"
              >
                Clear Cart
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

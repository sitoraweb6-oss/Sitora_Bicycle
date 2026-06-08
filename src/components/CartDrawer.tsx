import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShieldCheck, ChevronRight, ShoppingCart } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQty, onRemoveItem, onCheckout }: CartDrawerProps) {
  const totalAmount = cart.reduce((acc, item) => acc + item.variant.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-navy-950 border-l border-white/10 z-50 p-6 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/5">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="w-5 h-5 text-copper" />
                  <h3 className="font-display font-medium text-lg text-white">Your Prototype Bay</h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-400 hover:text-white rounded-full bg-navy-900 border border-white/5 transition-all duration-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Items List */}
              <div className="pt-6 overflow-y-auto max-h-[60vh] space-y-4 pr-1">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 font-sans text-sm">Your bay is currently empty.</p>
                    <button
                      onClick={onClose}
                      className="mt-4 text-xs font-mono tracking-widest text-copper uppercase hover:underline"
                    >
                      Browse Variants
                    </button>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={`${item.variant.id}-${index}`}
                      className="flex items-center bg-navy-900/60 border border-white/5 rounded-xl p-3 space-x-4 relative overflow-hidden group"
                    >
                      <div className="absolute top-0 left-0 w-1 h-full bg-copper/30 group-hover:bg-copper transition-colors" />
                      
                      {/* Product Mini Image */}
                      <div className="w-20 h-14 bg-navy-950 rounded-lg flex items-center justify-center p-1 overflow-hidden relative border border-white/5">
                        <img
                          src={item.variant.image}
                          alt={item.variant.name}
                          className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Product details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs uppercase font-mono text-copper tracking-wide truncate">
                          {item.variant.tagline}
                        </h4>
                        <h5 className="font-display text-sm font-semibold text-white truncate">
                          {item.variant.name}
                        </h5>
                        <p className="text-xs text-gray-400 mt-1 font-mono">${item.variant.price.toLocaleString()}</p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center bg-navy-950 border border-white/10 rounded-lg overflow-hidden">
                          <button
                            onClick={() => onUpdateQty(index, item.quantity - 1)}
                            className="px-2.5 py-1 text-gray-400 hover:text-white hover:bg-white/5 transition-colors font-mono text-xs"
                          >
                            -
                          </button>
                          <span className="px-2 text-white font-mono text-xs min-w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(index, item.quantity + 1)}
                            className="px-2.5 py-1 text-gray-400 hover:text-white hover:bg-white/5 transition-colors font-mono text-xs"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(index)}
                          className="p-1.5 text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            {/* Price section & checkouts */}
            <div className="pt-6 border-t border-white/10">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm tracking-wider uppercase text-gray-400 font-sans">Total Payload Budget</span>
                <span className="font-display text-xl font-bold text-white font-mono">
                  ${totalAmount.toLocaleString()}
                </span>
              </div>

              {cart.length > 0 && (
                <>
                  <div className="mb-6 rounded-lg bg-copper/5 border border-copper/10 p-3 flex items-start space-x-2">
                    <ShieldCheck className="w-4 h-4 text-copper shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
                        FTR luxury cycles include guaranteed smart diagnostic coverage, lifetime firmware access, and certified planetary carbon offsetting.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={onCheckout}
                    className="w-full bg-copper hover:bg-copper/90 text-navy-950 flex items-center justify-center space-x-2 py-4 rounded-xl font-display font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-copper/10 hover:shadow-copper/20"
                  >
                    <span>Execute Secure Acquiring</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              <button
                onClick={onClose}
                className="w-full mt-3 py-3 rounded-xl border border-white/5 hover:bg-white/5 text-gray-400 hover:text-white text-xs uppercase tracking-widest font-mono transition-colors"
              >
                Close Terminal
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, Trash2, ArrowRight, Minus, Plus, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

  const shippingCost = cartTotal > 1500 || cartTotal === 0 ? 0 : 150;
  const grandTotal = cartTotal + shippingCost;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white flex items-center gap-2 mb-8">
        <ShoppingCart className="h-7 w-7 text-brand-600" /> Your Shopping Cart
      </h1>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="glass rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-between shadow-sm"
              >
                {/* Product details */}
                <div className="flex items-center space-x-4 w-full sm:w-auto">
                  <img
                    src={item.product.image_urls[0]}
                    alt={item.product.name}
                    className="h-16 w-16 rounded-xl object-cover border border-zinc-200/50 dark:border-zinc-800/80"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 line-clamp-1">
                      {item.product.name}
                    </h3>
                    <span className="block text-xs text-brand-600 dark:text-brand-405 font-bold mt-1">
                      Rs. {item.product.price}
                    </span>
                  </div>
                </div>

                {/* Quantity modifier and delete button */}
                <div className="flex items-center justify-between w-full sm:w-auto gap-6 border-t sm:border-t-0 border-zinc-105 dark:border-zinc-800 pt-3 sm:pt-0">
                  <div className="flex items-center border border-zinc-205 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-l-lg"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-3 py-0.5 text-xs font-bold text-zinc-800 dark:text-zinc-200">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-r-lg"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[80px]">
                    <span className="block text-sm font-extrabold text-zinc-850 dark:text-white">
                      Rs. {item.product.price * item.quantity}
                    </span>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center pt-2">
              <Link
                href="/shop"
                className="text-xs font-bold text-brand-700 dark:text-brand-405 hover:underline"
              >
                &larr; Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="text-xs font-bold text-red-550 hover:underline"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Cart Summary */}
          <div className="space-y-6">
            <div className="glass rounded-3xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4 border-b border-zinc-100 dark:border-zinc-850 pb-2">
                Order Summary
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>Subtotal</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">Rs. {cartTotal}</span>
                </div>
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>Shipping Cost</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {shippingCost === 0 ? 'FREE' : `Rs. ${shippingCost}`}
                  </span>
                </div>
                {shippingCost > 0 && (
                  <p className="text-[10px] text-zinc-450 dark:text-zinc-500">
                    Add Rs. {1500 - cartTotal} more for FREE shipping in Pakistan!
                  </p>
                )}
                <div className="flex justify-between text-base font-extrabold text-zinc-900 dark:text-white border-t border-zinc-100 dark:border-zinc-850 pt-3">
                  <span>Grand Total</span>
                  <span>Rs. {grandTotal}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full mt-6 py-4 rounded-2xl bg-brand-707 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 shadow-md shadow-brand-500/15 font-bold flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
              >
                Proceed to Checkout <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass text-center py-20 rounded-3xl max-w-md mx-auto">
          <ShoppingBag className="h-16 w-16 text-zinc-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-zinc-850 dark:text-white">Your Cart is Empty</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 mb-6">
            Explore our seeds, microgreens, and hydroponics setups to get started!
          </p>
          <Link
            href="/shop"
            className="px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 font-semibold transition-colors"
          >
            Go to Shop
          </Link>
        </div>
      )}
    </div>
  );
}

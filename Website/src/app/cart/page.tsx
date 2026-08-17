"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Trash2, ShoppingBag, Plus, Minus, ArrowLeft, CheckCircle, CreditCard, Leaf } from "lucide-react";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  
  // Checkout Form State
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "Karachi",
    paymentMethod: "COD", // COD, BankTransfer
  });

  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // Simulate order placement
    const randomOrderNumber = "SG-" + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(randomOrderNumber);
    setOrderComplete(true);
    clearCart();
  };

  return (
    <>
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {orderComplete ? (
          // Order Complete Page
          <div className="max-w-2xl mx-auto text-center space-y-6 py-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm">
            <div className="inline-flex p-4 rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400">
              <CheckCircle className="h-12 w-12" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Order Placed Successfully!</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Shukriya for choosing SehatGrow. Your health journey has officially started.
            </p>
            <div className="p-4 bg-gray-50 dark:bg-gray-950 rounded-xl inline-block border border-gray-100 dark:border-gray-800">
              <span className="text-xs text-gray-400 uppercase font-bold block">Order Number</span>
              <span className="font-mono text-xl font-bold text-brand-650 dark:text-brand-400">{orderNumber}</span>
            </div>
            <p className="text-sm text-gray-500">
              {formData.paymentMethod === "COD"
                ? "Our delivery partner will contact you soon for Cash on Delivery. Estimated delivery: 3-5 business days."
                : "Please transfer the amount to Bank Alfalah A/C 0129-948271827. Send screenshot to our WhatsApp after payment."}
            </p>
            <div className="pt-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg transition-colors gap-2"
              >
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>
        ) : cart.length > 0 ? (
          // Active Cart Page
          <div className="space-y-8">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Cart Items list */}
              <div className="lg:col-span-2 space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-5 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm"
                  >
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="w-16 h-16 bg-gray-100 dark:bg-gray-850 rounded-lg flex items-center justify-center flex-shrink-0">
                        <ShoppingBag className="h-6 w-6 text-gray-400" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base leading-tight">
                          {item.name}
                        </h3>
                        <span className="text-xs text-gray-500 block pt-0.5">Rs. {item.price} each</span>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-6 justify-between w-full sm:w-auto">
                      <div className="flex items-center border border-gray-300 dark:border-gray-850 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white block">
                          Rs. {item.price * item.quantity}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-red-650 hover:underline inline-flex items-center gap-1 pt-1 font-medium"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                  </div>
                ))}

                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 text-sm text-brand-600 font-semibold hover:underline"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Continue Shopping</span>
                </Link>
              </div>

              {/* Checkout Form Summary Column */}
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl shadow-sm space-y-6">
                <h3 className="font-bold text-gray-900 dark:text-white text-lg border-b border-gray-100 dark:border-gray-800/40 pb-3">
                  Checkout Details
                </h3>

                <form onSubmit={handleCheckout} className="space-y-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Ali Ahmed"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 03001234567"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. ali@gmail.com"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  {/* Address */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Delivery Address</label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="House No, Street, Area"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
                    />
                  </div>

                  {/* City Select */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">City</label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
                    >
                      <option value="Karachi">Karachi</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Quetta">Quetta</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                    </select>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">Payment Method</label>
                    <select
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 text-gray-900 dark:text-gray-100"
                    >
                      <option value="COD">Cash on Delivery (COD)</option>
                      <option value="BankTransfer">Bank Transfer</option>
                    </select>
                  </div>

                  {/* Summary & Price */}
                  <div className="border-t border-gray-100 dark:border-gray-800/40 pt-4 space-y-2 text-sm">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span>Rs. {cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Shipping</span>
                      <span className="text-green-600 dark:text-green-400 font-semibold">Free Delivery</span>
                    </div>
                    <div className="flex justify-between font-extrabold text-base pt-2 text-gray-900 dark:text-white border-t border-gray-50">
                      <span>Total</span>
                      <span>Rs. {cartTotal}</span>
                    </div>
                  </div>

                  {/* Place Order button */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>Place Order</span>
                  </button>
                </form>
              </div>

            </div>
          </div>
        ) : (
          // Empty Cart State
          <div className="max-w-md mx-auto text-center space-y-6 py-16 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm">
            <ShoppingBag className="mx-auto h-16 w-16 text-gray-400" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Cart is Empty</h2>
            <p className="text-gray-500">Add microgreens seeds, growing kits, or books to start growing.</p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg transition-colors"
              >
                <span>Browse Products</span>
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

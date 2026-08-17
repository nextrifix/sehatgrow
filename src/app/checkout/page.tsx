'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { supabase, isSupabaseConfigured } from '../../utils/supabase/client';
import { CheckCircle, CreditCard, ShieldCheck, MapPin, Truck, ChevronRight } from 'lucide-react';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();

  const [fullName, setFullName] = useState(user?.full_name || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Karachi');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'EasyPaisa' | 'Bank'>('COD');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [trxId, setTrxId] = useState('');
  const [loading, setLoading] = useState(false);

  const shippingCost = cartTotal > 1500 ? 0 : 150;
  const grandTotal = cartTotal + shippingCost;

  const pakCities = [
    'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 
    'Peshawar', 'Multan', 'Quetta', 'Sialkot', 'Gujranwala', 'Hyderabad'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !address) {
      alert('Please fill out all shipping details.');
      return;
    }
    if (paymentMethod !== 'COD' && !trxId.trim()) {
      alert('Please enter your transaction reference number.');
      return;
    }

    setLoading(true);
    let finalOrderId = 'SG-' + Math.floor(100000 + Math.random() * 900000);

    if (isSupabaseConfigured && user) {
      try {
        // 1. Create Address
        const { data: addrData, error: addrErr } = await supabase
          .from('addresses')
          .insert({
            user_id: user.id,
            full_name: fullName,
            phone: phone,
            address_line1: address,
            city: city,
            province: 'Punjab',
            postal_code: '54000',
            is_default: true
          })
          .select()
          .single();

        if (addrErr) throw addrErr;

        // 2. Create Order
        const { data: orderData, error: orderErr } = await supabase
          .from('orders')
          .insert({
            user_id: user.id,
            status: 'Pending',
            total_amount: grandTotal,
            shipping_address_id: addrData.id,
            billing_address_id: addrData.id
          })
          .select()
          .single();

        if (orderErr) throw orderErr;

        finalOrderId = orderData.id;

        // 3. Create Order Items
        const orderItemsToInsert = cart.map(item => ({
          order_id: finalOrderId,
          product_id: item.product.id,
          quantity: item.quantity,
          price: item.product.price
        }));

        const { error: itemsErr } = await supabase
          .from('order_items')
          .insert(orderItemsToInsert);

        if (itemsErr) throw itemsErr;

        // 4. Create Payment record
        const { error: payErr } = await supabase
          .from('payments')
          .insert({
            order_id: finalOrderId,
            amount: grandTotal,
            status: paymentMethod === 'COD' ? 'Pending' : 'Completed',
            payment_method: paymentMethod,
            transaction_id: trxId || null
          });

        if (payErr) throw payErr;

        // 5. Update Product Inventory stock
        for (const item of cart) {
          if (item.product.id.startsWith('prod-gen-')) continue;
          const currentStock = item.product.stock_count || 0;
          await supabase
            .from('products')
            .update({ stock_count: Math.max(0, currentStock - item.quantity) })
            .eq('id', item.product.id);
        }

      } catch (err: any) {
        console.error('Checkout error:', err);
        alert('Order placement failed: ' + (err.message || 'Unknown database error'));
        setLoading(false);
        return;
      }
    }

    setOrderId(finalOrderId);
    setIsSubmitted(true);
    setLoading(false);
    clearCart();
  };

  if (isSubmitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="glass rounded-3xl p-8 space-y-6 shadow-sm border border-emerald-100 dark:border-emerald-950">
          <CheckCircle className="h-16 w-16 text-emerald-600 mx-auto" />
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">Order Placed Successfully!</h1>
            <p className="text-sm text-zinc-550 dark:text-zinc-400">
              Shukriya for purchasing from SehatGrow. Your seeds and equipment will help you grow dense nutrition!
            </p>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80 text-sm space-y-2 text-left">
            <div className="flex justify-between">
              <span className="text-zinc-450">Order ID:</span>
              <span className="font-bold text-zinc-805 dark:text-white">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-455">Estimated Delivery:</span>
              <span className="font-semibold text-zinc-800 dark:text-zinc-200">2-4 Working Days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-455">Recipient:</span>
              <span className="font-semibold text-zinc-800 dark:text-zinc-200">{fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-455">Shipping City:</span>
              <span className="font-semibold text-zinc-800 dark:text-zinc-200">{city}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-455">Payment Method:</span>
              <span className="font-semibold text-zinc-805 dark:text-zinc-200">
                {paymentMethod === 'COD' ? 'Cash on Delivery (COD)' : paymentMethod === 'EasyPaisa' ? 'EasyPaisa / JazzCash' : 'Direct Bank Transfer'}
              </span>
            </div>
            {paymentMethod !== 'COD' && (
              <div className="flex justify-between">
                <span className="text-zinc-455 font-bold text-emerald-600 dark:text-emerald-400">Transaction ID:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{trxId}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-zinc-455">Total Amount:</span>
              <span className="font-extrabold text-brand-650">Rs. {grandTotal}</span>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <p className="text-xs text-zinc-450 dark:text-zinc-500">
              A verification SMS has been sent to {phone}. We will call you before dispatching.
            </p>
            <Link
              href="/plants"
              className="w-full inline-block py-3.5 rounded-2xl bg-brand-700 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 font-bold transition-all shadow-md"
            >
              Learn While You Wait: Plant Encyclopedia
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center space-x-2 text-xs text-zinc-400 dark:text-zinc-550 mb-6">
        <Link href="/cart" className="hover:underline">Cart</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-zinc-700 dark:text-zinc-350 font-medium">Checkout</span>
      </div>

      <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white mb-8">Checkout</h1>

      {cart.length > 0 ? (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping Form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass rounded-3xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <MapPin className="h-5 w-5 text-brand-650" /> Shipping Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-2">
                    Mobile Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 03001234567"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-2">
                  Complete Address
                  <span className="text-[10px] text-zinc-400 lowercase ml-1">(House #, Street #, Sector/Area)</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Complete shipping address"
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-2">
                  City
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-250 focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  {pakCities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="glass rounded-3xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-brand-650" /> Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className={`border rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all ${
                  paymentMethod === 'COD'
                    ? 'border-brand-600 bg-brand-50/20 dark:bg-brand-950/20'
                    : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="COD"
                    checked={paymentMethod === 'COD'}
                    onChange={() => setPaymentMethod('COD')}
                    className="sr-only"
                  />
                  <Truck className="h-6 w-6 text-brand-600 mb-2" />
                  <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Cash on Delivery</span>
                  <span className="text-[10px] text-zinc-400 mt-1">Pay at your doorstep</span>
                </label>

                <label className={`border rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all ${
                  paymentMethod === 'EasyPaisa'
                    ? 'border-brand-600 bg-brand-50/20 dark:bg-brand-950/20'
                    : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="EasyPaisa"
                    checked={paymentMethod === 'EasyPaisa'}
                    onChange={() => setPaymentMethod('EasyPaisa')}
                    className="sr-only"
                  />
                  <CreditCard className="h-6 w-6 text-emerald-600 mb-2" />
                  <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200">EasyPaisa / JazzCash</span>
                  <span className="text-[10px] text-zinc-400 mt-1">Mobile wallet transfer</span>
                </label>

                <label className={`border rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all ${
                  paymentMethod === 'Bank'
                    ? 'border-brand-600 bg-brand-50/20 dark:bg-brand-950/20'
                    : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="Bank"
                    checked={paymentMethod === 'Bank'}
                    onChange={() => setPaymentMethod('Bank')}
                    className="sr-only"
                  />
                  <CreditCard className="h-6 w-6 text-indigo-600 mb-2" />
                  <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Bank Transfer</span>
                  <span className="text-[10px] text-zinc-400 mt-1">HBL, Alfalah, Nayapay</span>
                </label>
              </div>

              {/* EasyPaisa Wallet Simulation Instructions (Milestone 4.1) */}
              {paymentMethod === 'EasyPaisa' && (
                <div className="bg-emerald-50/20 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-900/30 p-5 rounded-2xl space-y-3 mt-4 text-xs">
                  <span className="font-bold text-emerald-800 dark:text-emerald-450 uppercase tracking-wide block">EasyPaisa / JazzCash Instructions</span>
                  <p className="text-zinc-650 dark:text-zinc-400 leading-relaxed">
                    Please transfer the total amount of <strong>Rs. {grandTotal}</strong> to:
                    <br />
                    - <strong>EasyPaisa Number:</strong> 0300-1234567
                    <br />
                    - <strong>Account Name:</strong> SehatGrow Pvt Ltd
                  </p>
                  <div>
                    <label className="block font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-wider mb-2">
                      Enter 12-Digit Transaction ID (TRX ID)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 283948574839"
                      value={trxId}
                      onChange={(e) => setTrxId(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </div>
              )}

              {/* Bank Transfer Instructions (Milestone 4.1) */}
              {paymentMethod === 'Bank' && (
                <div className="bg-indigo-50/20 dark:bg-indigo-950/20 border border-indigo-250 dark:border-indigo-900/30 p-5 rounded-2xl space-y-3 mt-4 text-xs">
                  <span className="font-bold text-indigo-800 dark:text-indigo-400 uppercase tracking-wide block">Bank Transfer Instructions</span>
                  <p className="text-zinc-650 dark:text-zinc-400 leading-relaxed">
                    Please transfer the total amount of <strong>Rs. {grandTotal}</strong> to:
                    <br />
                    - <strong>Bank:</strong> Habib Bank Limited (HBL)
                    <br />
                    - <strong>Account Number:</strong> 1234-5678-9012-34
                    <br />
                    - <strong>IBAN:</strong> PK00 HABB 0012 3456 7890 1234
                  </p>
                  <div>
                    <label className="block font-bold text-zinc-455 dark:text-zinc-555 uppercase tracking-wider mb-2">
                      Enter Bank Transfer Reference / Reference Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter Reference details"
                      value={trxId}
                      onChange={(e) => setTrxId(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Checkout Review */}
          <div className="space-y-6">
            <div className="glass rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2 border-b border-zinc-100 dark:border-zinc-850 pb-2">
                Order Review
              </h3>
              <div className="divide-y divide-zinc-100 dark:divide-zinc-850">
                {cart.map((item) => (
                  <div key={item.product.id} className="py-3 flex justify-between text-xs items-center">
                    <div className="min-w-0 flex-1">
                      <span className="block font-bold text-zinc-700 dark:text-zinc-300 truncate">
                        {item.product.name}
                      </span>
                      <span className="block text-zinc-400 mt-0.5">Qty: {item.quantity}</span>
                    </div>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200 ml-4">
                      Rs. {item.product.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-zinc-100 dark:border-zinc-850 pt-4 space-y-2 text-xs">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal</span>
                  <span>Rs. {cartTotal}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Shipping Cost</span>
                  <span>{shippingCost === 0 ? 'FREE' : `Rs. ${shippingCost}`}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-zinc-900 dark:text-white border-t border-zinc-100 dark:border-zinc-850 pt-2">
                  <span>Grand Total</span>
                  <span className="text-brand-650 dark:text-brand-405">Rs. {grandTotal}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-brand-707 hover:bg-brand-800 text-white dark:bg-brand-600 dark:hover:bg-brand-500 shadow-md shadow-brand-500/15 font-bold flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
              >
                {loading ? 'Placing Order...' : `Place Order (${paymentMethod === 'COD' ? 'COD' : paymentMethod === 'EasyPaisa' ? 'EasyPaisa' : 'Bank Transfer'})`}
              </button>
              <div className="flex items-center justify-center space-x-1 text-[10px] text-zinc-405">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>SSL Secured & Verified seeds guarantee</span>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="glass text-center py-16 rounded-3xl max-w-sm mx-auto">
          <CheckCircle className="h-12 w-12 text-zinc-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">No Items to Checkout</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
            Your shopping cart is currently empty.
          </p>
          <Link
            href="/shop"
            className="inline-block mt-4 px-4 py-2 rounded-xl bg-brand-700 text-white text-xs font-semibold"
          >
            Go to Shop
          </Link>
        </div>
      )}
    </div>
  );
}

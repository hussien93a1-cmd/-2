import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Minus, Plus, Trash2, ArrowRight, MapPin, Phone, User, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function CartCheckoutScreen() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, orderType, clearCart, placeOrder, settings } = useStore();
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const deliveryFee = orderType === 'Delivery' ? (subtotal >= settings.freeDeliveryMinimum ? 0 : settings.fixedDeliveryFee) : 0;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (orderType === 'Delivery' && total < settings.minimumOrderAmount) {
      alert(`عذراً، الحد الأدنى للطلب هو ${settings.minimumOrderAmount} ${settings.currency}`);
      return;
    }
    
    placeOrder({
      customerName: name,
      customerPhone: phone,
      address,
      notes,
      orderType
    }, deliveryFee);
    
    setIsSuccess(true);
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="flex flex-col min-h-screen bg-light-gray items-center justify-center p-6">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
          <ShoppingBagEmptyIcon className="text-gray-400 w-12 h-12" />
        </div>
        <h2 className="text-xl font-bold mb-2">السلة فارغة</h2>
        <p className="text-gray-500 mb-6 text-center">لم تقم بإضافة أي طلبات للسلة بعد.</p>
        <button 
          onClick={() => navigate('/menu')}
          className="bg-primary text-dark font-bold px-8 py-3 rounded-full w-full max-w-xs"
        >
          تصفح القائمة
        </button>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="flex flex-col min-h-screen bg-light-gray items-center justify-center p-6"
      >
        <CheckCircle2 size={100} className="text-green-500 mb-6" />
        <h2 className="text-2xl font-bold mb-2 text-center">تم استلام طلبك بنجاح!</h2>
        <p className="text-gray-500 mb-6 text-center">جاري تحضير طلبك، سيتم التواصل معك قريباً.</p>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-light-gray">
      {/* Header */}
      <header className="bg-white px-6 py-4 shadow-sm flex items-center gap-4 sticky top-0 z-20">
        <button onClick={() => navigate('/menu')} className="p-2 bg-gray-100 rounded-full">
          <ArrowRight size={20} />
        </button>
        <h1 className="text-xl font-bold">السلة وإتمام الطلب</h1>
      </header>

      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-6">
        {/* Cart Items */}
        <section className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
          <h2 className="font-bold border-b pb-2">الطلبات ({cart.reduce((s,i) => s + i.quantity, 0)})</h2>
          {cart.map((item) => (
            <div key={item.product.id} className="flex gap-4">
              <img src={item.product.imageUrl} alt={item.product.name} className="w-16 h-16 object-cover rounded-xl" />
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-sm leading-tight">{item.product.name}</h3>
                  <button type="button" onClick={() => removeFromCart(item.product.id)} className="text-red-500 p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="font-bold text-primary-dark text-sm">{(item.product.price * item.quantity).toLocaleString()} IQD</span>
                  <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                    <button type="button" onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1 bg-white rounded-md shadow-sm">
                      <Minus size={14} />
                    </button>
                    <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1 bg-white rounded-md shadow-sm text-primary-dark">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Form Fields */}
        <section className="flex flex-col gap-4">
          <h2 className="font-bold">تفاصيل المستلم</h2>
          
          <div className="relative">
            <User className="absolute right-4 top-3.5 text-gray-400" size={20} />
            <input 
              type="text" 
              required={settings.requireCustomerName}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="الاسم الكامل"
              className="w-full bg-white rounded-xl py-3 pe-12 ps-4 focus:outline-none border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
            />
          </div>

          <div className="relative">
            <Phone className="absolute right-4 top-3.5 text-gray-400" size={20} />
            <input 
              type="tel" 
              required={settings.requireCustomerPhone}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="رقم الهاتف (مثال: 07.....)"
              className="w-full bg-white rounded-xl py-3 pe-12 ps-4 focus:outline-none border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary shadow-sm text-left"
              dir="ltr"
            />
          </div>

          {orderType === 'Delivery' && (
            <div className="relative">
              <MapPin className="absolute right-4 top-3.5 text-gray-400" size={20} />
              <input 
                type="text" 
                required={settings.requireCustomerAddress}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="العنوان بالكامل"
                className="w-full bg-white rounded-xl py-3 pe-12 ps-4 focus:outline-none border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
              />
            </div>
          )}

          {settings.enableOrderNotes && (
            <div>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="ملاحظات إضافية (اختياري)"
                className="w-full bg-white rounded-xl py-3 px-4 focus:outline-none border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary shadow-sm min-h-[100px] resize-none"
              />
            </div>
          )}
        </section>

        {/* Invoice Summary */}
        <section className="bg-dark text-white p-5 rounded-2xl flex flex-col gap-3">
          <div className="flex justify-between items-center text-gray-300 text-sm">
            <span>المجموع:</span>
            <span>{subtotal.toLocaleString()} IQD</span>
          </div>
          {orderType === 'Delivery' && (
            <div className="flex justify-between items-center text-gray-300 text-sm">
               <span>رسوم التوصيل:</span>
               <span>{deliveryFee.toLocaleString()} IQD</span>
            </div>
          )}
          <div className="flex justify-between items-center font-bold text-lg border-t border-gray-700 pt-3 mt-1">
            <span>الإجمالي:</span>
            <span className="text-primary">{total.toLocaleString()} IQD</span>
          </div>
        </section>

        <button 
          type="submit"
          className="w-full bg-primary text-dark font-bold text-lg py-4 rounded-xl shadow-lg hover:bg-primary-dark transition-all mt-2"
        >
          تأكيد وإرسال الطلب
        </button>
      </form>
    </div>
  );
}

function ShoppingBagEmptyIcon(props: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" height="24" 
      viewBox="0 0 24 24" fill="none" 
      stroke="currentColor" strokeWidth="2" 
      strokeLinecap="round" strokeLinejoin="round" 
      {...props}
    >
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  );
}

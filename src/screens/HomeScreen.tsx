import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { motion } from 'motion/react';
import { Settings, Bike, Store, UtensilsCrossed, ChevronLeft, Phone as PhoneIcon } from 'lucide-react';
import { OrderType } from '../types';

export function HomeScreen() {
  const navigate = useNavigate();
  const { setOrderType, settings } = useStore();

  const handleOrderTypeSelect = (type: OrderType) => {
    if (!settings.isOpen) {
      alert("عذراً، المطعم مغلق حالياً.");
      return;
    }
    setOrderType(type);
    navigate('/menu');
  };

  const PROMOS = [
    { id: 1, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80', title: 'عروض الغداء المميزة' },
    { id: 2, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80', title: 'تخفيض 20% على المشويات' }
  ];

  return (
    <div className="flex flex-col min-h-screen pb-10">
      {/* Header */}
      <header className="bg-primary px-6 py-6 rounded-b-[40px] shadow-sm relative z-10 flex flex-col items-center">
        <button 
          onClick={() => navigate('/admin')}
          className="absolute top-6 left-6 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
        >
          <Settings size={20} className="text-dark" />
        </button>
        {settings.whatsappNumber && (
           <a 
            href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="absolute top-6 right-6 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
          >
            <PhoneIcon size={20} className="text-dark" />
          </a>
        )}
        <div className="w-24 h-24 bg-white rounded-full shadow-md flex items-center justify-center mb-4 overflow-hidden border-4 border-white mt-4">
           <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-3xl font-bold text-dark mb-1">{settings.restaurantName}</h1>
        <p className="text-dark/80 text-sm font-semibold">أشهى المأكولات والمشويات الأصيلة</p>
      </header>

      {!settings.isOpen && (
        <div className="mx-6 mt-6 bg-red-50 border border-red-200 text-red-600 rounded-2xl p-4 text-center font-bold shadow-sm">
          المطعم مغلق حالياً، لا يمكن استقبال الطلبات.
        </div>
      )}

      {/* Promos */}
      <div className="px-6 mt-8">
        <h2 className="text-lg font-bold mb-4">العروض الحالية</h2>
        <div className="flex overflow-x-auto gap-4 hide-scrollbar pb-4 -mx-6 px-6 snap-x">
          {PROMOS.map(promo => (
            <motion.div 
              whileTap={{ scale: 0.98 }}
              key={promo.id} 
              className="min-w-[280px] h-40 rounded-2xl overflow-hidden relative shadow-md snap-start"
            >
              <img src={promo.image} alt={promo.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent flex items-end p-4">
                <h3 className="text-white font-bold text-lg">{promo.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Order Types */}
      <div className="px-6 mt-6 flex flex-col gap-4">
        <h2 className="text-lg font-bold mb-2">كيف تحب أن تستلم طلبك؟</h2>
        
        {settings.deliveryEnabled && (
          <OrderTypeCard 
            title="توصيل للمنزل" 
            subtitle="توصيل سريع أينما كنت"
            icon={<Bike size={32} />}
            onClick={() => handleOrderTypeSelect('Delivery')}
            delay={0.1}
            disabled={!settings.isOpen}
          />
        )}
        {settings.pickupEnabled && (
          <OrderTypeCard 
            title="استلام من الفرع" 
            subtitle="اطلب واجهة لاستلام الطلب بدون انتظار"
            icon={<Store size={32} />}
            onClick={() => handleOrderTypeSelect('Pickup')}
            delay={0.2}
            disabled={!settings.isOpen}
          />
        )}
        {settings.dineInEnabled && (
          <OrderTypeCard 
            title="داخل المطعم" 
            subtitle="استمتع بوجبتك على طاولتك"
            icon={<UtensilsCrossed size={32} />}
            onClick={() => handleOrderTypeSelect('Dine-In')}
            delay={0.3}
            disabled={!settings.isOpen}
          />
        )}
      </div>
    </div>
  );
}

function OrderTypeCard({ title, subtitle, icon, onClick, delay, disabled }: any) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      disabled={disabled}
      onClick={onClick}
      className={`flex items-center text-start gap-4 bg-white border border-gray-100 p-4 rounded-2xl shadow-sm transition-all group ${disabled ? 'opacity-60 cursor-not-allowed grayscale' : 'hover:shadow-md'}`}
    >
      <div className={`w-16 h-16 rounded-xl flex items-center justify-center transition-colors ${disabled ? 'bg-gray-100 text-gray-400' : 'bg-primary/10 text-primary-dark group-hover:bg-primary group-hover:text-dark'}`}>
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-bold text-dark">{title}</h3>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
      <ChevronLeft className={disabled ? 'text-gray-300' : 'text-gray-400 group-hover:text-primary-dark transition-colors'} />
    </motion.button>
  );
}

import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Search, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CategoryModel, ProductModel } from '../types';

export function MenuScreen() {
  const navigate = useNavigate();
  const { categories, products, cart, addToCart, settings } = useStore();
  
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');

  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = useMemo(() => {
    let filtered = products;
    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(p => p.name.includes(searchQuery) || p.description.includes(searchQuery));
    } else {
      filtered = filtered.filter(p => p.categoryId === activeCategory);
    }
    return filtered;
  }, [products, activeCategory, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-light-gray pb-24">
      {/* AppBar */}
      <header className="sticky top-0 z-20 bg-primary px-6 py-4 shadow-sm pb-6 rounded-b-[30px]">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate('/')} className="p-2 bg-white/20 rounded-full hover:bg-white/30">
            <ArrowRight size={20} />
          </button>
          <h1 className="text-xl font-bold flex-1">القائمة</h1>
        </div>
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="ابحث عن وجبتك المفضلة..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white rounded-full py-3 pe-12 ps-4 focus:outline-none shadow-sm font-medium"
          />
          <Search className="absolute top-3 right-4 text-gray-400" size={20} />
        </div>
      </header>

      {/* Categories Slider */}
      {searchQuery.trim() === '' && (
        <div className="px-6 mt-6">
          <div className="flex overflow-x-auto gap-3 hide-scrollbar pb-2 snap-x">
            {categories.filter(c => c.isVisible).map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`snap-start px-5 py-2.5 rounded-full whitespace-nowrap font-bold transition-all ${
                  activeCategory === cat.id 
                    ? 'bg-dark text-white shadow-md' 
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Products Grid */}
      <div className="px-6 mt-6 pb-20">
        <h2 className="text-lg font-bold mb-4">
          {searchQuery ? 'نتائج البحث' : categories.find(c => c.id === activeCategory)?.name || 'الطلبات'}
        </h2>
        
        {filteredProducts.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            لا توجد منتجات
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <AnimatePresence>
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAdd={() => addToCart(product)} 
                  disabled={!settings.isOpen}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
      {cartTotalItems > 0 && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-6 w-full max-w-md px-6 z-30"
          style={{ left: '50%', transform: 'translateX(-50%)' }} // To center floating button in max-w-md constraints
        >
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-dark text-white py-4 rounded-full shadow-xl flex items-center justify-between px-6 hover:bg-dark/90 active:scale-95 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <ShoppingBag size={24} className="text-primary" />
                <span className="absolute -top-2 -right-2 bg-primary text-dark text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartTotalItems}
                </span>
              </div>
              <span className="font-bold">عرض السلة</span>
            </div>
            <span className="font-bold text-primary">
              {cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0).toLocaleString()} IQD
            </span>
          </button>
        </motion.div>
      )}
    </div>
  );
}

function ProductCard({ product, onAdd, disabled }: { product: ProductModel, onAdd: () => void, disabled?: boolean, key?: any }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col ${!product.isAvailable ? 'opacity-60 grayscale' : ''}`}
    >
      <div className="h-32 bg-gray-100 relative">
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        {!product.isAvailable && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-md font-bold">
            غير متوفر
          </div>
        )}
      </div>
      <div className="p-3 flex-1 flex flex-col">
        <h3 className="font-bold text-sm mb-1 leading-tight">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-2 line-clamp-2">{product.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold text-primary-dark">{product.price.toLocaleString()} IQD</span>
        </div>
        <button 
          onClick={onAdd}
          disabled={!product.isAvailable || disabled}
          className="mt-3 w-full bg-primary text-dark font-bold py-2 rounded-xl text-sm disabled:opacity-50 hover:bg-primary-dark transition-colors"
        >
          {disabled ? 'مغلق' : 'إضافة'}
        </button>
      </div>
    </motion.div>
  );
}

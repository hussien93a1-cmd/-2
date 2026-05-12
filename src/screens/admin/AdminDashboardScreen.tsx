import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { Lock, LogOut, Package, ListTree, Settings, FileText, ArrowRight, Phone, MapPin, Search, Plus, Edit2, Trash2, Eye, EyeOff, X, Save, ImagePlus, MessageCircle } from 'lucide-react';
import { OrderModel, ProductModel, CategoryModel } from '../../types';

export function AdminDashboardScreen() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const [activeTab, setActiveTab] = useState<'orders'|'products'|'categories'|'settings'>('orders');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1231993') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('كلمة المرور غير صحيحة');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-dark p-6 relative">
        <button onClick={() => navigate('/')} className="absolute top-6 right-6 text-white/50 hover:text-white">
          <ArrowRight size={24} />
        </button>
        <div className="bg-white p-8 rounded-3xl w-full max-w-sm shadow-2xl flex flex-col items-center">
          <div className="w-16 h-16 bg-primary/20 text-primary-dark rounded-full flex items-center justify-center mb-4">
            <Lock size={32} />
          </div>
          <h1 className="text-xl font-bold mb-2">لوحة التحكم</h1>
          <p className="text-sm text-gray-500 mb-6 text-center">أدخل كلمة المرور للوصول إلى لوحة التحكم الخاصة بالمطعم.</p>
          
          <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="•••••••" 
              className="w-full bg-gray-50 p-4 border rounded-xl text-center font-mono tracking-[0.5em] focus:ring-2 focus:ring-primary focus:outline-none"
            />
            {error && <p className="text-red-500 text-xs text-center">{error}</p>}
            <button type="submit" className="w-full bg-primary text-dark font-bold py-4 rounded-xl">
              دخول
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-light-gray overflow-hidden">
      {/* Admin Header */}
      <header className="bg-dark text-white p-4 flex justify-between items-center z-10 shadow-md">
        <h1 className="font-bold text-lg flex items-center gap-2">
          <Settings className="text-primary" size={20} /> الإدارة
        </h1>
        <button onClick={() => setIsAuthenticated(false)} className="flex items-center gap-2 text-sm bg-white/10 px-3 py-1.5 rounded-lg hover:bg-white/20 transition-colors">
          خروج <LogOut size={16} />
        </button>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto p-4 w-full h-full pb-20">
        {activeTab === 'orders' && <OrdersTab />}
        {activeTab === 'products' && <ProductsTab />}
        {activeTab === 'categories' && <CategoriesTab />}
        {activeTab === 'settings' && <SettingsTab />}
      </div>

      {/* Bottom Nav */}
      <nav className="bg-white border-t border-gray-200 flex justify-around p-3 pb-safe absolute bottom-0 w-full z-10 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <NavButton active={activeTab === 'orders'} icon={<FileText />} label="الطلبات" onClick={() => setActiveTab('orders')} />
        <NavButton active={activeTab === 'products'} icon={<Package />} label="المنتجات" onClick={() => setActiveTab('products')} />
        <NavButton active={activeTab === 'categories'} icon={<ListTree />} label="الأصناف" onClick={() => setActiveTab('categories')} />
        <NavButton active={activeTab === 'settings'} icon={<Settings />} label="الإعدادات" onClick={() => setActiveTab('settings')} />
      </nav>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: any) {
  return (
    <button 
      onClick={onClick} 
      className={`flex flex-col items-center gap-1 p-2 rounded-xl w-16 transition-colors ${active ? 'text-primary-dark font-bold' : 'text-gray-400'}`}
    >
      {icon}
      <span className="text-[10px]">{label}</span>
    </button>
  );
}

// ----- Sub Views ----- //

function OrdersTab() {
  const { orders, updateOrderStatus } = useStore();
  const [filter, setFilter] = useState<string>('All');

  const filteredOrders = filter === 'All' 
    ? orders 
    : orders.filter(o => o.status === filter);

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="flex overflow-x-auto gap-2 hide-scrollbar pb-2 snap-x">
        {['All', 'New', 'Preparing', 'Ready', 'Out for delivery', 'Completed', 'Cancelled'].map(status => (
          <button 
            key={status}
            onClick={() => setFilter(status)}
            className={`snap-start px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${
              filter === status 
                ? 'bg-dark text-white' 
                : 'bg-white text-gray-600 border border-gray-200'
            }`}
          >
            {status === 'All' ? 'الكل' : statusAr(status)}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center p-10 text-gray-400">لا توجد طلبات</div>
      )}

      {filteredOrders.map(order => (
        <OrderCard key={order.id} order={order} updateStatus={updateOrderStatus} />
      ))}
    </div>
  );
}

function OrderCard({ order, updateStatus }: { order: OrderModel, updateStatus: any, key?: any }) {
  
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateStatus(order.id, e.target.value);
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3">
      <div className="flex justify-between items-start border-b pb-3">
        <div>
          <span className="bg-primary/20 text-primary-dark font-bold text-xs px-2 py-1 rounded-md mb-1 inline-block">
            {order.id}
          </span>
          <h3 className="font-bold">{order.customerName}</h3>
          <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <select 
            value={order.status}
            onChange={handleStatusChange}
            className={`text-xs font-bold px-2 py-1 object-center rounded-md border outline-none ${
              order.status === 'New' ? 'bg-blue-50 text-blue-600 border-blue-200' :
              order.status === 'Completed' ? 'bg-green-50 text-green-600 border-green-200' :
              order.status === 'Cancelled' ? 'bg-red-50 text-red-600 border-red-200' :
              'bg-yellow-50 text-yellow-600 border-yellow-200'
            }`}
          >
            <option value="New">جديد</option>
            <option value="Preparing">قيد التحضير</option>
            <option value="Ready">جاهز</option>
            <option value="Out for delivery">في الطريق</option>
            <option value="Completed">مكتمل</option>
            <option value="Cancelled">ملغي</option>
          </select>
          <span className="font-bold text-lg">{order.total.toLocaleString()} IQD</span>
        </div>
      </div>
      
      <div className="flex flex-col gap-2 text-sm text-gray-600 mb-2">
        <div className="flex items-center gap-2"><Phone size={14} className="text-gray-400" /> <span dir="ltr">{order.customerPhone}</span></div>
        {order.orderType === 'Delivery' && <div className="flex items-center gap-2"><MapPin size={14} className="text-gray-400" /> {order.address}</div>}
      </div>

      <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
        <h4 className="text-xs font-bold text-gray-500 mb-2">الطلبات ({order.orderType}):</h4>
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between text-sm mb-1 last:mb-0">
            <span>{item.quantity}x {item.product.name}</span>
          </div>
        ))}
        {order.notes && (
          <div className="mt-2 text-xs text-red-500 bg-red-50 p-2 rounded-lg">
            <strong>ملاحظات:</strong> {order.notes}
          </div>
        )}
      </div>
      
      <div className="flex gap-2 mt-1">
        <button onClick={() => window.location.href = `tel:${order.customerPhone}`} className="flex-1 bg-gray-100 text-dark font-bold py-2 rounded-xl text-sm hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
          <Phone size={16} /> اتصال
        </button>
        <button onClick={() => window.open(`https://wa.me/${order.customerPhone.replace(/^0/, '+964')}?text=${encodeURIComponent(`مرحباً ${order.customerName}، بخصوص طلبك (${order.id})...`)}`)} className="flex-1 bg-green-500 text-white font-bold py-2 rounded-xl text-sm hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
          <MessageCircle size={16} /> واتساب
        </button>
      </div>
    </div>
  );
}

function ProductsTab() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [formData, setFormData] = useState<Partial<ProductModel>>({});

  const handleEdit = (product: ProductModel) => {
    setEditingId(product.id);
    setIsAdding(false);
    setFormData(product);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    setFormData({
      id: `p_${Date.now()}`,
      categoryId: categories[0]?.id || '',
      name: '',
      description: '',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
      isAvailable: true
    });
  };

  const handleSave = () => {
    if (!formData.name || !formData.categoryId || formData.price === undefined) return;
    
    if (isAdding) {
      addProduct(formData as ProductModel);
    } else {
      updateProduct(formData as ProductModel);
    }
    
    setEditingId(null);
    setIsAdding(false);
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const base64 = await resizeImage(file);
      setFormData({ ...formData, imageUrl: base64 });
    } catch (err) {
      console.error('Failed to resize image', err);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-lg">المنتجات</h2>
        {!isAdding && !editingId && (
          <button onClick={handleAdd} className="bg-dark text-white p-2 rounded-full shadow-md hover:bg-dark/80"><Plus size={20} /></button>
        )}
      </div>

      {(isAdding || editingId) && (
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold">{isAdding ? 'إضافة منتج جديد' : 'تعديل المنتج'}</h3>
            <button onClick={handleCancel} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
          </div>
          
          <input 
            type="text" 
            placeholder="اسم المنتج" 
            value={formData.name || ''} 
            onChange={e => setFormData({...formData, name: e.target.value})}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <textarea 
            placeholder="الوصف" 
            value={formData.description || ''} 
            onChange={e => setFormData({...formData, description: e.target.value})}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 min-h-[80px] focus:outline-none focus:ring-1 focus:ring-primary resize-none"
          />
          <div className="flex gap-2">
            <input 
              type="number" 
              placeholder="السعر" 
              value={formData.price || ''} 
              onChange={e => setFormData({...formData, price: Number(e.target.value)})}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <select 
              value={formData.categoryId || ''}
              onChange={e => setFormData({...formData, categoryId: e.target.value})}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="" disabled>اختر التصنيف</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="رابط الصورة" 
              value={formData.imageUrl || ''} 
              onChange={e => setFormData({...formData, imageUrl: e.target.value})}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-left shrink-0 focus:outline-none focus:ring-1 focus:ring-primary min-w-0"
              dir="ltr"
            />
            <label className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-xl border border-gray-200 cursor-pointer flex items-center justify-center shrink-0 px-3 transition-colors">
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              <ImagePlus size={20} />
            </label>
          </div>
          <label className="flex items-center gap-2 mt-1">
            <input 
              type="checkbox" 
              checked={formData.isAvailable || false} 
              onChange={e => setFormData({...formData, isAvailable: e.target.checked})}
              className="rounded text-primary focus:ring-primary w-5 h-5"
            />
            <span className="text-sm font-bold">متوفر للطلب</span>
          </label>

          <button onClick={handleSave} className="w-full bg-primary text-dark font-bold py-3 text-sm rounded-xl mt-2 flex items-center justify-center gap-2">
            <Save size={18} /> حفظ المنتج
          </button>
        </div>
      )}

      {!isAdding && !editingId && (
        <div className="grid grid-cols-1 gap-3">
          {products.map(product => (
            <div key={product.id} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-center">
               <img src={product.imageUrl} alt={product.name} className={`w-16 h-16 rounded-xl object-cover ${!product.isAvailable ? 'grayscale opacity-50' : ''}`} />
               <div className="flex-1">
                 <h3 className="font-bold text-sm">{product.name}</h3>
                 <p className="text-xs text-gray-500">{categories.find(c => c.id === product.categoryId)?.name}</p>
                 <span className="font-bold text-primary-dark text-sm">{product.price} IQD</span>
               </div>
               <div className="flex flex-col gap-2">
                 <button onClick={() => handleEdit(product)} className="text-blue-500 bg-blue-50 p-2 rounded-lg hover:bg-blue-100"><Edit2 size={16} /></button>
                 <button onClick={() => {if(window.confirm('هل أنت متأكد من الحذف؟')) deleteProduct(product.id)}} className="text-red-500 bg-red-50 p-2 rounded-lg hover:bg-red-100"><Trash2 size={16} /></button>
               </div>
            </div>
          ))}
          {products.length === 0 && <div className="text-center p-10 text-gray-400">لا توجد منتجات</div>}
        </div>
      )}
    </div>
  );
}

function CategoriesTab() {
  const { categories, addCategory, updateCategory, deleteCategory } = useStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [formData, setFormData] = useState<Partial<CategoryModel>>({});

  const handleEdit = (category: CategoryModel) => {
    setEditingId(category.id);
    setIsAdding(false);
    setFormData(category);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    setFormData({
      id: `c_${Date.now()}`,
      name: '',
      imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80',
      isVisible: true,
      sortOrder: categories.length + 1
    });
  };

  const handleSave = () => {
    if (!formData.name) return;
    
    if (isAdding) {
      addCategory(formData as CategoryModel);
    } else {
      updateCategory(formData as CategoryModel);
    }
    
    setEditingId(null);
    setIsAdding(false);
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const base64 = await resizeImage(file);
      setFormData({ ...formData, imageUrl: base64 });
    } catch (err) {
      console.error('Failed to resize image', err);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-lg">الأصناف</h2>
        {!isAdding && !editingId && (
           <button onClick={handleAdd} className="bg-dark text-white p-2 rounded-full shadow-md hover:bg-dark/80"><Plus size={20} /></button>
        )}
      </div>

      {(isAdding || editingId) && (
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold">{isAdding ? 'إضافة صنف جديد' : 'تعديل الصنف'}</h3>
            <button onClick={handleCancel} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
          </div>
          
          <input 
            type="text" 
            placeholder="اسم الصنف" 
            value={formData.name || ''} 
            onChange={e => setFormData({...formData, name: e.target.value})}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <div className="flex gap-2">
            <input 
              type="number" 
              placeholder="الترتيب" 
              value={formData.sortOrder || ''} 
              onChange={e => setFormData({...formData, sortOrder: Number(e.target.value)})}
              className="w-24 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <input 
              type="text" 
              placeholder="رابط الصورة" 
              value={formData.imageUrl || ''} 
              onChange={e => setFormData({...formData, imageUrl: e.target.value})}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-left focus:outline-none focus:ring-1 focus:ring-primary min-w-0"
              dir="ltr"
            />
            <label className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-xl border border-gray-200 cursor-pointer flex items-center justify-center shrink-0 px-3 transition-colors">
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              <ImagePlus size={20} />
            </label>
          </div>
          <label className="flex items-center gap-2 mt-1">
            <input 
              type="checkbox" 
              checked={formData.isVisible || false} 
              onChange={e => setFormData({...formData, isVisible: e.target.checked})}
              className="rounded text-primary focus:ring-primary w-5 h-5"
            />
            <span className="text-sm font-bold">مرئي للزبائن</span>
          </label>

          <button onClick={handleSave} className="w-full bg-primary text-dark font-bold py-3 text-sm rounded-xl mt-2 flex items-center justify-center gap-2">
            <Save size={18} /> حفظ الصنف
          </button>
        </div>
      )}

      {!isAdding && !editingId && (
        <div className="grid grid-cols-1 gap-3">
          {categories.slice().sort((a,b) => a.sortOrder - b.sortOrder).map(category => (
            <div key={category.id} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-center">
               <img src={category.imageUrl} alt={category.name} className={`w-16 h-16 rounded-xl object-cover ${!category.isVisible ? 'grayscale opacity-50' : ''}`} />
               <div className="flex-1">
                 <h3 className="font-bold text-sm">{category.name}</h3>
                 <p className="text-xs font-mono text-gray-400">الترتيب: {category.sortOrder}</p>
               </div>
               <div className="flex items-center gap-2">
                 <div className={`p-2 rounded-lg ${category.isVisible ? 'text-green-500 bg-green-50' : 'text-gray-400 bg-gray-100'}`}>
                   {category.isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
                 </div>
                 <button onClick={() => handleEdit(category)} className="text-blue-500 bg-blue-50 p-2 rounded-lg hover:bg-blue-100"><Edit2 size={16} /></button>
                 <button onClick={() => {if(window.confirm('هل أنت متأكد من الحذف؟ سيتم حذف جميع المنتجات المرتبطة به.')) deleteCategory(category.id)}} className="text-red-500 bg-red-50 p-2 rounded-lg hover:bg-red-100"><Trash2 size={16} /></button>
               </div>
            </div>
          ))}
          {categories.length === 0 && <div className="text-center p-10 text-gray-400">لا توجد أصناف</div>}
        </div>
      )}
    </div>
  );
}

function statusAr(status: string) {
  switch(status) {
    case 'New': return 'جديد';
    case 'Preparing': return 'قيد التحضير';
    case 'Ready': return 'جاهز';
    case 'Out for delivery': return 'في الطريق';
    case 'Completed': return 'مكتمل';
    case 'Cancelled': return 'ملغي';
    default: return status;
  }
}

function SettingsTab() {
  const { settings, updateSettings } = useStore();
  const [activeSection, setActiveSection] = useState<'general' | 'checkout' | 'delivery' | 'orders'>('general');

  const handleUpdate = (key: keyof typeof settings, value: any) => {
    updateSettings({ [key]: value });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex overflow-x-auto gap-2 hide-scrollbar pb-2 snap-x">
        <button onClick={() => setActiveSection('general')} className={`snap-start px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${activeSection === 'general' ? 'bg-dark text-white' : 'bg-white text-gray-600 border'}`}>عام</button>
        <button onClick={() => setActiveSection('checkout')} className={`snap-start px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${activeSection === 'checkout' ? 'bg-dark text-white' : 'bg-white text-gray-600 border'}`}>الطلب والدفع</button>
        <button onClick={() => setActiveSection('delivery')} className={`snap-start px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${activeSection === 'delivery' ? 'bg-dark text-white' : 'bg-white text-gray-600 border'}`}>التوصيل</button>
        <button onClick={() => setActiveSection('orders')} className={`snap-start px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${activeSection === 'orders' ? 'bg-dark text-white' : 'bg-white text-gray-600 border'}`}>الطلبات</button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
        {activeSection === 'general' && (
          <>
            <h3 className="font-bold text-lg mb-2">إعدادات المطعم</h3>
            <label className="flex flex-col gap-1 text-sm font-bold">
              اسم المطعم
              <input type="text" value={settings.restaurantName} onChange={e => handleUpdate('restaurantName', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 font-normal focus:outline-none focus:ring-1 focus:ring-primary" />
            </label>
            <label className="flex flex-col gap-1 text-sm font-bold">
              اللون الرئيسي للتطبيق
              <div className="flex gap-2 items-center">
                <input type="color" value={settings.primaryColor} onChange={e => handleUpdate('primaryColor', e.target.value)} className="w-12 h-12 rounded-xl border border-gray-200 cursor-pointer" />
                <span className="font-mono text-gray-500 font-normal">{settings.primaryColor}</span>
              </div>
            </label>
            <label className="flex flex-col gap-1 text-sm font-bold">
              رقم الهاتف
              <input type="text" dir="ltr" value={settings.phone} onChange={e => handleUpdate('phone', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 font-normal text-left focus:outline-none focus:ring-1 focus:ring-primary" />
            </label>
            <label className="flex flex-col gap-1 text-sm font-bold">
              العنوان
              <input type="text" value={settings.address} onChange={e => handleUpdate('address', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 font-normal focus:outline-none focus:ring-1 focus:ring-primary" />
            </label>

            <div className="border-t pt-4 mt-2">
              <label className="flex items-center justify-between text-sm font-bold">
                <span>المطعم مفتوح لاستقبال الطلبات</span>
                <input type="checkbox" checked={settings.isOpen} onChange={e => handleUpdate('isOpen', e.target.checked)} className="rounded text-primary focus:ring-primary w-5 h-5" />
              </label>
              <label className="flex items-center justify-between text-sm font-bold mt-4">
                <span className="text-red-500">وضع الصيانة (إغلاق التطبيق)</span>
                <input type="checkbox" checked={settings.maintenanceMode} onChange={e => handleUpdate('maintenanceMode', e.target.checked)} className="rounded text-red-500 focus:ring-red-500 w-5 h-5" />
              </label>
            </div>
          </>
        )}

        {activeSection === 'checkout' && (
          <>
            <h3 className="font-bold text-lg mb-2">إعدادات الطلب</h3>
            <label className="flex items-center justify-between text-sm font-bold">
              تفعيل التوصيل
              <input type="checkbox" checked={settings.deliveryEnabled} onChange={e => handleUpdate('deliveryEnabled', e.target.checked)} className="rounded text-primary focus:ring-primary w-5 h-5" />
            </label>
            <label className="flex items-center justify-between text-sm font-bold">
              تفعيل الاستلام من الفرع
              <input type="checkbox" checked={settings.pickupEnabled} onChange={e => handleUpdate('pickupEnabled', e.target.checked)} className="rounded text-primary focus:ring-primary w-5 h-5" />
            </label>
            <label className="flex items-center justify-between text-sm font-bold">
              تفعيل الطلب الداخلي
              <input type="checkbox" checked={settings.dineInEnabled} onChange={e => handleUpdate('dineInEnabled', e.target.checked)} className="rounded text-primary focus:ring-primary w-5 h-5" />
            </label>
            
            <div className="border-t pt-4 mt-2">
              <h3 className="font-bold mb-3 text-sm text-gray-500">الحقول الإلزامية</h3>
              <label className="flex items-center justify-between text-sm font-bold mb-2">
                الاسم
                <input type="checkbox" checked={settings.requireCustomerName} onChange={e => handleUpdate('requireCustomerName', e.target.checked)} className="rounded text-primary focus:ring-primary w-5 h-5" />
              </label>
              <label className="flex items-center justify-between text-sm font-bold mb-2">
                رقم الهاتف
                <input type="checkbox" checked={settings.requireCustomerPhone} onChange={e => handleUpdate('requireCustomerPhone', e.target.checked)} className="rounded text-primary focus:ring-primary w-5 h-5" />
              </label>
              <label className="flex items-center justify-between text-sm font-bold mb-2">
                العنوان
                <input type="checkbox" checked={settings.requireCustomerAddress} onChange={e => handleUpdate('requireCustomerAddress', e.target.checked)} className="rounded text-primary focus:ring-primary w-5 h-5" />
              </label>
            </div>
          </>
        )}

        {activeSection === 'delivery' && (
          <>
            <h3 className="font-bold text-lg mb-2">أجور التوصيل</h3>
            <label className="flex flex-col gap-1 text-sm font-bold">
              سعر التوصيل الثابت ({settings.currency})
              <input type="number" value={settings.fixedDeliveryFee} onChange={e => handleUpdate('fixedDeliveryFee', Number(e.target.value))} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 font-normal focus:outline-none focus:ring-1 focus:ring-primary" />
            </label>
            <label className="flex flex-col gap-1 text-sm font-bold">
              الحد الأدنى للطلب ({settings.currency})
              <input type="number" value={settings.minimumOrderAmount} onChange={e => handleUpdate('minimumOrderAmount', Number(e.target.value))} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 font-normal focus:outline-none focus:ring-1 focus:ring-primary" />
            </label>
            <label className="flex flex-col gap-1 text-sm font-bold">
              توصيل مجاني للطلبات أكثر من ({settings.currency})
              <input type="number" value={settings.freeDeliveryMinimum} onChange={e => handleUpdate('freeDeliveryMinimum', Number(e.target.value))} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 font-normal focus:outline-none focus:ring-1 focus:ring-primary" />
            </label>
          </>
        )}

        {activeSection === 'orders' && (
          <>
            <h3 className="font-bold text-lg mb-2">نظام الطلبات</h3>
            <label className="flex flex-col gap-1 text-sm font-bold">
              بادئة رقم الطلب (مثال: ORD)
              <input type="text" dir="ltr" value={settings.orderPrefix} onChange={e => handleUpdate('orderPrefix', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 font-normal text-left focus:outline-none focus:ring-1 focus:ring-primary" />
            </label>
            <label className="flex items-center justify-between text-sm font-bold mt-4">
              إرسال الطلب عبر واتساب؟
              <input type="checkbox" checked={settings.enableWhatsAppOrders} onChange={e => handleUpdate('enableWhatsAppOrders', e.target.checked)} className="rounded text-primary focus:ring-primary w-5 h-5" />
            </label>
            <label className="flex items-center justify-between text-sm font-bold mt-4">
              قبول الطلبات تلقائياً؟
              <input type="checkbox" checked={settings.autoAcceptOrders} onChange={e => handleUpdate('autoAcceptOrders', e.target.checked)} className="rounded text-primary focus:ring-primary w-5 h-5" />
            </label>
          </>
        )}
      </div>
    </div>
  );
}

const resizeImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const img = new Image();
      img.src = reader.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.7));
        } else {
          resolve(reader.result as string);
        }
      };
      img.onerror = (e) => reject(e);
    };
    reader.onerror = (error) => reject(error);
  });
};
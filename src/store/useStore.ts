import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CategoryModel, ProductModel, CartItemModel, OrderType, OrderModel, AppSettings } from '../types';

export const DEFAULT_SETTINGS: AppSettings = {
  restaurantName: 'مطعم السعادة',
  logoUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=200&q=80',
  phone: '0700000000',
  whatsappNumber: '0700000000',
  address: 'العراق',
  currency: 'IQD',
  primaryColor: '#FFC107',
  isOpen: true,
  maintenanceMode: false,
  deliveryEnabled: true,
  pickupEnabled: true,
  dineInEnabled: true,
  fixedDeliveryFee: 3000,
  minimumOrderAmount: 0,
  freeDeliveryMinimum: 50000,
  deliveryRadiusKm: 10,
  feePerKm: 500,
  requireCustomerName: true,
  requireCustomerPhone: true,
  requireCustomerAddress: true,
  requireCustomerLocation: false,
  enableCoupons: false,
  enableWhatsAppOrders: true,
  enableOrderNotes: true,
  orderPrefix: 'ORD',
  startingOrderNumber: 1,
  autoAcceptOrders: false,
  adminPassword: '123'
};

interface AppState {
  // Settings
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  
  // Data
  categories: CategoryModel[];
  products: ProductModel[];
  orders: OrderModel[];
  
  // Cart & Order State
  orderType: OrderType;
  cart: CartItemModel[];
  
  // Actions - Customer
  setOrderType: (type: OrderType) => void;
  addToCart: (product: ProductModel) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (orderInfo: Omit<OrderModel, 'id' | 'items' | 'subtotal' | 'deliveryFee' | 'discount' | 'total' | 'status' | 'createdAt'>, customDeliveryFee?: number) => void;
  
  // Actions - Admin
  updateOrderStatus: (orderId: string, status: OrderModel['status']) => void;
  addProduct: (product: ProductModel) => void;
  updateProduct: (product: ProductModel) => void;
  deleteProduct: (productId: string) => void;
  addCategory: (category: CategoryModel) => void;
  updateCategory: (category: CategoryModel) => void;
  deleteCategory: (categoryId: string) => void;
}

const DEMO_CATEGORIES: CategoryModel[] = [
  { id: 'c1', name: 'قسم النفرات', imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', isVisible: true, sortOrder: 1 },
  { id: 'c2', name: 'قسم كباب الوزن', imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', isVisible: true, sortOrder: 2 },
  { id: 'c3', name: 'قسم الساندويش', imageUrl: 'https://images.unsplash.com/photo-1529144415895-6aaf8be872fb?w=400&q=80', isVisible: true, sortOrder: 3 },
  { id: 'c4', name: 'قسم المشروبات', imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80', isVisible: true, sortOrder: 4 },
  { id: 'c5', name: 'قسم الإضافات', imageUrl: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=400&q=80', isVisible: true, sortOrder: 5 },
];

const DEMO_PRODUCTS: ProductModel[] = [
  // قسم النفرات
  { id: 'p1_1', categoryId: 'c1', name: 'شيش كباب لحم', description: '', price: 2500, imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', isAvailable: true },
  { id: 'p1_2', categoryId: 'c1', name: 'نص نفر كباب لحم', description: '', price: 5000, imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', isAvailable: true },
  { id: 'p1_3', categoryId: 'c1', name: 'نفر كباب لحم', description: '', price: 10000, imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', isAvailable: true },
  { id: 'p1_4', categoryId: 'c1', name: 'شيش تكه لحم', description: '', price: 2500, imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', isAvailable: true },
  { id: 'p1_5', categoryId: 'c1', name: 'نص نفر تكه لحم', description: '', price: 6000, imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', isAvailable: true },
  { id: 'p1_6', categoryId: 'c1', name: 'نفر تكه لحم', description: '', price: 12000, imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', isAvailable: true },
  { id: 'p1_7', categoryId: 'c1', name: 'شيش معلاك', description: '', price: 3000, imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', isAvailable: true },
  { id: 'p1_8', categoryId: 'c1', name: 'نص نفر معلاك', description: '', price: 6000, imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', isAvailable: true },
  { id: 'p1_9', categoryId: 'c1', name: 'نفر معلاك', description: '', price: 12000, imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', isAvailable: true },
  { id: 'p1_10', categoryId: 'c1', name: 'شيش كباب دجاج', description: '', price: 2000, imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80', isAvailable: true },
  { id: 'p1_11', categoryId: 'c1', name: 'نص نفر كباب دجاج', description: '', price: 4000, imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80', isAvailable: true },
  { id: 'p1_12', categoryId: 'c1', name: 'نفر كباب دجاج', description: '', price: 8000, imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80', isAvailable: true },
  { id: 'p1_13', categoryId: 'c1', name: 'شيش تكه دجاج', description: '', price: 2000, imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80', isAvailable: true },
  { id: 'p1_14', categoryId: 'c1', name: 'نص نفر تكه دجاج', description: '', price: 4000, imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80', isAvailable: true },
  { id: 'p1_15', categoryId: 'c1', name: 'نفر تكه دجاج', description: '', price: 8000, imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80', isAvailable: true },

  // قسم كباب الوزن
  { id: 'p2_1', categoryId: 'c2', name: '1 كيلو كباب لحم', description: '', price: 24000, imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', isAvailable: true },
  { id: 'p2_2', categoryId: 'c2', name: 'نصف كيلو كباب لحم', description: '', price: 12000, imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', isAvailable: true },
  { id: 'p2_3', categoryId: 'c2', name: 'نصف كيلو مشكل', description: '', price: 10000, imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', isAvailable: true },
  { id: 'p2_4', categoryId: 'c2', name: '1 كيلو كباب دجاج', description: '', price: 14000, imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80', isAvailable: true },
  { id: 'p2_5', categoryId: 'c2', name: 'نصف كيلو دجاج', description: '', price: 7000, imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80', isAvailable: true },

  // قسم الساندويش (لفات)
  { id: 'p3_1', categoryId: 'c3', name: 'لفة كباب لحم', description: '', price: 2500, imageUrl: 'https://images.unsplash.com/photo-1529144415895-6aaf8be872fb?w=400&q=80', isAvailable: true },
  { id: 'p3_2', categoryId: 'c3', name: 'لفة تكه لحم', description: '', price: 2500, imageUrl: 'https://images.unsplash.com/photo-1529144415895-6aaf8be872fb?w=400&q=80', isAvailable: true },
  { id: 'p3_3', categoryId: 'c3', name: 'لفة معلاك', description: '', price: 2500, imageUrl: 'https://images.unsplash.com/photo-1529144415895-6aaf8be872fb?w=400&q=80', isAvailable: true },
  { id: 'p3_4', categoryId: 'c3', name: 'لفة تكه دجاج', description: '', price: 2000, imageUrl: 'https://images.unsplash.com/photo-1529144415895-6aaf8be872fb?w=400&q=80', isAvailable: true },
  { id: 'p3_5', categoryId: 'c3', name: 'لفة كباب دجاج', description: '', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1529144415895-6aaf8be872fb?w=400&q=80', isAvailable: true },

  // المشروبات الباردة
  { id: 'p4_1', categoryId: 'c4', name: 'كولا', description: '', price: 500, imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80', isAvailable: true },
  { id: 'p4_2', categoryId: 'c4', name: 'سبرايت', description: '', price: 500, imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80', isAvailable: true },
  { id: 'p4_3', categoryId: 'c4', name: 'فانتا', description: '', price: 500, imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80', isAvailable: true },
  { id: 'p4_4', categoryId: 'c4', name: 'لبن', description: '', price: 500, imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80', isAvailable: true },

  // المقبلات والاضافات
  { id: 'p5_1', categoryId: 'c5', name: 'صحن مقبلات صغير', description: '', price: 1000, imageUrl: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=400&q=80', isAvailable: true },
  { id: 'p5_2', categoryId: 'c5', name: 'صمون اضافي عدد 6', description: '', price: 1000, imageUrl: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=400&q=80', isAvailable: true },
  { id: 'p5_3', categoryId: 'c5', name: 'بطل ببسي كبير', description: '', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80', isAvailable: true }
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      settings: DEFAULT_SETTINGS,
      updateSettings: (newSettings) => set((state) => ({ settings: { ...state.settings, ...newSettings } })),
      
      categories: DEMO_CATEGORIES,
      products: DEMO_PRODUCTS,
      orders: [],
      
      orderType: null,
      cart: [],
      
      setOrderType: (type) => set({ orderType: type }),
      
      addToCart: (product) => {
        set((state) => {
          const existing = state.cart.find(item => item.product.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map(item => 
                item.product.id === product.id 
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              )
            };
          }
          return { cart: [...state.cart, { product, quantity: 1 }] };
        });
      },
      
      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter(item => item.product.id !== productId)
        }));
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set((state) => ({
          cart: state.cart.map(item =>
            item.product.id === productId ? { ...item, quantity } : item
          )
        }));
      },
      
      clearCart: () => set({ cart: [] }),
      
      placeOrder: (orderInfo, customDeliveryFee) => {
        set((state) => {
          const subtotal = state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
          
          let deliveryFee = 0;
          if (orderInfo.orderType === 'Delivery') {
             if (customDeliveryFee !== undefined) {
               deliveryFee = customDeliveryFee;
             } else {
               deliveryFee = subtotal >= state.settings.freeDeliveryMinimum ? 0 : state.settings.fixedDeliveryFee;
             }
          }
          
          const discount = 0; // future feature
          const total = subtotal + deliveryFee - discount;
          
          const newOrder: OrderModel = {
            id: `${state.settings.orderPrefix || 'ORD'}-${Math.floor(1000 + Math.random() * 9000)}`,
            ...orderInfo,
            items: [...state.cart],
            subtotal,
            deliveryFee,
            discount,
            total,
            status: state.settings.autoAcceptOrders ? 'Preparing' : 'New',
            createdAt: new Date().toISOString()
          };
          
          return {
            orders: [newOrder, ...state.orders],
            cart: [] // Clear cart after placing order
          };
        });
      },
      
      updateOrderStatus: (orderId, status) => set((state) => ({
        orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
      })),
      
      addProduct: (product) => set(state => ({ products: [...state.products, product] })),
      updateProduct: (product) => set(state => ({ products: state.products.map(p => p.id === product.id ? product : p) })),
      deleteProduct: (productId) => set(state => ({ products: state.products.filter(p => p.id !== productId) })),
      
      addCategory: (category) => set(state => ({ categories: [...state.categories, category] })),
      updateCategory: (category) => set(state => ({ categories: state.categories.map(c => c.id === category.id ? category : c) })),
      deleteCategory: (categoryId) => set(state => ({ categories: state.categories.filter(c => c.id !== categoryId) }))
    }),
    {
      name: 'food-delivery-storage',
    }
  )
);

export type CategoryModel = {
  id: string;
  name: string;
  imageUrl: string;
  isVisible: boolean;
  sortOrder: number;
};

export type ProductModel = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  isAvailable: boolean;
};

export type CartItemModel = {
  product: ProductModel;
  quantity: number;
};

export type OrderType = 'Delivery' | 'Pickup' | 'Dine-In' | null;

export type OrderModel = {
  id: string;
  customerName: string;
  customerPhone: string;
  address: string;
  notes?: string;
  orderType: OrderType;
  items: CartItemModel[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: 'New' | 'Preparing' | 'Ready' | 'Out for delivery' | 'Completed' | 'Cancelled';
  createdAt: string;
};

export type AppSettings = {
  restaurantName: string;
  logoUrl: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  currency: string;
  primaryColor: string;

  isOpen: boolean;
  maintenanceMode: boolean;

  deliveryEnabled: boolean;
  pickupEnabled: boolean;
  dineInEnabled: boolean;

  fixedDeliveryFee: number;
  minimumOrderAmount: number;
  freeDeliveryMinimum: number;
  deliveryRadiusKm: number;
  feePerKm: number;

  requireCustomerName: boolean;
  requireCustomerPhone: boolean;
  requireCustomerAddress: boolean;
  requireCustomerLocation: boolean;

  enableCoupons: boolean;
  enableWhatsAppOrders: boolean;
  enableOrderNotes: boolean;

  orderPrefix: string;
  startingOrderNumber: number;
  autoAcceptOrders: boolean;

  adminPassword: string;
};

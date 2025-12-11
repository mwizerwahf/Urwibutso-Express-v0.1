export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'burgers' | 'drinks' | 'sides' | 'combos';
  image: string;
  calories: number;
  prepTimeMins: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface VehicleInfo {
  make: string;
  model: string;
  color: string;
  plate: string;
  arrivalTime: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  savedVehicle?: VehicleInfo;
}

export type PaymentMethod = 'mtn_momo' | 'airtel_money' | 'card';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  vehicle: VehicleInfo;
  paymentMethod: PaymentMethod;
  paymentPhoneNumber?: string; // For Momo/Airtel
  status: 'received' | 'preparing' | 'ready' | 'delivered' | 'confirmed';
  timestamp: number;
}

export type ViewState = 'landing' | 'guest_login' | 'auth_user' | 'menu' | 'cart' | 'checkout' | 'orders' | 'status' | 'admin';

export type UserRole = 'guest' | 'user' | 'admin' | null;

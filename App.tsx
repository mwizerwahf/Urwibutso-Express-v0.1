import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  ChevronLeft, 
  Clock, 
  Car, 
  CreditCard, 
  MapPin, 
  CheckCircle,
  Plus,
  Minus,
  Utensils,
  Menu as MenuIcon,
  Search,
  User,
  Settings,
  Trash2,
  Edit2,
  Phone,
  LogOut,
  Bell,
  LayoutDashboard,
  ClipboardList,
  ChefHat,
  TrendingUp,
  DollarSign,
  ArrowRight,
  X,
  Home,
  List,
  Dices,
  History,
  ShieldCheck,
  Lock
} from 'lucide-react';
import { INITIAL_MENU_ITEMS, CATEGORIES, formatRWF } from './constants';
import { MenuItem, CartItem, Order, VehicleInfo, ViewState, UserRole, PaymentMethod, UserProfile } from './types';
import { AIRecommender } from './components/AIRecommender';

// --- HELPERS ---
const generateShortId = () => {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const letter = letters.charAt(Math.floor(Math.random() * letters.length));
  const num = Math.floor(Math.random() * 99).toString().padStart(2, '0');
  return `${letter}-${num}`;
};

// --- COMPONENTS ---

// 1. LANDING / LOGIN SCREEN
const LandingScreen = ({ 
  onGuestLogin, 
  onUserAuth, 
  onAdminLogin, 
  onTrackOrder 
}: { 
  onGuestLogin: () => void, 
  onUserAuth: () => void,
  onAdminLogin: () => void,
  onTrackOrder: (id: string) => void 
}) => {
  const [orderIdInput, setOrderIdInput] = useState('');

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1477505995830-58957fba3c82?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-gray-900/80 to-gray-900"></div>
      
      <div className="z-10 w-full max-w-md space-y-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="mb-10">
           <div className="bg-orange-600 w-20 h-20 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-xl shadow-orange-900/50">
             <Utensils size={40} className="text-white" />
           </div>
           <h1 className="text-5xl font-extrabold text-white tracking-tight mb-2">Urwibutso<span className="text-orange-500">Express</span></h1>
           <p className="text-gray-400 text-lg">Fuel for your car, food for your soul.</p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={onUserAuth}
            className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-700 transition-all shadow-lg shadow-orange-900/40 flex items-center justify-center gap-2"
          >
            <User size={20} /> Login / Create Account
          </button>

          <button 
            onClick={onGuestLogin}
            className="w-full bg-white text-gray-900 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg flex items-center justify-center gap-2"
          >
            <Car size={20} /> Continue as Guest
          </button>
          
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-gray-900 text-gray-500">Already ordered?</span>
            </div>
          </div>

          <div className="flex gap-2 bg-gray-800/50 p-1 rounded-xl border border-gray-700">
            <input 
              type="text" 
              placeholder="Order ID (e.g. K-42)" 
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value.toUpperCase())}
              className="flex-1 bg-transparent border-none px-4 text-white focus:outline-none placeholder-gray-500 font-mono tracking-widest uppercase"
            />
            <button 
              onClick={() => { if(orderIdInput) onTrackOrder(orderIdInput); }}
              className="bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
            >
              Track
            </button>
          </div>

          <button 
             onClick={onAdminLogin}
             className="text-gray-600 text-xs hover:text-white mt-12 block mx-auto transition-colors"
          >
            Restaurant Administration
          </button>
        </div>
      </div>
    </div>
  );
};

// 2a. GUEST LOGIN SCREEN (CIA Security)
const GuestLoginScreen = ({ onLogin, onCancel }: { onLogin: (user: UserProfile) => void, onCancel: () => void }) => {
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && pin.length >= 4) {
      onLogin({
        id: 'guest-' + Math.random().toString(36).substr(2, 5),
        name: name,
        email: '',
        phone: '',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col px-6 pt-10 max-w-md mx-auto animate-in slide-in-from-right">
       <button onClick={onCancel} className="mb-6 flex items-center text-gray-500 hover:text-gray-900 transition-colors"><ChevronLeft size={20}/> Back</button>
       
       <div className="mb-8">
         <div className="bg-orange-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-orange-600">
           <ShieldCheck size={24} />
         </div>
         <h2 className="text-3xl font-bold text-gray-900 mb-2">Guest Access</h2>
         <p className="text-gray-500">For your security, please create a temporary profile to protect your order details.</p>
       </div>

       <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Display Name</label>
            <input 
              required 
              placeholder="e.g. Driver 1" 
              className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-shadow" 
              value={name} 
              onChange={e => setName(e.target.value)} 
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider flex justify-between">
              <span>Temporary PIN</span>
              <span className="text-orange-600 font-normal normal-case flex items-center gap-1"><Lock size={12}/> 4+ digits</span>
            </label>
            <input 
              required 
              type="password" 
              placeholder="****" 
              minLength={4} 
              className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-shadow tracking-widest" 
              value={pin} 
              onChange={e => setPin(e.target.value)} 
            />
            <p className="text-xs text-gray-400">You will need this PIN to view your order receipt later.</p>
          </div>
          
          <button className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-gray-200 hover:bg-black mt-4 transition-transform active:scale-95">
            Start Ordering
          </button>
       </form>
    </div>
  );
}

// 2b. USER AUTH SCREEN
const UserAuthScreen = ({ onLogin, onCancel }: { onLogin: (user: UserProfile) => void, onCancel: () => void }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', plate: '', model: '', color: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user: UserProfile = {
      id: 'user-' + Math.random().toString(36).substr(2, 5),
      name: formData.name || 'User',
      email: formData.email,
      phone: formData.phone,
      savedVehicle: (formData.plate && formData.model) ? {
        make: '', 
        model: formData.model,
        color: formData.color,
        plate: formData.plate,
        arrivalTime: '5'
      } : undefined
    };
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col px-6 pt-10 max-w-md mx-auto">
      <button onClick={onCancel} className="mb-6 flex items-center text-gray-500 hover:text-gray-900 transition-colors"><ChevronLeft size={20}/> Back</button>
      
      <h2 className="text-3xl font-bold text-gray-900 mb-2">{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
      <p className="text-gray-500 mb-8">{isSignup ? 'Save your vehicle details for faster pit stops.' : 'Log in to access your saved vehicle.'}</p>

      <form onSubmit={handleSubmit} className="space-y-4 animate-in slide-in-from-bottom-5 duration-300">
        {isSignup && (
          <input 
            required 
            placeholder="Full Name" 
            className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all" 
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        )}
        <input 
          required 
          type="email" 
          placeholder="Email Address" 
          className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
          onChange={e => setFormData({...formData, email: e.target.value})}
        />
        <input 
          required 
          type="password" 
          placeholder="Password" 
          className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all" 
        />
        
        {isSignup && (
          <div className="pt-4 border-t border-gray-200">
             <p className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2"><Car size={16}/> Default Vehicle (Optional)</p>
             <div className="grid grid-cols-2 gap-3">
               <input placeholder="Model (e.g. Rav4)" className="p-3 bg-white border border-gray-200 rounded-lg outline-none" onChange={e => setFormData({...formData, model: e.target.value})} />
               <input placeholder="Color" className="p-3 bg-white border border-gray-200 rounded-lg outline-none" onChange={e => setFormData({...formData, color: e.target.value})} />
               <input placeholder="Plate Number" className="p-3 bg-white border border-gray-200 rounded-lg outline-none col-span-2" onChange={e => setFormData({...formData, plate: e.target.value})} />
             </div>
          </div>
        )}

        <button className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-200 hover:bg-orange-700 active:scale-95 transition-all mt-6">
          {isSignup ? 'Sign Up' : 'Log In'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button onClick={() => setIsSignup(!isSignup)} className="text-orange-600 font-semibold hover:text-orange-700">
          {isSignup ? 'Already have an account? Log In' : 'New here? Create Account'}
        </button>
      </div>
    </div>
  );
};

// 3. ADMIN DASHBOARD (Collapsible Sidebar)
const AdminDashboard = ({ 
  menuItems, 
  setMenuItems, 
  orders, 
  updateOrderStatus,
  onLogout 
}: { 
  menuItems: MenuItem[], 
  setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>,
  orders: Order[],
  updateOrderStatus: (orderId: string, status: Order['status']) => void,
  onLogout: () => void
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'kitchen' | 'menu'>('dashboard');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<MenuItem>>({});

  const handleDelete = (id: string) => {
    if (confirm('Delete this item?')) setMenuItems(prev => prev.filter(i => i.id !== id));
  };

  const handleSaveItem = () => {
    if (isEditing === 'new') {
      const newItem = { 
        ...editForm, 
        id: Math.random().toString(36).substr(2, 9),
        image: editForm.image || `https://picsum.photos/400/300?random=${Math.floor(Math.random() * 100)}`
      } as MenuItem;
      setMenuItems(prev => [...prev, newItem]);
    } else {
      setMenuItems(prev => prev.map(i => i.id === isEditing ? { ...i, ...editForm } as MenuItem : i));
    }
    setIsEditing(null);
    setEditForm({});
  };

  const startEdit = (item?: MenuItem) => {
    if (item) {
      setIsEditing(item.id);
      setEditForm(item);
    } else {
      setIsEditing('new');
      setEditForm({ category: 'burgers', price: 5000, prepTimeMins: 10 });
    }
  };

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrdersCount = orders.filter(o => o.status !== 'confirmed' && o.status !== 'delivered').length;
  const completedOrdersCount = orders.filter(o => o.status === 'confirmed').length;

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* COLLAPSIBLE SIDEBAR */}
      <aside className="bg-gray-900 text-white flex flex-col shadow-2xl z-20 w-20 hover:w-64 transition-all duration-300 group overflow-hidden absolute h-full md:relative">
        <div className="p-6 border-b border-gray-800 flex items-center gap-4 h-20">
          <div className="shrink-0">
             <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center font-bold text-lg">P</div>
          </div>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
             <h2 className="text-xl font-extrabold tracking-tight">Urwibutso<span className="text-orange-500">Admin</span></h2>
          </div>
        </div>
        
        <nav className="flex-1 p-3 space-y-2 mt-4">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-orange-600 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            <LayoutDashboard size={24} className="shrink-0" /> 
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-medium">Dashboard</span>
          </button>
          <button onClick={() => setActiveTab('kitchen')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${activeTab === 'kitchen' ? 'bg-orange-600 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            <ChefHat size={24} className="shrink-0" /> 
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-medium">Kitchen</span>
          </button>
          <button onClick={() => setActiveTab('menu')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${activeTab === 'menu' ? 'bg-orange-600 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            <ClipboardList size={24} className="shrink-0" /> 
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-medium">Menu</span>
          </button>
        </nav>

        <div className="p-3 border-t border-gray-800 mb-2">
          <button onClick={onLogout} className="w-full flex items-center gap-4 px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl transition-colors">
            <LogOut size={24} className="shrink-0" /> 
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-medium">Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto pl-20 md:pl-0">
        <header className="bg-white p-4 shadow-sm flex justify-between items-center sticky top-0 z-10">
           <h2 className="text-xl font-bold text-gray-800 capitalize ml-4 md:ml-0">{activeTab} Overview</h2>
        </header>

        <div className="p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                   <div className="p-4 bg-green-100 rounded-xl text-green-600"><DollarSign size={24} /></div>
                   <div><p className="text-gray-500 text-sm font-semibold">Total Revenue</p><h3 className="text-2xl font-bold text-gray-900">{formatRWF(totalRevenue)}</h3></div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                   <div className="p-4 bg-blue-100 rounded-xl text-blue-600"><TrendingUp size={24} /></div>
                   <div><p className="text-gray-500 text-sm font-semibold">Active Orders</p><h3 className="text-2xl font-bold text-gray-900">{activeOrdersCount}</h3></div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                   <div className="p-4 bg-orange-100 rounded-xl text-orange-600"><CheckCircle size={24} /></div>
                   <div><p className="text-gray-500 text-sm font-semibold">Completed</p><h3 className="text-2xl font-bold text-gray-900">{completedOrdersCount}</h3></div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100"><h3 className="font-bold text-gray-800">Recent Activity</h3></div>
                <div className="p-6 overflow-x-auto">
                    <table className="w-full text-left min-w-[600px]">
                      <thead>
                        <tr className="text-sm text-gray-500 border-b"><th className="pb-3">ID</th><th className="pb-3">Vehicle</th><th className="pb-3">Total</th><th className="pb-3">Status</th></tr>
                      </thead>
                      <tbody className="text-sm">
                         {orders.slice(-5).reverse().map(o => (
                           <tr key={o.id} className="border-b last:border-0 hover:bg-gray-50">
                             <td className="py-4 font-mono font-bold text-gray-900">{o.id}</td>
                             <td className="py-4">{o.vehicle.make} ({o.vehicle.color})</td>
                             <td className="py-4 font-semibold">{formatRWF(o.total)}</td>
                             <td className="py-4"><span className={`px-2 py-1 rounded text-xs font-bold uppercase ${o.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{o.status}</span></td>
                           </tr>
                         ))}
                      </tbody>
                    </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'kitchen' && (
            <div className="flex gap-4 overflow-x-auto pb-4 h-[calc(100vh-140px)]">
              {['received', 'preparing', 'ready', 'delivered'].map((status) => (
                <div key={status} className="flex-1 min-w-[280px] bg-gray-200/50 rounded-2xl flex flex-col max-h-full">
                  <div className={`p-4 font-bold uppercase text-xs tracking-wider border-b border-gray-200/50`}>
                    {status} ({orders.filter(o => o.status === status).length})
                  </div>
                  <div className="p-4 space-y-3 overflow-y-auto">
                    {orders.filter(o => o.status === status).map(order => (
                      <div key={order.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                         <div className="flex justify-between items-start mb-2">
                           <span className="font-mono text-lg font-bold bg-gray-100 px-2 py-1 rounded text-gray-900">{order.id}</span>
                           <span className="text-xs font-semibold text-gray-500">{new Date(order.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                         </div>
                         <div className="mb-3">
                           {order.items.map(i => <div key={i.id} className="text-sm text-gray-800 flex justify-between"><span>{i.quantity}x {i.name}</span></div>)}
                         </div>
                         <div className="flex gap-2 mt-2 pt-2 border-t border-gray-100">
                           {status === 'received' && <button onClick={() => updateOrderStatus(order.id, 'preparing')} className="flex-1 bg-orange-600 text-white text-xs py-2 rounded-lg font-bold">Start Cooking</button>}
                           {status === 'preparing' && <button onClick={() => updateOrderStatus(order.id, 'ready')} className="flex-1 bg-blue-600 text-white text-xs py-2 rounded-lg font-bold">Mark Ready</button>}
                           {status === 'ready' && <button onClick={() => updateOrderStatus(order.id, 'delivered')} className="flex-1 bg-green-600 text-white text-xs py-2 rounded-lg font-bold">Deliver</button>}
                         </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'menu' && (
            <div className="animate-in fade-in">
              <div className="flex justify-between mb-6">
                <div className="relative w-64">
                   <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                   <input className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Search items..." />
                </div>
                <button onClick={() => startEdit()} className="bg-gray-900 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-800">
                  <Plus size={18} /> Add Item
                </button>
              </div>

              {isEditing && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                  <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
                    <div className="flex justify-between items-center mb-4">
                       <h3 className="font-bold text-xl">{isEditing === 'new' ? 'New Item' : 'Edit Item'}</h3>
                       <button onClick={() => setIsEditing(null)} className="p-1 hover:bg-gray-100 rounded-full"><X size={20}/></button>
                    </div>
                    <div className="space-y-3">
                      <input className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500" placeholder="Name" value={editForm.name || ''} onChange={e => setEditForm({...editForm, name: e.target.value})} />
                      <textarea className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500" placeholder="Description" rows={3} value={editForm.description || ''} onChange={e => setEditForm({...editForm, description: e.target.value})} />
                      <div className="grid grid-cols-2 gap-2">
                        <input className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500" type="number" placeholder="Price (RWF)" value={editForm.price || ''} onChange={e => setEditForm({...editForm, price: parseFloat(e.target.value)})} />
                        <input className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500" type="number" placeholder="Prep Time (min)" value={editForm.prepTimeMins || ''} onChange={e => setEditForm({...editForm, prepTimeMins: parseFloat(e.target.value)})} />
                      </div>
                      <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500" value={editForm.category} onChange={e => setEditForm({...editForm, category: e.target.value as any})}>
                        {CATEGORIES.filter(c => c !== 'all').map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="flex gap-2 mt-6">
                      <button onClick={() => setIsEditing(null)} className="flex-1 py-3 bg-gray-100 font-semibold rounded-xl text-gray-600 hover:bg-gray-200">Cancel</button>
                      <button onClick={handleSaveItem} className="flex-1 py-3 bg-orange-600 text-white font-semibold rounded-xl hover:bg-orange-700">Save Item</button>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr><th className="p-4 text-sm font-semibold text-gray-600">Product</th><th className="p-4 text-sm font-semibold text-gray-600">Category</th><th className="p-4 text-sm font-semibold text-gray-600">Price</th><th className="p-4 text-sm font-semibold text-gray-600 text-right">Actions</th></tr>
                  </thead>
                  <tbody>
                    {menuItems.map(item => (
                      <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50/50">
                        <td className="p-4 flex items-center gap-3"><img src={item.image} className="w-10 h-10 rounded-lg object-cover bg-gray-200" alt="" /><span className="font-semibold text-gray-900">{item.name}</span></td>
                        <td className="p-4"><span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 uppercase font-bold">{item.category}</span></td>
                        <td className="p-4 font-mono text-gray-600">{formatRWF(item.price)}</td>
                        <td className="p-4 text-right space-x-2">
                          <button onClick={() => startEdit(item)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={18} /></button>
                          <button onClick={() => handleDelete(item.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// 4. MENU COMPONENT
const Menu = ({ 
  items, 
  onAddToCart, 
  cartItemCount,
  onLogout,
  userProfile
}: { 
  items: MenuItem[]; 
  onAddToCart: (item: MenuItem) => void;
  cartItemCount: number;
  onLogout: () => void;
  userProfile?: UserProfile | null;
}) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [luckyModalItem, setLuckyModalItem] = useState<MenuItem | null>(null);

  const filteredItems = items.filter(i => {
    const matchesCategory = activeCategory === 'all' || i.category === activeCategory;
    const matchesSearch = i.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          i.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleFeelingLucky = () => {
     const randomItem = items[Math.floor(Math.random() * items.length)];
     setLuckyModalItem(randomItem);
  };

  return (
    <div className="pb-24">
       <header className="sticky top-0 z-10 bg-white shadow-sm pb-2">
          <div className="px-4 py-3 flex justify-between items-center">
             <div className="flex items-center gap-2">
                <div className="bg-orange-600 p-1.5 rounded-lg"><Utensils size={20} className="text-white" /></div>
                <h1 className="font-extrabold text-xl tracking-tight text-gray-900">Urwibutso<span className="text-orange-600">Express</span></h1>
             </div>
             <div className="flex items-center gap-2">
                {userProfile && <span className="text-xs font-semibold text-gray-700 bg-orange-50 px-2 py-1 rounded-md">Hi, {userProfile.name.split(' ')[0]}</span>}
                <button onClick={onLogout} className="text-xs font-semibold text-red-500 bg-red-50 px-3 py-1.5 rounded-full hover:bg-red-100 flex items-center gap-1">
                  <LogOut size={12}/> Logout
                </button>
             </div>
          </div>
          
          <div className="px-4 pb-2">
             <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search burgers, drinks..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
             </div>
          </div>
       </header>

       {/* LUCKY ITEM MODAL */}
       {luckyModalItem && (
         <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-6 animate-in fade-in">
           <div className="bg-white rounded-3xl p-6 w-full max-w-sm text-center relative shadow-2xl animate-in zoom-in-95">
              <button onClick={() => setLuckyModalItem(null)} className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full"><X size={20}/></button>
              <div className="text-4xl mb-4">🎲</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Feeling Lucky?</h3>
              <p className="text-gray-500 mb-6">We picked this just for you:</p>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100">
                <img src={luckyModalItem.image} className="w-full h-32 object-cover rounded-lg mb-3" />
                <h4 className="font-bold text-lg">{luckyModalItem.name}</h4>
                <p className="text-orange-600 font-bold">{formatRWF(luckyModalItem.price)}</p>
              </div>

              <button 
                onClick={() => { onAddToCart(luckyModalItem); setLuckyModalItem(null); }}
                className="w-full bg-orange-600 text-white py-3 rounded-xl font-bold mb-3 shadow-lg shadow-orange-200"
              >
                Yes, Add to Order!
              </button>
              <button 
                onClick={handleFeelingLucky}
                className="w-full bg-white text-gray-900 border border-gray-200 py-3 rounded-xl font-bold"
              >
                Spin Again
              </button>
           </div>
         </div>
       )}

      <div className="py-3 px-4 flex items-center gap-3 overflow-x-auto no-scrollbar mb-2">
        <button 
           onClick={handleFeelingLucky}
           className="px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap bg-purple-100 text-purple-700 flex items-center gap-1 active:scale-95 transition-transform"
        >
          <Dices size={16} /> I'm Feeling Lucky
        </button>
        <div className="w-px h-6 bg-gray-200 flex-shrink-0"></div>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat 
                ? 'bg-orange-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(item => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full animate-in fade-in zoom-in-95 duration-300">
            <div className="relative h-48 w-full group">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-xs font-bold text-gray-800 shadow-sm flex items-center gap-1">
                <Clock size={12} className="text-orange-500" /> {item.prepTimeMins} min
              </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-gray-900 leading-tight">{item.name}</h3>
                <span className="font-bold text-orange-600 text-lg">{formatRWF(item.price)}</span>
              </div>
              <p className="text-gray-500 text-sm mb-4 flex-grow line-clamp-2">{item.description}</p>
              <button 
                onClick={() => onAddToCart(item)}
                className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold active:scale-95 transition-transform flex items-center justify-center gap-2 hover:bg-gray-800"
              >
                <Plus size={18} /> Add to Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 5. CART COMPONENT
const Cart = ({ 
  cart, 
  updateQuantity, 
  onCheckout
}: { 
  cart: CartItem[]; 
  updateQuantity: (id: string, delta: number) => void; 
  onCheckout: () => void;
}) => {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center px-8 animate-in fade-in">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <ShoppingCart size={40} className="text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-500">Looks like you haven't added any snacks yet.</p>
      </div>
    );
  }

  return (
    <div className="pb-32 px-4 pt-4 animate-in slide-in-from-right duration-300">
      <h2 className="text-2xl font-bold mb-6">Your Order</h2>
      <div className="space-y-4">
        {cart.map(item => (
          <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
            <div className="flex-grow">
              <h3 className="font-bold text-gray-900">{item.name}</h3>
              <p className="text-orange-600 font-semibold">{formatRWF(item.price * item.quantity)}</p>
              <div className="flex items-center gap-3 mt-3">
                <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"><Minus size={14} /></button>
                <span className="font-semibold w-6 text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"><Plus size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-xl max-w-3xl mx-auto z-10">
        <div className="flex justify-between mb-4 text-lg font-bold"><span>Total</span><span>{formatRWF(total)}</span></div>
        <button onClick={onCheckout} className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-200 active:scale-[0.98] transition-transform flex justify-center items-center gap-2">
            Proceed to Checkout <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

// 6. ORDERS HISTORY COMPONENT
const OrdersHistory = ({ orders, onViewStatus }: { orders: Order[], onViewStatus: (id: string) => void }) => {
    if (orders.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center px-8 animate-in fade-in">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <History size={40} className="text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">No Past Orders</h2>
                <p className="text-gray-500">Your pit stop history is clean.</p>
            </div>
        );
    }

    return (
        <div className="px-4 pt-6 pb-24 animate-in slide-in-from-right duration-300">
            <h2 className="text-2xl font-bold mb-6">My Pit Stops</h2>
            <div className="space-y-4">
                {orders.slice().reverse().map(order => (
                    <div key={order.id} onClick={() => onViewStatus(order.id)} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 active:scale-[0.99] transition-transform cursor-pointer">
                        <div className="flex justify-between items-center mb-3">
                            <span className="font-mono text-xl font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded">{order.id}</span>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                                order.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
                                order.status === 'delivered' ? 'bg-purple-100 text-purple-700' :
                                'bg-orange-100 text-orange-700'
                            }`}>
                                {order.status}
                            </span>
                        </div>
                        <div className="text-sm text-gray-600 mb-3">
                           {order.items.map(i => i.name).join(', ')}
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-400">{new Date(order.timestamp).toLocaleDateString()}</span>
                            <span className="font-bold text-gray-900">{formatRWF(order.total)}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// 7. CHECKOUT COMPONENT
const Checkout = ({ 
  cartTotal, 
  onConfirmOrder, 
  onBack,
  userProfile
}: { 
  cartTotal: number; 
  onConfirmOrder: (vehicle: VehicleInfo, paymentMethod: PaymentMethod, phoneNumber?: string) => void;
  onBack: () => void;
  userProfile?: UserProfile | null;
}) => {
  const [vehicle, setVehicle] = useState<VehicleInfo>({
    make: userProfile?.savedVehicle?.make || '',
    model: userProfile?.savedVehicle?.model || '',
    color: userProfile?.savedVehicle?.color || '',
    plate: userProfile?.savedVehicle?.plate || '',
    arrivalTime: '5'
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mtn_momo');
  const [phoneNumber, setPhoneNumber] = useState(userProfile?.phone || '');

  const isValid = vehicle.model && vehicle.color && vehicle.plate && 
                  (paymentMethod === 'card' || phoneNumber.length >= 10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) onConfirmOrder(vehicle, paymentMethod, phoneNumber);
  };

  return (
    <div className="pb-32 px-4 pt-4 animate-in slide-in-from-right duration-300">
      <button onClick={onBack} className="flex items-center text-gray-500 mb-6 hover:text-gray-900 transition-colors">
        <ChevronLeft size={20} /> Back to Cart
      </button>

      <h2 className="text-2xl font-bold mb-2">Vehicle Details</h2>
      <p className="text-gray-500 mb-6 text-sm">We bring the food to your car. Help us spot you!</p>

      {userProfile?.savedVehicle && (
        <div className="bg-orange-50 border border-orange-100 p-3 rounded-lg mb-4 flex gap-2 items-start text-sm text-orange-800">
           <CheckCircle size={16} className="mt-0.5 shrink-0" />
           <p>We've auto-filled your saved vehicle details.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-2 text-indigo-900 font-semibold border-b pb-2 mb-2">
            <Car size={20} /> Car Information
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">Make</label>
              <input 
                type="text" 
                placeholder="e.g. Toyota"
                className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                value={vehicle.make}
                onChange={e => setVehicle({...vehicle, make: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">Model</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Rav4"
                className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                value={vehicle.model}
                onChange={e => setVehicle({...vehicle, model: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">Color</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Silver"
                className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                value={vehicle.color}
                onChange={e => setVehicle({...vehicle, color: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">License Plate</label>
              <input 
                type="text" 
                required
                placeholder="ABC 123"
                className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                value={vehicle.plate}
                onChange={e => setVehicle({...vehicle, plate: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-indigo-900 font-semibold border-b pb-2 mb-4">
                <Clock size={20} /> Arrival
            </div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Minutes until arrival</label>
            <select 
                className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                value={vehicle.arrivalTime}
                onChange={e => setVehicle({...vehicle, arrivalTime: e.target.value})}
            >
                <option value="5">5 Minutes</option>
                <option value="10">10 Minutes</option>
                <option value="15">15 Minutes</option>
                <option value="20">20 Minutes</option>
                <option value="30+">30+ Minutes</option>
            </select>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-indigo-900 font-semibold border-b pb-2 mb-4">
                <CreditCard size={20} /> Payment (RWF)
            </div>
            
            <div className="grid grid-cols-3 gap-2 mb-4">
              <button 
                type="button"
                onClick={() => setPaymentMethod('mtn_momo')}
                className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'mtn_momo' ? 'border-yellow-400 bg-yellow-50 text-gray-900' : 'border-gray-200 text-gray-400'}`}
              >
                <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
                <span className="text-xs font-bold">MTN</span>
              </button>
              <button 
                 type="button"
                 onClick={() => setPaymentMethod('airtel_money')}
                 className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'airtel_money' ? 'border-red-500 bg-red-50 text-gray-900' : 'border-gray-200 text-gray-400'}`}
              >
                <div className="w-4 h-4 rounded-full bg-red-500"></div>
                <span className="text-xs font-bold">Airtel</span>
              </button>
              <button 
                 type="button"
                 onClick={() => setPaymentMethod('card')}
                 className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50 text-gray-900' : 'border-gray-200 text-gray-400'}`}
              >
                <CreditCard size={16} />
                <span className="text-xs font-bold">Card</span>
              </button>
            </div>

            {paymentMethod !== 'card' && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <label className="block text-xs font-semibold text-gray-500 mb-1">Mobile Money Number</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-3.5 text-gray-400" />
                  <input 
                    type="tel" 
                    placeholder="07..."
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full pl-10 p-3 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                  <CheckCircle size={12} /> Prompts payment on your phone
                </p>
              </div>
            )}
            
            {paymentMethod === 'card' && (
               <p className="text-sm text-gray-500 italic bg-gray-50 p-3 rounded-lg">Card terminal will be brought to your car.</p>
            )}
        </div>

        <div className="fixed bottom-20 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-xl z-10 max-w-3xl mx-auto">
            <div className="flex justify-between mb-2 text-sm text-gray-500">
                <span>Subtotal</span>
                <span>{formatRWF(cartTotal)}</span>
            </div>
            <div className="flex justify-between mb-4 text-xl font-bold">
                <span>Total to Pay</span>
                <span>{formatRWF(cartTotal)}</span>
            </div>
            <button 
                type="submit"
                disabled={!isValid}
                className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${
                    isValid 
                    ? 'bg-green-600 text-white shadow-green-200 active:scale-[0.98]' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
            >
                Confirm & Pre-Order
            </button>
        </div>
      </form>
    </div>
  );
};

// 8. ORDER STATUS COMPONENT
const OrderStatus = ({ 
  order, 
  onNewOrder,
  onConfirmReceipt,
  isGuest
}: { 
  order: Order; 
  onNewOrder: () => void;
  onConfirmReceipt: () => void;
  isGuest: boolean;
}) => {
    
    // Status Logic
    const getStatusInfo = (status: Order['status']) => {
        switch(status) {
            case 'received': return { label: 'Order Placed', color: 'text-gray-500', desc: 'Waiting for restaurant...' };
            case 'preparing': return { label: 'Preparing', color: 'text-orange-500', desc: 'Chefs are cooking your fuel.' };
            case 'ready': return { label: 'Ready for Pickup', color: 'text-blue-600', desc: 'Look for the runner!' };
            case 'delivered': return { label: 'Handed Over', color: 'text-purple-600', desc: 'Enjoy your meal!' };
            case 'confirmed': return { label: 'Completed', color: 'text-green-600', desc: 'Drive safely!' };
            default: return { label: 'Unknown', color: 'text-gray-500', desc: '' };
        }
    };

    const statusInfo = getStatusInfo(order.status);

    return (
        <div className="flex flex-col h-full min-h-[calc(100vh-60px)] bg-gray-50 animate-in fade-in pb-24">
             <div className="p-4 flex justify-between items-center bg-white shadow-sm z-10">
                 <div className="text-sm font-bold text-gray-400">Order ID: <span className="text-gray-900 font-mono text-lg ml-1">{order.id}</span></div>
                 {isGuest && <button onClick={onNewOrder} className="text-sm text-orange-600 font-semibold bg-orange-50 px-3 py-1.5 rounded-full">New Order</button>}
             </div>

            <div className="flex-grow flex flex-col items-center justify-center p-8 text-center">
                <div className="mb-8 relative animate-in zoom-in duration-500">
                    <div className={`w-48 h-48 rounded-full border-8 flex items-center justify-center bg-white shadow-inner transition-colors duration-500 ${
                        order.status === 'confirmed' ? 'border-green-200' : 'border-gray-100'
                    }`}>
                        <div className="text-center">
                            {order.status === 'confirmed' ? (
                                <CheckCircle size={64} className="text-green-500 mx-auto mb-2" />
                            ) : (
                                <div className={`text-4xl font-bold ${statusInfo.color} mb-1`}>
                                   {order.status === 'received' && '10%'}
                                   {order.status === 'preparing' && '50%'}
                                   {order.status === 'ready' && '90%'}
                                   {order.status === 'delivered' && '99%'}
                                </div>
                            )}
                            <p className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                                {statusInfo.label}
                            </p>
                        </div>
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    {order.status === 'ready' ? "We see your car!" : statusInfo.desc}
                </h1>
                
                {order.status === 'delivered' && (
                  <div className="w-full max-w-xs mx-auto mb-6 bg-purple-50 p-4 rounded-xl border border-purple-100 animate-bounce-slow">
                     <p className="font-bold text-purple-900 mb-2">Did you receive your food?</p>
                     <button 
                       onClick={onConfirmReceipt}
                       className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold shadow-lg shadow-purple-200 active:scale-95 transition-transform"
                     >
                       Yes, I have it!
                     </button>
                  </div>
                )}

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 w-full max-w-sm text-left">
                    <div className="flex items-start gap-4 mb-4">
                        <MapPin className="text-orange-500 mt-1" />
                        <div>
                            <p className="font-bold text-gray-900">Pickup Zone A</p>
                            <p className="text-sm text-gray-500">Highway 101 Rest Stop</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Car className="text-indigo-600 mt-1" />
                        <div>
                            <p className="font-bold text-gray-900">{order.vehicle.color} {order.vehicle.make}</p>
                            <p className="text-sm text-gray-500">Arrival in {order.vehicle.arrivalTime} mins</p>
                        </div>
                    </div>
                </div>
            </div>

            {order.status === 'preparing' && (
                <div className="p-4 text-center text-xs text-gray-400">
                    Notification sent to {order.paymentPhoneNumber || 'your device'} when ready.
                </div>
            )}
        </div>
    );
};


// --- MAIN APP COMPONENT ---

function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  
  // Data State
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  
  // Navigation State
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

  // --- Handlers ---

  const handleGuestLogin = () => {
    setView('guest_login');
  };

  const handleGuestAuthenticated = (user: UserProfile) => {
    setUserRole('guest');
    setUserProfile(user);
    setView('menu');
  };

  const handleUserAuth = (user: UserProfile) => {
    setUserRole('user');
    setUserProfile(user);
    setView('menu');
  };

  const handleAdminLogin = () => {
    setUserRole('admin');
    setView('admin');
  };

  const handleTrackOrder = (id: string) => {
    const order = orders.find(o => o.id === id);
    if (order) {
      setActiveOrderId(order.id);
      setView('status');
      setUserRole('guest'); // Implicit guest role for tracking
    } else {
      alert("Order not found!");
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setUserProfile(null);
    setView('landing');
    setCart([]);
    setActiveOrderId(null);
  };

  const handleAddToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) return { ...item, quantity: Math.max(0, item.quantity + delta) };
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleConfirmOrder = (vehicle: VehicleInfo, paymentMethod: PaymentMethod, phoneNumber?: string) => {
    const newOrder: Order = {
      id: generateShortId(),
      items: cart,
      total: cart.reduce((sum, i) => sum + (i.price * i.quantity), 0),
      vehicle,
      paymentMethod,
      paymentPhoneNumber: phoneNumber,
      status: 'received',
      timestamp: Date.now()
    };
    
    setOrders(prev => [...prev, newOrder]);
    setActiveOrderId(newOrder.id);
    setCart([]);
    setView('status');
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const activeOrder = orders.find(o => o.id === activeOrderId);
  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // --- Render ---

  if (view === 'landing') {
    return <LandingScreen 
      onGuestLogin={handleGuestLogin} 
      onUserAuth={() => setView('auth_user')} 
      onAdminLogin={handleAdminLogin} 
      onTrackOrder={handleTrackOrder}
    />;
  }

  if (view === 'guest_login') {
    return <GuestLoginScreen onLogin={handleGuestAuthenticated} onCancel={() => setView('landing')} />;
  }

  if (view === 'auth_user') {
    return <UserAuthScreen onLogin={handleUserAuth} onCancel={() => setView('landing')} />;
  }

  if (view === 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 overflow-hidden relative">
        <AdminDashboard 
          menuItems={menuItems} 
          setMenuItems={setMenuItems} 
          orders={orders} 
          updateOrderStatus={handleUpdateOrderStatus}
          onLogout={handleLogout}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-3xl mx-auto shadow-2xl overflow-hidden relative pb-16">
      
      {/* VIEW CONTROLLER */}
      <main className="min-h-[calc(100vh-60px)]">
        {view === 'menu' && (
          <Menu 
            items={menuItems} 
            onAddToCart={handleAddToCart} 
            cartItemCount={cartTotalItems}
            onLogout={handleLogout}
            userProfile={userProfile}
          />
        )}
        
        {view === 'cart' && (
          <Cart 
            cart={cart} 
            updateQuantity={handleUpdateQuantity} 
            onCheckout={() => setView('checkout')}
          />
        )}

        {view === 'orders' && (
            <OrdersHistory 
                orders={orders}
                onViewStatus={(id) => { setActiveOrderId(id); setView('status'); }}
            />
        )}

        {view === 'checkout' && (
          <Checkout 
            cartTotal={cartTotalPrice}
            onConfirmOrder={handleConfirmOrder}
            onBack={() => setView('cart')}
            userProfile={userProfile}
          />
        )}

        {view === 'status' && activeOrder && (
          <OrderStatus 
            order={activeOrder} 
            onNewOrder={() => { setActiveOrderId(null); setView('menu'); }} 
            onConfirmReceipt={() => handleUpdateOrderStatus(activeOrder.id, 'confirmed')}
            isGuest={userRole !== 'admin'}
          />
        )}
        
        {view === 'status' && !activeOrder && (
           <div className="p-10 text-center">Order not found. <button onClick={() => setView('landing')} className="text-blue-500 underline">Go Home</button></div>
        )}
      </main>

      {/* GLOBAL FLOATING AI HELPER (Only on Menu) */}
      {view === 'menu' && <AIRecommender />}

      {/* BOTTOM NAVIGATION BAR */}
      {view !== 'checkout' && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2 flex justify-between items-center z-50 max-w-3xl mx-auto shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
              <button 
                  onClick={() => setView('menu')}
                  className={`flex flex-col items-center gap-1 p-2 transition-colors ${view === 'menu' ? 'text-orange-600' : 'text-gray-400'}`}
              >
                  <Home size={24} strokeWidth={view === 'menu' ? 2.5 : 2} />
                  <span className="text-[10px] font-bold">Menu</span>
              </button>

              <button 
                  onClick={() => setView('cart')}
                  className={`flex flex-col items-center gap-1 p-2 transition-colors relative ${view === 'cart' ? 'text-orange-600' : 'text-gray-400'}`}
              >
                  <div className="relative">
                      <ShoppingCart size={24} strokeWidth={view === 'cart' ? 2.5 : 2} />
                      {cartTotalItems > 0 && (
                          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-in zoom-in">
                              {cartTotalItems}
                          </span>
                      )}
                  </div>
                  <span className="text-[10px] font-bold">Cart</span>
              </button>

              <button 
                  onClick={() => setView('orders')}
                  className={`flex flex-col items-center gap-1 p-2 transition-colors ${view === 'orders' ? 'text-orange-600' : 'text-gray-400'}`}
              >
                  <List size={24} strokeWidth={view === 'orders' ? 2.5 : 2} />
                  <span className="text-[10px] font-bold">Orders</span>
              </button>
          </div>
      )}
      
    </div>
  );
}

export default App;
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomeScreen } from './screens/HomeScreen';
import { MenuScreen } from './screens/MenuScreen';
import { CartCheckoutScreen } from './screens/CartCheckoutScreen';
import { AdminDashboardScreen } from './screens/admin/AdminDashboardScreen';
import { useStore } from './store/useStore';
import { useEffect } from 'react';

// dark color approximation
function adjustColor(color: string, amount: number) {
    return '#' + color.replace(/^#/, '').replace(/../g, color => ('0'+Math.min(255, Math.max(0, parseInt(color, 16) + amount)).toString(16)).substr(-2));
}

export default function App() {
  const settings = useStore(state => state.settings);

  useEffect(() => {
    document.documentElement.style.setProperty('--brand-primary', settings.primaryColor);
    document.documentElement.style.setProperty('--brand-primary-dark', adjustColor(settings.primaryColor, -20));
  }, [settings.primaryColor]);

  if (settings.maintenanceMode) {
    return (
      <div className="min-h-screen bg-light-gray flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl text-center max-w-md w-full">
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">🛠️</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">النظام تحت الصيانة</h1>
          <p className="text-gray-500">نحن نقوم ببعض التحسينات. سنعود إليكم قريباً!</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-light-gray text-dark font-sans selection:bg-primary/30" dir="rtl">
        <main className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative overflow-x-hidden">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/menu" element={<MenuScreen />} />
            <Route path="/checkout" element={<CartCheckoutScreen />} />
            <Route path="/admin/*" element={<AdminDashboardScreen />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
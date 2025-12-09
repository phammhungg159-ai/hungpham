import React, { useState } from 'react';
import InputForm from './components/InputForm';
import HoroscopeGrid from './components/HoroscopeGrid';
import { InputData, HoroscopeResult } from './types';
import { calculateHoroscope } from './services/tuviService';

function App() {
  const [horoscopeData, setHoroscopeData] = useState<HoroscopeResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (data: InputData) => {
    setIsLoading(true);
    // Simulate calculation delay for effect
    setTimeout(() => {
        const result = calculateHoroscope(data);
        setHoroscopeData(result);
        setIsLoading(false);
    }, 800);
  };

  const handleReset = () => {
    setHoroscopeData(null);
  };

  return (
    <div className="min-h-screen bg-[#FEF9F2] relative overflow-x-hidden font-sans">
      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-96 bg-gradient-to-b from-orange-200/20 to-transparent -z-10 pointer-events-none" />
      <div className="fixed -bottom-32 -left-32 w-96 h-96 bg-orange-300/10 rounded-full blur-3xl -z-10" />
      <div className="fixed top-0 right-0 w-1/2 h-full bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-20 -z-20 mix-blend-multiply" />

      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-serif font-bold text-xl border-2 border-orange-500">
                ☯
            </div>
            <span className="text-2xl font-bold text-gray-800 tracking-tight">Altuvi <span className="text-xs font-normal text-gray-500 bg-gray-100 px-1 rounded ml-1">Beta</span></span>
        </div>
        <nav className="hidden md:flex gap-6 text-gray-600 font-medium text-sm">
            <a href="#" className="text-primary">Trang chủ</a>
            <a href="#" className="hover:text-primary transition">Giới thiệu</a>
            <a href="#" className="hover:text-primary transition">Kiến thức</a>
            <a href="#" className="hover:text-primary transition">Đăng nhập</a>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[80vh]">
        {/* Hero Section (Left side on large screens if we had a 2-col layout, but for single file simple structure, we center) */}
        
        {!horoscopeData ? (
           <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="hidden lg:block space-y-6">
                 <h1 className="text-5xl font-serif font-bold text-gray-900 leading-tight">
                    Tái định nghĩa <br/>
                    <span className="text-primary">Tử vi</span> bằng <br/>
                    Khoa học dữ liệu
                 </h1>
                 <p className="text-gray-600 text-lg max-w-md">
                    Hệ thống lập lá số tử vi chính xác, kết hợp tinh hoa cổ học và công nghệ AI hiện đại để mang lại cái nhìn sâu sắc nhất về vận mệnh của bạn.
                 </p>
                 {/* Decorative abstract art */}
                 <div className="mt-12 relative h-64 w-full">
                     <div className="absolute top-0 left-0 w-32 h-64 bg-orange-500 rounded-r-full opacity-80 mix-blend-multiply"></div>
                     <div className="absolute top-8 left-16 w-32 h-64 bg-yellow-500 rounded-r-full opacity-80 mix-blend-multiply"></div>
                     <div className="absolute top-4 left-8 w-32 h-64 bg-red-400 rounded-r-full opacity-60 mix-blend-multiply"></div>
                 </div>
              </div>
              
              <div className="w-full">
                 <InputForm onSubmit={handleSubmit} />
              </div>
           </div>
        ) : (
           <div className="w-full fade-in-up">
              <HoroscopeGrid data={horoscopeData} onReset={handleReset} />
           </div>
        )}
      </main>
      
      {isLoading && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-600 font-medium animate-pulse">Đang tính toán sao hạn...</p>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full text-center py-6 text-gray-400 text-sm mt-auto">
        &copy; {new Date().getFullYear()} Altuvi Clone. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
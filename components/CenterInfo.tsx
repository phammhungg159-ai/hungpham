import React from 'react';
import { CenterInfoData } from '../types';

interface CenterInfoProps {
  data: CenterInfoData;
}

const CenterInfo: React.FC<CenterInfoProps> = ({ data }) => {
  return (
    <div className="col-span-2 row-span-2 bg-white/50 flex flex-col items-center justify-center p-4 relative border-none">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/oriental-tiles.png')] z-0 pointer-events-none"></div>

      <div className="z-10 text-center w-full h-full flex flex-col justify-between py-2">
        <div>
          <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-1">Chương trình luận giải Tử Vi bằng AI</h3>
          <a href="#" className="text-blue-600 underline font-medium text-sm block mb-4 hover:text-blue-800 transition">Altuvi.com</a>
          
          <h1 className="text-3xl font-serif font-bold text-gray-800 mb-6 uppercase border-b-2 border-gray-300 inline-block pb-2 px-8">Lá Số Tử Vi</h1>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-left w-full max-w-lg mx-auto text-sm md:text-base">
           <div className="text-gray-600">Họ tên</div>
           <div className="font-bold text-gray-900">{data.name}</div>

           <div className="text-gray-600">Năm</div>
           <div className="font-medium text-gray-900">{data.birthYear}</div>

           <div className="text-gray-600">Tháng</div>
           <div className="font-medium text-gray-900">{data.month}</div>

           <div className="text-gray-600">Ngày</div>
           <div className="font-medium text-gray-900">{data.day}</div>

           <div className="text-gray-600">Giờ</div>
           <div className="font-medium text-gray-900">{data.hour}</div>
           
           <div className="col-span-2 h-px bg-gray-300 my-1"></div>

           <div className="text-gray-600">Năm xem</div>
           <div className="font-bold text-gray-900">{data.viewingYear}</div>
           
           <div className="text-gray-600">Âm Dương</div>
           <div className="font-medium text-gray-900">{data.yinYang}</div>
           
           <div className="text-gray-600">Mệnh</div>
           <div className="font-medium text-gray-900 uppercase">{data.menh}</div>
           
           <div className="text-gray-600">Cục</div>
           <div className="font-medium text-gray-900 uppercase">{data.cuc}</div>
           
           <div className="text-gray-600">Mệnh chủ</div>
           <div className="font-medium text-gray-900 uppercase">{data.menhChu}</div>
           
           <div className="text-gray-600">Thân chủ</div>
           <div className="font-medium text-gray-900 uppercase">{data.thanChu}</div>
        </div>
        
        <div className="mt-4">
             {/* Seal Stamp Image Placeholder */}
             <div className="w-16 h-16 border-2 border-red-600 text-red-600 flex items-center justify-center font-serif font-bold text-xs p-1 ml-auto mr-4 rounded-sm rotate-[-10deg] opacity-80">
                LÁ SỐ<br/>TỬ VI<br/>CHÍNH XÁC
             </div>
        </div>
      </div>
    </div>
  );
};

export default CenterInfo;
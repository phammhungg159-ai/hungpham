import React, { useState } from 'react';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { InputData, Gender, CalendarType } from '../types';
import { HOURS } from '../constants';

interface InputFormProps {
  onSubmit: (data: InputData) => void;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<InputData>({
    name: '',
    day: 1,
    month: 1,
    year: 1990,
    hour: HOURS[0],
    gender: Gender.Male,
    calendarType: CalendarType.Solar,
    viewingYear: new Date().getFullYear() + 1
  });

  const handleChange = (field: keyof InputData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl max-w-lg w-full mx-auto border border-orange-100">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-serif font-bold text-gray-800 mb-2">Khởi tạo lá số</h2>
        <p className="text-gray-500">Khám phá vận mệnh - định hướng tương lai</p>
      </div>

      <div className="space-y-6">
        {/* Name Input */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Họ và tên</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-gray-50 text-gray-900"
              placeholder="Nhập họ tên đầy đủ"
            />
          </div>
        </div>

        {/* Date Input */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Ngày sinh</label>
             <div className="flex gap-2">
                <input 
                  type="number" min="1" max="31" 
                  value={formData.day} onChange={(e) => handleChange('day', parseInt(e.target.value))}
                  className="w-1/3 p-3 border border-gray-200 rounded-xl bg-gray-50 text-center focus:ring-primary focus:border-primary"
                />
                <input 
                  type="number" min="1" max="12" 
                  value={formData.month} onChange={(e) => handleChange('month', parseInt(e.target.value))}
                  className="w-1/3 p-3 border border-gray-200 rounded-xl bg-gray-50 text-center focus:ring-primary focus:border-primary"
                />
                 <input 
                  type="number" min="1900" max="2100" 
                  value={formData.year} onChange={(e) => handleChange('year', parseInt(e.target.value))}
                  className="w-1/3 p-3 border border-gray-200 rounded-xl bg-gray-50 text-center focus:ring-primary focus:border-primary"
                />
             </div>
           </div>
           
           <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Loại lịch</label>
              <select
                value={formData.calendarType}
                onChange={(e) => handleChange('calendarType', e.target.value)}
                className="block w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-primary focus:border-primary"
              >
                <option value={CalendarType.Solar}>Dương lịch</option>
                <option value={CalendarType.Lunar}>Âm lịch</option>
              </select>
           </div>
        </div>

        {/* Hour Input */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Giờ sinh</label>
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Clock className="h-5 w-5 text-gray-400" />
            </div>
            <select
              value={formData.hour}
              onChange={(e) => handleChange('hour', e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary bg-gray-50 appearance-none"
            >
              {HOURS.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Gender & Viewing Year */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Giới tính</label>
            <select
              value={formData.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
              className="block w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-primary focus:border-primary"
            >
              <option value={Gender.Male}>Nam giới</option>
              <option value={Gender.Female}>Nữ giới</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Năm xem</label>
            <input
               type="number"
               value={formData.viewingYear}
               onChange={(e) => handleChange('viewingYear', parseInt(e.target.value))}
               className="block w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-primary focus:border-primary"
            />
          </div>
        </div>

        <button
          onClick={() => onSubmit(formData)}
          className="w-full mt-4 bg-primary hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
        >
          Khám phá luận giải
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default InputForm;
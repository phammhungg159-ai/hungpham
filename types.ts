// Data types for the Horoscope App

export enum Gender {
  Male = 'NAM',
  Female = 'NỮ'
}

export enum CalendarType {
  Solar = 'Dương lịch',
  Lunar = 'Âm lịch'
}

export interface InputData {
  name: string;
  day: number;
  month: number;
  year: number;
  hour: string;
  gender: Gender;
  calendarType: CalendarType;
  viewingYear: number;
}

export enum StarBrightness {
  Mieu = '(M)',
  Vuong = '(V)',
  Dac = '(Đ)',
  Binh = '(B)',
  Ham = '(H)'
}

export interface Star {
  name: string;
  brightness?: StarBrightness; // (M), (V), (H)...
  isMajor: boolean; // Chính tinh vs Phụ tinh
  isGood: boolean; // Determines color (Red vs Black)
  isTuongQuan?: boolean; // Special bolding or styling
}

export interface Palace {
  id: number; // 0-11 representing Tý -> Hợi
  name: string; // Tý, Sửu, ...
  label: string; // Mệnh, Phụ Mẫu, ...
  majorStars: Star[];
  minorStars: Star[];
  can: string; // Can of the palace (e.g., "Giáp", "Ất")
  positionName: string; // e.g., "Dần"
  number: number; // The small number in the corner (e.g., 6, 16, 26)
  tieuhan: string; // The small char in other corner (e.g., T.6)
  hasTuan: boolean;
  hasTriet: boolean;
  color?: string; // Background nuance if needed
}

export interface CenterInfoData {
  name: string;
  birthYear: string; // e.g., "2002 - Nhâm Ngọ"
  month: string;
  day: string;
  hour: string;
  viewingYear: string;
  yinYang: string; // "Dương Nam"
  cuc: string; // "Hỏa Lục Cục"
  menh: string; // "Dương Liễu Mộc"
  menhChu: string;
  thanChu: string;
}

export interface HoroscopeResult {
  palaces: Palace[];
  centerInfo: CenterInfoData;
}
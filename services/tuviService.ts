import { InputData, HoroscopeResult, Palace, Star, StarBrightness, CenterInfoData } from '../types';
import { CAN, CHI } from '../constants';

/**
 * MOCK TU VI ENGINE
 * 
 * In a real-world scenario, this would import a heavy library like 'tuvijs' or 'lyso-js'.
 * Since we cannot npm install inside this generated response, we implement a 
 * "Mock Service" that generates a statically plausible chart based on input, 
 * simulating the structure returned by such a library.
 */

const generateStars = (palaceIdx: number, seed: number): { major: Star[], minor: Star[] } => {
  const majorPool = [
    { name: 'Tử Vi', isGood: true }, { name: 'Thiên Cơ', isGood: true },
    { name: 'Thái Dương', isGood: true }, { name: 'Vũ Khúc', isGood: true },
    { name: 'Thiên Đồng', isGood: true }, { name: 'Liêm Trinh', isGood: false },
    { name: 'Thiên Phủ', isGood: true }, { name: 'Thái Âm', isGood: true },
    { name: 'Tham Lang', isGood: false }, { name: 'Cự Môn', isGood: false },
    { name: 'Thiên Tướng', isGood: true }, { name: 'Thiên Lương', isGood: true },
    { name: 'Thất Sát', isGood: false }, { name: 'Phá Quân', isGood: false }
  ];

  const minorPool = [
    { name: 'Văn Xương', isGood: true }, { name: 'Văn Khúc', isGood: true },
    { name: 'Tả Phù', isGood: true }, { name: 'Hữu Bật', isGood: true },
    { name: 'Thiên Khôi', isGood: true }, { name: 'Thiên Việt', isGood: true },
    { name: 'Lộc Tồn', isGood: true }, { name: 'Đà La', isGood: false },
    { name: 'Kình Dương', isGood: false }, { name: 'Linh Tinh', isGood: false },
    { name: 'Hỏa Tinh', isGood: false }, { name: 'Địa Không', isGood: false },
    { name: 'Địa Kiếp', isGood: false }
  ];

  // Pseudo-random distribution for demo purposes
  const hasMajor = (palaceIdx + seed) % 3 !== 0; 
  const majorStars: Star[] = [];
  if (hasMajor) {
    const starIdx = (palaceIdx + seed) % majorPool.length;
    const star = majorPool[starIdx];
    const brightness = (palaceIdx % 2 === 0) ? StarBrightness.Mieu : StarBrightness.Ham;
    majorStars.push({
      name: star.name,
      isMajor: true,
      isGood: star.isGood,
      brightness: star.isGood ? StarBrightness.Mieu : brightness
    });
    
    // Sometimes 2 major stars
    if ((palaceIdx + seed) % 5 === 0) {
       const starIdx2 = (palaceIdx + seed + 2) % majorPool.length;
       const star2 = majorPool[starIdx2];
       majorStars.push({
        name: star2.name,
        isMajor: true,
        isGood: star2.isGood,
        brightness: StarBrightness.Dac
      });
    }
  }

  const minorStars: Star[] = [];
  const numMinor = ((palaceIdx * seed) % 4) + 2; // 2 to 5 minor stars
  for(let i=0; i<numMinor; i++) {
    const mIdx = (palaceIdx + i + seed) % minorPool.length;
    const mStar = minorPool[mIdx];
    minorStars.push({
      name: mStar.name,
      isMajor: false,
      isGood: mStar.isGood,
      brightness: undefined
    });
  }

  return { major: majorStars, minor: minorStars };
};

export const calculateHoroscope = (input: InputData): HoroscopeResult => {
  // 1. Calculate basic conversions (Mock logic for demo)
  // In a real app, use a Lunar Converter here.
  const lunarYearCan = CAN[(input.year - 4) % 10];
  const lunarYearChi = CHI[(input.year - 4) % 12];
  const lunarYear = `${lunarYearCan} ${lunarYearChi}`;

  // 2. Determine Palaces (Simple mapping for demo)
  // The 'Mệnh' palace position depends on Month and Hour.
  // We will simulate a fixed rotation based on Hour string length for randomness in this demo
  const hourOffset = input.hour.length % 12; 
  const menhIndex = (2 + input.month - 1 - hourOffset + 12) % 12; // Simplified algorithm
  
  const palaceNames = [
    "MỆNH", "PHỤ MẪU", "PHÚC ĐỨC", "ĐIỀN TRẠCH", 
    "QUAN LỘC", "NÔ BỘC", "THIÊN DI", "TẬT ÁCH", 
    "TÀI BẠCH", "TỬ TỨC", "PHU THÊ", "HUYNH ĐỆ"
  ];

  // Rotate palace names so Mệnh is at menhIndex
  // Actually, in Tu Vi, Palaces are fixed counter-clockwise relative to Mệnh? 
  // Standard: Mệnh (CCW) -> Phụ -> Phúc...
  // Let's assign names based on the standard sequence starting from Mệnh.
  
  const palaces: Palace[] = [];

  for (let i = 0; i < 12; i++) {
    // Determine which "Label" falls on this Earthly Branch (i)
    // If Mệnh is at menhIndex.
    // Sequence is Counter-Clockwise (CCW).
    // Distance from Mệnh = (i - menhIndex + 12) % 12;
    // Actually, let's just place them nicely.
    
    // Determine the label for this specific Earthly Branch index (i is 0=Tý, 1=Sửu...)
    // Standard rule: Mệnh is placed, then others follow CCW.
    // So if Grid[i] is the position...
    // Let's simplify: map palaceNames to the index relative to Mệnh.
    
    // Calculate shift
    const offset = (i - menhIndex + 12) % 12; 
    // If Mệnh is at 2 (Dần), then 2 is Mệnh. 1 is Phụ Mẫu (CCW), 0 is Phúc Đức...
    // The standard list order is CCW.
    
    // Correct mapping for typical Tu Vi libraries:
    // Palace Label Index = (12 - (i - menhIndex)) % 12;
    // If i == menhIndex => 0 (Mệnh)
    // If i == menhIndex - 1 => 1 (Phụ Mẫu)
    const labelIdx = (12 - (i - menhIndex)) % 12; 
    const label = palaceNames[labelIdx];

    const { major, minor } = generateStars(i, input.day + input.month);

    // Mock Tuần/Triệt
    const hasTuan = (i === (input.year % 12));
    const hasTriet = (i === ((input.year + 6) % 12));

    palaces.push({
      id: i,
      name: CHI[i],
      positionName: CHI[i],
      can: CAN[(input.year * 2 + i) % 10], // Mock Can of Palace
      label: label,
      majorStars: major,
      minorStars: minor,
      number: (i * 10) + input.day % 6 + 1, // Mock Cuc number
      tieuhan: `T.${(i + 1)}`,
      hasTuan,
      hasTriet
    });
  }

  const centerInfo: CenterInfoData = {
    name: input.name.toUpperCase(),
    birthYear: `${input.year} - ${lunarYear}`,
    month: `${input.month} (6)`,
    day: `${input.day} (15)`,
    hour: input.hour,
    viewingYear: `${input.viewingYear} - Ất Tỵ`,
    yinYang: `${input.gender === 'NAM' ? 'Dương' : 'Âm'} ${input.gender} `,
    cuc: "Hỏa Lục Cục",
    menh: "Dương Liễu Mộc",
    menhChu: "Liêm Trinh",
    thanChu: "Thiên Lương"
  };

  return { palaces, centerInfo };
};
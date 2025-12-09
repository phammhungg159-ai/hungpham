export const HOURS = [
  "23h - 01h (Giờ Tý)",
  "01h - 03h (Giờ Sửu)",
  "03h - 05h (Giờ Dần)",
  "05h - 07h (Giờ Mão)",
  "07h - 09h (Giờ Thìn)",
  "09h - 11h (Giờ Tỵ)",
  "11h - 13h (Giờ Ngọ)",
  "13h - 15h (Giờ Mùi)",
  "15h - 17h (Giờ Thân)",
  "17h - 19h (Giờ Dậu)",
  "19h - 21h (Giờ Tuất)",
  "21h - 23h (Giờ Hợi)",
];

export const YEARS = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);
export const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
export const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
export const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

// Layout mapping for the 4x4 grid.
// The grid is 4x4 (16 cells). We need to map the 12 Earthly Branches to these cells.
// Standard Tu Vi Layout:
// [Tỵ] [Ngọ] [Mùi] [Thân]
// [Thìn] [   ] [   ] [Dậu]
// [Mão]  [   ] [   ] [Tuất]
// [Dần] [Sửu] [Tý]  [Hợi]
//
// Array indices for Grid (0-15):
// 0  1  2  3
// 4  5  6  7
// 8  9  10 11
// 12 13 14 15
//
// Map Chi Index (0=Tý ... 11=Hợi) to Grid Index:
// Tý (0) -> 14
// Sửu (1) -> 13
// Dần (2) -> 12
// Mão (3) -> 8
// Thìn (4) -> 4
// Tỵ (5) -> 0
// Ngọ (6) -> 1
// Mùi (7) -> 2
// Thân (8) -> 3
// Dậu (9) -> 7
// Tuất (10) -> 11
// Hợi (11) -> 15
export const CHI_TO_GRID_MAP: Record<number, number> = {
  0: 14, // Tý
  1: 13, // Sửu
  2: 12, // Dần
  3: 8,  // Mão
  4: 4,  // Thìn
  5: 0,  // Tỵ
  6: 1,  // Ngọ
  7: 2,  // Mùi
  8: 3,  // Thân
  9: 7,  // Dậu
  10: 11, // Tuất
  11: 15  // Hợi
};

export const GRID_LAYOUT = [
  5, 6, 7, 8,   // Row 1: Tỵ, Ngọ, Mùi, Thân
  4, -1, -1, 9, // Row 2: Thìn, Center, Center, Dậu
  3, -1, -1, 10, // Row 3: Mão, Center, Center, Tuất
  2, 1, 0, 11   // Row 4: Dần, Sửu, Tý, Hợi
];

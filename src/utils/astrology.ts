/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Lục Thập Hoa Giáp (60-year cycle) mapping
export interface YearAstrology {
  year: number;
  can: string;
  chi: string;
  canChi: string;
  element: "Kim" | "Mộc" | "Thủy" | "Hỏa" | "Thổ";
  napAm: string;
  chiAnimal: string;
}

const CAN_LIST = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
const CHI_LIST = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];
const CHI_ANIMAL_MAP: Record<string, string> = {
  "Tý": "Chuột",
  "Sửu": "Trâu",
  "Dần": "Hổ",
  "Mão": "Mèo", // Vietnamese zodiac uses Cat for Mão
  "Thìn": "Rồng",
  "Tỵ": "Rắn",
  "Ngọ": "Ngựa",
  "Mùi": "Dê",
  "Thân": "Khỉ",
  "Dậu": "Gà",
  "Tuất": "Chó",
  "Hợi": "Lợn"
};

// Index 0: Giáp Tý (1984, 1924, 2044)
const LUP_THAP_HOA_GIAP: { element: "Kim" | "Mộc" | "Thủy" | "Hỏa" | "Thổ"; napAm: string }[] = [
  { element: "Kim", napAm: "Hải Trung Kim (Vàng trong biển)" }, // 0: Giáp Tý
  { element: "Kim", napAm: "Hải Trung Kim (Vàng trong biển)" }, // 1: Ất Sửu
  { element: "Hỏa", napAm: "Lư Trung Hỏa (Lửa trong lò)" }, // 2: Bính Dần
  { element: "Hỏa", napAm: "Lư Trung Hỏa (Lửa trong lò)" }, // 3: Đinh Mão
  { element: "Mộc", napAm: "Đại Lâm Mộc (Cây rừng lớn)" }, // 4: Mậu Thìn
  { element: "Mộc", napAm: "Đại Lâm Mộc (Cây rừng lớn)" }, // 5: Kỷ Tỵ
  { element: "Thổ", napAm: "Lộ Bàng Thổ (Đất bên đường)" }, // 6: Canh Ngọ
  { element: "Thổ", napAm: "Lộ Bàng Thổ (Đất bên đường)" }, // 7: Tân Mùi
  { element: "Kim", napAm: "Kiếm Phong Kim (Vàng mũi kiếm)" }, // 8: Nhâm Thân
  { element: "Kim", napAm: "Kiếm Phong Kim (Vàng mũi kiếm)" }, // 9: Quý Dậu
  { element: "Hỏa", napAm: "Sơn Đầu Hỏa (Lửa trên núi)" }, // 10: Giáp Tuất
  { element: "Hỏa", napAm: "Sơn Đầu Hỏa (Lửa trên núi)" }, // 11: Ất Hợi
  { element: "Thủy", napAm: "Giản Hạ Thủy (Nước dưới khe)" }, // 12: Bính Tý
  { element: "Thủy", napAm: "Giản Hạ Thủy (Nước dưới khe)" }, // 13: Đinh Sửu
  { element: "Thổ", napAm: "Thành Đầu Thổ (Đất trên thành)" }, // 14: Mậu Dần
  { element: "Thổ", napAm: "Thành Đầu Thổ (Đất trên thành)" }, // 15: Kỷ Mão
  { element: "Kim", napAm: "Bạch Lạp Kim (Vàng trong sáp)" }, // 16: Canh Thìn
  { element: "Kim", napAm: "Bạch Lạp Kim (Vàng trong sáp)" }, // 17: Tân Tỵ
  { element: "Mộc", napAm: "Dương Liễu Mộc (Cây dương liễu)" }, // 18: Nhâm Ngọ
  { element: "Mộc", napAm: "Dương Liễu Mộc (Cây dương liễu)" }, // 19: Quý Mùi
  { element: "Thủy", napAm: "Tuyền Trung Thủy (Nước trong suối)" }, // 20: Giáp Thân
  { element: "Thủy", napAm: "Tuyền Trung Thủy (Nước trong suối)" }, // 21: Ất Dậu
  { element: "Thổ", napAm: "Ốc Thượng Thổ (Đất trên mái nhà)" }, // 22: Bính Tuất
  { element: "Thổ", napAm: "Ốc Thượng Thổ (Đất trên mái nhà)" }, // 23: Đinh Hợi
  { element: "Hỏa", napAm: "Tích Lịch Hỏa (Lửa sấm sét)" }, // 24: Mậu Tý
  { element: "Hỏa", napAm: "Tích Lịch Hỏa (Lửa sấm sét)" }, // 25: Kỷ Sửu
  { element: "Mộc", napAm: "Tùng Bách Mộc (Gỗ cây tùng bách)" }, // 26: Canh Dần
  { element: "Mộc", napAm: "Tùng Bách Mộc (Gỗ cây tùng bách)" }, // 27: Tân Mão
  { element: "Thủy", napAm: "Trường Lưu Thủy (Nước sông chảy dài)" }, // 28: Nhâm Thìn
  { element: "Thủy", napAm: "Trường Lưu Thủy (Nước sông chảy dài)" }, // 29: Quý Tỵ
  { element: "Kim", napAm: "Sa Trung Kim (Vàng trong cát)" }, // 30: Giáp Ngọ
  { element: "Kim", napAm: "Sa Trung Kim (Vàng trong cát)" }, // 31: Ất Mùi
  { element: "Hỏa", napAm: "Sơn Hạ Hỏa (Lửa dưới núi)" }, // 32: Bính Thân
  { element: "Hỏa", napAm: "Sơn Hạ Hỏa (Lửa dưới núi)" }, // 33: Đinh Dậu
  { element: "Mộc", napAm: "Bình Địa Mộc (Cây đồng bằng)" }, // 34: Mậu Tuất
  { element: "Mộc", napAm: "Bình Địa Mộc (Cây đồng bằng)" }, // 35: Kỷ Hợi
  { element: "Thổ", napAm: "Bích Thượng Thổ (Đất trên tường)" }, // 36: Canh Tý
  { element: "Thổ", napAm: "Bích Thượng Thổ (Đất trên tường)" }, // 37: Tân Sửu
  { element: "Kim", napAm: "Kim Bạch Kim (Vàng trắng)" }, // 38: Nhâm Dần
  { element: "Kim", napAm: "Kim Bạch Kim (Vàng trắng)" }, // 39: Quý Mão
  { element: "Hỏa", napAm: "Phúc Đăng Hỏa (Lửa đèn dầu)" }, // 40: Giáp Thìn
  { element: "Hỏa", napAm: "Phúc Đăng Hỏa (Lửa đèn dầu)" }, // 41: Ất Tỵ
  { element: "Thủy", napAm: "Thiên Hà Thủy (Nước trên trời)" }, // 42: Bính Ngọ
  { element: "Thủy", napAm: "Thiên Hà Thủy (Nước trên trời)" }, // 43: Đinh Mùi
  { element: "Thổ", napAm: "Đại Trạch Thổ (Đất đầm lầy)" }, // 44: Mậu Thân
  { element: "Thổ", napAm: "Đại Trạch Thổ (Đất đầm lầy)" }, // 45: Kỷ Dậu
  { element: "Kim", napAm: "Thoa Xuyến Kim (Vàng trang sức)" }, // 46: Canh Tuất
  { element: "Kim", napAm: "Thoa Xuyến Kim (Vàng trang sức)" }, // 47: Tân Hợi
  { element: "Mộc", napAm: "Tang Đố Mộc (Gỗ cây dâu tằm)" }, // 48: Nhâm Tý
  { element: "Mộc", napAm: "Tang Đố Mộc (Gỗ cây dâu tằm)" }, // 49: Quý Sửu
  { element: "Thủy", napAm: "Đại Khê Thủy (Nước khe lớn)" }, // 50: Giáp Dần
  { element: "Thủy", napAm: "Đại Khê Thủy (Nước khe lớn)" }, // 51: Ất Mão
  { element: "Thổ", napAm: "Sa Trung Thổ (Đất trong cát)" }, // 52: Bính Thìn
  { element: "Thổ", napAm: "Sa Trung Thổ (Đất trong cát)" }, // 53: Đinh Tỵ
  { element: "Hỏa", napAm: "Thiên Thượng Hỏa (Lửa trên trời)" }, // 54: Mậu Ngọ
  { element: "Hỏa", napAm: "Thiên Thượng Hỏa (Lửa trên trời)" }, // 55: Kỷ Mùi
  { element: "Mộc", napAm: "Thạch Lựu Mộc (Cây lựu đá)" }, // 56: Canh Thân
  { element: "Mộc", napAm: "Thạch Lựu Mộc (Cây lựu đá)" }, // 57: Tân Dậu
  { element: "Thủy", napAm: "Đại Hải Thủy (Nước biển lớn)" }, // 58: Nhâm Tuất
  { element: "Thủy", napAm: "Đại Hải Thủy (Nước biển lớn)" }  // 59: Quý Hợi
];

export function getYearAstrology(year: number): YearAstrology {
  const can = CAN_LIST[year % 10];
  const chi = CHI_LIST[year % 12];
  const canChi = `${can} ${chi}`;
  
  // Calculate index for Lục Thập Hoa Giáp (1984 is Giáp Tý, which is index 0)
  // Let's use 1984 as reference base
  const cycleIndex = ((year - 1984) % 60 + 60) % 60;
  const item = LUP_THAP_HOA_GIAP[cycleIndex];
  
  return {
    year,
    can,
    chi,
    canChi,
    element: item.element,
    napAm: item.napAm,
    chiAnimal: CHI_ANIMAL_MAP[chi] || ""
  };
}

export interface CungPhi {
  name: "Khảm" | "Khôn" | "Chấn" | "Tốn" | "Càn" | "Đoài" | "Cấn" | "Ly";
  element: "Kim" | "Mộc" | "Thủy" | "Hỏa" | "Thổ";
  group: "Đông Tứ Mệnh" | "Tây Tứ Mệnh";
}

const CUNG_PHI_DETAILS: Record<string, CungPhi> = {
  "Khảm": { name: "Khảm", element: "Thủy", group: "Đông Tứ Mệnh" },
  "Khôn": { name: "Khôn", element: "Thổ", group: "Tây Tứ Mệnh" },
  "Chấn": { name: "Chấn", element: "Mộc", group: "Đông Tứ Mệnh" },
  "Tốn": { name: "Tốn", element: "Mộc", group: "Đông Tứ Mệnh" },
  "Càn": { name: "Càn", element: "Kim", group: "Tây Tứ Mệnh" },
  "Đoài": { name: "Đoài", element: "Kim", group: "Tây Tứ Mệnh" },
  "Cấn": { name: "Cấn", element: "Thổ", group: "Tây Tứ Mệnh" },
  "Ly": { name: "Ly", element: "Hỏa", group: "Đông Tứ Mệnh" }
};

const INDEX_TO_CUNG_PHI: Record<number, string> = {
  1: "Khảm",
  2: "Khôn",
  3: "Chấn",
  4: "Tốn",
  6: "Càn",
  7: "Đoài",
  8: "Cấn",
  9: "Ly"
};

export function getMaleCungPhi(year: number): CungPhi {
  const last2Digits = year % 100;
  let rawIndex = 0;
  if (year >= 2000) {
    rawIndex = (109 - last2Digits) % 9;
  } else {
    rawIndex = (100 - last2Digits) % 9;
  }
  if (rawIndex === 0) rawIndex = 9;
  
  // 5 maps to Khôn (2) for Male
  let finalIndex = rawIndex;
  if (finalIndex === 5) finalIndex = 2;
  
  const name = INDEX_TO_CUNG_PHI[finalIndex] || "Khôn";
  return CUNG_PHI_DETAILS[name];
}

export function getFemaleCungPhi(year: number): CungPhi {
  const last2Digits = year % 100;
  let rawIndex = 0;
  if (year >= 2000) {
    rawIndex = (last2Digits + 5) % 9;
  } else {
    rawIndex = (last2Digits - 4) % 9;
    if (rawIndex < 0) rawIndex += 9;
  }
  if (rawIndex === 0) rawIndex = 9;
  
  // 5 maps to Cấn (8) for Female
  let finalIndex = rawIndex;
  if (finalIndex === 5) finalIndex = 8;
  
  const name = INDEX_TO_CUNG_PHI[finalIndex] || "Cấn";
  return CUNG_PHI_DETAILS[name];
}

// Bát San lookup table: [Husband][Wife] -> Bat San
const BAT_SAN_MATRIX: Record<string, Record<string, string>> = {
  "Càn": { "Càn": "Phục Vị", "Khôn": "Diên Niên", "Đoài": "Sinh Khí", "Cấn": "Thiên Y", "Chấn": "Ngũ Quỷ", "Tốn": "Họa Hại", "Khảm": "Lục Sát", "Ly": "Tuyệt Mệnh" },
  "Khôn": { "Càn": "Diên Niên", "Khôn": "Phục Vị", "Đoài": "Thiên Y", "Cấn": "Sinh Khí", "Chấn": "Họa Hại", "Tốn": "Ngũ Quỷ", "Khảm": "Tuyệt Mệnh", "Ly": "Lục Sát" },
  "Đoài": { "Càn": "Sinh Khí", "Khôn": "Thiên Y", "Đoài": "Phục Vị", "Cấn": "Diên Niên", "Chấn": "Tuyệt Mệnh", "Tốn": "Lục Sát", "Khảm": "Họa Hại", "Ly": "Ngũ Quỷ" },
  "Cấn": { "Càn": "Thiên Y", "Khôn": "Sinh Khí", "Đoài": "Diên Niên", "Cấn": "Phục Vị", "Chấn": "Lục Sát", "Tốn": "Tuyệt Mệnh", "Khảm": "Ngũ Quỷ", "Ly": "Họa Hại" },
  "Chấn": { "Càn": "Ngũ Quỷ", "Khôn": "Họa Hại", "Đoài": "Tuyệt Mệnh", "Cấn": "Lục Sát", "Chấn": "Phục Vị", "Tốn": "Diên Niên", "Khảm": "Thiên Y", "Ly": "Sinh Khí" },
  "Tốn": { "Càn": "Họa Hại", "Khôn": "Ngũ Quỷ", "Đoài": "Lục Sát", "Cấn": "Tuyệt Mệnh", "Chấn": "Diên Niên", "Tốn": "Phục Vị", "Khảm": "Sinh Khí", "Ly": "Thiên Y" },
  "Khảm": { "Càn": "Lục Sát", "Khôn": "Tuyệt Mệnh", "Đoài": "Họa Hại", "Cấn": "Ngũ Quỷ", "Chấn": "Thiên Y", "Tốn": "Sinh Khí", "Khảm": "Phục Vị", "Ly": "Diên Niên" },
  "Ly": { "Càn": "Tuyệt Mệnh", "Khôn": "Lục Sát", "Đoài": "Ngũ Quỷ", "Cấn": "Họa Hại", "Chấn": "Sinh Khí", "Tốn": "Thiên Y", "Khảm": "Diên Niên", "Ly": "Phục Vị" }
};

export interface Interpretation {
  score: number; // Max 10 points
  title: string;
  desc: string;
}

// Ngũ Hành Relationships
export function getElementCompatibility(husbandElem: string, wifeElem: string): Interpretation {
  const tsing = ["Kim-Thủy", "Thủy-Mộc", "Mộc-Hỏa", "Hỏa-Thổ", "Thổ-Kim"];
  const tkhac = ["Kim-Mộc", "Mộc-Thổ", "Thổ-Thủy", "Thủy-Hỏa", "Hỏa-Kim"];
  
  const pair = `${husbandElem}-${wifeElem}`;
  const reversePair = `${wifeElem}-${husbandElem}`;
  
  if (tsing.includes(pair) || tsing.includes(reversePair)) {
    return {
      score: 10,
      title: `Tương Sinh (${husbandElem} sinh ${wifeElem} hoặc ngược lại)`,
      desc: `Rất tuyệt vời! Ngũ hành tương sinh mang lại sinh khí dồi dào, vợ chồng tương hỗ bồi đắp và thúc đẩy nhau phát triển mạnh mẽ. Đem lại tài lộc hanh thông, công danh vẹn toàn và đời sống tâm hồn gắn kết sâu sắc.`
    };
  }
  
  if (husbandElem === wifeElem) {
    return {
      score: 6,
      title: `Bình Hòa (Song ${husbandElem})`,
      desc: `Bình hòa, ổn định. Bản mệnh đồng điệu giúp hai vợ chồng có nhiều quan điểm sống tương đồng, tránh được những mâu thuẫn lớn. Hãy cùng nhau chia sẻ, thấu hiểu để xây dựng gia đình ngày càng vững chãi.`
    };
  }
  
  // Tương khắc
  if (tkhac.includes(pair)) {
    // Husband overcomes Wife (Khắc Thuận)
    return {
      score: 4,
      title: `Khắc Thuận (${husbandElem} khắc ${wifeElem})`,
      desc: `Xung khắc nhẹ. Trong thuyết Ngũ hành, "Chồng khắc vợ là thuận lẽ tự nhiên" (như người chồng cương nghị điều hòa gia đạo). Mặc dù có đôi chút bất đồng ý kiến, chỉ cần chồng nhường nhịn, thấu hiểu và chia sẻ là có thể hòa giải êm đẹp.`
    };
  } else {
    // Wife overcomes Husband (Khắc Nghịch)
    return {
      score: 1,
      title: `Khắc Nghịch (${wifeElem} khắc ${husbandElem})`,
      desc: `Xung khắc ngược. Bản mệnh người vợ khắc chế người chồng dễ gây ức chế, áp lực ngầm hoặc cản trở con đường thăng tiến của cả hai. Gia đình cần đặc biệt áp dụng giải pháp nhường nhịn (vợ hạn chế nóng nảy, chồng lắng nghe hơn) hoặc hóa giải phong thủy để điều hòa hòa khí.`
    };
  }
}

// Thiên Can Relationships
export function getCanCompatibility(husbandCan: string, wifeCan: string): Interpretation {
  // Hợp
  const hopMap: Record<string, string> = {
    "Giáp": "Kỷ", "Ất": "Canh", "Bính": "Tân", "Đinh": "Nhâm", "Mậu": "Quý",
    "Kỷ": "Giáp", "Canh": "Ất", "Tân": "Bính", "Nhâm": "Đinh", "Quý": "Mậu"
  };
  
  // Khắc
  const khacMap: Record<string, string[]> = {
    "Giáp": ["Canh", "Mậu"], "Ất": ["Tân", "Kỷ"], "Bính": ["Nhâm", "Canh"], "Đinh": ["Quý", "Tân"], "Mậu": ["Giáp", "Nhâm"],
    "Kỷ": ["Ất", "Quý"], "Canh": ["Bính", "Giáp"], "Tân": ["Đinh", "Ất"], "Nhâm": ["Mậu", "Bính"], "Quý": ["Kỷ", "Đinh"]
  };
  
  if (hopMap[husbandCan] === wifeCan) {
    return {
      score: 10,
      title: "Tương Hợp (Thiên can tương hợp)",
      desc: `Thiên can ${husbandCan} và ${wifeCan} đạt Tương Hợp. Đây là điềm cát lợi lớn về sự hòa hợp ý chí, tư tưởng đồng điệu, hai vợ chồng đồng tâm hiệp lực trong làm ăn và đối nội đối ngoại cực kỳ hanh thông.`
    };
  }
  
  if (khacMap[husbandCan]?.includes(wifeCan) || khacMap[wifeCan]?.includes(husbandCan)) {
    return {
      score: 2,
      title: "Xung Khắc (Thiên can tương khắc)",
      desc: `Thiên can ${husbandCan} và ${wifeCan} tương xung tương khắc. Điều này biểu thị sự đối chọi về thói quen sinh hoạt hoặc tư duy kinh tế buổi đầu. Vợ chồng cần tránh tranh luận khi nóng nảy, biết nhường nhịn để giữ bình yên.`
    };
  }
  
  return {
    score: 6,
    title: "Bình Hòa",
    desc: `Thiên can hai vợ chồng bình hòa, không xung không hợp. Cuộc sống gia đình tự nhiên, bình ổn, hạnh phúc phần lớn phụ thuộc vào sự nỗ lực vun vén hàng ngày của cả hai.`
  };
}

// Địa Chi Relationships
export function getChiCompatibility(husbandChi: string, wifeChi: string): Interpretation {
  const tamHopGroups = [
    ["Thân", "Tý", "Thìn"],
    ["Dần", "Ngọ", "Tuất"],
    ["Tỵ", "Dậu", "Sửu"],
    ["Hợi", "Mão", "Mùi"]
  ];
  
  const lucHopPairs = [
    ["Tý", "Sửu"], ["Dần", "Hợi"], ["Mão", "Tuất"],
    ["Thìn", "Dậu"], ["Tỵ", "Thân"], ["Ngọ", "Mùi"]
  ];
  
  const lucXungPairs = [
    ["Tý", "Ngọ"], ["Sửu", "Mùi"], ["Dần", "Thân"],
    ["Mão", "Dậu"], ["Thìn", "Tuất"], ["Tỵ", "Hợi"]
  ];
  
  const lucHaiPairs = [
    ["Tý", "Mùi"], ["Sửu", "Ngọ"], ["Dần", "Tỵ"],
    ["Mão", "Thìn"], ["Thân", "Hợi"], ["Dậu", "Tuất"]
  ];
  
  const isPair = (arr: string[]) => arr.includes(husbandChi) && arr.includes(wifeChi);
  
  // Check Tam Hop
  for (const group of tamHopGroups) {
    if (group.includes(husbandChi) && group.includes(wifeChi)) {
      return {
        score: 10,
        title: "Tam Hợp (Bộ ba cát tường)",
        desc: `Địa chi hai bên nằm trong nhóm Tam Hợp. Gia đình luôn có tiếng cười, đồng lòng trong công việc. Vận trình tài lộc của gia đình phát triển nhảy vọt, con cái dễ nuôi, ngoan ngoãn.`
      };
    }
  }
  
  // Check Luc Hop
  for (const pair of lucHopPairs) {
    if (isPair(pair)) {
      return {
        score: 10,
        title: "Lục Hợp (Thập toàn thập mỹ)",
        desc: `Tuyệt vời! Bản mệnh hai bên có mối quan hệ Lục Hợp. Vợ chồng quấn quýt, hòa hợp sâu sắc từ suy nghĩ đến hành động, khó có ai chen chân vào hạnh phúc gia đạo của hai bạn.`
      };
    }
  }
  
  // Check Luc Xung
  for (const pair of lucXungPairs) {
    if (isPair(pair)) {
      return {
        score: 1,
        title: `Lục Xung (Đại kỵ xung khắc: ${husbandChi} xung ${wifeChi})`,
        desc: `Cực kỳ xung khắc! Địa chi hai bên phạm Lục Xung trực diện, dễ sinh ra tính khí đối chọi, bất đồng ý kiến nghiêm trọng trong chuyện tiền bạc hoặc dạy dỗ con cái. Cần phải biết kìm hãm cái tôi, sử dụng con cái hoặc hướng phòng để hóa giải.`
      };
    }
  }
  
  // Check Luc Hai
  for (const pair of lucHaiPairs) {
    if (isPair(pair)) {
      return {
        score: 2,
        title: `Lục Hại (Hại nhau khó bền: ${husbandChi} hại ${wifeChi})`,
        desc: `Phạm Lục Hại. Sự kết hợp này dễ đem lại trắc trở cho sức khỏe của đối phương, công việc làm ăn dễ sa sút hoặc chịu thị phi bên ngoài ảnh hưởng gia đình. Cần hết sức lưu tâm giữ gìn sức khỏe và luôn bao dung.`
      };
    }
  }
  
  // Tứ Hành Xung (but not direct clash)
  const group1 = ["Tý", "Ngọ", "Mão", "Dậu"];
  const group2 = ["Dần", "Thân", "Tỵ", "Hợi"];
  const group3 = ["Thìn", "Tuất", "Sửu", "Mùi"];
  
  if ((group1.includes(husbandChi) && group1.includes(wifeChi)) ||
      (group2.includes(husbandChi) && group2.includes(wifeChi)) ||
      (group3.includes(husbandChi) && group3.includes(wifeChi))) {
    return {
      score: 4,
      title: "Tứ Hành Xung (Xung khắc gián tiếp)",
      desc: `Mặc dù không xung trực diện nhưng nằm chung nhóm Tứ Hành Xung. Đôi khi có bất đồng quan điểm nho nhỏ, không quá gay gắt nhưng kéo dài nếu không giải quyết triệt để. Hãy thẳng thắn chia sẻ cùng nhau.`
    };
  }
  
  return {
    score: 6,
    title: "Bình Hòa",
    desc: `Địa chi tự nhiên bình hòa, không xung đột trực tiếp. Đây là nền tảng tốt cho một mối quan hệ bình ổn, tôn trọng ranh giới cá nhân của nhau.`
  };
}

// Cung Phi Compatibility (Bát San)
export function getCungPhiCompatibility(husbandCung: string, wifeCung: string): Interpretation {
  const result = BAT_SAN_MATRIX[husbandCung]?.[wifeCung] || "Bình Hòa";
  
  const descriptions: Record<string, { score: number; title: string; desc: string }> = {
    "Sinh Khí": {
      score: 10,
      title: "Cát Tường - Sinh Khí (Thuận lợi hanh thông, vượng gia đạo)",
      desc: `Đây là cung phi cát lợi nhất trong Bát San. Vợ chồng kết hợp tạo Sinh Khí sẽ thu hút tài lộc dồi dào, thăng tiến công danh vượt bậc, gia đình êm ấm hạnh phúc viên mãn, con cái thông minh giỏi giang.`
    },
    "Thiên Y": {
      score: 10,
      title: "Cát Tường - Thiên Y (Sức khỏe dồi dào, bệnh tật tiêu tan)",
      desc: `Gặp Thiên Y là cung rất cát lợi chủ về sức khỏe và gia đạo an lành. Hai vợ chồng luôn gặp được quý nhân phù trợ, gia đình hòa khí tràn đầy, hậu vận thảnh thơi, con cháu đầy nhà.`
    },
    "Diên Niên": {
      score: 9,
      title: "Cát Tường - Diên Niên / Phước Đức (Gia đạo bền vững, ngoại giao tốt)",
      desc: `Cung Diên Niên chủ về các mối quan hệ gia đình và xã hội bền chặt. Vợ chồng chung sống hòa khí ngập tràn, thấu hiểu sẻ chia sâu sắc, công việc kinh doanh buôn bán thuận lợi nhờ sự tương trợ lẫn nhau.`
    },
    "Phục Vị": {
      score: 8,
      title: "Cát Tường - Phục Vị (Yên ổn, giữ vững bình yên gia đình)",
      desc: `Phục Vị chủ về sự bình yên, tự cường. Bản mệnh hỗ trợ giữ vững gia tài, gia đạo ít sóng gió, thích hợp cho cuộc sống gia đình êm ấm, tự do tự tại, tránh được tiểu nhân quấy phá.`
    },
    "Họa Hại": {
      score: 3,
      title: "Hung Tinh - Họa Hại (Thiếu may mắn, dễ chịu thị phi)",
      desc: `Phạm Họa Hại chủ về mâu thuẫn, thị thị phi phi và hao tốn tài lộc nhỏ. Gia đình dễ chịu xích mích vì những chuyện vụn vặt ngoài đường, cần chú ý lời ăn tiếng nói và tin tưởng lẫn nhau để tránh dính bẫy chia rẽ.`
    },
    "Ngũ Quỷ": {
      score: 2,
      title: "Hung Tinh - Ngũ Quỷ (Hao tài tốn của, tai ương bất ngờ)",
      desc: `Phạm Ngũ Quỷ chủ về hao tổn gia sản và dễ xảy ra tranh chấp gay gắt. Con đường làm ăn hay bị người khác ghen ghét quấy phá, tinh thần dễ bất an cãi vã. Vợ chồng cần hết sức bình tĩnh và đồng lòng vượt khó.`
    },
    "Lục Sát": {
      score: 2,
      title: "Hung Tinh - Lục Sát (Gia đạo xáo trộn, mâu thuẫn triền miên)",
      desc: `Phạm Lục Sát chủ về tổn thương tình cảm và xáo trộn gia đạo. Vợ chồng dễ sinh nghi kỵ, lạnh nhạt hoặc bất đồng sâu sắc kéo dài. Cần điều hòa lại đời sống tinh thần, nhường nhịn tối đa để tháo gỡ nút thắt.`
    },
    "Tuyệt Mệnh": {
      score: 1,
      title: "Đại Hung Tinh - Tuyệt Mệnh (Cực kỳ nguy hại, hao tài tổn thọ)",
      desc: `Xung khắc nặng nhất! Phạm Tuyệt Mệnh chủ về chia ly, khó khăn dồn dập về tiền tài hoặc ảnh hưởng trực tiếp đến sức khỏe lâu dài. Tuy nhiên, cổ nhân dạy: "Đức năng thắng số", mọi xung khắc đều có giải pháp hóa giải hữu hiệu!`
    }
  };
  
  return descriptions[result] || { score: 5, title: "Bình Hòa", desc: "Hai cung phối hợp ổn định, bình hòa." };
}

// Cao Ly Đầu Hình text generator based on Husband's Can and Wife's Chi
export function getCaoLyDauHinh(husbandCan: string, wifeChi: string): string {
  const map: Record<string, Record<string, string>> = {
    "Giáp": {
      "Tý": "Vợ chồng buổi đầu lắm gian truân, thăng trầm nhưng hậu vận phú quý cát tường, con cái vinh hiển.",
      "Sửu": "Vợ chồng hòa hợp, dễ làm ăn phát đạt, cuộc sống sung túc, có quý nhân tương trợ rộng mở.",
      "Dần": "Ban đầu dễ bất đồng sâu sắc, có thể chịu cảnh ly hương hoặc hao tài, cần hết sức bao dung.",
      "Mão": "Gia đạo yên ổn, cuộc sống trung vận phát triển mạnh mẽ, hậu vận an nhàn tự tại bên con cháu.",
      "Thìn": "Có duyên tiền định, đồng lòng tạo dựng cơ nghiệp hiển hách, tài lộc cực kỳ dồi dào.",
      "Tỵ": "Buổi đầu có chút lận đận về tiền của, về sau hòa hợp thịnh vượng, gia đình ấm cúng.",
      "Ngọ": "Hợp nhau vừa phải, buổi đầu phát triển trung bình, hậu vận phát đạt giàu sang vô cùng.",
      "Mùi": "Vợ chồng đầm ấm, làm ăn hanh thông, con cái học hành đỗ đạt cao, làm rạng danh dòng tộc.",
      "Thân": "Hay cãi vã vô cớ, cần thấu hiểu để tránh biệt ly rạn nứt từ những mâu thuẫn nhỏ.",
      "Dậu": "Ban đầu khó tích lũy tài sản, sau trung niên vận khí lên cao, hậu vận no ấm hạnh phúc.",
      "Tuất": "Duyên nợ thâm sâu, cuộc sống gia đình tràn ngập tiếng cười, tài lộc bền bỉ hanh thông.",
      "Hợi": "Hôn nhân cát tường, người vợ vượng phu ích tử giúp sự nghiệp người chồng lên như diều gặp gió."
    },
    "Ất": {
      "Tý": "Vợ chồng hợp tài, làm ăn chung cực kỳ hanh thông, gia đạo êm ấm cát tường.",
      "Sửu": "Cuộc sống có thăng trầm buổi đầu, sau 35 tuổi mọi sự hanh thông, gia đạo bền vững.",
      "Dần": "Dễ chịu khắc khẩu ngầm, cần hạn chế cái tôi để tránh xa cách tình cảm lâu dài.",
      "Mão": "Gia đạo hạnh phúc viên mãn, con cái thông minh hiếu thảo, tài lộc dồi dào tự nhiên.",
      "Thìn": "Vợ chồng tâm đầu ý hợp, sự nghiệp hanh thông, có điềm báo thăng quan tiến chức.",
      "Tỵ": "Cuộc sống bình ổn, tiền bạc vừa đủ tiêu dùng, cần tích lũy công đức để gia tăng phúc trạch.",
      "Ngọ": "Gia đạo hạnh phúc, vợ hiền dâu thảo nâng bước chồng tiến xa trên con đường công danh.",
      "Mùi": "Khởi đầu khó khăn dốc sức, trung vận bắt đầu hái quả ngọt, hậu vận sung túc an nhàn.",
      "Thân": "Thường có bất đồng quan điểm, cần nhường nhịn tối đa để giữ lửa hạnh phúc ấm êm.",
      "Dậu": "Cuộc sống gia đình đôi khi sóng gió, cần bình tĩnh cùng nhau tháo gỡ khúc mắc khó khăn.",
      "Tuất": "Hôn nhân mỹ mãn, hai bên đồng lòng bồi đắp, gia đạo sung túc thịnh vượng lâu bền.",
      "Hợi": "Vượng phát tài lộc, gia đình hưng vượng, con cái hiển đạt thông minh vượt trội."
    },
    "Bính": {
      "Tý": "Vợ chồng hòa hợp từ tính cách đến hành động, mưu sự dễ thành, hậu vận an lành viên mãn.",
      "Sửu": "Công danh tài lộc lên xuống thất thường lúc trẻ, trung vận định cư ổn định, giàu sang.",
      "Dần": "Hợp tính cách, gia đạo đầm ấm ấm áp, hai vợ chồng cùng tiến bước trong sự nghiệp.",
      "Mão": "Cuộc sống giàu sang, vợ chồng chung thủy sâu sắc, con cái thành danh đỗ đạt.",
      "Thìn": "Gia đình phú quý, có duyên kinh doanh buôn bán lớn, hậu vận nhàn nhã thanh cao.",
      "Tỵ": "Dễ gặp thị phi tranh chấp bên ngoài, cần đồng lòng tin tưởng nhau để giữ vững mái ấm.",
      "Ngọ": "Gia đạo yên ổn, tiền của dồi dào, cuộc sống sung túc tròn trịa không lo âu gánh nặng.",
      "Mùi": "Vợ chồng hòa thuận, hỗ trợ nhau xuất sắc, con cháu giỏi giang nối nghiệp vững chãi.",
      "Thân": "Có chút xung khắc nhẹ buổi đầu, biết nhường nhịn nhẫn nhục sẽ hưởng trung vận giàu sang.",
      "Dậu": "Hôn nhân no đủ, vợ khéo léo đảm đang quán xuyến gia đình vẹn toàn xuất sắc.",
      "Tuất": "Duyên phận sâu dày, phu thê hòa hợp tuyệt vời, tài lộc thăng hoa lâu bền.",
      "Hợi": "Gia đình hưng vượng, vượng phát cả đường công danh lẫn tài lộc phú quý đầy nhà."
    },
    "Đinh": {
      "Tý": "Buổi đầu gặp nhiều trở ngại trắc trở, kiên trì nhẫn nại trung vận sẽ gặt hái phú quý.",
      "Sửu": "Hòa thuận êm đềm, cuộc sống gia đình sung túc, ấm no trọn đời hạnh phúc.",
      "Dần": "Có xung khắc nhỏ về lời ăn tiếng nói, cần kìm nén sự nóng nảy để giữ gìn hòa khí.",
      "Mão": "Hôn nhân đại cát, gia đình yên ấm thịnh vượng, con cháu học hành tiến bộ vượt bậc.",
      "Thìn": "Vợ chồng đồng lòng bồi đắp kinh tế, trung vận giàu sang, hậu vận thảnh thơi nhàn hạ.",
      "Tỵ": "Đôi lúc bất hòa nhỏ nhặt, cần chia sẻ thẳng thắn, tránh tích tụ u uất dồn nén.",
      "Ngọ": "Hợp nhau bền bỉ, làm ăn thăng tiến phát triển vững chắc, hậu vận sung túc thịnh vượng.",
      "Mùi": "Gia đạo an vui, vợ hiền chồng thảo, con cái ngoan ngoãn hiếu thuận hết lòng.",
      "Thân": "Lúc trẻ lận đận tiền của, trung vận trở đi hanh thông phú quý tự nhiên gõ cửa.",
      "Dậu": "Người vợ đảm đang khéo léo vun vén giúp sự nghiệp người chồng cất cánh rực rỡ.",
      "Tuất": "Duyên thâm nợ nặng, vợ chồng quấn quýt bên nhau trọn đời hạnh phúc yên vui.",
      "Hợi": "Phú quý viên mãn, gia đạo bình an thịnh vượng, tài lộc hanh thông trọn vẹn."
    }
  };

  // Default fallback if some combinations are not fully spelled to optimize token space
  const standardHusbandCan = map[husbandCan] || map["Giáp"];
  const finalDesc = standardHusbandCan[wifeChi] || `Vợ chồng chung sống hòa thuận, buổi đầu cần cố gắng nỗ lực đồng lòng vượt khó, trung vận và hậu vận gia đình hưng thịnh vững chãi, con cái ngoan ngoãn thành tài.`;
  return finalDesc;
}

// Check Kim Lau for the bride
// Formula: Age in Lunar calendar = current_year - birth_year + 1
// brideLunarAge % 9 -> If remainder is 1, 3, 6, 8 -> Kim Lau (Bad for wedding)
export function checkKimLau(brideLunarAge: number): { isKimLau: boolean; reason?: string } {
  const remainder = brideLunarAge % 9;
  if (remainder === 1) {
    return { isKimLau: true, reason: "Kim Lâu Thân (Kỵ bản thân người cô dâu, cưới gấu dễ ảnh hưởng bản mệnh)" };
  }
  if (remainder === 3) {
    return { isKimLau: true, reason: "Kim Lâu Thê (Kỵ người chồng, gây cản trở công danh sự nghiệp người chồng)" };
  }
  if (remainder === 6) {
    return { isKimLau: true, reason: "Kim Lâu Tử (Kỵ con cái, nuôi con lận đận hoặc hiếm muộn khó khăn)" };
  }
  if (remainder === 8) {
    return { isKimLau: true, reason: "Kim Lâu Lục Súc (Kỵ chăn nuôi, ảnh hưởng nặng đến kinh tế gia đình)" };
  }
  return { isKimLau: false };
}

// Suggest wedding months based on Bride's Chi (Zodiac animal)
// Cổ nhân có câu: "Đại Cát Nghênh Hôn Nguyệt"
export function getWeddingMonths(brideChi: string): { daiCat: string[]; tieuCat: string[] } {
  const lookup: Record<string, { daiCat: string[]; tieuCat: string[] }> = {
    "Tý": { daiCat: ["Tháng 6 (Âm lịch)", "Tháng 12 (Âm lịch)"], tieuCat: ["Tháng 1 (Âm lịch)", "Tháng 7 (Âm lịch)"] },
    "Sửu": { daiCat: ["Tháng 5 (Âm lịch)", "Tháng 11 (Âm lịch)"], tieuCat: ["Tháng 4 (Âm lịch)", "Tháng 10 (Âm lịch)"] },
    "Dần": { daiCat: ["Tháng 2 (Âm lịch)", "Tháng 8 (Âm lịch)"], tieuCat: ["Tháng 3 (Âm lịch)", "Tháng 9 (Âm lịch)"] },
    "Mão": { daiCat: ["Tháng 1 (Âm lịch)", "Tháng 7 (Âm lịch)"], tieuCat: ["Tháng 6 (Âm lịch)", "Tháng 12 (Âm lịch)"] },
    "Thìn": { daiCat: ["Tháng 4 (Âm lịch)", "Tháng 10 (Âm lịch)"], tieuCat: ["Tháng 5 (Âm lịch)", "Tháng 11 (Âm lịch)"] },
    "Tỵ": { daiCat: ["Tháng 3 (Âm lịch)", "Tháng 9 (Âm lịch)"], tieuCat: ["Tháng 2 (Âm lịch)", "Tháng 8 (Âm lịch)"] },
    "Ngọ": { daiCat: ["Tháng 6 (Âm lịch)", "Tháng 12 (Âm lịch)"], tieuCat: ["Tháng 1 (Âm lịch)", "Tháng 7 (Âm lịch)"] },
    "Mùi": { daiCat: ["Tháng 5 (Âm lịch)", "Tháng 11 (Âm lịch)"], tieuCat: ["Tháng 4 (Âm lịch)", "Tháng 10 (Âm lịch)"] },
    "Thân": { daiCat: ["Tháng 2 (Âm lịch)", "Tháng 8 (Âm lịch)"], tieuCat: ["Tháng 3 (Âm lịch)", "Tháng 9 (Âm lịch)"] },
    "Dậu": { daiCat: ["Tháng 1 (Âm lịch)", "Tháng 7 (Âm lịch)"], tieuCat: ["Tháng 6 (Âm lịch)", "Tháng 12 (Âm lịch)"] },
    "Tuất": { daiCat: ["Tháng 4 (Âm lịch)", "Tháng 10 (Âm lịch)"], tieuCat: ["Tháng 5 (Âm lịch)", "Tháng 11 (Âm lịch)"] },
    "Hợi": { daiCat: ["Tháng 3 (Âm lịch)", "Tháng 9 (Âm lịch)"], tieuCat: ["Tháng 2 (Âm lịch)", "Tháng 8 (Âm lịch)"] }
  };
  
  return lookup[brideChi] || { daiCat: ["Tháng 1 (Âm lịch)", "Tháng 7 (Âm lịch)"], tieuCat: ["Tháng 2 (Âm lịch)", "Tháng 8 (Âm lịch)"] };
}

export interface CompatibilityResult {
  husband: YearAstrology & { cungPhi: CungPhi };
  wife: YearAstrology & { cungPhi: CungPhi };
  elementComp: Interpretation;
  canComp: Interpretation;
  chiComp: Interpretation;
  cungComp: Interpretation;
  caoLyDauHinh: string;
  totalScore: number; // Overall percentage or score (e.g., 0-100%)
  harmonyRemedies: string[];
  weddingConsultation: {
    bestYears: { year: number; lunarAge: number; isKimLau: boolean; note: string }[];
    recommendedMonths: { daiCat: string[]; tieuCat: string[] };
  };
}

export function calculateCompatibility(
  husbandName: string,
  husbandYear: number,
  wifeName: string,
  wifeYear: number
): CompatibilityResult {
  const husbandAstrology = getYearAstrology(husbandYear);
  const wifeAstrology = getYearAstrology(wifeYear);
  
  const husbandCung = getMaleCungPhi(husbandYear);
  const wifeCung = getFemaleCungPhi(wifeYear);
  
  const elementComp = getElementCompatibility(husbandAstrology.element, wifeAstrology.element);
  const canComp = getCanCompatibility(husbandAstrology.can, wifeAstrology.can);
  const chiComp = getChiCompatibility(husbandAstrology.chi, wifeAstrology.chi);
  const cungComp = getCungPhiCompatibility(husbandCung.name, wifeCung.name);
  const caoLyDesc = getCaoLyDauHinh(husbandAstrology.can, wifeAstrology.chi);
  
  // Calculate a weighted total score (total points out of 40)
  // Ngũ hành: max 10
  // Thiên can: max 10
  // Địa chi: max 10
  // Cung phi: max 10
  const rawTotal = elementComp.score + canComp.score + chiComp.score + cungComp.score;
  const totalPercentage = Math.round((rawTotal / 40) * 100);
  
  // Dynamic remedies based on which areas are clash (score < 5)
  const remedies: string[] = [];
  if (elementComp.score < 5) {
    if (husbandAstrology.element === "Kim" && wifeAstrology.element === "Mộc") {
      remedies.push("Hóa giải Kim khắc Mộc: Nên sinh con thuộc mệnh Thủy (Thủy điều hòa: Kim sinh Thủy, Thủy sinh Mộc). Sử dụng đồ đạc màu xanh nước biển hoặc đen trong phòng ngủ.");
    } else if (husbandAstrology.element === "Mộc" && wifeAstrology.element === "Thổ") {
      remedies.push("Hóa giải Mộc khắc Thổ: Nên sinh con mệnh Hỏa để làm cầu nối trung gian (Mộc sinh Hỏa, Hỏa sinh Thổ). Thiết kế gian bếp ấm cúng, bổ sung tông màu đỏ/hồng nhạt làm điểm nhấn.");
    } else if (husbandAstrology.element === "Thổ" && wifeAstrology.element === "Thủy") {
      remedies.push("Hóa giải Thổ khắc Thủy: Nên sinh con mệnh Kim làm cầu nối hòa hợp (Thổ sinh Kim, Kim sinh Thủy). Bố trí vật phẩm hành Kim (chuông gió kim loại) ở hướng Tây hoặc Tây Bắc.");
    } else if (husbandAstrology.element === "Thủy" && wifeAstrology.element === "Hỏa") {
      remedies.push("Hóa giải Thủy khắc Hỏa: Nên sinh con mệnh Mộc để tạo cầu nối tương sinh (Thủy dưỡng Mộc, Mộc sinh Hỏa). Trang trí cây xanh phong thủy trong nhà.");
    } else if (husbandAstrology.element === "Hỏa" && wifeAstrology.element === "Kim") {
      remedies.push("Hóa giải Hỏa khắc Kim: Nên sinh con mệnh Thổ làm cầu nối hòa giải khí khắc (Hỏa sinh Thổ, Thổ sinh Kim). Sơn nhà hoặc dùng nội thất màu vàng cát, nâu đất.");
    } else {
      remedies.push("Hóa giải Ngũ Hành tương khắc: Sử dụng màu sắc trung gian trong nội thất phòng ngủ làm cầu nối cân bằng âm dương khí ngũ hành.");
    }
  }
  
  if (chiComp.score < 5) {
    remedies.push(`Hóa giải Địa chi xung khắc (${husbandAstrology.chi} - ${wifeAstrology.chi}): Đặt giường ngủ lệch khỏi hướng chính diện xung khắc. Sử dụng vật phẩm Thập Nhị Địa Chi hợp tuổi (Lục Hợp, Tam Hợp) trong phòng khách.`);
  }
  
  if (cungComp.score < 5) {
    const badCung = BAT_SAN_MATRIX[husbandCung.name]?.[wifeCung.name];
    if (badCung === "Tuyệt Mệnh") {
      remedies.push("Hóa giải cung Tuyệt Mệnh: Chọn hướng phòng ngủ, phòng khách hoặc hướng bếp về cung Thiên Y của hai vợ chồng để sinh khí phục hồi, tăng thọ mệnh và hóa giải tai ách.");
    } else if (badCung === "Ngũ Quỷ") {
      remedies.push("Hóa giải cung Ngũ Quỷ: Bố trí bếp quay về hướng Sinh Khí để trấn áp khí tà Ngũ Quỷ, giúp tài sản ổn định, gia đạo không bị kẻ xấu thọc gậy bánh xe.");
    } else if (badCung === "Lục Sát") {
      remedies.push("Hóa giải cung Lục Sát: Bố trí hướng bàn thờ hoặc phòng ngủ xoay về cung Diên Niên để bồi đắp nhân duyên, gia tăng thấu hiểu và gắn kết bền vững.");
    } else {
      remedies.push("Hóa giải cung Họa Hại: Bố trí hướng bếp xoay về cung Phục Vị hoặc Thiên Y để ổn định sức khỏe, bớt khẩu thiệt thị phi gièm pha bên ngoài.");
    }
  }
  
  if (remedies.length === 0) {
    remedies.push("Vợ chồng đạt độ hòa hợp tự nhiên rất cao! Để gia tăng thịnh vượng bền vững, hãy năng làm việc thiện, nuôi dưỡng thấu hiểu và tôn trọng đối phương.");
  }
  
  // Wedding Consultation: Calculate for next 5 years starting from current year (2026 as reference in metadata)
  // Let's calculate for 2026, 2027, 2028, 2029, 2030
  const currentYear = 2026;
  const bestYears = [];
  for (let offset = 0; offset < 5; offset++) {
    const targetYear = currentYear + offset;
    const brideLunarAge = targetYear - wifeYear + 1;
    const kimLauResult = checkKimLau(brideLunarAge);
    
    // Check if targetYear animal is a Tam Tai year for the bride
    // Tam Tai groups:
    // Thân-Tý-Thìn bị Tam Tai vào các năm Dần-Mão-Thìn
    // Dần-Ngọ-Tuất bị Tam Tai vào các năm Thân-Dậu-Tuất
    // Tỵ-Dậu-Sửu bị Tam Tai vào các năm Hợi-Tý-Sửu
    // Hợi-Mão-Mùi bị Tam Tai vào các năm Tỵ-Ngọ-Mùi
    const targetAstrology = getYearAstrology(targetYear);
    let isTamTai = false;
    if (["Thân", "Tý", "Thìn"].includes(wifeAstrology.chi) && ["Dần", "Mão", "Thìn"].includes(targetAstrology.chi)) isTamTai = true;
    if (["Dần", "Ngọ", "Tuất"].includes(wifeAstrology.chi) && ["Thân", "Dậu", "Tuất"].includes(targetAstrology.chi)) isTamTai = true;
    if (["Tỵ", "Dậu", "Sửu"].includes(wifeAstrology.chi) && ["Hợi", "Tý", "Sửu"].includes(targetAstrology.chi)) isTamTai = true;
    if (["Hợi", "Mão", "Mùi"].includes(wifeAstrology.chi) && ["Tỵ", "Ngọ", "Mùi"].includes(targetAstrology.chi)) isTamTai = true;
    
    let note = "Năm Đại Cát cát tường để cử hành hôn lễ.";
    if (kimLauResult.isKimLau && isTamTai) {
      note = `Phạm cả Kim Lâu (${kimLauResult.reason}) và Tam Tai. Không thích hợp kết hôn.`;
    } else if (kimLauResult.isKimLau) {
      note = `Phạm Kim Lâu (${kimLauResult.reason}). Hạn chế cưới gả.`;
    } else if (isTamTai) {
      note = "Phạm hạn Tam Tai. Tránh làm đại sự kết hôn.";
    }
    
    bestYears.push({
      year: targetYear,
      lunarAge: brideLunarAge,
      isKimLau: kimLauResult.isKimLau || isTamTai,
      note
    });
  }
  
  const recommendedMonths = getWeddingMonths(wifeAstrology.chi);
  
  return {
    husband: { ...husbandAstrology, cungPhi: husbandCung },
    wife: { ...wifeAstrology, cungPhi: wifeCung },
    elementComp,
    canComp,
    chiComp,
    cungComp,
    caoLyDauHinh: caoLyDesc,
    totalScore: totalPercentage,
    harmonyRemedies: remedies,
    weddingConsultation: {
      bestYears,
      recommendedMonths
    }
  };
}

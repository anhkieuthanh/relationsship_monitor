export interface GiftItem {
  id: string;
  date: string;
  giftName: string;
  note?: string;
  rating?: number; // 1-5 stars
}

export interface AIAnalysis {
  personality: string;
  giftIdeas: string[];
  lastGenerated: string;
}

export type RelationCircle = 1 | 2 | 3 | 4;

export interface UserPersonalProfile {
  name: string;
  gender: 'Nam' | 'Nữ' | 'Khác';
  day: number;
  month: number;
  year?: number;
  zodiac: string;
  element?: string;
  canChi?: string;
  hometown?: string; // Quê quán
}

export interface Relation {
  id: string;
  name: string;
  gender: 'Nam' | 'Nữ' | 'Khác';
  relationType: 'Gia đình' | 'Bạn thân' | 'Đồng nghiệp' | 'Đối tác' | 'Quen biết' | 'Khác';
  day: number;
  month: number;
  year?: number; // Sinh nhật có thể không rõ năm sinh, nhưng nếu có năm sinh thì tính được Mệnh, không có thì chỉ tính Cung Hoàng Đạo
  phone?: string;
  email?: string;
  hometown?: string; // Quê quán
  circle: RelationCircle;
  relationStrength: number; // 0 - 100
  notes: string;
  
  // Calculated metadata
  zodiac: string;
  element?: string; // Mệnh: Kim, Mộc, Thủy, Hoả, Thổ
  canChi?: string; // Giáp Tý, Bính Tý...
  
  // Interaction and Gifts
  gifts: GiftItem[];
  aiAnalysis?: AIAnalysis;
  
  // Custom new relationship perspectives
  lastContactDate?: string; // Tương tác gần nhất
  interactionFrequency?: 'Hàng tuần' | 'Hàng tháng' | 'Hàng quý' | 'Hàng năm'; // Tần suất duy trì
  loveLanguage?: 'Lời nói ái ngữ' | 'Thời gian chất lượng' | 'Quà tặng chu đáo' | 'Hành động giúp đỡ' | 'Cử chỉ ân cần'; // Ngôn ngữ yêu thương chính
  sharedInterest?: 'Sự nghiệp' | 'Cà phê & Đàm đạo' | 'Khám phá & Trải nghiệm' | 'Học thuật & Triết lý' | 'Tâm sự gia đình' | 'Nghệ thuật & Sáng tạo'; // Điểm chung cốt lõi

  createdAt: string;
  updatedAt: string;
}

export interface CircleDefinition {
  id: RelationCircle;
  name: string;
  vietnameseName: string;
  limit: number; // 5, 15, 50, or Infinity (-1)
  color: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  description: string;
}

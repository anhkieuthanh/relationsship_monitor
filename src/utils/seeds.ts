import { Relation } from "../types";
import { getDestinyProfile } from "./destiny";

const now = new Date().toISOString();

const rawSeeds = [
  {
    id: "seed-1",
    name: "Nguyễn Minh Khang",
    gender: "Nam" as const,
    relationType: "Bạn thân" as const,
    day: 12,
    month: 10,
    year: 1996,
    phone: "0912345678",
    email: "khang.nguyen@example.com",
    circle: 1 as const,
    relationStrength: 95,
    notes: "Rất thích thưởng thức cà phê phin đậm đà, đam mê đọc sách trinh thám và viết mã nguồn mở. Là người đồng hành bền bỉ từ thời cấp ba."
  },
  {
    id: "seed-2",
    name: "Trần Thị Mai Anh",
    gender: "Nữ" as const,
    relationType: "Gia đình" as const,
    day: 15,
    month: 5,
    year: 1992,
    phone: "0987654321",
    email: "maianh.tran@example.com",
    circle: 1 as const,
    relationStrength: 98,
    notes: "Chị gái ruột thịt chu đáo. Thích làm bánh, sưu tầm các loại trà thảo mộc cao cấp và chăm sóc cây hoa đá cảnh để bàn làm việc."
  },
  {
    id: "seed-3",
    name: "Lê Minh Triết",
    gender: "Nam" as const,
    relationType: "Đối tác" as const,
    day: 22,
    month: 8,
    year: 1990,
    phone: "0909998888",
    email: "triet.le@business.com",
    circle: 2 as const,
    relationStrength: 80,
    notes: "Đối tác chiến lược đáng tin cậy. Thích sưu tầm ví da bò cao cấp sẫm màu, bút ký lịch lãm và thường đi đánh Golf cuối tuần."
  },
  {
    id: "seed-4",
    name: "Phạm Hoàng Nam",
    gender: "Nam" as const,
    relationType: "Đồng nghiệp" as const,
    day: 14,
    month: 2,
    year: 1998,
    phone: "0345678910",
    email: "nam.pham@company.com",
    circle: 3 as const,
    relationStrength: 65,
    notes: "Đồng nghiệp chung phòng thiết kế. Thích các mô hình lắp ghép Lego kỹ thuật cao, đồ chơi khoa học độc lạ và đam mê nhạc Lo-fi."
  },
  {
    id: "seed-5",
    name: "Vũ Thùy Linh",
    gender: "Nữ" as const,
    relationType: "Quen biết" as const,
    day: 25,
    month: 11,
    year: 2000,
    phone: "0765432109",
    email: "thuylinh.vu@example.com",
    circle: 4 as const,
    relationStrength: 45,
    notes: "Bạn thời đại học vừa gặp lại. Cá tính hướng ngoại phóng khoáng, rất thích đi dã ngoại cuối tuần, chụp hình phong cảnh và ưa xê dịch phượt núi sương mù."
  }
];

export const getSeedRelations = (): Relation[] => {
  return rawSeeds.map(item => {
    const dProfile = getDestinyProfile(item.day, item.month, item.year);
    return {
      ...item,
      zodiac: dProfile.zodiac,
      element: dProfile.element,
      canChi: dProfile.canChi,
      gifts: [
        {
          id: `gift-${item.id}-1`,
          date: "2025-10-12",
          giftName: item.circle === 1 ? "Một bộ phin gốm pha cafe handmade mộc mạc" : "Hộp bút ký doanh nhân mạ kim lịch lãm",
          note: "Món quà được đón nhận rất nhiệt tình, đúng ý thích.",
          rating: 5
        }
      ],
      createdAt: now,
      updatedAt: now
    };
  });
};

export interface DestinyProfile {
  canChi: string;
  element: string;
  elementDetail: string;
  elementDesc: string;
  zodiac: string;
  zodiacSymbol: string;
  zodiacDates: string;
  zodiacDesc: string;
  defaultPersonality: string;
  defaultGifts: string[];
}

export const CAN_NAMES = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const CHI_NAMES = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

export const ELEMENT_VIBRANCIES: Record<string, { color: string; border: string; bg: string; text: string; gradient: string }> = {
  'Kim': {
    color: '#EAB308', // Yellow / Gold
    border: 'border-yellow-200',
    bg: 'bg-yellow-50',
    text: 'text-yellow-800',
    gradient: 'from-amber-400 via-yellow-500 to-amber-600'
  },
  'Mộc': {
    color: '#22C55E', // Green
    border: 'border-green-200',
    bg: 'bg-green-50',
    text: 'text-green-800',
    gradient: 'from-emerald-400 via-green-500 to-emerald-600'
  },
  'Thủy': {
    color: '#3B82F6', // Blue
    border: 'border-blue-200',
    bg: 'bg-blue-50',
    text: 'text-blue-800',
    gradient: 'from-blue-400 via-teal-500 to-blue-600'
  },
  'Hỏa': {
    color: '#EF4444', // Red
    border: 'border-red-200',
    bg: 'bg-red-50',
    text: 'text-red-800',
    gradient: 'from-red-400 via-orange-500 to-rose-600'
  },
  'Thổ': {
    color: '#78350F', // Brown / Amber dark
    border: 'border-amber-200',
    bg: 'bg-amber-100/50',
    text: 'text-amber-900',
    gradient: 'from-amber-700 via-amber-800 to-amber-950'
  }
};

export const ZODIAC_INFO: Record<string, { symbol: string; dates: string; desc: string; gifts: string[]; personality: string }> = {
  'Bạch Dương': {
    symbol: '♈',
    dates: '21/03 - 19/04',
    desc: 'Lửa - Năng động, tiên phong, dũng cảm và nhiệt huyết.',
    personality: 'Người thuộc cung Bạch Dương vô cùng thẳng thắn, tràn đầy năng lượng tích cực, đam mê thử thách và thích dẫn đầu trong cuộc sống.',
    gifts: ['Đồ thể thao hoặc dã ngoại', 'Thiết bị công nghệ thời thượng', 'Vé xem các sự kiện thể thao hoặc chương trình phiêu lưu mạo hiểm']
  },
  'Kim Ngưu': {
    symbol: '♉',
    dates: '20/04 - 20/05',
    desc: 'Đất - Kiên định, thực tế, trung thành và yêu cái đẹp.',
    personality: 'Kim Ngưu rất coi trọng sự ổn định, có gout thẩm mỹ cao, thực tế nhưng tinh tế, kiên nhẫn và luôn là chỗ dựa đáng tin cậy.',
    gifts: ['Nước hoa cao cấp hoặc nến thơm cao cấp', 'Một bữa tối lãng mạn tại nhà hàng sang trọng', 'Khăn len mềm mại hoặc chậu cây cảnh đẹp mắt']
  },
  'Song Tử': {
    symbol: '♊',
    dates: '21/05 - 20/06',
    desc: 'Khí - Thông minh, linh hoạt, hài hước và giỏi giao tiếp.',
    personality: 'Song Tử tò mò với mọi thứ xung quanh, có khả năng thích nghi cao, nói chuyện cuốn hút và tràn ngập các ý tưởng độc lạ sáng tạo.',
    gifts: ['Một cuốn sách bestseller hoặc tiểu thuyết hấp dẫn', 'Tai nghe không dây hoặc máy ảnh du lịch', 'Một buổi workshop sáng tạo nghệ thuật hoặc làm đồ handmade']
  },
  'Cự Giải': {
    symbol: '♋',
    dates: '21/06 - 22/07',
    desc: 'Nước - Nhạy cảm, quan tâm, ấm áp và giàu lòng che chở.',
    personality: 'Cự Giải sống tình cảm, trân trọng gia đình và các kỷ niệm đẹp, có trực giác nhạy bén tuyệt vời và thích chăm sóc cho người xung quanh.',
    gifts: ['Một album ảnh lưu giữ kỷ niệm tự làm', 'Bộ đồ nấu ăn cao cấp hoặc đồ dùng trang trí nhà cửa ấm cúng', 'Một chiếc gối ôm xịn xò hoặc máy massage cổ vai gáy']
  },
  'Sư Tử': {
    symbol: '♌',
    dates: '23/07 - 22/08',
    desc: 'Lửa - Tự tin, kiêu hãnh, phóng khoáng và có tố chất lãnh đạo.',
    personality: 'Sư Tử thích được chú ý, sống hào phóng và trung thành hết mình, luôn tỏa sáng với nguồn năng lượng rực lửa cùng phong cách phóng khoáng.',
    gifts: ['Trang sức thủ công thiết kế tinh xảo', 'Kính râm hoặc phụ kiện thời trang sành điệu từ thương hiệu lớn', 'Vé xem nhạc hội hoặc liveshow nghệ thuật hoành tráng']
  },
  'Xử Nữ': {
    symbol: '♍',
    dates: '23/08 - 22/09',
    desc: 'Đất - Cẩn thận, phân tích sâu sắc, thực tế và chu đáo.',
    personality: 'Xử Nữ đề cao sự hoàn hảo, cẩn thận và ngăn nắp, có tư duy logic sắc bén cùng lòng tốt thầm lặng luôn mong muốn giúp đỡ mọi người.',
    gifts: ['Sổ tay lập kế hoạch hoặc các phụ kiện bàn làm việc tối giản', 'Thiết bị chăm sóc sức khỏe thông minh (smartwatch, máy lọc không khí)', 'Một set trà thảo mộc organic và mật ong cao cấp']
  },
  'Thiên Bình': {
    symbol: '♎',
    dates: '23/09 - 22/10',
    desc: 'Khí - Yêu hòa bình, hòa nhã, có khiếu nghệ thuật và duyên dáng.',
    personality: 'Thiên Bình tìm kiếm sự cân bằng và công lý, yêu nghệ thuật và cái đẹp, vô cùng duyên dáng trong đối nhân xử thế và thích kết nối mọi người.',
    gifts: ['Tranh treo tường nghệ thuật hoặc đồ gốm trang trí', 'Nước hoa có mùi hương dịu nhẹ, sang trọng', 'Cặp vé xem kịch nghệ thuật hoặc triển lãm tranh']
  },
  'Thiên Yết': {
    symbol: '♏',
    dates: '23/10 - 21/11',
    desc: 'Nước - Nhạy bén, bí ẩn, quyết đoán và có nội tâm sâu sắc.',
    personality: 'Thiên Yết (Thần Nông / Bọ Cạp) sở hữu vẻ ngoài bí ẩn, có đam mê mãnh liệt, trung thành tuyệt đối và có trực giác nhìn thấu suy nghĩ người khác.',
    gifts: ['Một cuốn sách trinh thám hồi hộp hoặc giả tưởng', 'Trang phục thời trang có tone màu đen/tối quyến rũ', 'Kính thực tế ảo hoặc đồ chơi giải đố thông minh logic']
  },
  'Nhân Mã': {
    symbol: '♐',
    dates: '22/11 - 21/12',
    desc: 'Lửa - Yêu tự do, lạc quan, thẳng thắn và thích khám phá.',
    personality: 'Nhân Mã phóng khoáng, thích du lịch phiêu lưu, có tinh thần lạc quan không giới hạn và luôn khao khát tìm tòi những kiến thức mới.',
    gifts: ['Balo du lịch bền bỉ hoặc bình nước giữ nhiệt dã ngoại cao cấp', 'Một chuyến đi dã ngoại ngắn ngày hoặc vé leo núi nhân tạo', 'Sách về triết học hoặc văn hóa các nước']
  },
  'Ma Kết': {
    symbol: '♑',
    dates: '22/12 - 19/01',
    desc: 'Đất - Kiên trì, tham vọng, thực tế và có kỷ luật cao.',
    personality: 'Ma Kết làm việc có tổ chức, kiên trì theo đuổi mục tiêu lớn lao, thực tế nhưng tinh tế, có trách nhiệm cao và là điểm tựa kiên cường.',
    gifts: ['Ví da thật thời trang, có khắc tên riêng', 'Khóa học phát triển bản thân chuyên sâu', 'Đèn bàn học kiêm sạc điện thoại không dây hiện đại']
  },
  'Bảo Bình': {
    symbol: '♒',
    dates: '20/01 - 18/02',
    desc: 'Khí - Độc lập, sáng tạo, nhân ái và có tư duy vượt thời đại.',
    personality: 'Bảo Bình yêu thích sự độc lập tự do trong tư duy, có nhiều ý tưởng độc đáo, đôi khi lập dị nhưng cực kỳ ấm cúng và đầy tính nhân văn.',
    gifts: ['Các mô hình lắp ráp LEGO phức tạp sáng tạo', 'Đồ trang trí khoa học kỳ thú (con lắc Newton, đèn plasma)', 'Một chiếc áo thun in hình thiết kế độc quyền chất chơi']
  },
  'Song Ngư': {
    symbol: '♓',
    dates: '19/02 - 20/03',
    desc: 'Nước - Mơ mộng, từ bi, giàu trí tưởng tượng và nhạy cảm.',
    personality: 'Song Ngư có tâm hồn nghệ sĩ bay bổng, thấu hiểu cảm xúc sâu sắc, lãng mạn, vị tha và luôn lắng nghe chia sẻ của người khác bằng cả trái tim.',
    gifts: ['Bộ màu vẽ, cọ hoặc nhạc cụ làm quen', 'Một chiếc đèn ngủ chiếu sao lung linh kỳ ảo', 'Tai nghe chống ồn chất lượng âm thanh cao cấp hoặc vé coi hòa nhạc acoustic']
  }
};

export const ELEMENT_INFO: Record<string, { desc: string; detail: string; gifts: string[] }> = {
  'Kim': {
    desc: 'Đại diện cho kim khí, mùa Thu và sức mạnh vững chắc.',
    detail: 'Người mệnh Kim thường cương trực, quyết đoán, sắc bén, sở hữu ý chí sắc đá không dễ lung lay. Họ thường có phong thái tự tin, tư duy logic vững vàng và tố chất tổ chức chuyên nghiệp.',
    gifts: ['Các vật phẩm sáng bóng bằng kim loại tinh xảo', 'Trang sức vàng, bạc hoặc đồng hồ đeo tay sang trọng', 'Đồ công nghệ có vỏ ngoài hợp kim xước sang trọng']
  },
  'Mộc': {
    desc: 'Đại diện cho cây cối, mùa Xuân và sự phát triển dạt dào.',
    detail: 'Người mệnh Mộc dạt dào sức sống, ôn hòa, giàu lòng nhân ái và thích giúp đỡ. Họ luôn tự tin, có chí tiến thủ, thích giao lưu kết nối và có khả năng thích ứng linh hoạt với hoàn cảnh mới.',
    gifts: ['Chậu cây cảnh để bàn xinh xắn hoặc sen đá dễ chăm', 'Các sản phẩm làm từ gỗ tự nhiên (bút gỗ khắc tên, hộp nhạc gỗ)', 'Trang phục thiết kế sử dụng sợi thiên nhiên tơ tằm, đũi, cotton']
  },
  'Thủy': {
    desc: 'Đại diện cho nước, mùa Đông và sự thông tuệ linh hoạt mượt mà.',
    detail: 'Người mệnh Thủy uyển chuyển như dòng nước, có tài ngoại giao và năng lực thích nghi tuyệt vời. Họ nhạy bén, sâu sắc, biết lắng nghe thấu hiểu và biết tiến biết lùi linh hoạt trong giao tiếp hằng ngày.',
    gifts: ['Bình nước giữ nhiệt thông minh, ly cốc thủy tinh chế tác nghệ thuật', 'Bể cá mini tự lọc nước hoặc tiểu cảnh thác nước để bàn ấm cúng', 'Nước hoa mang hương biển khơi thơm mát hoặc lotion cấp ẩm dịu nhẹ']
  },
  'Hỏa': {
    desc: 'Đại diện cho lửa, mùa Hè rực rỡ và nhiệt huyết bùng cháy mãnh liệt.',
    detail: 'Người mệnh Hỏa nhiệt tình, quả cảm và tràn ngập năng lượng hành động. Họ luôn hướng ngoại, cởi mở, có sức hấp dẫn lớn đối với đám đông, nhưng đôi khi nóng nảy và cần kiểm soát cảm xúc.',
    gifts: ['Nến thơm thảo mộc tự nhiên thơm nồng đượm', 'Các dụng cụ nhà bếp tạo nhiệt (máy làm bánh mỳ, khay nướng lẩu)', 'Các trang phục, phụ kiện có gam màu nóng ấm áp rực rỡ như đỏ, cam, hồng']
  },
  'Thổ': {
    desc: 'Đại diện cho đất đai, nguồn nuôi dưỡng nâng đỡ vạn vật vững chãi.',
    detail: 'Người mệnh Thổ chân thành, kiên định, thực tế và vô cùng trung thực. Họ làm việc có trách nhiệm, giữ chữ tín, là người đáng tin cậy luôn thầm lặng bảo bọc chăm lo chu toàn cho bạn bè thân thiết.',
    gifts: ['Đồ gốm sứ nghệ thuật, bộ ấm chén trà cổ điển mộc mạc', 'Các vật phẩm đá quý phong thủy hộ mệnh hợp tuổi bản mệnh', 'Các sản phẩm chăm sóc da chiết xuất đất sét tự nhiên hoặc muối khoáng tắm']
  }
};

/**
 * Tính Thiên Can dực trên năm dương lịch
 */
export function calculateCan(year: number): string {
  const canIndex = (year - 4) % 10;
  return CAN_NAMES[canIndex < 0 ? canIndex + 10 : canIndex];
}

/**
 * Tính Địa Chi dựa trên năm dương lịch
 */
export function calculateChi(year: number): string {
  const chiIndex = (year - 4) % 12;
  return CHI_NAMES[chiIndex < 0 ? chiIndex + 12 : chiIndex];
}

/**
 * Tính ngũ hành Mệnh của năm sinh dựa trên quy tắc tính can chi mệnh cổ nghệ
 */
export function calculateMienh(year: number): string {
  const can = calculateCan(year);
  const chi = calculateChi(year);

  // Quy đổi giá trị Thiên Can
  let canVal = 1; // Giáp, Ất
  if (can === 'Bính' || can === 'Đinh') canVal = 2;
  if (can === 'Mậu' || can === 'Kỷ') canVal = 3;
  if (can === 'Canh' || can === 'Tân') canVal = 4;
  if (can === 'Nhâm' || can === 'Quý') canVal = 5;

  // Quy đổi giá trị Địa Chi
  let chiVal = 0; // Tý, Sửu, Ngọ, Mùi
  if (chi === 'Dần' || chi === 'Mão' || chi === 'Thân' || chi === 'Dậu') chiVal = 1;
  if (chi === 'Thìn' || chi === 'Tỵ' || chi === 'Tuất' || chi === 'Hợi') chiVal = 2;

  let sum = canVal + chiVal;
  if (sum > 5) {
    sum = sum - 5;
  }

  // Quy đổi Mệnh tương ứng
  switch (sum) {
    case 1: return 'Kim';
    case 2: return 'Thủy';
    case 3: return 'Hỏa';
    case 4: return 'Thổ';
    case 5: return 'Mộc';
    default: return 'Thổ';
  }
}

/**
 * Xác định cung hoàng đạo dựa trên ngày và tháng sinh dương lịch
 */
export function calculateZodiac(day: number, month: number): string {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Bạch Dương';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Kim Ngưu';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Song Tử';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cự Giải';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Sư Tử';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Xử Nữ';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Thiên Bình';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Thiên Yết';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Nhân Mã';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Ma Kết';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Bảo Bình';
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Song Ngư';
  return 'Bạch Dương'; // Default fallback
}

/**
 * Tính số ngày còn lại đến sinh nhật tiếp theo
 */
export function getDaysUntilBirthday(day: number, month: number): number {
  const today = new Date();
  const currentYear = today.getFullYear();
  let bdayThisYear = new Date(currentYear, month - 1, day);
  
  if (bdayThisYear < today && bdayThisYear.toDateString() !== today.toDateString()) {
    bdayThisYear = new Date(currentYear + 1, month - 1, day);
  }
  
  const diffTime = bdayThisYear.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Lập hồ sơ luận giải vận mệnh chi tiết tổng hợp
 */
export function getDestinyProfile(day: number, month: number, year?: number): DestinyProfile {
  const zodiac = calculateZodiac(day, month);
  const zodiacDetails = ZODIAC_INFO[zodiac];
  
  let element = 'Chưa rõ';
  let canChi = 'Chưa rõ';
  let elementDetail = 'Chưa rõ thông tin năm sinh';
  let elementDesc = 'Hãy điền năm sinh để ứng dụng luận giải đầy đủ ngũ hành mệnh khí.';
  let elementGifts: string[] = [];
  
  if (year) {
    element = calculateMienh(year);
    canChi = `${calculateCan(year)} ${calculateChi(year)}`;
    const eInfo = ELEMENT_INFO[element];
    elementDetail = eInfo.detail;
    elementDesc = eInfo.desc;
    elementGifts = eInfo.gifts;
  }
  
  // Tổng hợp mô tả tính cách mặc định cực kỳ mượt mà kết hợp cả Đông Tây
  const defaultPersonality = year 
    ? `${zodiacDetails.personality} Đồng thời do sinh năm ${year} (${canChi}), mang bản mệnh ${element} - ${elementDetail}`
    : zodiacDetails.personality;
    
  const defaultGifts = [
    ...zodiacDetails.gifts,
    ...(elementGifts.length > 0 ? [`[Dành cho người Mệnh ${element}] ${elementGifts[0]}`] : [])
  ];

  return {
    canChi,
    element,
    elementDetail,
    elementDesc,
    zodiac,
    zodiacSymbol: zodiacDetails.symbol,
    zodiacDates: zodiacDetails.dates,
    zodiacDesc: zodiacDetails.desc,
    defaultPersonality,
    defaultGifts
  };
}

export interface CompatibilityResult {
  score: number; // 0 - 100
  title: string; // "Đại Cát Cát Tường", "Tương Hỗ Cát Lành", "Bình Hòa Trầm Thản", "Khắc Chế Khí Mệnh"
  description: string; // A descriptive paragraph
  elementRelationship: 'Tương Sinh' | 'Tương Khắc' | 'Tương Hòa' | 'Bình Hòa' | 'Chưa rõ';
  zodiacRelationship: 'Đồng Điệu' | 'Tương Trợ' | 'Xung Khắc' | 'Bình Hòa';
}

export function getZodiacGroup(zodiac: string): 'Lửa' | 'Đất' | 'Khí' | 'Nước' {
  const groups: Record<string, 'Lửa' | 'Đất' | 'Khí' | 'Nước'> = {
    'Bạch Dương': 'Lửa', 'Sư Tử': 'Lửa', 'Nhân Mã': 'Lửa',
    'Kim Ngưu': 'Đất', 'Xử Nữ': 'Đất', 'Ma Kết': 'Đất',
    'Song Tử': 'Khí', 'Thiên Bình': 'Khí', 'Bảo Bình': 'Khí',
    'Cự Giải': 'Nước', 'Thiên Yết': 'Nước', 'Song Ngư': 'Nước'
  };
  return groups[zodiac] || 'Lửa';
}

const TUONG_SINH: Record<string, string> = { 'Kim': 'Thủy', 'Thủy': 'Mộc', 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim' };
const TUONG_KHAC: Record<string, string> = { 'Kim': 'Mộc', 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim' };

export function calculateCompatibility(
  myDay: number, myMonth: number,
  theirDay: number, theirMonth: number,
  myYear?: number, theirYear?: number
): CompatibilityResult {
  const myZodiac = calculateZodiac(myDay, myMonth);
  const theirZodiac = calculateZodiac(theirDay, theirMonth);
  const myZodiacGroup = getZodiacGroup(myZodiac);
  const theirZodiacGroup = getZodiacGroup(theirZodiac);

  // 1. NGŨ HÀNH (EASTERN COMPATIBILITY)
  let elementRelationship: 'Tương Sinh' | 'Tương Khắc' | 'Tương Hòa' | 'Bình Hòa' | 'Chưa rõ' = 'Chưa rõ';
  let elementScore = 25; // default neutral if years are missing
  let elementText = '';

  if (myYear && theirYear) {
    const myElement = calculateMienh(myYear);
    const theirElement = calculateMienh(theirYear);

    if (myElement === theirElement) {
      elementRelationship = 'Tương Hòa';
      elementScore = 40;
      elementText = `Hai bên đồng hành cùng bản mệnh ${myElement}. Khí chất tương đồng, dễ dàng cảm thông cho những thói quen và suy nghĩ nội tại của đối phương.`;
    } else if (TUONG_SINH[myElement] === theirElement) {
      // My element feeds theirs (e.g. wood feeds fire) -> Highly compatible
      elementRelationship = 'Tương Sinh';
      elementScore = 50;
      elementText = `Mệnh ${myElement} của bạn sinh dưỡng cho mệnh ${theirElement} của đối phương. Bạn mang lại nguồn hỗ trợ tinh thần dồi dào, thầm lặng nâng đỡ và thúc đẩy vận số của họ phát triển cát lành.`;
    } else if (TUONG_SINH[theirElement] === myElement) {
      // Theirs feeds mine
      elementRelationship = 'Tương Sinh';
      elementScore = 50;
      elementText = `Mệnh ${theirElement} của đối phương sinh trợ cho mệnh ${myElement} của bạn. Đối phương chính là quý nhân phù trợ thích đáng, luôn chia sẻ sự thấu cảm vững vàng, trợ lực khuyên nhủ cho bạn mỗi khi trắc trở.`;
    } else if (TUONG_KHAC[myElement] === theirElement) {
      // I control them
      elementRelationship = 'Tương Khắc';
      elementScore = 15;
      elementText = `Mệnh ${myElement} của bạn khắc chế ${theirElement} của đối phương. Lời nói hay hành động của bạn dễ tác động mạnh hoặc vô ý áp đặt định kiến lên tâm lý của họ. Cần giao tiếp bằng thái độ nhún nhường, ôn nhã.`;
    } else if (TUONG_KHAC[theirElement] === myElement) {
      // They control me
      elementRelationship = 'Tương Khắc';
      elementScore = 15;
      elementText = `Mệnh ${theirElement} của họ khắc mệnh ${myElement} của bạn. Sự hiện diện hoặc thói quen của họ dễ làm bạn thấy ngột ngạt hoặc dè dặt hơn bình thường. Hãy học cách cởi mở hơn để chuyển hóa sự tương khắc thành động lực phong phú thêm cho trải nghiệm của đôi bên.`;
    } else {
      elementRelationship = 'Bình Hòa';
      elementScore = 30;
      elementText = `Ngũ hành hai bên bình định âm dương (Mệnh ${myElement} và ${theirElement}), không sinh không khắc, tạo nên thế cân hòa vững chắc, tự do bồi đắp không lo lắng cản trở.`;
    }
  } else {
    elementText = "Chưa thể đo lường ngũ hành chi tiết do thiếu dữ liệu năm sinh đầy đủ để bóc tách Mệnh Khí.";
  }

  // 2. CUNG HOÀNG ĐẠO (WESTERN COMPATIBILITY)
  let zodiacRelationship: 'Đồng Điệu' | 'Tương Trợ' | 'Xung Khắc' | 'Bình Hòa' = 'Bình Hòa';
  let zodiacScore = 25;
  let zodiacText = '';

  if (myZodiacGroup === theirZodiacGroup) {
    zodiacRelationship = 'Đồng Điệu';
    zodiacScore = 45;
    zodiacText = `Hai người cùng thuộc nhóm nguyên tố ${myZodiacGroup} (Cung ${myZodiac} - Cung ${theirZodiac}). Giao lưu tự nhiên, kết nối tâm can mượt mà và sở hữu phong thái vận hành lối sống vô cùng ăn khớp.`;
  } else {
    // Fire & Air, Earth & Water are supportive pairs
    const isSupportive = 
      (myZodiacGroup === 'Lửa' && theirZodiacGroup === 'Khí') ||
      (myZodiacGroup === 'Khí' && theirZodiacGroup === 'Lửa') ||
      (myZodiacGroup === 'Đất' && theirZodiacGroup === 'Nước') ||
      (myZodiacGroup === 'Nước' && theirZodiacGroup === 'Đất');

    const isConflict = 
      (myZodiacGroup === 'Lửa' && theirZodiacGroup === 'Nước') ||
      (myZodiacGroup === 'Nước' && theirZodiacGroup === 'Lửa') ||
      (myZodiacGroup === 'Đất' && theirZodiacGroup === 'Khí') ||
      (myZodiacGroup === 'Khí' && theirZodiacGroup === 'Đất');

    if (isSupportive) {
      zodiacRelationship = 'Tương Trợ';
      zodiacScore = 40;
      zodiacText = `Nguyên tố ${myZodiacGroup} (bạn) kết hợp nguyên tố ${theirZodiacGroup} (họ) bổ trợ đắc lực cho nhau. Như gió thổi bùng lửa hoặc đất giữ ẩm cho dòng nước, sự chung đường giúp thắp sáng chí hướng lớn lao của đôi bên.`;
    } else if (isConflict) {
      zodiacRelationship = 'Xung Khắc';
      zodiacScore = 12;
      zodiacText = `Nguyên tố ${myZodiacGroup} (bạn) và ${theirZodiacGroup} (họ) dễ dập tắt hoặc cản trở xu hướng tự nhiên của người kia. Lửa nóng đối nghịch Nước tĩnh lặng trầm buồn; hãy chú tâm kiểm soát ranh giới để hòa mình an hảo.`;
    } else {
      zodiacRelationship = 'Bình Hòa';
      zodiacScore = 25;
      zodiacText = `Chòm sao hai bên có mối dây dung hòa ổn định (${myZodiacGroup} và ${theirZodiacGroup}). Thăng trầm cuộc sống không tạo xung lực căng thẳng, cả hai bồi đắp nhịp độ ôn hòa chân thành.`;
    }
  }

  // 3. AGGREGATE CORE
  const score = Math.max(15, Math.min(100, elementScore + zodiacScore + 5)); // shift scale to 15-100
  let title = "Bình Hòa";
  let description = `${elementText} ${zodiacText}`;

  if (score >= 82) {
    title = "Đại Cát Cát Tường";
  } else if (score >= 68) {
    title = "Tương Trợ Đồng Điệu";
  } else if (score >= 45) {
    title = "Thế Hòa Tĩnh Lặng";
  } else {
    title = "Thách Thức Hóa Giải";
  }

  return {
    score,
    title,
    description,
    elementRelationship,
    zodiacRelationship
  };
}

import React, { useState } from 'react';
import { Relation, GiftItem, UserPersonalProfile } from '../types';
import { getDestinyProfile, ELEMENT_VIBRANCIES, calculateZodiac, calculateCompatibility } from '../utils/destiny';
import { 
  X, 
  Calendar, 
  Sparkles, 
  Trash2, 
  Star, 
  RefreshCw, 
  HeartHandshake, 
  Phone, 
  Mail, 
  Flame, 
  Activity, 
  ShieldCheck, 
  Heart, 
  Compass, 
  Smile, 
  BookOpen, 
  Award,
  MessageCircle
} from 'lucide-react';

interface ProfileViewModalProps {
  relation: Relation | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateRelation: (updated: Relation) => void;
  onDeleteRelation: (id: string) => void;
  onOpenEditModal: (relation: Relation) => void;
  myProfile?: UserPersonalProfile | null;
}

// Love language short helpers
const LOVE_LANGUAGES_EXPLAINER: Record<string, string> = {
  'Lời nói ái ngữ': 'Thích nhận những lời nhắn chân thành, lời khen ngợi tinh tế và sự quan tâm bộc lộ bằng ngôn từ ấm áp.',
  'Thời gian chất lượng': 'Trân quý những buổi trò chuyện không xao nhãng, tách trà chiều thong thả hay những buổi gặp gỡ riêng tư sâu lắng.',
  'Quà tặng chu đáo': 'Cảm động trước những món quà mang dấu ấn phong thủy, nghệ thuật hoặc kỷ niệm cá nhân hóa tỉ mỉ.',
  'Hành động giúp đỡ': 'Đánh giá cao những cử chỉ quan tâm thiết thực, sự hỗ trợ trong công việc hoặc trợ giúp lúc khó khăn.',
  'Cử chỉ ân cần': 'Ấm lòng với cái bắt tay tin cậy, sự hiện diện thân thiết và các hoạt động chia sẻ năng lượng gần gũi.'
};

// Common interests short helpers
const INTERESTS_EXPLAINER: Record<string, string> = {
  'Sự nghiệp': 'Cùng chia sẻ chí hướng vươn lên, hoài bão kinh doanh, chiến lược đối tác và bồi đắp kiến thức chuyên môn.',
  'Cà phê & Đàm đạo': 'Thích những góc quán quen, thưởng thức trà đạo/cà phê mộc, đàm đạo thong dong về chiêm nghiệm đời sống.',
  'Khám phá & Trải nghiệm': 'Cùng đam mê dịch chuyển, chinh phục dã ngoại, cắm trại ngoài trời hoặc lưu dấu ảnh phong cảnh thơ mộng.',
  'Học thuật & Triết lý': 'Yêu sách vở, đam mê ngẫm nghĩ triết lý cổ học, đàm luận góc nhìn lịch sử, tâm lý hay khoa học.',
  'Tâm sự gia đình': 'Chân thành kết nối về chuyện nhà cửa, nếp sống thường nhật, vun vén tình thân ruột thịt bình dị.',
  'Nghệ thuật & Sáng tạo': 'Tìm thấy tiếng nói chung trong âm nhạc phong trần, văn nghệ thủ công, vẽ tranh hay các thú vui mỹ học giản đơn.'
};

// Relative Contact Time and Temperature calculation
export function getRelativeContactText(lastContactStr?: string, freq?: string) {
  if (!lastContactStr) {
    return { text: "Chưa ghi nhận tương tác", status: 'unknown' as const, days: null, label: "❄️ Trầm lắng", style: "bg-neutral-50 text-neutral-500 border-neutral-300", desc: "Hãy lên lịch một buổi hẹn ngắn để giữ ấm mối gắn kết." };
  }
  
  const today = new Date('2026-06-05'); // Current development workspace anchor
  const lastContact = new Date(lastContactStr);
  
  if (isNaN(lastContact.getTime())) {
    return { text: "Chưa ghi nhận tương tác", status: 'unknown' as const, days: null, label: "❄️ Trầm lắng", style: "bg-neutral-50 text-neutral-500 border-neutral-300", desc: "Hãy lên lịch một đối thoại nhỏ để giữ ấm mối liên kết." };
  }
  
  const diffTime = today.getTime() - lastContact.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  let limit = 30; // monthly default
  if (freq === 'Hàng tuần') limit = 7;
  else if (freq === 'Hàng quý') limit = 90;
  else if (freq === 'Hàng năm') limit = 365;
  
  let formattedDays = "";
  if (diffDays === 0) formattedDays = "Hôm nay";
  else if (diffDays < 0) formattedDays = "Gặp gỡ tương lai";
  else formattedDays = `${diffDays} ngày trước`;
  
  let status: 'warm' | 'cooling' | 'hibernating' = 'warm';
  let label = "🔥 Ấm áp";
  let style = "bg-emerald-50 text-emerald-800 border-emerald-200";
  let desc = "Vẫn giữ vững tần suất duy trì tối ưu! Kết nối đang tiến triển bền bỉ.";
  
  if (diffDays > limit * 1.5) {
    status = 'hibernating';
    label = "💤 Ngủ đông";
    style = "bg-slate-100 text-slate-500 border-slate-300";
    desc = "Thời gian bỏ lỡ đã quá lâu so với kỳ vọng giữ nhịp. Mối liên kết cần được hâm nóng gấp!";
  } else if (diffDays > limit) {
    status = 'cooling';
    label = "🌬️ Nguội dần";
    style = "bg-amber-50 text-amber-800 border-amber-300";
    desc = "Đã quá hạn giữ liên lạc mong muốn một chút. Chủ động hỏi thăm nhẹ nhàng ngay nhé!";
  }
  
  return {
    text: formattedDays,
    status,
    days: diffDays,
    label,
    style,
    desc
  };
}

export const ProfileViewModal: React.FC<ProfileViewModalProps> = ({
  relation,
  isOpen,
  onClose,
  onUpdateRelation,
  onDeleteRelation,
  onOpenEditModal,
  myProfile
}) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [newGiftName, setNewGiftName] = useState('');
  const [newGiftRating, setNewGiftRating] = useState(5);
  const [newGiftDate, setNewGiftDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [newGiftNote, setNewGiftNote] = useState('');
  
  // Minimalized to 3 powerful comprehensive tabs
  const [activeTab, setActiveTab] = useState<'practical' | 'destiny' | 'ai'>('practical');
  const [apiError, setApiError] = useState<string | null>(null);

  if (!isOpen || !relation) return null;

  const dProfile = getDestinyProfile(relation.day, relation.month, relation.year);
  const mStyle = relation.element ? ELEMENT_VIBRANCIES[relation.element] : null;

  // Connection warmth calculation
  const warmth = getRelativeContactText(relation.lastContactDate, relation.interactionFrequency);

  // 1. Fetch AI reading from back-end server proxy
  const handleAIGenerate = async () => {
    setAnalyzing(true);
    setApiError(null);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: relation.name,
          day: relation.day,
          month: relation.month,
          year: relation.year,
          element: relation.element,
          zodiac: relation.zodiac,
          canChi: relation.canChi,
          relationType: relation.relationType,
          notes: relation.notes,
          myProfile: myProfile
        })
      });

      if (!response.ok) {
        throw new Error("Lỗi mạng khi kết nối máy chủ phân tích AI.");
      }

      const data = await response.json();

      if (data.fallback || data.warning) {
        // Fallback to local high-quality reading if API key is unconfigured
        const localDestiny = getDestinyProfile(relation.day, relation.month, relation.year);
        const updated: Relation = {
          ...relation,
          aiAnalysis: {
            personality: localDestiny.defaultPersonality,
            giftIdeas: localDestiny.defaultGifts,
            lastGenerated: new Date().toISOString()
          },
          updatedAt: new Date().toISOString()
        };
        onUpdateRelation(updated);
      } else {
        // Custom response from third-party AI parsed successfully
        const updated: Relation = {
          ...relation,
          aiAnalysis: {
            personality: data.personality,
            giftIdeas: data.giftIdeas,
            lastGenerated: new Date().toISOString()
          },
          updatedAt: new Date().toISOString()
        };
        onUpdateRelation(updated);
      }
    } catch (err: any) {
      console.error(err);
      setApiError("Không thể tạo kết quả luận giải lúc này. Hãy thử lại sau.");
    } finally {
      setAnalyzing(false);
    }
  };

  // 2. Add a new manual Gift item
  const handleAddGift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGiftName.trim()) return;

    const newItem: GiftItem = {
      id: `gift-${Date.now()}`,
      date: newGiftDate,
      giftName: newGiftName.trim(),
      rating: newGiftRating,
      note: newGiftNote.trim() || undefined
    };

    const updated: Relation = {
      ...relation,
      gifts: [newItem, ...relation.gifts],
      updatedAt: new Date().toISOString()
    };

    onUpdateRelation(updated);
    setNewGiftName('');
    setNewGiftNote('');
    setNewGiftRating(5);
  };

  // 3. Delete an existing gift item
  const handleDeleteGift = (giftId: string) => {
    const updated: Relation = {
      ...relation,
      gifts: relation.gifts.filter(g => g.id !== giftId),
      updatedAt: new Date().toISOString()
    };
    onUpdateRelation(updated);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl border-2 border-black shadow-[6px_6px_0px_rgba(0,0,0,0.15)] flex flex-col max-h-[90vh] rounded-2xl overflow-hidden">
        
        {/* Banner Top bar */}
        <div 
          className="p-6 text-white shrink-0 relative overflow-hidden border-b border-black"
          style={{ backgroundColor: mStyle?.color || "#1A1A1A" }}
        >
          <div className="absolute inset-0 bg-black/5" />
          
          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white text-black border border-black/20 flex items-center justify-center text-xl font-mono font-bold shrink-0">
                {relation.name.split(' ').pop()?.charAt(0)}
              </div>
              <div className="truncate">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl font-editorial-serif font-black tracking-tight text-white leading-tight">{relation.name}</h2>
                  <span className="text-[9px] bg-white text-black border border-black rounded-md px-2 py-0.5 tracking-wider font-mono font-black uppercase">
                    VÒNG {relation.circle}
                  </span>
                </div>
                <p className="text-xs text-white/80 font-mono uppercase tracking-wider mt-1">
                  Mối quan thâm: {relation.relationType} • Mức khít khao: {relation.relationStrength}%
                </p>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="text-white/80 hover:text-white p-1 hover:bg-white/10 border border-transparent hover:border-white/25 rounded-lg transition-all ml-4 shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Simplified 3 Navigation Tabs */}
        <div className="flex border-b border-black/20 bg-[#F9F7F2]/50 px-4 py-2 shrink-0 text-xs overflow-x-auto gap-1">
          <button
            onClick={() => setActiveTab('practical')}
            className={`px-3 py-1.5 font-mono uppercase tracking-wider border rounded-lg transition-all flex items-center gap-1 shrink-0 ${
              activeTab === 'practical' 
                ? 'bg-black text-white border-black font-extrabold' 
                : 'text-neutral-600 border-transparent hover:text-black hover:bg-neutral-100'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            Tương Tác Thực Tế
          </button>
          <button
            onClick={() => {
              setActiveTab('destiny');
              setApiError(null);
            }}
            className={`px-3 py-1.5 font-mono uppercase tracking-wider border rounded-lg transition-all flex items-center gap-1 shrink-0 ${
              activeTab === 'destiny' 
                ? 'bg-black text-white border-black font-extrabold' 
                : 'text-neutral-600 border-transparent hover:text-black hover:bg-neutral-100'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Đồng Điệu Vũ Trụ
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-3 py-1.5 font-mono uppercase tracking-wider border rounded-lg transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'ai' 
                ? 'bg-neutral-800 text-white border-black font-extrabold' 
                : 'text-neutral-800 hover:text-black border-dashed border-black/25 hover:bg-neutral-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Luận Giải AI
          </button>
        </div>

        {/* Tab Contents Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-white space-y-6">
          
          {/* TAB 1: Practical & Interactivity View */}
          {activeTab === 'practical' && (
            <div className="space-y-6">
              
              {/* Grid 1: Basic & Dynamic Interactivity stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Connection Rhythm Meter */}
                <div className="p-4 rounded-xl border border-black/10 bg-[#FBF9F4] space-y-3">
                  <div className="flex items-center justify-between border-b border-black/5 pb-2">
                    <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                      Nhịp Độ Duy Trì (Rhythm)
                    </h4>
                    <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-lg border ${warmth.style}`}>
                      {warmth.label}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-xs font-mono text-neutral-700">
                      <span className="text-neutral-400">Tương tác cuối:</span> <b className="text-black">{warmth.text}</b> 
                      {relation.lastContactDate && <span className="text-neutral-400"> ({relation.lastContactDate})</span>}
                    </p>
                    <p className="text-xs font-mono text-neutral-700">
                      <span className="text-neutral-400">Chu kỳ giữ nhịp:</span> <b className="text-black">{relation.interactionFrequency || 'Hàng tháng'}</b>
                    </p>
                    <div className="p-2 bg-white border border-black/5 text-[11px] text-neutral-600 leading-normal rounded-lg">
                      {warmth.desc}
                    </div>
                  </div>
                </div>

                {/* Behavioral Compatibility Badges */}
                <div className="p-4 rounded-xl border border-black/10 bg-[#FBF9F4] space-y-3">
                  <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest border-b border-black/5 pb-2">
                    Nhu Cầu Gắn Kết (Human Nature)
                  </h4>
                  
                  <div className="space-y-2.5">
                    {/* Love language */}
                    <div className="text-xs">
                      <span className="font-mono text-neutral-400 block pb-0.5">Ngôn ngữ yêu thương chính:</span>
                      {relation.loveLanguage ? (
                        <div className="space-y-1">
                          <span className="inline-block text-[10px] bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 font-bold uppercase rounded-lg">
                            💖 {relation.loveLanguage}
                          </span>
                          <p className="text-[10px] text-neutral-500 leading-normal italic">
                            {LOVE_LANGUAGES_EXPLAINER[relation.loveLanguage]}
                          </p>
                        </div>
                      ) : (
                        <span className="font-mono text-neutral-400 italic text-[11px]">Chưa lưu giữ...</span>
                      )}
                    </div>

                    {/* Shared Connection interest */}
                    <div className="text-xs border-t border-dashed border-black/10 pt-2">
                      <span className="font-mono text-neutral-400 block pb-0.5">Điểm chung gắn kết cốt lõi:</span>
                      {relation.sharedInterest ? (
                        <div className="space-y-1 font-sans">
                          <span className="inline-block text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 font-bold uppercase rounded-lg">
                            🤝 {relation.sharedInterest}
                          </span>
                          <p className="text-[10px] text-neutral-500 leading-normal italic">
                            {INTERESTS_EXPLAINER[relation.sharedInterest]}
                          </p>
                        </div>
                      ) : (
                        <span className="font-mono text-neutral-400 italic text-[11px]">Chưa lưu giữ...</span>
                      )}
                    </div>

                  </div>
                </div>

              </div>

              {/* General details table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 bg-neutral-50 border border-black/10 text-xs font-mono text-neutral-700 space-y-1 rounded-lg">
                  <span className="text-[9px] text-[#1A1A1A]/40 uppercase font-bold tracking-widest block pb-1 border-b border-black/5">Điện Thư & Điện Thoại</span>
                  <p><span className="text-neutral-400">Số điện thoại:</span> {relation.phone || 'Chưa cập nhật'}</p>
                  <p><span className="text-neutral-400">Địa chỉ Email:</span> {relation.email || 'Chưa cập nhật'}</p>
                </div>
                <div className="p-3.5 bg-neutral-50 border border-black/10 text-xs font-mono text-neutral-700 space-y-1 rounded-lg">
                  <span className="text-[9px] text-[#1A1A1A]/40 uppercase font-bold tracking-widest block pb-1 border-b border-black/5">Thông Tin Kỷ Niệm</span>
                  <p><span className="text-neutral-400">Giới tính:</span> {relation.gender}</p>
                  <p><span className="text-neutral-400">Ngày kỷ niệm sinh:</span> {relation.day}/{relation.month}{relation.year ? `/${relation.year}` : ' (Không rõ năm sinh)'}</p>
                  <p><span className="text-neutral-400">Quê quán:</span> {relation.hometown || 'Chưa cập nhật'}</p>
                </div>
              </div>

              {/* Detailed personal notes in a handsome editorial quote block */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-black font-bold flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-neutral-600" />
                  <span>Ghi chép đắc nhân tâm:</span>
                </h4>
                {relation.notes ? (
                  <div className="bg-[#FBF9F4] p-4 border-l-2 border-black rounded-lg text-neutral-800 text-sm leading-relaxed whitespace-pre-wrap font-editorial-serif italic">
                    "{relation.notes}"
                  </div>
                ) : (
                  <p className="text-xs text-neutral-400 font-mono uppercase tracking-wide italic">Chưa có dòng tâm tình lưu niệm. Hãy bút ký thói quen, gu ăn uống hoặc sở thích của họ để hỗ trợ kiến thiết mối thân tình chu toàn hơn.</p>
                )}
              </div>

              {/* PAST GIFTS LOG PANEL (Unified here) */}
              <div className="border-t border-black/10 pt-5 space-y-4">
                <div className="flex items-center gap-2 border-b border-black/5 pb-2">
                  <Award className="w-4 h-4 text-black" />
                  <h3 className="font-editorial-serif font-black text-black text-sm uppercase tracking-tight">Nhật Ký Quà Tặng & Gắn Kết</h3>
                </div>

                {/* Add Gift Inline Form */}
                <div className="p-4 bg-neutral-50 border border-black/10 rounded-xl">
                  <h4 className="text-[10px] font-mono font-bold text-black uppercase tracking-widest mb-3">
                    Ghi chép quà tặng vừa tặng
                  </h4>
                  <form onSubmit={handleAddGift} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input 
                        type="text" 
                        placeholder="Tên tặng vật (Ví dụ: Thẻ trà Shan Tuyết, Sổ tay da mộc...)"
                        value={newGiftName}
                        onChange={(e) => setNewGiftName(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-black/20 bg-white text-black focus:outline-none"
                        required
                      />
                      <input 
                        type="date" 
                        value={newGiftDate}
                        onChange={(e) => setNewGiftDate(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-black/20 bg-white text-black font-mono focus:outline-none"
                        required
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="text-neutral-500 uppercase tracking-tighter">Độ đáp hạp:</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map(star => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewGiftRating(star)}
                              className="text-black focus:outline-none"
                            >
                              <Star className={`w-3.5 h-3.5 ${star <= newGiftRating ? 'fill-black text-black' : 'text-neutral-300'}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-mono uppercase tracking-widest font-black text-white bg-black hover:bg-neutral-900 rounded-lg border border-black transition-all text-center"
                      >
                        LƯU TẶNG SỔ 🖋️
                      </button>
                    </div>

                    <input 
                      type="text" 
                      placeholder="Ghi chú phản ứng/góp ý của họ lúc nhận quà..."
                      value={newGiftNote}
                      onChange={(e) => setNewGiftNote(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-black/15 placeholder-neutral-400 text-black bg-white focus:outline-none"
                    />
                  </form>
                </div>

                {/* Gift lists */}
                <div className="space-y-2">
                  <h4 className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                    SỔ TẶNG VẬT QUÁ KHỨ ({relation.gifts.length})
                  </h4>

                  {relation.gifts.length === 0 ? (
                    <div className="p-5 text-center border border-dashed border-black/15 bg-[#F9F7F2]/20 rounded-xl text-neutral-400 font-mono text-[11px] uppercase">
                      Chưa có ghi nhận giao lưu tặng phẩm.
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                      {relation.gifts.map((gift) => (
                        <div 
                          key={gift.id} 
                          className="p-3 bg-white border border-black/10 rounded-lg flex items-start justify-between hover:border-black transition-all"
                        >
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-editorial-serif font-black text-black text-xs sm:text-sm">{gift.giftName}</span>
                              <span className="text-[9px] text-neutral-400 font-mono bg-[#F9F7F2] px-1 rounded">{gift.date}</span>
                            </div>
                            
                            {gift.note && (
                              <p className="text-xs text-neutral-600 italic mt-1 font-editorial-serif">"{gift.note}"</p>
                            )}

                            {gift.rating && (
                              <div className="flex items-center gap-0.5 mt-1.5">
                                {Array.from({ length: 5 }, (_, starIdx) => (
                                  <Star 
                                    key={starIdx} 
                                    className={`w-3 h-3 ${starIdx < (gift.rating || 0) ? 'text-black fill-black' : 'text-neutral-250'}`} 
                                  />
                                ))}
                              </div>
                            )}
                          </div>

                          <button
                            onClick={() => {
                              if (confirm("Xóa kỷ lỷ vật lưu này?")) handleDeleteGift(gift.id);
                            }}
                            className="text-neutral-300 hover:text-black hover:bg-neutral-100 p-1 rounded-md transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* Core administrative operations */}
              <div className="flex items-center justify-between pt-6 border-t border-black/10">
                <button
                  onClick={() => {
                    if (confirm(`Bạn chắc chắn muốn xóa tất cả mối liên hệ với "${relation.name}"? Thao tác này không thể thu hồi.`)) {
                      onDeleteRelation(relation.id);
                      onClose();
                    }
                  }}
                  className="px-3 py-1.5 border border-red-200 text-red-600 font-mono text-[10px] uppercase font-bold hover:bg-red-500 hover:text-white hover:border-red-500 transition-all flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  XÓA LIÊN KẾT RA HỒ SƠ
                </button>

                <button
                  onClick={() => onOpenEditModal(relation)}
                  className="px-5 py-2.5 bg-black hover:bg-neutral-900 border border-black text-white font-mono text-xs font-bold uppercase transition-all"
                >
                  CHỈNH SỬA HỒ SƠ
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: Astrological Affinity & Compatibility (Cosmological Perspective) */}
          {activeTab === 'destiny' && (
            <div className="space-y-6">
              
              {/* Astral specifications columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Western Horoscope */}
                <div className="p-4 border border-black/15 bg-[#F9F7F2]/40 rounded-xl space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl shrink-0">{dProfile.zodiacSymbol}</span>
                    <div>
                      <h4 className="font-editorial-serif font-black text-black text-sm">Chòm hoàng cung: {dProfile.zodiac}</h4>
                      <span className="text-[9px] text-neutral-500 font-mono uppercase tracking-wider">{dProfile.zodiacDates}</span>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed border-t border-black/10 pt-2 font-editorial-serif italic leading-5">
                    "{dProfile.zodiacDesc}"
                  </p>
                </div>

                {/* Eastern Element */}
                {relation.year ? (
                  <div className="p-4 border border-black/10 bg-[#FBF9F4] rounded-xl space-y-2.5">
                    <div className="flex items-center justify-between border-b border-black/5 pb-1.5 bg-white p-2 border border-black/5 rounded-lg">
                      <h4 className="font-editorial-serif font-black text-xs text-black uppercase">
                        Mệnh Âm Dương: {relation.element}
                      </h4>
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md bg-neutral-100 text-black border border-black/20">
                        {relation.canChi} ({relation.year})
                      </span>
                    </div>
                    <p className="text-xs text-neutral-700 leading-relaxed font-editorial-serif leading-5">
                      {dProfile.elementDetail}
                    </p>
                    <div className="text-[10px] text-neutral-600 bg-white p-2 border border-dashed border-black/20 font-mono rounded-lg">
                      Quý nhân/Phương vị cát: <span className="font-bold">{dProfile.elementDesc}</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 border border-dashed border-black/20 bg-neutral-50 rounded-xl text-center text-neutral-400 font-mono text-xs flex flex-col justify-center items-center gap-1.5">
                    <p>Mệnh khí phương Đông khuyết khuyết.</p>
                    <p className="text-[9px] uppercase text-neutral-500">Hãy hiệu chỉnh bổ sung "Năm sinh" cho liên kết để bói quẻ mạng căn ngũ hành.</p>
                  </div>
                )}

              </div>

              {/* Natural behavior reading */}
              <div className="bg-neutral-50 p-4 border border-black/10 rounded-xl space-y-2">
                <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest pl-1">Nhân cách căn lý</h4>
                <p className="text-xs text-neutral-700 leading-relaxed font-editorial-serif leading-5 whitespace-pre-wrap">
                  {dProfile.defaultPersonality}
                </p>
              </div>

              {/* COMPATIBILITY SECTION (Merged here logically) */}
              <div className="border-t border-black/10 pt-5 space-y-4">
                <div className="flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-rose-500" />
                  <h3 className="font-editorial-serif font-black text-black text-sm uppercase tracking-tight">Thước Đo Đồng Điệu Vũ Trụ (Compatibility)</h3>
                </div>

                {!myProfile ? (
                  <div className="p-6 text-center bg-[#F9F7F2]/40 border border-dashed border-black/15 rounded-xl space-y-2">
                    <Heart className="w-7 h-7 mx-auto text-neutral-300" />
                    <h4 className="font-editorial-serif font-black text-black text-xs uppercase pt-1">Chưa thiết lập bản mệnh tôi</h4>
                    <p className="text-[10px] text-neutral-500 max-w-sm mx-auto leading-relaxed">
                      Hãy điền thông tin ngày năm sinh của chính bạn trong thẻ <b>Chủ Bản/Lá số cá nhân</b> ở Trang chủ để đối chiếu sinh khắc, can chi và ngũ hành tự động!
                    </p>
                  </div>
                ) : (
                  (() => {
                    const compResult = calculateCompatibility(
                      myProfile.day, myProfile.month,
                      relation.day, relation.month,
                      myProfile.year, relation.year
                    );

                    return (
                      <div className="space-y-4">
                        
                        {/* Gauge indicator and score */}
                        <div className="p-4 border border-black/10 bg-[#FBF9F4] flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl">
                          <div className="space-y-1 text-center sm:text-left">
                            <span className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest block font-sans">
                              Mức độ hòa quyện tâm hồn & hành căn
                            </span>
                            <h4 className="font-editorial-serif font-black text-base text-black uppercase tracking-tight">
                              Affinity: {compResult.title}
                            </h4>
                          </div>

                          <div className="flex items-center gap-1.5 font-mono px-3 py-1 bg-white border border-black/10 rounded-lg">
                            <span className="text-xl font-black text-red-600">{compResult.score}%</span>
                            <span className="text-[9px] text-neutral-400 uppercase font-bold mt-1">Đồng điệu</span>
                          </div>
                        </div>

                        {/* Match details tabs */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          
                          <div className="p-4 border border-black/15 bg-white space-y-1 rounded-xl">
                            <h5 className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest border-b border-black/5 pb-1">
                              Sinh khắc ngũ hành
                            </h5>
                            <span className="inline-block text-[9px] font-mono font-bold bg-neutral-900 text-white px-2 py-0.5 mt-2 mb-1.5 uppercase rounded-md">
                              Xử lý: {compResult.elementRelationship}
                            </span>
                            <p className="text-xs text-neutral-700 font-editorial-serif leading-relaxed">
                              {compResult.description.split('Hai người cùng thuộc')[0].trim() || 'Dữ liệu năm sinh khuyết khiến tương sinh hành can không lập hoàn chỉnh.'}
                            </p>
                          </div>

                          <div className="p-4 border border-black/15 bg-white space-y-1 rounded-xl">
                            <h5 className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest border-b border-black/5 pb-1">
                              Thiên cung tương hòa
                            </h5>
                            <span className="inline-block text-[9px] font-mono font-bold bg-black text-white px-2 py-0.5 mt-2 mb-1.5 uppercase rounded-md">
                              Ký hiệu nhịp: {compResult.zodiacRelationship}
                            </span>
                            <p className="text-xs text-neutral-700 font-editorial-serif leading-relaxed">
                              {compResult.description.includes('Hai người cùng thuộc') 
                                ? 'Hai liên kết thuộc nhóm ' + compResult.description.split('Hai người cùng thuộc')[1] 
                                : compResult.description.includes('Nguyên tố') 
                                  ? 'Nhóm nguyên tố ' + compResult.description.split('Nguyên tố')[1]
                                  : 'Hòa âm lý tưởng giữa nhóm tính cách chòm sao.'
                              }
                            </p>
                          </div>

                        </div>

                        {/* Communication Dynamic text */}
                        <div className="bg-[#FFFDF9] border border-black/10 p-4 space-y-1.5 rounded-xl">
                          <h4 className="text-[10px] font-mono font-bold text-black uppercase tracking-wider flex items-center gap-1">
                            <Smile className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <span>Kinh sách ứng xử khéo léo (Nghệ thuật giao tiếp)</span>
                          </h4>
                          <p className="text-xs text-neutral-700 leading-relaxed font-sans">
                            {compResult.score >= 80 
                              ? "Năng lượng tâm hồn hai người cực tương vượng. Nên cùng trò chuyện thâu đêm về hoài bão sự nghiệp, lên kế hoạch du ngoạn ngoài trời hoặc tạo sân chơi nghệ thuật. Họ hiểu bạn dẫu bạn chưa bộc bạch hết lời."
                              : compResult.score >= 65 
                                ? "Cực tốt trong chia sẻ đời thường. Khi giãi bày, hãy luôn sử dụng ngôn từ ái ngữ và lắng nghe thấu suốt, không vội phán xét. Đôi bên dễ bồi đắp nhịp bạn thân tri kỷ nhanh chóng."
                                : compResult.score >= 45
                                  ? "Thế ôn hòa tự nhiên, bình đạm như nước. Hãy chăm sóc liên kết vào dịp ý nghĩa, ngày sinh bằng tấm búp trà tinh khôi, vật lưu bút mến khách hoặc đèn nến thơm mộc mạc."
                                  : "Khí chất có điểm tương khắc kịch tính nhẹ. Cổ nhân dạy: 'Ngũ hành tương khắc sinh tài lộc, tương nghịch hóa đại cát'. Sử dụng lời nói mềm mỏng tôn trọng, lắng nghe ý kiến họ trước, tặng các món mộc thư giản thư thái hoặc trà hoa dịu ngọt."
                            }
                          </p>
                        </div>

                      </div>
                    );
                  })()
                )}
              </div>

            </div>
          )}

          {/* TAB 3: Custom AI personality & bespoke gifting suggestions */}
          {activeTab === 'ai' && (
            <div className="space-y-4">
              
              {apiError && (
                <div className="p-3 bg-red-50 border border-red-350 text-red-800 text-xs rounded-lg font-mono">
                  {apiError}
                </div>
              )}

              {relation.aiAnalysis ? (
                <div className="space-y-5 animate-fade-in">
                  
                  <div className="flex items-center justify-between bg-[#F9F7F2] p-3 rounded-xl border border-black/10">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                      <span className="text-xs text-black font-mono uppercase font-black">Lá Sách Luận Sâu Sắc Bởi Gemini</span>
                    </div>
                    <button 
                      onClick={handleAIGenerate}
                      disabled={analyzing}
                      className="text-[10px] text-black font-semibold hover:underline flex items-center gap-1 font-mono uppercase tracking-wider disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3 h-3 ${analyzing ? 'animate-spin' : ''}`} />
                      Bôi vẽ lại
                    </button>
                  </div>

                  {/* Character reading */}
                  <div className="space-y-1.5">
                    <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest pl-1">
                      CHÂN DUNG KHÍ CHẤT CHI TIẾT
                    </h4>
                    <div className="bg-[#FFFDF9]/60 p-4 border border-black/15 text-neutral-800 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-editorial-serif text-justify border-double rounded-xl">
                      {relation.aiAnalysis.personality}
                    </div>
                  </div>

                  {/* Curated suggestions */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest pl-1">
                      TỨ Ý QUÀ TẶNG TRONG CÁT VẬN
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {relation.aiAnalysis.giftIdeas.map((idea, idx) => (
                        <div 
                          key={idx} 
                          className="p-3 bg-white border border-black/10 shadow-[2px_2px_0px_rgba(0,0,0,0.03)] rounded-xl space-y-1.5 hover:bg-neutral-50/50 transition-all"
                        >
                          <span className="inline-block px-1.5 py-0.5 bg-black text-white font-mono font-bold text-[9px] shrink-0 rounded-md uppercase">
                            Ý tưởng {idx + 1}
                          </span>
                          <p className="text-xs text-neutral-800 leading-relaxed font-sans pt-0.5">
                            {idea}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-[9px] text-neutral-400 font-mono uppercase tracking-wider text-right pt-2 border-t border-black/5">
                    Bản thảo lúc: {new Date(relation.aiAnalysis.lastGenerated).toLocaleString('vi-VN')}
                  </p>

                </div>
              ) : (
                <div className="p-8 text-center bg-[#F9F7F2]/30 border border-dashed border-black/15 rounded-xl space-y-4">
                  <div className="w-12 h-12 bg-neutral-100 border border-black/15 rounded-xl flex items-center justify-center mx-auto text-black">
                    <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                  </div>
                  <div className="max-w-md mx-auto space-y-2">
                    <h4 className="font-editorial-serif font-black text-black text-sm uppercase">Khai Mở Luận Giải Nhân Duyên AI</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed font-sans">
<<<<<<< HEAD
                      Hợp tác cùng mô hình trí tuệ nhân tạo Gemini 3.5 Flash để bóc tách thấu triệt sự kết giao hoàng đạo chòm sao và bói quẻ mệnh ngũ hành âm dương. Từ đó lập ra định hướng quà tặng đắc ý, bồi đắp vận khí cho hai bên kết thắt mật thiết.
=======
                      Kích hoạt mô hình ngôn ngữ AI để giải mã giao giao hội chiêm tinh phương Tây (Chòm sao {relation.zodiac}) {relation.year ? `và vũ trụ hoàng căn phương Đông (Năm ${relation.canChi} - Mệnh ${relation.element})` : ''} nhằm lập mưu kế tặng quà đắc nhân tâm nhất.
>>>>>>> 3405bb2 (feat: switch AI provider to LLMGate and remove seed data)
                    </p>
                  </div>
                  
                  <button
                    onClick={handleAIGenerate}
                    disabled={analyzing}
                    className="px-6 py-2.5 border border-black/15 rounded-xl text-xs font-mono uppercase tracking-widest text-[#F9F7F2] bg-black hover:bg-neutral-900 disabled:bg-neutral-400 flex items-center justify-center mx-auto gap-2 transition-all cursor-pointer font-black"
                  >
                    {analyzing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        ĐANG CHIÊM KHẢO VẬN MỆNH...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
<<<<<<< HEAD
                        KHAI BÚT LUẬN GIẢI GEMINI
=======
                        PHÂN TÍCH NHÂN DIỆN AI
>>>>>>> 3405bb2 (feat: switch AI provider to LLMGate and remove seed data)
                      </>
                    )}
                  </button>
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

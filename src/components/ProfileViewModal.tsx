import React, { useState } from 'react';
import { Relation, GiftItem, UserPersonalProfile } from '../types';
import { getDestinyProfile, ELEMENT_VIBRANCIES, calculateZodiac, calculateCompatibility } from '../utils/destiny';
import { X, Calendar, Sparkles, Send, Trash2, Star, ThumbsUp, Heart, Shield, RefreshCw, HeartHandshake } from 'lucide-react';

interface ProfileViewModalProps {
  relation: Relation | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateRelation: (updated: Relation) => void;
  onDeleteRelation: (id: string) => void;
  onOpenEditModal: (relation: Relation) => void;
  myProfile?: UserPersonalProfile | null;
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
  const [activeTab, setActiveTab] = useState<'info' | 'destiny' | 'ai' | 'gifts' | 'compatibility'>('info');
  const [apiError, setApiError] = useState<string | null>(null);

  if (!isOpen || !relation) return null;

  const dProfile = getDestinyProfile(relation.day, relation.month, relation.year);
  const mStyle = relation.element ? ELEMENT_VIBRANCIES[relation.element] : null;

  // 1. Fetch AI reading from back-end server proxy (Gemini 3.5 Flash)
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
        throw new Error("Lỗi mạng khi kết nối máy chủ phân tích Gemini.");
      }

      const data = await response.json();

      if (data.fallback || data.warning) {
        // Fallback to local high-quality reading if API key is unconfigured
        const localDestiny = getDestinyProfile(relation.day, relation.month, relation.year);
        const updated: Relation = {
          ...relation,
          aiAnalysis: {
            personality: localDestiny.defaultPersonality + "\n\n(Lưu ý: Luận án sơ khởi thông minh dựa trên cơ sở dữ liệu học thuyết tử vi & hoàng đạo cục bộ do máy chủ chưa được liên kết khóa API Key hoạt động).",
            giftIdeas: localDestiny.defaultGifts,
            lastGenerated: new Date().toISOString()
          },
          updatedAt: new Date().toISOString()
        };
        onUpdateRelation(updated);
      } else {
        // Custom response from Gemini parsed successfully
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
      <div className="bg-white w-full max-w-2xl border-2 border-black shadow-[6px_6px_0px_rgba(0,0,0,0.15)] flex flex-col max-h-[90vh] rounded-none">
        
        {/* Banner Top bar with solid editorial custom headers */}
        <div 
          className="p-6 text-white shrink-0 relative overflow-hidden border-b border-black rounded-none"
          style={{ backgroundColor: mStyle?.color || "#1A1A1A" }}
        >
          {/* Subtle background graphics */}
          <div className="absolute inset-0 bg-black/5" />
          
          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-none bg-white text-black border border-black/20 flex items-center justify-center text-xl font-mono font-bold">
                {relation.name.split(' ').pop()?.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-editorial-serif font-black tracking-tight text-white">{relation.name}</h2>
                  <span className="text-[9px] bg-white text-black border border-black rounded-none px-2 py-0.5 tracking-wider font-mono font-black uppercase">
                    VÒNG {relation.circle}
                  </span>
                </div>
                <p className="text-xs text-white/80 font-mono uppercase tracking-wider mt-1">
                  Quan hệ: {relation.relationType} • Gắn kết: {relation.relationStrength}%
                </p>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="text-white/80 hover:text-white p-1 hover:bg-white/10 border border-transparent hover:border-white/25 rounded-none transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dynamic Navigation Tabs */}
        <div className="flex border-b border-black/20 bg-[#F9F7F2]/50 px-4 py-2 shrink-0 text-xs overflow-x-auto gap-1">
          <button
            onClick={() => setActiveTab('info')}
            className={`px-3 py-1.5 font-mono uppercase tracking-wider border rounded-none transition-all ${
              activeTab === 'info' 
                ? 'bg-black text-white border-black font-extrabold' 
                : 'text-neutral-600 border-transparent hover:text-black hover:bg-neutral-100'
            }`}
          >
            Thông Tin Chung
          </button>
          <button
            onClick={() => {
              setActiveTab('destiny');
              setApiError(null);
            }}
            className={`px-3 py-1.5 font-mono uppercase tracking-wider border rounded-none transition-all ${
              activeTab === 'destiny' 
                ? 'bg-black text-white border-black font-extrabold' 
                : 'text-neutral-600 border-transparent hover:text-black hover:bg-neutral-100'
            }`}
          >
            Lá Số Bản Mệnh
          </button>
          <button
            onClick={() => setActiveTab('compatibility')}
            className={`px-3 py-1.5 font-mono uppercase tracking-wider border rounded-none transition-all flex items-center gap-1.5 ${
              activeTab === 'compatibility' 
                ? 'bg-black text-white border-black font-extrabold' 
                : 'text-neutral-600 border-transparent hover:text-black hover:bg-neutral-100'
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5 text-rose-500" />
            Thước Đo Hoà Hợp
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-3 py-1.5 font-mono uppercase tracking-wider border rounded-none transition-all flex items-center gap-1 ${
              activeTab === 'ai' 
                ? 'bg-neutral-800 text-white border-black font-extrabold' 
                : 'text-neutral-800 hover:text-black border-dashed border-black/25 hover:bg-neutral-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Luận Nhân Diện AI
          </button>
          <button
            onClick={() => setActiveTab('gifts')}
            className={`px-3 py-1.5 font-mono uppercase tracking-wider border rounded-none transition-all ${
              activeTab === 'gifts' 
                ? 'bg-black text-white border-black font-extrabold' 
                : 'text-neutral-600 border-transparent hover:text-black hover:bg-neutral-100'
            }`}
          >
            Nhật Ký Quà ({relation.gifts.length})
          </button>
        </div>

        {/* Tab Contents Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-white">
          
          {/* TAB 1: General Info */}
          {activeTab === 'info' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="p-4 rounded-none border border-black/15 bg-[#F9F7F2]/30 space-y-2">
                  <h4 className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest border-b border-black/5 pb-1 block">Hồ Sơ Liên Lạc</h4>
                  <div className="text-xs font-mono space-y-1.5 text-neutral-700">
                    <p><span className="text-neutral-400">Giới tính:</span> {relation.gender}</p>
                    <p><span className="text-neutral-400">Độ khăng khít:</span> {relation.relationStrength}%</p>
                    <p><span className="text-neutral-400">Ngày sinh:</span> {relation.day}/{relation.month}{relation.year ? `/${relation.year}` : ' (Chưa rõ năm)'}</p>
                  </div>
                </div>

                <div className="p-4 rounded-none border border-black/15 bg-[#F9F7F2]/30 space-y-2">
                  <h4 className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest border-b border-black/5 pb-1 block">Tính Toán Chiêm Tinh</h4>
                  <div className="text-xs font-mono space-y-1.5 text-neutral-700">
                    <p><span className="text-neutral-400">Chòm sao:</span> {relation.zodiac} {dProfile.zodiacSymbol}</p>
                    {relation.year && (
                      <>
                        <p><span className="text-neutral-400">Tuổi âm lịch:</span> {relation.canChi}</p>
                        <p><span className="text-neutral-400">Ngũ hành:</span> Mệnh {relation.element}</p>
                      </>
                    )}
                  </div>
                </div>

              </div>

              {/* Bio Notes */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-black font-bold">Ghi chép sâu sắc:</h4>
                {relation.notes ? (
                  <div className="bg-[#FBF9F4] p-4 border-l-2 border-black rounded-none text-neutral-800 text-sm leading-relaxed whitespace-pre-wrap font-editorial-serif">
                    "{relation.notes}"
                  </div>
                ) : (
                  <p className="text-xs text-neutral-400 font-mono uppercase tracking-wide italic">Chưa có ghi chép. Hãy chắp bút một vài dòng về sở thích và thói quen cũ để AI hỗ trợ tuyển chọn quà chu đáo hơn.</p>
                )}
              </div>

              {/* Advanced Actions Bottom */}
              <div className="flex items-center justify-between pt-6 border-t border-black/10">
                <button
                  id="btn-delete-relation"
                  onClick={() => {
                    if (confirm(`Bạn chắc chắn muốn xóa liên kết với "${relation.name}"? Thao tác này không thể hoàn tác.`)) {
                      onDeleteRelation(relation.id);
                      onClose();
                    }
                  }}
                  className="px-3 py-1.5 border border-red-200 rounded-none text-[11px] font-mono uppercase tracking-wider text-red-600 hover:bg-red-50 hover:border-red-400 transition-all flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Xóa liên kết
                </button>

                <button
                  id="btn-edit-relation-from-profile"
                  onClick={() => {
                    onOpenEditModal(relation);
                  }}
                  className="px-4 py-2 border border-black rounded-none text-xs font-mono uppercase tracking-wider text-black bg-white hover:bg-neutral-50 transition-all font-black"
                >
                  Chỉnh Sửa Hồ Sơ
                </button>
              </div>

            </div>
          )}

          {/* TAB 1.5: Compatibility Breakdown */}
          {activeTab === 'compatibility' && (
            <div className="space-y-6">
              {!myProfile ? (
                <div className="p-8 text-center bg-[#F9F7F2]/40 border border-dashed border-black/35 rounded-none space-y-4">
                  <div className="w-12 h-12 bg-neutral-100 border border-black/20 rounded-none flex items-center justify-center mx-auto text-black">
                    <HeartHandshake className="w-6 h-6 text-neutral-400" />
                  </div>
                  <div className="max-w-md mx-auto space-y-2">
                    <h4 className="font-editorial-serif font-black text-black text-sm uppercase">Chưa Thiết Lập Lá Số Bản Thân</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                      Hãy thiết lập hồ sơ ngày sinh của riêng bạn trên bảng Thống kê ở Trang chủ để kích hoạt la bàn hòa hợp, đối chiếu sinh trắc học Ngũ Hành và chòm sao giữa hai người lập tức!
                    </p>
                  </div>
                </div>
              ) : (
                (() => {
                  const compResult = calculateCompatibility(
                    myProfile.day, myProfile.month,
                    relation.day, relation.month,
                    myProfile.year, relation.year
                  );

                  return (
                    <div className="space-y-6 animate-fade-in">
                      
                      {/* Compatibility Header Gauge */}
                      <div className="p-5 border-2 border-black bg-[#FBF9F4] flex flex-col sm:flex-row items-center justify-between gap-4 rounded-none">
                        <div className="space-y-1 text-center sm:text-left">
                          <span className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                            Chỉ số tương sinh khí mệnh
                          </span>
                          <h4 className="font-editorial-serif font-black text-xl text-black uppercase tracking-tight">
                            Phổ Hoà Hợp: {compResult.title}
                          </h4>
                          <p className="text-[10px] text-neutral-500 font-mono uppercase tracking-wide">
                            Đối chiếu âm dương ngũ căn & thiên hà hoàng cung
                          </p>
                        </div>

                        {/* Circular score display */}
                        <div className="relative w-23 h-20 flex flex-col items-center justify-center shrink-0 bg-white border border-black p-2 font-mono">
                          <span className="text-2xl font-black text-black leading-none">
                            {compResult.score}%
                          </span>
                          <span className="text-[9px] text-neutral-400 uppercase font-bold mt-1">Chỉ Số</span>
                        </div>
                      </div>

                      {/* Detailed Elements matchups */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* Eastern Five Elements matchup */}
                        <div className="p-4 border border-black/15 bg-white space-y-2 rounded-none">
                          <h5 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest border-b border-black/5 pb-1">
                            Sinh Khắc Ngũ Hành (Phương Đông)
                          </h5>
                          <div className="space-y-2">
                            <p className="text-xs font-mono font-black text-black uppercase flex items-center gap-1.5 pt-1">
                              <span>Mệnh của bạn: {myProfile.element || 'Chưa rõ'}</span>
                              <span className="text-neutral-400">⇆</span>
                              <span>Họ: {relation.element || 'Chưa rõ'}</span>
                            </p>
                            <span className="inline-block px-2.5 py-0.5 text-[9px] font-mono font-bold bg-neutral-900 text-white rounded-none uppercase">
                              Trạng thái: {compResult.elementRelationship}
                            </span>
                            <p className="text-xs text-neutral-700 leading-relaxed font-editorial-serif pt-1">
                              {compResult.description.split('Hai người cùng thuộc')[0].trim() || 'Chưa có thông tin đầy đủ về năm sinh của hai người để đối sánh bản mệnh âm dương.'}
                            </p>
                          </div>
                        </div>

                        {/* Western Zodiac matchups */}
                        <div className="p-4 border border-black/15 bg-white space-y-2 rounded-none">
                          <h5 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest border-b border-black/5 pb-1">
                            Sự Phối Hợp Chòm Sao (Phương Tây)
                          </h5>
                          <div className="space-y-2">
                            <p className="text-xs font-mono font-black text-black uppercase flex items-center gap-1.5 pt-1">
                              <span>Cung của bạn: {myProfile.zodiac}</span>
                              <span className="text-neutral-400">⇆</span>
                              <span>Họ: {relation.zodiac}</span>
                            </p>
                            <span className="inline-block px-2.5 py-0.5 text-[9px] font-mono font-bold bg-black text-white rounded-none uppercase">
                              Trạng thái: {compResult.zodiacRelationship}
                            </span>
                            <p className="text-xs text-neutral-700 leading-relaxed font-editorial-serif pt-1">
                              {compResult.description.includes('Hai người cùng thuộc') 
                                ? 'Hai người ' + compResult.description.split('Hai người cùng thuộc')[1] 
                                : compResult.description.includes('Nguyên tố') 
                                  ? 'Nguyên tố ' + compResult.description.split('Nguyên tố')[1]
                                  : 'Chòm sao hai bên có mối dây dung hòa ổn định.'
                              }
                            </p>
                          </div>
                        </div>

                      </div>

                      {/* Interactive Advice block */}
                      <div className="bg-[#FFFDF9] border border-black p-4 space-y-1.5 rounded-none">
                        <h4 className="text-[10px] font-mono font-bold text-black uppercase tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>Chiêm Nghiệm Ứng Xử Đắc Nhân Tâm</span>
                        </h4>
                        <p className="text-xs text-neutral-700 leading-relaxed font-sans">
                          {compResult.score >= 80 
                            ? "Mối liên kết của hai bạn chứa đựng năng lượng tương sinh cực thịnh. Hãy thường xuyên chia sẻ các ý tưởng mới, chủ động rủ họ tham gia các chuyến hành trình học hỏi hoặc làm dự án sáng tạo. Họ rất dễ thấu hiểu ý nguyện của bạn."
                            : compResult.score >= 65 
                              ? "Hai người có sự hòa âm khá tốt ở cả suy nghĩ lẫn cách bày tỏ. Khi giao tiếp, chỉ cần bạn lắng nghe chân thành và dùng ngôn ngữ bộc trực ôn hòa là có thể nâng tầm liên kết này thành tri kỷ chí cốt lâu dài."
                              : compResult.score >= 45
                                ? "Thế hòa khí tương hỗ ôn hòa dung dị đòi hỏi sự tịnh tâm bồi đắp nhịp độ chậm rãi. Để thắt chặt kết giao này, hãy chăm chút vào những dịp lễ Tết bằng các lời chúc kín kẽ chân thành và chuẩn bị món quà nhỏ nhắn mà sâu lắng."
                                : "Khí chất hoặc ngũ hành hai bên có xu hướng độc lập hoặc ẩn chứa nghịch lý nhỏ. Đừng lo lắng, cổ nhân dạy dưỡng tính 'Hóa giải xung khắc sinh tài cát'. Khi tiếp xúc bạn hãy hạ bớt cá tính dứt khoát, dùng thái độ mềm mỏng và lựa chọn quà tặng mang tính mộc và khí ấm như nến đèn thơm hay trà sách thảo mộc."
                          }
                        </p>
                      </div>

                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* TAB 2: Destiny breakdown */}
          {activeTab === 'destiny' && (
            <div className="space-y-5">
              
              {/* Western Zodiac details */}
              <div className="p-4 border border-black/15 bg-[#F9F7F2]/40 rounded-none">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{dProfile.zodiacSymbol}</span>
                  <div>
                    <h4 className="font-editorial-serif font-black text-black text-sm">Cung Hoàng Đạo: {dProfile.zodiac}</h4>
                    <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider">{dProfile.zodiacDates}</span>
                  </div>
                </div>
                <p className="text-xs text-neutral-700 leading-relaxed italic border-t border-black/10 pt-2 font-editorial-serif">
                  <span className="font-semibold text-black not-italic font-mono uppercase tracking-wide text-[10px]">Đặc thù khí chất:</span> {dProfile.zodiacDesc}
                </p>
              </div>

              {/* Eastern Element detail if year provided */}
              {relation.year ? (
                <div className="p-4 border border-black bg-white rounded-none">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-editorial-serif font-black text-sm text-black uppercase">
                      Ngũ Hành Bản Mệnh: Mệnh {relation.element}
                    </h4>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-none bg-neutral-100 border border-black/25 text-black">
                      NĂM {relation.year} ({relation.canChi})
                    </span>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed border-t border-black/10 pt-2 font-editorial-serif">
                    {dProfile.elementDetail}
                  </p>
                  <div className="mt-3 text-[11px] text-neutral-600 bg-[#F9F7F2] p-2.5 border border-dashed border-black/30 font-mono">
                    <span className="font-bold">Đặc trưng quý vận:</span> {dProfile.elementDesc}
                  </div>
                </div>
              ) : (
                <div className="p-4 border border-black/10 bg-neutral-50 rounded-none text-center text-neutral-500 space-y-1 font-mono">
                  <p className="text-xs">Chưa cung cấp năm sinh để luận giải ngũ hành âm dương ngũ căn.</p>
                  <p className="text-[10px] text-neutral-400 uppercase">Hãy thêm năm sinh cho họ để tìm hiểu mệnh luận.</p>
                </div>
              )}

              {/* Native personality preview */}
              <div className="bg-neutral-50 p-4 border border-black/10 rounded-none space-y-2">
                <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest pl-1">Nhân cách gốc triết</h4>
                <p className="text-xs text-neutral-700 leading-relaxed font-editorial-serif leading-5 whitespace-pre-wrap">
                  {dProfile.defaultPersonality}
                </p>
              </div>

            </div>
          )}

          {/* TAB 3: Custom AI analysis */}
          {activeTab === 'ai' && (
            <div className="space-y-4">
              
              {apiError && (
                <div className="p-3 bg-red-50 border border-red-300 text-red-800 text-xs rounded-none font-mono">
                  {apiError}
                </div>
              )}

              {relation.aiAnalysis ? (
                <div className="space-y-5">
                  <div className="flex items-center justify-between bg-[#F9F7F2] p-3 rounded-none border border-black/20">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                      <span className="text-xs text-black font-mono uppercase font-black">Bản Chiêm Tinh Tướng Bản Độc Quyền</span>
                    </div>
                    <button 
                      onClick={handleAIGenerate}
                      disabled={analyzing}
                      className="text-[10px] text-black font-semibold hover:underline flex items-center gap-1 font-mono uppercase tracking-wider"
                    >
                      <RefreshCw className={`w-3 h-3 ${analyzing ? 'animate-spin' : ''}`} />
                      Luận lại
                    </button>
                  </div>

                  {/* Character Reading */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest pl-1">
                      CHÂN DUNG TÍNH CÁCH CHI TIẾT
                    </h4>
                    <div className="bg-white p-4 border border-black/10 text-neutral-800 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-editorial-serif">
                      {relation.aiAnalysis.personality}
                    </div>
                  </div>

                  {/* AI Gift suggestions */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-[10px] font-mono font-mono font-bold text-neutral-400 uppercase tracking-widest pl-1">
                      Ý TƯỞNG QUÀ TẶNG TRÚNG MỆNH ĐỊNH HƯỚNG
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {relation.aiAnalysis.giftIdeas.map((idea, idx) => (
                        <div 
                          key={idx} 
                          className="p-3 bg-[#F9F7F2]/30 border border-black/15 rounded-none space-y-1 hover:border-black transition-all"
                        >
                          <span className="inline-block w-5 h-5 rounded-none bg-black text-white font-mono font-bold text-[10px] leading-5 text-center shrink-0 border border-black">
                            {idx + 1}
                          </span>
                          <p className="text-xs text-neutral-800 leading-normal font-sans pt-1">
                            {idea}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-[9px] text-neutral-400 font-mono uppercase tracking-wider text-right pt-2 border-t border-black/5">
                    Thời điểm lập án luận: {new Date(relation.aiAnalysis.lastGenerated).toLocaleString('vi-VN')}
                  </p>
                </div>
              ) : (
                <div className="p-8 text-center bg-[#F9F7F2]/30 border border-dashed border-black/30 rounded-none space-y-4">
                  <div className="w-12 h-12 bg-neutral-100 border border-black/25 rounded-none flex items-center justify-center mx-auto text-black">
                    <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                  </div>
                  <div className="max-w-md mx-auto space-y-2">
                    <h4 className="font-editorial-serif font-black text-black text-sm uppercase">Chưa Có Bản Luận Giải Cá Nhân</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                      Kích hoạt mô hình ngôn ngữ Gemini AI để giải mã giao giao hội chiêm tinh phương Tây (Chòm sao {relation.zodiac}) {relation.year ? `và vũ trụ hoàng căn phương Đông (Năm ${relation.canChi} - Mệnh ${relation.element})` : ''} nhằm lập mưu kế tặng quà đắc nhân tâm nhất.
                    </p>
                  </div>
                  
                  <button
                    id="btn-generate-ai-profile"
                    onClick={handleAIGenerate}
                    disabled={analyzing}
                    className="px-6 py-2.5 border border-black rounded-none text-xs font-mono uppercase tracking-widest text-[#F9F7F2] bg-black hover:bg-neutral-850 disabled:bg-neutral-350 flex items-center justify-center mx-auto gap-2 transition-all cursor-pointer font-black"
                  >
                    {analyzing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        ĐANG SƠ KHỞI CHIÊM TINH THƯ...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        PHÂN TÍCH NHÂN DIỆN GEMINI
                      </>
                    )}
                  </button>
                </div>
              )}

            </div>
          )}

          {/* TAB 4: Gift logging past items */}
          {activeTab === 'gifts' && (
            <div className="space-y-6">

              {/* Add Gift Form */}
              <div className="p-5 bg-[#F9F7F2]/40 rounded-none border border-black/15">
                <h4 className="text-[10px] font-mono font-fold text-black uppercase tracking-widest mb-3 font-semibold">
                  Ghi sổ nhật trình tặng quà mới
                </h4>
                <form onSubmit={handleAddGift} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input 
                      id="input-gift-name"
                      type="text" 
                      placeholder="Tên tặng vật (VD: Bút máy cổ, Trà quý...)"
                      value={newGiftName}
                      onChange={(e) => setNewGiftName(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-none border border-black/20 text-black bg-white focus:outline-none focus:border-black font-sans"
                      required
                    />
                    <input 
                      id="input-gift-date"
                      type="date" 
                      value={newGiftDate}
                      onChange={(e) => setNewGiftDate(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded-none border border-black/20 text-black bg-white focus:outline-none focus:border-black font-mono"
                      required
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className="text-neutral-500 uppercase tracking-tighter">Họ hài lòng mức nào:</span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button
                            id={`btn-star-${star}`}
                            key={star}
                            type="button"
                            onClick={() => setNewGiftRating(star)}
                            className="text-black focus:outline-none"
                          >
                            <Star className={`w-3.5 h-3.5 ${star <= newGiftRating ? 'fill-black' : 'text-neutral-300'}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      id="btn-add-gift-record"
                      type="submit"
                      className="px-4 py-2 text-xs font-mono uppercase tracking-wider font-extrabold text-white bg-black hover:bg-neutral-800 rounded-none border border-black transition-all self-end"
                    >
                      LƯU KỶ NIỆM SỔ
                    </button>
                  </div>

                  <input 
                    id="input-gift-note"
                    type="text" 
                    placeholder="Ghi chú phản ứng/thái độ của họ lúc nhận quà..."
                    value={newGiftNote}
                    onChange={(e) => setNewGiftNote(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-none border border-black/20 text-black bg-white focus:outline-none focus:border-black font-sans"
                  />
                </form>
              </div>

              {/* History list */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest pl-1">
                  MỤC LỤC TẶNG PHẨM QUÁ KHỨ ({relation.gifts.length})
                </h4>

                {relation.gifts.length === 0 ? (
                  <div className="text-center py-6 border border-dashed border-black/20 rounded-none font-mono">
                    <p className="text-xs text-neutral-400">Chưa có dữ liệu giao kết quà tặng.</p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {relation.gifts.map((gift) => (
                      <div 
                        key={gift.id} 
                        className="p-3 bg-white border border-black/10 rounded-none flex items-start justify-between hover:border-black transition-all"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-editorial-serif font-black text-black text-sm">{gift.giftName}</span>
                            <span className="text-[9px] text-neutral-400 font-mono tracking-wide">{gift.date}</span>
                          </div>
                          
                          {gift.note && (
                            <p className="text-xs text-neutral-600 italic mt-1 font-editorial-serif">"{gift.note}"</p>
                          )}

                          {gift.rating && (
                            <div className="flex items-center gap-0.5 mt-1.5">
                              {Array.from({ length: 5 }, (_, starIdx) => (
                                <Star 
                                  key={starIdx} 
                                  className={`w-3.5 h-3.5 ${starIdx < (gift.rating || 0) ? 'text-black fill-black' : 'text-neutral-200'}`} 
                                />
                              ))}
                            </div>
                          )}
                        </div>

                        <button
                          id={`btn-delete-gift-${gift.id}`}
                          onClick={() => handleDeleteGift(gift.id)}
                          className="text-neutral-300 hover:text-black hover:bg-neutral-100 p-1 border border-transparent hover:border-black/10 rounded-none transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

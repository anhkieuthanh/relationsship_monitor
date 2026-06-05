import React, { useState, useEffect } from 'react';
import { Relation, RelationCircle } from '../types';
import { calculateZodiac, calculateMienh, calculateCan, calculateChi } from '../utils/destiny';
import { X, AlertCircle } from 'lucide-react';

interface AddEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (relation: Relation) => void;
  editingRelation: Relation | null;
  relations: Relation[]; // Used for circle capacity checks
}

export const AddEditModal: React.FC<AddEditModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingRelation,
  relations
}) => {
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'Nam' | 'Nữ' | 'Khác'>('Nam');
  const [relationType, setRelationType] = useState<'Gia đình' | 'Bạn thân' | 'Đồng nghiệp' | 'Đối tác' | 'Quen biết' | 'Khác'>('Gia đình');
  const [day, setDay] = useState<number>(1);
  const [month, setMonth] = useState<number>(1);
  const [year, setYear] = useState<string>(''); // Can be empty string if year not disclosed
  const [circle, setCircle] = useState<RelationCircle>(1);
  const [relationStrength, setRelationStrength] = useState<number>(80);
  const [notes, setNotes] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [hometown, setHometown] = useState('');
  
  // Custom connection perspectives
  const [lastContactDate, setLastContactDate] = useState<string>('');
  const [interactionFrequency, setInteractionFrequency] = useState<'Hàng tuần' | 'Hàng tháng' | 'Hàng quý' | 'Hàng năm'>('Hàng tháng');
  const [loveLanguage, setLoveLanguage] = useState<'Lời nói ái ngữ' | 'Thời gian chất lượng' | 'Quà tặng chu đáo' | 'Hành động giúp đỡ' | 'Cử chỉ ân cần' | ''>('');
  const [sharedInterest, setSharedInterest] = useState<'Sự nghiệp' | 'Cà phê & Đàm đạo' | 'Khám phá & Trải nghiệm' | 'Học thuật & Triết lý' | 'Tâm sự gia đình' | 'Nghệ thuật & Sáng tạo' | ''>('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load editing data if present
  useEffect(() => {
    if (editingRelation) {
      setName(editingRelation.name);
      setGender(editingRelation.gender);
      setRelationType(editingRelation.relationType);
      setDay(editingRelation.day);
      setMonth(editingRelation.month);
      setYear(editingRelation.year ? editingRelation.year.toString() : '');
      setCircle(editingRelation.circle);
      setRelationStrength(editingRelation.relationStrength);
      setNotes(editingRelation.notes);
      setPhone(editingRelation.phone || '');
      setEmail(editingRelation.email || '');
      setHometown(editingRelation.hometown || '');
      
      // Load custom perspectives
      setLastContactDate(editingRelation.lastContactDate || '');
      setInteractionFrequency(editingRelation.interactionFrequency || 'Hàng tháng');
      setLoveLanguage(editingRelation.loveLanguage || '');
      setSharedInterest(editingRelation.sharedInterest || '');

      setErrorMsg(null);
    } else {
      // Reset to defaults for addition
      setName('');
      setGender('Nam');
      setRelationType('Gia đình');
      setDay(1);
      setMonth(1);
      setYear('');
      setCircle(1);
      setRelationStrength(85);
      setNotes('');
      setPhone('');
      setEmail('');
      setHometown('');
      
      // Reset custom perspectives to sensible defaults
      setLastContactDate(new Date().toISOString().split('T')[0]);
      setInteractionFrequency('Hàng tháng');
      setLoveLanguage('');
      setSharedInterest('');

      setErrorMsg(null);
    }
  }, [editingRelation, isOpen]);

  if (!isOpen) return null;

  // Days list (1-31)
  const daysList = Array.from({ length: 31 }, (_, i) => i + 1);
  // Months list (1-12)
  const monthsList = Array.from({ length: 12 }, (_, i) => i + 1);
  // Years list (1950 - 2026)
  const currentYearVal = new Date().getFullYear();
  const yearsList = Array.from({ length: 77 }, (_, i) => currentYearVal - i);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // 1. Basic validation
    if (!name.trim()) {
      setErrorMsg("Vui lòng nhập họ và tên của liên kết.");
      return;
    }

    // Double check date validity (e.g. Feb 30)
    const isLeapYear = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    let daysInMonth = 31;
    if (month === 4 || month === 6 || month === 9 || month === 11) {
      daysInMonth = 30;
    } else if (month === 2) {
      const yearNum = year ? parseInt(year) : 2024; // assume leap year if unknown
      daysInMonth = isLeapYear(yearNum) ? 29 : 28;
    }

    if (day > daysInMonth) {
      setErrorMsg(`Ngày sinh không hợp lệ. Tháng ${month} chỉ có ${daysInMonth} ngày.`);
      return;
    }

    // 2. Capacity Validation (Dunbar limits check)
    // Ignore current editing contact when checking capacity limits
    const currentCircleMembersCount = relations.filter(r => r.circle === circle && r.id !== editingRelation?.id).length;
    
    if (circle === 1 && currentCircleMembersCount >= 5) {
      setErrorMsg("Vòng 1 (Inner Circle) chỉ chứa tối đa 5 người để đảm bảo kết nối cốt lõi. Vui lòng dời bớt thành viên cũ trước.");
      return;
    }
    if (circle === 2 && currentCircleMembersCount >= 15) {
      setErrorMsg("Vòng 2 (Key Partners) chỉ chứa tối đa 15 người. Hãy dọn dẹp hoặc dời bớt thành viên cũ.");
      return;
    }
    if (circle === 3 && currentCircleMembersCount >= 50) {
      setErrorMsg("Vòng 3 (Network) chỉ hỗ trợ tối đa 50 người kết kết sâu rộng. Hãy dời bớt sang Vòng 4.");
      return;
    }

    // 3. Calc astrological metadata
    const zodiac = calculateZodiac(day, month);
    const parsedYear = year ? parseInt(year) : undefined;
    const element = parsedYear ? calculateMienh(parsedYear) : undefined;
    const canChi = parsedYear ? `${calculateCan(parsedYear)} ${calculateChi(parsedYear)}` : undefined;

    const savedRelation: Relation = {
      id: editingRelation ? editingRelation.id : `relation-${Date.now()}`,
      name: name.trim(),
      gender,
      relationType,
      day,
      month,
      year: parsedYear,
      phone: phone.trim() || undefined,
      email: email.trim() || undefined,
      hometown: hometown.trim() || undefined,
      circle,
      relationStrength,
      notes: notes.trim(),
      zodiac,
      element,
      canChi,
      lastContactDate: lastContactDate || undefined,
      interactionFrequency: interactionFrequency || undefined,
      loveLanguage: loveLanguage || undefined,
      sharedInterest: sharedInterest || undefined,
      gifts: editingRelation ? editingRelation.gifts : [],
      aiAnalysis: editingRelation ? editingRelation.aiAnalysis : undefined,
      createdAt: editingRelation ? editingRelation.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(savedRelation);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg border-2 border-black shadow-[6px_6px_0px_rgba(0,0,0,0.15)] flex flex-col max-h-[90vh] rounded-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-black shrink-0 bg-[#F9F7F2]">
          <h3 className="font-editorial-serif font-black uppercase text-black tracking-tight text-lg">
            {editingRelation ? 'Sổ: Hiệu Chỉnh Liên Kết' : 'Sổ: Khai Khai Liên Kết Mới'}
          </h3>
          <button 
            onClick={onClose}
            className="text-black hover:bg-neutral-200 border border-transparent hover:border-black/20 p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5 bg-white">
          
          {/* Error Banner */}
          {errorMsg && (
            <div className="bg-red-50 border border-red-300 text-red-900 p-3 rounded-lg flex items-center gap-2 text-xs font-mono uppercase">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Grid fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Full Name */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-black font-bold">Họ và Tên <span className="text-red-500">*</span></label>
              <input 
                id="input-name"
                type="text" 
                placeholder="Ví dụ: Nguyễn Thế Quân"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black text-black placeholder-neutral-400 text-sm focus:outline-none focus:bg-[#F9F7F2]/45 focus:border-black transition-all font-sans"
                required
              />
            </div>

            {/* Gender */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-black font-bold">Giới tính</label>
              <select 
                id="select-gender"
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black bg-white text-black text-sm focus:outline-none focus:bg-[#F9F7F2]/45 transition-all font-mono uppercase text-xs"
              >
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
                <option value="Khác">Khác</option>
              </select>
            </div>

            {/* Relationship Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-black font-bold">Quan hệ cốt hữu</label>
              <select 
                id="select-relation-type"
                value={relationType}
                onChange={(e) => setRelationType(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black bg-white text-black text-sm focus:outline-none focus:bg-[#F9F7F2]/45 transition-all font-mono uppercase text-xs"
              >
                <option value="Gia đình">Gia đình</option>
                <option value="Bạn thân">Bạn thân</option>
                <option value="Đồng nghiệp">Đồng nghiệp</option>
                <option value="Đối tác">Đối tác</option>
                <option value="Quen biết">Quen biết</option>
                <option value="Khác">Khác</option>
              </select>
            </div>

            {/* Birth Date Selectors */}
            <div className="sm:col-span-2 grid grid-cols-3 gap-2 p-3 bg-[#F9F7F2]/50 rounded-lg border border-black/15">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-tight text-neutral-600">Ngày sinh <span className="text-red-500">*</span></label>
                <select 
                  id="select-day"
                  value={day}
                  onChange={(e) => setDay(parseInt(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-black/30 bg-white text-black text-xs focus:outline-none"
                >
                  {daysList.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-tight text-neutral-600">Tháng sinh <span className="text-red-500">*</span></label>
                <select 
                  id="select-month"
                  value={month}
                  onChange={(e) => setMonth(parseInt(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-black/30 bg-white text-black text-xs focus:outline-none"
                >
                  {monthsList.map(m => <option key={m} value={m}>Tháng {m}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-tight text-neutral-600">Năm sinh (tính Mệnh)</label>
                <select 
                  id="select-year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-black/30 bg-white text-black text-xs focus:outline-none"
                >
                  <option value="">Chưa biết</option>
                  {yearsList.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>

            {/* Orbit Circle Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-black font-bold">Phân vào vòng tròn quan hệ</label>
              <select 
                id="select-circle"
                value={circle}
                onChange={(e) => setCircle(parseInt(e.target.value) as RelationCircle)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black bg-white text-black text-xs sm:text-sm focus:outline-none focus:bg-[#F9F7F2]/45 transition-all font-mono"
              >
                <option value="1">Vòng 1 (Inner Circle) - tối đa 5</option>
                <option value="2">Vòng 2 (Key Partners) - tối đa 15</option>
                <option value="3">Vòng 3 (Network) - tối đa 50</option>
                <option value="4">Vòng 4 (Acquaintances) - vô hạn</option>
              </select>
            </div>

            {/* Relationship strength slider */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-black font-bold flex items-center justify-between">
                <span>Chỉ số gắn kết</span>
                <span className="font-mono text-black font-bold">{relationStrength}%</span>
              </label>
              <div className="pt-2">
                <input 
                  id="input-strength"
                  type="range" 
                  min="10" 
                  max="100" 
                  step="5"
                  value={relationStrength}
                  onChange={(e) => setRelationStrength(parseInt(e.target.value))}
                  className="w-full h-1 bg-neutral-200 rounded-full appearance-none cursor-pointer accent-black"
                />
                <div className="flex justify-between text-[9px] font-mono text-neutral-400 mt-1 uppercase">
                  <span>Xã giao</span>
                  <span>Gắn kết</span>
                  <span>Tri kỷ</span>
                </div>
              </div>
            </div>

            {/* Contact details & Hometown */}
            <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-neutral-50 rounded-lg border border-black/10">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-tight text-neutral-600 font-bold">Số điện thoại</label>
                <input 
                  type="text" 
                  placeholder="Ví dụ: 0912..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-350 bg-white text-black text-xs focus:ring-1 focus:ring-black focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-tight text-neutral-600 font-bold">Địa chỉ Email</label>
                <input 
                  type="email" 
                  placeholder="Ví dụ: name@email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-350 bg-white text-black text-xs focus:ring-1 focus:ring-black focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-tight text-neutral-600 font-bold">Quê quán / Gốc gác</label>
                <input 
                  type="text" 
                  placeholder="Ví dụ: Hà Nam..."
                  value={hometown}
                  onChange={(e) => setHometown(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-350 bg-white text-black text-xs focus:ring-1 focus:ring-black focus:outline-none"
                />
              </div>
            </div>

            {/* Tương tác gần nhất & Tần suất duy trì */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-black font-bold">Tương tác gần nhất</label>
              <input 
                type="date"
                value={lastContactDate}
                onChange={(e) => setLastContactDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black bg-white text-black text-sm focus:outline-none focus:bg-[#F9F7F2]/45 transition-all font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-black font-bold">Tần suất duy trì</label>
              <select 
                value={interactionFrequency}
                onChange={(e) => setInteractionFrequency(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black bg-white text-black text-xs sm:text-sm focus:outline-none focus:bg-[#F9F7F2]/45 transition-all font-mono"
              >
                <option value="Hàng tuần">Hàng tuần</option>
                <option value="Hàng tháng">Hàng tháng</option>
                <option value="Hàng quý">Hàng quý</option>
                <option value="Hàng năm">Hàng năm</option>
              </select>
            </div>

            {/* Ngôn ngữ yêu thích & Điểm chung cốt lõi */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-black font-bold">Ngôn ngữ yêu thương chính</label>
              <select 
                value={loveLanguage}
                onChange={(e) => setLoveLanguage(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black bg-white text-black text-xs sm:text-sm focus:outline-none focus:bg-[#F9F7F2]/45 transition-all font-sans"
              >
                <option value="">-- Chưa thiết lập --</option>
                <option value="Lời nói ái ngữ">🗣️ Lời nói ái ngữ (Affirmation)</option>
                <option value="Thời gian chất lượng">🕒 Thời gian chất lượng (Quality Time)</option>
                <option value="Quà tặng chu đáo">🎁 Quà tặng chu đáo (Gifts)</option>
                <option value="Hành động giúp đỡ">🛠️ Hành động giúp đỡ (Acts of Service)</option>
                <option value="Cử chỉ ân cần">🤝 Cử chỉ ân cần (Physical Touch)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-black font-bold">Điểm chung cốt lõi</label>
              <select 
                value={sharedInterest}
                onChange={(e) => setSharedInterest(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black bg-white text-black text-xs sm:text-sm focus:outline-none focus:bg-[#F9F7F2]/45 transition-all font-sans"
              >
                <option value="">-- Chưa thiết lập --</option>
                <option value="Sự nghiệp">💼 Sự nghiệp / Hoài bão</option>
                <option value="Cà phê & Đàm đạo">☕ Tách cà phê / Trà đạo / Đàm đạo</option>
                <option value="Khám phá & Trải nghiệm">⛰️ Du lịch / Đi phượt / Trải nghiệm</option>
                <option value="Học thuật & Triết lý">📚 Học thuật / Sách vở / Triết lý ngẫm nghĩ</option>
                <option value="Tâm sự gia đình">🏡 Gia đình / Tâm tư đời thường</option>
                <option value="Nghệ thuật & Sáng tạo">🎨 Vẽ tranh / Ca hát / Sáng tạo nghệ thuật</option>
              </select>
            </div>

            {/* Personal bio notes / gift interest */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-black font-bold">Ghi chép sâu (Sở thích, món thích ăn, thói quen...)</label>
              <textarea 
                id="textarea-notes"
                placeholder="Ví dụ: Thói quen ăn uống, sở thích nổi trội, thói quen sinh hoạt..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full px-3.5 py-2.5 rounded-lg border border-black text-black placeholder-neutral-400 text-sm focus:outline-none focus:bg-[#F9F7F2]/45 transition-all resize-none font-sans"
              />
            </div>

          </div>

          {/* Footer controls inside modal body bottom */}
          <div className="pt-5 border-t border-black/10 flex items-center justify-end gap-3 shrink-0 bg-white">
            <button
              id="btn-cancel-modal"
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-black rounded-lg text-xs font-mono uppercase tracking-wider text-black bg-white hover:bg-neutral-50 transition-all font-black"
            >
              Hủy bỏ
            </button>
            <button
              id="btn-submit-modal"
              type="submit"
              className="px-5 py-2 border border-black rounded-lg text-xs font-mono uppercase tracking-wider text-white bg-black hover:bg-neutral-900 transition-all font-black"
            >
              Lưu liên kết ghi sổ
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

import React from 'react';
import { Relation, UserPersonalProfile } from '../types';
import { getDaysUntilBirthday, ELEMENT_VIBRANCIES, calculateZodiac, getDestinyProfile } from '../utils/destiny';
import { Gift, Calendar, Award, Star, Users, AlertTriangle, User, Edit3, Save, HeartHandshake, Sparkles, X } from 'lucide-react';

interface DashboardViewProps {
  relations: Relation[];
  onSelectRelation: (relation: Relation) => void;
  onOpenAddModal: () => void;
  myProfile: UserPersonalProfile | null;
  onSaveMyProfile: (profile: Omit<UserPersonalProfile, 'zodiac' | 'element' | 'canChi'>) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  relations,
  onSelectRelation,
  onOpenAddModal,
  myProfile,
  onSaveMyProfile
}) => {
  // Editing state for my personal profile
  const [isEditingMyProfile, setIsEditingMyProfile] = React.useState(false);
  const [myName, setMyName] = React.useState(myProfile?.name || '');
  const [myGender, setMyGender] = React.useState<UserPersonalProfile['gender']>(myProfile?.gender || 'Nam');
  const [myDay, setMyDay] = React.useState(myProfile?.day || 1);
  const [myMonth, setMyMonth] = React.useState(myProfile?.month || 1);
  const [myYear, setMyYear] = React.useState(myProfile?.year || 1995);

  React.useEffect(() => {
    if (myProfile) {
      setMyName(myProfile.name);
      setMyGender(myProfile.gender);
      setMyDay(myProfile.day);
      setMyMonth(myProfile.month);
      setMyYear(myProfile.year || 1995);
    }
  }, [myProfile]);

  const daysList = Array.from({ length: 31 }, (_, i) => i + 1);
  const monthsList = Array.from({ length: 12 }, (_, i) => i + 1);
  const yearsList = Array.from({ length: 80 }, (_, i) => 2026 - i);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!myName.trim()) return;
    onSaveMyProfile({
      name: myName.trim(),
      gender: myGender,
      day: myDay,
      month: myMonth,
      year: myYear || undefined
    });
    setIsEditingMyProfile(false);
  };

  // 1. Calculate general stats
  const totalCount = relations.length;
  const c1Count = relations.filter(r => r.circle === 1).length;
  const c2Count = relations.filter(r => r.circle === 2).length;
  const c3Count = relations.filter(r => r.circle === 3).length;
  const c4Count = relations.filter(r => r.circle === 4).length;

  // 2. Process upcoming birthdays
  const birthdaysWithDays = relations.map(r => {
    const days = getDaysUntilBirthday(r.day, r.month);
    return { relation: r, days };
  }).sort((a, b) => a.days - b.days);

  const urgentBirthdays = birthdaysWithDays.filter(b => b.days === 0 || b.days <= 15);
  const futureBirthdays = birthdaysWithDays.filter(b => b.days > 15 && b.days <= 45);

  // 3. Elements (Mệnh) Breakdown
  const elementCounts: Record<string, number> = { 'Kim': 0, 'Mộc': 0, 'Thủy': 0, 'Hỏa': 0, 'Thổ': 0 };
  let relationsWithElement = 0;
  relations.forEach(r => {
    if (r.element && r.element !== 'Chưa rõ') {
      elementCounts[r.element] = (elementCounts[r.element] || 0) + 1;
      relationsWithElement++;
    }
  });

  // 4. Zodiac (Cung hoàng đạo) Breakdown
  const zodiacCounts: Record<string, number> = {};
  relations.forEach(r => {
    const zodiac = r.zodiac || calculateZodiac(r.day, r.month);
    zodiacCounts[zodiac] = (zodiacCounts[zodiac] || 0) + 1;
  });

  const topZodiacs = Object.entries(zodiacCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  return (
    <div className="space-y-6">
      
      {/* 0. LÁ SỐ CÁNHÂN (HỒ SƠ THAM CHIẾU) */}
      <div className="bg-white border-2 border-black p-6 shadow-[4px_4px_0px_rgba(0,0,0,0.15)] rounded-2xl relative overflow-hidden transition-all duration-300">
        
        {/* Aesthetic Corner Accents representing an old book ledger */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-[#F9F7F2] border-b-2 border-l-2 border-black flex items-center justify-center text-xs font-mono font-bold tracking-widest text-[#1A1A1A]/40 uppercase select-none rounded-bl-xl">
          Chủ Bản
        </div>

        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-black/10">
          <User className="w-5 h-5 text-black" />
          <h3 className="font-editorial-serif font-black uppercase tracking-tight text-base text-[#1A1A1A]">
            Lá Số Bản Thân & Kinh Tuyến Đối Chiếu
          </h3>
        </div>

        {!myProfile || isEditingMyProfile ? (
          /* Form state: Enter/Edit your own birth config */
          <form onSubmit={handleSave} className="space-y-4">
            <p className="text-xs text-neutral-500 font-mono leading-relaxed max-w-2xl uppercase">
              Thiết lập ngày sinh của bạn để hệ thống xác định bản mệnh ngũ hành, hỗ trợ phân tích mức độ đồng điệu cùng các thành viên trong vòng kết nối.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              
              {/* Name field */}
              <div className="space-y-1 md:col-span-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-black font-bold">Họ và Tên</label>
                <input 
                  type="text"
                  placeholder="Họ tên của bạn..."
                  value={myName}
                  onChange={(e) => setMyName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-black bg-[#F9F7F2]/35 focus:outline-none focus:bg-white rounded-lg"
                  required
                />
              </div>

              {/* Gender */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-black font-bold">Giới tính</label>
                <select
                  value={myGender}
                  onChange={(e) => setMyGender(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs font-mono uppercase border border-black bg-white focus:outline-none rounded-lg"
                >
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                  <option value="Khác">Khác</option>
                </select>
              </div>

              {/* Day / Month / Year Grid */}
              <div className="space-y-1 md:col-span-2">
                <label className="text-[10px] font-mono uppercase tracking-wider text-black font-bold">Ngày / Tháng / Năm sinh (Dương lịch)</label>
                <div className="grid grid-cols-3 gap-2">
                  <select
                    value={myDay}
                    onChange={(e) => setMyDay(parseInt(e.target.value))}
                    className="px-2 py-2 text-xs font-mono border border-black bg-white rounded-lg"
                  >
                    {daysList.map(d => <option key={d} value={d}>Ngày {d}</option>)}
                  </select>
                  <select
                    value={myMonth}
                    onChange={(e) => setMyMonth(parseInt(e.target.value))}
                    className="px-2 py-2 text-xs font-mono border border-black bg-white rounded-lg"
                  >
                    {monthsList.map(m => <option key={m} value={m}>Tháng {m}</option>)}
                  </select>
                  <select
                    value={myYear}
                    onChange={(e) => setMyYear(parseInt(e.target.value))}
                    className="px-2 py-2 text-xs font-mono border border-black bg-white rounded-lg"
                  >
                    {yearsList.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>

            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              {myProfile && (
                <button
                  type="button"
                  onClick={() => setIsEditingMyProfile(false)}
                  className="px-4 py-2 border border-black bg-white hover:bg-neutral-50 text-xs font-mono font-bold uppercase transition-all rounded-lg"
                >
                  Quay lại
                </button>
              )}
              <button
                type="submit"
                className="px-5 py-2 bg-black hover:bg-neutral-900 border border-black text-white text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 rounded-lg"
              >
                <Save className="w-3.5 h-3.5" />
                Lưu Thư Viện Bản Thân
              </button>
            </div>
          </form>
        ) : (
          /* View state: Display gorgeous completed profile with its destiny details */
          (() => {
            const myDestiny = getDestinyProfile(myProfile.day, myProfile.month, myProfile.year);
            const style = myProfile.element ? ELEMENT_VIBRANCIES[myProfile.element] : null;

            return (
              <div className="flex flex-col md:flex-row items-stretch justify-between gap-6">
                <div className="space-y-3 flex-1">
                  
                  {/* Basic information row */}
                  <div className="flex flex-wrap items-center gap-4">
                    <div>
                      <h4 className="text-xl font-editorial-serif font-black uppercase text-[#1A1A1A] tracking-tight">
                        {myProfile.name}
                      </h4>
                      <p className="text-[10px] text-neutral-500 font-mono tracking-wider uppercase">
                        Giới tính: {myProfile.gender} • Sinh ngày: {myProfile.day}/{myProfile.month}/{myProfile.year}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Zodiac badge */}
                      <span className="px-3 py-1 bg-[#F9F7F2] border-2 border-black text-black text-xs font-mono uppercase font-black inline-flex items-center gap-1 rounded-lg">
                        <span>{myDestiny.zodiacSymbol}</span>
                        <span>{myProfile.zodiac}</span>
                      </span>

                      {/* Element badge if calculated */}
                      {myProfile.element && (
                        <span 
                          className="px-3 py-1 border-2 border-black text-xs font-mono uppercase font-black text-white rounded-lg"
                          style={{ backgroundColor: style?.color || '#1A1A1A' }}
                        >
                          MỆNH {myProfile.element} ({myProfile.canChi})
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Concise calculated description */}
                  <div className="bg-[#F9F7F2]/50 p-4 border border-black/10 text-xs text-neutral-700 leading-relaxed font-sans rounded-lg">
                    <span className="font-mono font-bold text-black uppercase mr-1">[Đặc Tính Khí Lý]</span>
                    {myDestiny.defaultPersonality}
                  </div>

                </div>

                <div className="flex flex-col justify-between items-end border-t md:border-t-0 md:border-l border-black/10 pt-4 md:pt-0 md:pl-6 shrink-0 gap-4">
                  <div className="text-left md:text-right space-y-1">
                    <span className="text-[9px] font-mono bg-emerald-100 text-emerald-800 border border-emerald-300 px-2.5 py-0.5 uppercase tracking-wide rounded-full inline-block font-bold">
                      ● Hệ Thống Đã Thiết Lập
                    </span>
                    <p className="text-[10px] font-mono text-neutral-500 max-w-[200px] leading-snug uppercase">
                      Thông tin của bạn đã được ứng dụng chuyển hóa làm hệ tọa độ đối chiếu tương hợp âm dương.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsEditingMyProfile(true)}
                    className="px-4 py-2 border border-black hover:bg-neutral-100 text-xs font-mono uppercase tracking-wider font-bold transition-all flex items-center gap-1.5 self-start md:self-end bg-white rounded-lg"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Hiệu Chỉnh Lá Số Bản Thân
                  </button>
                </div>
              </div>
            );
          })()
        )}
      </div>

      {/* 1. Quick Stats Row with crisp Editorial borders */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 border border-black shadow-[2px_2px_0px_rgba(0,0,0,0.08)] flex flex-col justify-between rounded-xl">
          <div>
            <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">INNER CIRCLE (V1)</p>
            <p className="text-3xl font-black font-editorial-serif text-[#1A1A1A] mt-1">
              {c1Count} <span className="text-sm text-neutral-400 font-mono font-normal">/ 5</span>
            </p>
          </div>
          <div className="w-full bg-neutral-100 h-1.5 mt-3 border border-black/10 overflow-hidden rounded-full">
            <div 
              className="bg-black h-full transition-all duration-300" 
              style={{ width: `${Math.min((c1Count / 5) * 100, 100)}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-5 border border-black shadow-[2px_2px_0px_rgba(0,0,0,0.08)] flex flex-col justify-between rounded-xl">
          <div>
            <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">KEY PARTNERS (V2)</p>
            <p className="text-3xl font-black font-editorial-serif text-[#1A1A1A] mt-1">
              {c2Count} <span className="text-sm text-neutral-400 font-mono font-normal">/ 15</span>
            </p>
          </div>
          <div className="w-full bg-neutral-100 h-1.5 mt-3 border border-black/10 overflow-hidden rounded-full">
            <div 
              className="bg-neutral-800 h-full transition-all duration-300" 
              style={{ width: `${Math.min((c2Count / 15) * 100, 100)}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-5 border border-black shadow-[2px_2px_0px_rgba(0,0,0,0.08)] flex flex-col justify-between rounded-xl">
          <div>
            <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">NETWORK GRID (V3)</p>
            <p className="text-3xl font-black font-editorial-serif text-[#1A1A1A] mt-1">
              {c3Count} <span className="text-sm text-neutral-400 font-mono font-normal">/ 50</span>
            </p>
          </div>
          <div className="w-full bg-neutral-100 h-1.5 mt-3 border border-black/10 overflow-hidden rounded-full">
            <div 
              className="bg-neutral-600 h-full transition-all duration-300" 
              style={{ width: `${Math.min((c3Count / 50) * 100, 100)}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-5 border border-black shadow-[2px_2px_0px_rgba(0,0,0,0.08)] flex flex-col justify-between rounded-xl">
          <div>
            <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest font-bold">TOTAL LOGGED</p>
            <p className="text-3xl font-black font-editorial-serif text-[#1A1A1A] mt-1">
              {totalCount} <span className="text-[10px] text-neutral-400 font-mono font-normal uppercase">mục</span>
            </p>
          </div>
          <div className="w-full bg-neutral-100 h-1.5 mt-3 border border-black/10 overflow-hidden rounded-full">
            <div className="bg-neutral-400 h-full w-full" />
          </div>
        </div>

      </div>

      {/* 2. Overload Limits warning banner if any circle is overloaded */}
      {(c1Count > 5 || c2Count > 15 || c3Count > 50) && (
        <div id="overload-warning-banner" className="bg-[#FFFDF9] border border-black border-l-4 p-4 flex items-start gap-3 rounded-lg">
          <AlertTriangle className="w-4 h-4 text-black shrink-0 mt-1" />
          <div className="text-xs">
            <h4 className="font-mono font-bold text-black uppercase tracking-wider">Cảnh Báo Quá Tải Giới Hạn Quỹ Đạo Dunbar</h4>
            <p className="text-neutral-700 mt-1 leading-relaxed">
              Duy trì kết nối vượt tần số tối ưu có thể hạn chế chiều sâu gắn bó:
              {c1Count > 5 && ` Vòng 1 đang bị quá tải (+${c1Count - 5} người).`}
              {c2Count > 15 && ` Vòng 2 vượt dung tích (+${c2Count - 15} người).`}
              {c3Count > 50 && ` Vòng 3 quá tải (+${c3Count - 50} người).`}
              Hãy cân đối và điều chỉnh bớt các hồ sơ ít tương tác về quỹ đạo vòng ngoài.
            </p>
          </div>
        </div>
      )}

      {/* 3. Birthday Watch Dashboard with Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Birthdays Panel */}
        <div className="bg-white p-6 border border-black/15 shadow-[3px_3px_0px_rgba(0,0,0,0.05)] flex flex-col justify-between rounded-2xl">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-black" />
                <h3 className="font-editorial-serif font-black text-black text-sm uppercase tracking-tight">Nhắc Nhở Ngày Sinh Nhật</h3>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest font-black text-neutral-400">UPCOMING</span>
            </div>

            {/* List Urgent Birthdays */}
            {urgentBirthdays.length === 0 && futureBirthdays.length === 0 ? (
              <div className="text-center py-10 text-neutral-400 space-y-2">
                <Calendar className="w-8 h-8 mx-auto opacity-30 stroke-1" />
                <p className="text-xs font-editorial-serif italic">Không có ngày sinh nhật nào sắp diễn ra trong 45 ngày tới.</p>
                <button 
                  onClick={onOpenAddModal}
                  className="text-xs uppercase font-mono font-bold tracking-wider underline hover:text-black mt-2 inline-block transition-colors"
                >
                  GHI CHÉP LIÊN KẾT MỚI
                </button>
              </div>
            ) : (
              <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                {/* Urgent (Today -> 15 days) */}
                {urgentBirthdays.map(({ relation: r, days }) => {
                  const isToday = days === 0;
                  const eColor = r.element ? ELEMENT_VIBRANCIES[r.element]?.color || "#1A1A1A" : "#1A1A1A";
                  return (
                    <div 
                      key={r.id} 
                      onClick={() => onSelectRelation(r)}
                      className={`p-3 rounded-lg border flex items-center justify-between cursor-pointer group transition-all duration-200 ${
                        isToday 
                          ? 'bg-rose-50/70 border-rose-300 hover:bg-rose-100/70' 
                          : 'bg-[#F9F7F2]/60 border-black/10 hover:border-black hover:bg-neutral-50/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-mono font-black text-white shadow-sm shrink-0 border border-black/10"
                          style={{ backgroundColor: eColor }}
                        >
                          {r.name.split(' ').pop()?.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-editorial-serif font-extrabold text-[#1A1A1A] text-sm group-hover:underline transition-all">
                            {r.name}
                          </h4>
                          <p className="text-[11px] text-neutral-500 font-mono uppercase tracking-wide">
                            {r.day}/{r.month} — CHÒM {r.zodiac}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        {isToday ? (
                          <span className="inline-block px-2 py-0.5 text-[9px] font-mono tracking-widest font-black bg-rose-600 text-white uppercase rounded-md">
                            HÔM NAY 🎉
                          </span>
                        ) : (
                          <span className="text-xs font-mono font-black text-black block uppercase tracking-tighter">
                            Trong {days} ngày
                          </span>
                        )}
                        <span className="text-[9px] text-neutral-400 block font-mono">
                          VÒNG {r.circle}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Futre Birthdays label */}
                {futureBirthdays.length > 0 && (
                  <>
                    <h5 className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest pt-2 border-t border-dashed border-black/10">
                      THÁNG KẾ TIẾP (16 - 45 NGÀY)
                    </h5>
                    {futureBirthdays.map(({ relation: r, days }) => {
                      const eColor = r.element ? ELEMENT_VIBRANCIES[r.element]?.color || "#cbd5e1" : "#1A1A1A";
                      return (
                        <div 
                          key={r.id}
                          onClick={() => onSelectRelation(r)}
                          className="p-2.5 rounded-lg border border-black/5 bg-[#F9F7F2]/30 hover:bg-neutral-50 cursor-pointer flex items-center justify-between group transition-all"
                        >
                          <div className="flex items-center gap-2.5">
                            <div 
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-bold text-white opacity-85"
                              style={{ backgroundColor: eColor }}
                            >
                              {r.name.split(' ').pop()?.charAt(0)}
                            </div>
                            <div>
                              <h4 className="font-editorial-serif font-extrabold text-[#1A1A1A]/85 text-xs group-hover:underline">
                                {r.name}
                              </h4>
                              <p className="text-[10px] text-neutral-500 font-mono uppercase">
                                {r.day}/{r.month} — {r.zodiac}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-mono text-neutral-600 block">{days} ngày</span>
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-black/5 flex items-center justify-between bg-[#F9F7F2]/80 p-3.5 border border-black/10 rounded-xl">
            <div className="flex items-center gap-2">
              <Gift className="w-3.5 h-3.5 text-black" />
              <span className="text-[11px] text-black font-mono uppercase font-bold tracking-wider">Cẩm nang tuyển lựa quà quý</span>
            </div>
            <span className="text-[9px] text-neutral-500 font-mono uppercase tracking-wider">Nhấp để xem tư vấn cung mệnh</span>
          </div>
        </div>

        {/* Holistic Element/Zodiac Analytics */}
        <div className="bg-white p-6 border border-black/15 shadow-[3px_3px_0px_rgba(0,0,0,0.05)] flex flex-col justify-between rounded-2xl">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-black/10 mb-4">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-black" />
                <h3 className="font-editorial-serif font-black text-black text-sm uppercase tracking-tight">Thống Kê Bản Mệnh & Khí Bản</h3>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest font-black text-neutral-400">LEDGER</span>
            </div>

            {totalCount === 0 ? (
              <div className="text-center py-12 text-neutral-400 font-editorial-serif italic">
                <p className="text-xs">Chưa có dữ liệu sinh trắc học mệnh bản.</p>
              </div>
            ) : (
              <div className="space-y-5">
                {/* 1. Five Elements Distribution (Thống kê Ngũ Hành) */}
                <div>
                  <h4 className="text-[9px] font-mono font-bold text-neutral-400 mb-3 uppercase tracking-widest flex items-center justify-between">
                    <span>Phần Trở Ngũ Hành</span>
                    <span>TỔNG: {relationsWithElement} HỒ SƠ</span>
                  </h4>

                  <div className="space-y-2.5">
                    {Object.entries(elementCounts).map(([elem, count]) => {
                      const pct = relationsWithElement > 0 ? (count / relationsWithElement) * 100 : 0;
                      const style = ELEMENT_VIBRANCIES[elem] || { color: '#64748b' };

                      return (
                        <div key={elem} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono uppercase font-bold text-[#1A1A1A] flex items-center gap-1.5">
                              <span className="w-2 h-2" style={{ backgroundColor: style.color }} />
                              MỆNH {elem}
                            </span>
                            <span className="font-mono text-neutral-500">
                              {count} ({Math.round(pct)}%)
                            </span>
                          </div>
                          <div className="w-full bg-neutral-100 h-1.5 border border-black/5 overflow-hidden rounded-full">
                            <div 
                              className="h-full transition-all duration-500"
                              style={{ 
                                width: `${pct}%`,
                                backgroundColor: style.color
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Top Zodiac Signs */}
                <div className="pt-4 border-t border-black/10">
                  <h4 className="text-[9px] font-mono font-bold text-neutral-400 mb-2.5 uppercase tracking-widest">
                    HOÀNG ĐẠO PHỔ BIẾN
                  </h4>
                  
                  {topZodiacs.length === 0 ? (
                    <p className="text-[10px] text-neutral-400 font-editorial-serif italic">Bổ sung ngày sinh để hiển thị phổ cung.</p>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {topZodiacs.map(([zodiac, count]) => {
                        return (
                          <div key={zodiac} className="p-2 bg-[#F9F7F2]/40 border border-black/10 flex items-center justify-between rounded-lg font-mono text-[11px]">
                            <span className="font-editorial-serif font-black uppercase text-[#1A1A1A]">{zodiac}</span>
                            <span className="font-mono font-black text-black bg-white border border-black/20 px-1.5 py-0.5 text-[9px] rounded-md">
                              {count} MỤC
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

          <div className="mt-4 pt-2.5 text-[10px] text-neutral-500 font-mono tracking-wide text-center leading-normal uppercase border-t border-black/5">
            Lưỡng tính phân lý: Ngũ Hành hộ mệnh, Cung Khí định ngôn từ.
          </div>
        </div>

      </div>
    </div>
  );
};

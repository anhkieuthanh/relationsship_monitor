import { useState, useEffect } from 'react';
import { Relation, RelationCircle, UserPersonalProfile } from './types';
import { CircleDiagram } from './components/CircleDiagram';
import { DashboardView } from './components/DashboardView';
import { AddEditModal } from './components/AddEditModal';
import { ProfileViewModal } from './components/ProfileViewModal';
import { 
  ELEMENT_VIBRANCIES, 
  calculateZodiac,
  calculateCan,
  calculateChi,
  calculateMienh
} from './utils/destiny';
import { 
  Plus, 
  Search, 
  Sparkles, 
  SlidersHorizontal, 
  Check, 
  Phone, 
  Mail, 
  Cake, 
  Compass, 
  LayoutDashboard, 
  Contact2, 
  MoonStar,
  Info
} from 'lucide-react';

export default function App() {
  const [relations, setRelations] = useState<Relation[]>([]);
  const [activeView, setActiveView] = useState<'dashboard' | 'relations'>('dashboard');
  
  // Filtering & Search
  const [selectedCircle, setSelectedCircle] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [elementFilter, setElementFilter] = useState<string>('All');
  const [zodiacFilter, setZodiacFilter] = useState<string>('All');

  // Modals & Selections
  const [selectedRelation, setSelectedRelation] = useState<Relation | null>(null);
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [editingRelation, setEditingRelation] = useState<Relation | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // My Personal Profile state
  const [myProfile, setMyProfile] = useState<UserPersonalProfile | null>(null);

  // Initialize data (on mount) from localStorage only
  useEffect(() => {
    // Load my profile
    const cachedProfile = localStorage.getItem('dunbar_my_profile');
    if (cachedProfile) {
      try {
        setMyProfile(JSON.parse(cachedProfile));
      } catch (e) {
        console.error("Lỗi parse dữ liệu profile bản thân", e);
      }
    }

    const cached = localStorage.getItem('dunbar_relations');
    if (cached) {
      try {
        const parsedRelations = JSON.parse(cached) as Relation[];
        const cleanedRelations = parsedRelations.filter(r => !r.id?.startsWith('seed-'));
        setRelations(cleanedRelations);
        if (cleanedRelations.length !== parsedRelations.length) {
          localStorage.setItem('dunbar_relations', JSON.stringify(cleanedRelations));
        }
      } catch (e) {
        console.error("Lỗi parse dữ liệu từ localStorage, reset về rỗng.", e);
        setRelations([]);
        localStorage.setItem('dunbar_relations', JSON.stringify([]));
      }
    } else {
      setRelations([]);
      localStorage.setItem('dunbar_relations', JSON.stringify([]));
    }
  }, []);

  // Sync to local storage
  const syncRelations = (newRelations: Relation[]) => {
    setRelations(newRelations);
    localStorage.setItem('dunbar_relations', JSON.stringify(newRelations));
  };

  // 1. Create/Update operation handler
  const handleSaveRelation = (saved: Relation) => {
    let newRelations: Relation[];
    const exists = relations.some(r => r.id === saved.id);

    if (exists) {
      newRelations = relations.map(r => r.id === saved.id ? saved : r);
    } else {
      newRelations = [saved, ...relations];
    }

    syncRelations(newRelations);
    setIsAddEditOpen(false);
    setEditingRelation(null);
    
    // If we were viewing details of this person, keep the modal content up-to-date
    if (selectedRelation && selectedRelation.id === saved.id) {
      setSelectedRelation(saved);
    }
  };

  // 2. Delete operation handler
  const handleDeleteRelation = (id: string) => {
    const newRelations = relations.filter(r => r.id !== id);
    syncRelations(newRelations);
    if (selectedRelation && selectedRelation.id === id) {
      setSelectedRelation(null);
      setIsDetailOpen(false);
    }
  };

  // 3. Save my personal reference profile
  const handleSaveMyProfile = (profileData: Omit<UserPersonalProfile, 'zodiac' | 'element' | 'canChi'>) => {
    const zodiac = calculateZodiac(profileData.day, profileData.month);
    let element = undefined;
    let canChi = undefined;
    if (profileData.year) {
      element = calculateMienh(profileData.year);
      canChi = `${calculateCan(profileData.year)} ${calculateChi(profileData.year)}`;
    }
    const fullProfile: UserPersonalProfile = {
      ...profileData,
      zodiac,
      element,
      canChi
    };
    setMyProfile(fullProfile);
    localStorage.setItem('dunbar_my_profile', JSON.stringify(fullProfile));
  };

  // 3. Simple quick edit bridge (calls form from within detail modal)
  const handleOpenEditFromProfile = (relation: Relation) => {
    setEditingRelation(relation);
    setIsDetailOpen(false);
    setIsAddEditOpen(true);
  };

  // Filter computation
  const filteredRelations = relations.filter(r => {
    // 1. Search Keyword
    const matchesSearch = searchQuery.trim() === '' || 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.notes.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.phone && r.phone.includes(searchQuery)) ||
      (r.email && r.email.toLowerCase().includes(searchQuery.toLowerCase()));

    // 2. Connection Circle Filter
    const matchesCircle = selectedCircle === null || r.circle === selectedCircle;

    // 3. Gender
    const matchesGender = genderFilter === 'All' || r.gender === genderFilter;

    // 4. Type
    const matchesType = typeFilter === 'All' || r.relationType === typeFilter;

    // 5. Element (Mệnh ngũ hành)
    const matchesElement = elementFilter === 'All' || r.element === elementFilter;

    // 6. Western Zodiac (Cung hoàng đạo)
    const matchesZodiac = zodiacFilter === 'All' || r.zodiac === zodiacFilter;

    return matchesSearch && matchesCircle && matchesGender && matchesType && matchesElement && matchesZodiac;
  });

  const uniqueZodiacs = Array.from(new Set(relations.map(r => r.zodiac || calculateZodiac(r.day, r.month))));

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1A1A1A] flex flex-col font-sans selection:bg-neutral-800 selection:text-white p-2 sm:p-4 md:p-6">
      
      {/* Outer Editorial Border Frame simulating paper ledger */}
      <div className="mx-auto w-full max-w-7xl bg-[#F9F7F2] border-[8px] md:border-[12px] border-white shadow-xl flex flex-col overflow-hidden min-h-[92vh] border-solid rounded-3xl">
        
        {/* Upper Brand Info Utility Rail */}
        <div className="bg-black text-[#F9F7F2] text-[10px] sm:text-xs font-mono py-2.5 px-6 flex items-center justify-between border-b border-black">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="uppercase tracking-[0.2em] font-semibold">The Social Architect & Relationship Ledger</span>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <span>DUNBAR CAPACITY: {relations.length}/70</span>
            <span className="opacity-75">STATUS: SYSTEM ACTIVE</span>
          </div>
        </div>

        {/* Main Header Brand Area */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end p-6 md:p-8 border-b border-black/15 bg-white gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl tracking-tight font-extrabold font-editorial-serif text-[#1A1A1A] uppercase">
              CƠ QUAN QUAN HỆ
            </h1>
            <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 font-medium">
              Số Hóa Quản Lý Mối Quan Hệ & Báo Cáo Tương Hợp Bản Mệnh
            </p>
          </div>
          <div className="text-left md:text-right font-editorial-serif shrink-0">
            <p className="font-sans text-[10px] uppercase font-bold tracking-wider text-black/60">Thứ Sáu</p>
            <p className="text-lg sm:text-xl font-bold font-editorial-serif">05 Tháng 6, 2026</p>
          </div>
        </header>

        {/* Primary Layout Workspace Container */}
        <div className="flex-1 p-4 sm:p-6 md:p-8 space-y-6">
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-4 border-b border-black/10">
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 border border-black/10 shadow-xs rounded-xl">
              <button
                id="tab-view-dashboard"
                onClick={() => setActiveView('dashboard')}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 rounded-lg ${
                  activeView === 'dashboard' 
                    ? 'bg-black text-white font-semibold' 
                    : 'text-[#1A1A1A]/70 hover:text-black hover:bg-neutral-100'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Thống Kê Tổng Quan
              </button>
              <button
                id="tab-view-relations"
                onClick={() => setActiveView('relations')}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 rounded-lg ${
                  activeView === 'relations' 
                    ? 'bg-black text-white font-semibold' 
                    : 'text-[#1A1A1A]/70 hover:text-black hover:bg-neutral-100'
                }`}
              >
                <Contact2 className="w-3.5 h-3.5" />
                Bản Thư Mục ({filteredRelations.length})
              </button>
            </div>

            <div className="flex items-center gap-2">
              {selectedCircle !== null && (
                <button
                  id="btn-clear-circle-filter"
                  onClick={() => setSelectedCircle(null)}
                  className="px-3 py-2 text-[10px] font-mono border border-red-200 uppercase bg-red-50 text-red-700 hover:bg-red-100 transition-all font-bold rounded-lg"
                >
                  Xóa Vòng {selectedCircle} ✕
                </button>
              )}

              <button
                id="btn-add-new-relation"
                onClick={() => {
                  setEditingRelation(null);
                  setIsAddEditOpen(true);
                }}
                className="px-4 py-2 bg-black hover:bg-neutral-800 text-white font-mono uppercase font-bold text-xs shadow-sm transition-all flex items-center gap-2 cursor-pointer border border-black hover:border-neutral-800 rounded-lg"
              >
                <Plus className="w-4 h-4" />
                Ghi chép liên kết mới
              </button>
            </div>
          </div>

          {/* Navigation switcher for views & orbit map */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-start">
            
            {/* Column A & B: Main views switcher */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Render selected view */}
              {activeView === 'dashboard' ? (
                <DashboardView 
                  relations={relations} 
                  onSelectRelation={(r) => {
                    setSelectedRelation(r);
                    setIsDetailOpen(true);
                  }}
                  onOpenAddModal={() => setIsAddEditOpen(true)}
                  myProfile={myProfile}
                  onSaveMyProfile={handleSaveMyProfile}
                />
              ) : (
                // Relations directory list
                <div className="space-y-4">
                  
                  {/* Advanced Multi-Tier Search & Filtering Drawer */}
                  <div className="bg-white p-5 border border-black/15 shadow-sm space-y-4 rounded-2xl">
                    <div className="flex items-center gap-2 pb-2 border-b border-black/5">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#1A1A1A]/60" />
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/60 font-bold">Bộ lọc thư mục</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                    
                    {/* Filter Quan hệ */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400">Hình thức quan hệ</label>
                      <select
                        id="filter-type"
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                      >
                        <option value="All">--- Tất cả ---</option>
                        <option value="Gia đình">Gia đình</option>
                        <option value="Bạn thân">Bạn thân</option>
                        <option value="Đồng nghiệp">Đồng nghiệp</option>
                        <option value="Đối tác">Đối tác</option>
                        <option value="Quen biết">Quen biết</option>
                        <option value="Khác">Khác</option>
                      </select>
                    </div>

                    {/* Filter Mệnh */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400">Ngũ hành Bản Mệnh</label>
                      <select
                        id="filter-element"
                        value={elementFilter}
                        onChange={(e) => setElementFilter(e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                      >
                        <option value="All">--- Tất cả ---</option>
                        <option value="Kim">Mệnh Kim</option>
                        <option value="Mộc">Mệnh Mộc</option>
                        <option value="Thủy">Mệnh Thủy</option>
                        <option value="Hỏa">Mệnh Hỏa</option>
                        <option value="Thổ">Mệnh Thổ</option>
                      </select>
                    </div>

                    {/* Filter Cung Hoàng Đạo */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400">Cung Hoàng Đạo</label>
                      <select
                        id="filter-zodiac"
                        value={zodiacFilter}
                        onChange={(e) => setZodiacFilter(e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                      >
                        <option value="All">--- Tất cả ---</option>
                        {uniqueZodiacs.map(z => <option key={z} value={z}>{z}</option>)}
                      </select>
                    </div>

                    {/* Filter Giới tính */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400">Giới tính</label>
                      <select
                        id="filter-gender"
                        value={genderFilter}
                        onChange={(e) => setGenderFilter(e.target.value)}
                        className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                      >
                        <option value="All">--- Tất cả ---</option>
                        <option value="Nam">Nam</option>
                        <option value="Nữ">Nữ</option>
                        <option value="Khác">Khác</option>
                      </select>
                    </div>

                  </div>

                  <div className="flex text-[11px] text-slate-400 justify-end pt-1">
                    <button 
                      onClick={() => {
                        setTypeFilter('All');
                        setElementFilter('All');
                        setZodiacFilter('All');
                        setGenderFilter('All');
                        setSearchQuery('');
                        setSelectedCircle(null);
                      }}
                      className="hover:text-indigo-600 transition-colors"
                    >
                      Đặt lại tất cả bộ lọc
                    </button>
                  </div>

                </div>

                {/* Listing grids */}
                {filteredRelations.length === 0 ? (
                  <div className="p-12 text-center bg-white border border-black/15 rounded-2xl text-neutral-400 space-y-3">
                    <Contact2 className="w-10 h-10 mx-auto opacity-30 stroke-1" />
                    <p className="text-sm font-editorial-serif italic">Thư mục trống hoặc không khớp điều kiện lọc.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredRelations.map((relation) => {
                      const mStyle = relation.element ? ELEMENT_VIBRANCIES[relation.element || ''] : null;
                      
                      return (
                        <div
                          key={relation.id}
                          onClick={() => {
                            setSelectedRelation(relation);
                            setIsDetailOpen(true);
                          }}
                          className="bg-white p-5 border border-black/15 hover:border-black hover:bg-neutral-50/40 shadow-[3px_3px_0px_rgba(0,0,0,0.05)] hover:shadow-[5px_5px_0px_rgba(0,0,0,0.1)] cursor-pointer transition-all duration-200 flex justify-between items-start group rounded-xl"
                        >
                          <div className="space-y-3 truncate pr-2">
                            <div className="flex items-center gap-3">
                              <div 
                                className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-mono font-bold text-white shadow-sm shrink-0 border border-black/10"
                                style={{ backgroundColor: mStyle?.color || "#1A1A1A" }}
                              >
                                {relation.name.split(' ').pop()?.charAt(0)}
                              </div>
                              <div className="truncate">
                                <h4 className="font-editorial-serif font-extrabold text-[#1A1A1A] text-base group-hover:underline transition-all truncate">
                                  {relation.name}
                                </h4>
                                <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider">
                                  {relation.relationType} — VÒNG {relation.circle}
                                </span>
                              </div>
                            </div>

                            {/* Destiny labels badges */}
                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              {/* Zodiac badge */}
                              <span className="text-[9px] font-mono uppercase bg-[#F9F7F2] border border-black/15 text-black px-2 py-0.5 rounded-lg inline-flex items-center gap-1">
                                <MoonStar className="w-2.5 h-2.5 text-neutral-500" />
                                {relation.zodiac}
                              </span>

                              {/* Element badge if present */}
                              {relation.element && (
                                <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-lg border ${mStyle?.border} ${mStyle?.bg} ${mStyle?.text}`}>
                                  MỆNH {relation.element}
                                </span>
                              )}

                              {/* Contact temperature/warmth badge */}
                              {relation.lastContactDate && (() => {
                                const diffDays = Math.floor((new Date('2026-06-05').getTime() - new Date(relation.lastContactDate).getTime()) / (1000 * 60 * 60 * 24));
                                let limit = 30;
                                const freq = relation.interactionFrequency || 'Hàng tháng';
                                if (freq === 'Hàng tuần') limit = 7;
                                else if (freq === 'Hàng quý') limit = 90;
                                else if (freq === 'Hàng năm') limit = 365;

                                let label = "🔥 Ấm";
                                let bg = "bg-emerald-50 text-emerald-800 border-emerald-200";
                                if (diffDays > limit * 1.5) {
                                  label = "💤 Đông";
                                  bg = "bg-slate-100 text-slate-600 border-slate-300";
                                } else if (diffDays > limit) {
                                  label = "🌬️ Nguội";
                                  bg = "bg-amber-50 text-amber-800 border-amber-300";
                                }
                                return (
                                  <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-lg border ${bg}`}>
                                    {label}
                                  </span>
                                );
                              })()}

                              {/* Love language badge */}
                              {relation.loveLanguage && (
                                <span className="text-[9px] font-mono uppercase bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded-lg">
                                  💖 {relation.loveLanguage}
                                </span>
                              )}

                              {/* Shared Interest badge */}
                              {relation.sharedInterest && (
                                <span className="text-[9px] font-mono uppercase bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-lg">
                                  🤝 {relation.sharedInterest}
                                </span>
                              )}
                            </div>

                            {/* Contact quick summaries */}
                            {(relation.phone || relation.email) && (
                              <div className="text-[10px] text-neutral-500 font-mono space-y-0.5 pt-1 border-t border-black/5 mt-2">
                                {relation.phone && (
                                  <span className="flex items-center gap-1">
                                    <Phone className="w-2.5 h-2.5" />
                                    {relation.phone}
                                  </span>
                                )}
                                {relation.email && (
                                  <span className="flex items-center gap-1">
                                    <Mail className="w-2.5 h-2.5 text-neutral-400" />
                                    {relation.email}
                                  </span>
                                )}
                              </div>
                            )}

                          </div>

                          <div className="flex flex-col items-end shrink-0 gap-2">
                            <span className="text-[9px] font-mono font-bold text-black border border-black/25 bg-neutral-100 rounded-lg px-2 py-0.5 uppercase tracking-wider">
                              {relation.relationStrength}% GẮN BÓ
                            </span>

                            {relation.aiAnalysis && (
                              <span className="inline-flex items-center gap-1 text-[9px] text-neutral-800 bg-neutral-100 font-mono font-bold px-1.5 py-0.5 rounded-lg border border-black/30 border-dashed animate-pulse">
                                <Sparkles className="w-2.5 h-2.5 text-amber-500" />
                                LUẬN GIẢI AI
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>
            )}

          </div>

          {/* Column C: Dynamic Interactive Concentric Circles Diagram Panel */}
          <div className="space-y-6">
            
            {/* Live Search and summary */}
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-3">
              <h3 className="font-sans font-semibold text-slate-800 text-xs sm:text-sm uppercase tracking-wider flex items-center justify-between">
                <span>Tra tìm liên kết</span>
                <span className="text-[10px] font-mono text-slate-400">Live search</span>
              </h3>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="search-input"
                  type="text"
                  placeholder="Nhập tên, ghi chú thói quen..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>

              <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <p className="text-[10px] text-slate-500 leading-normal">
                  Chỉ số sức tải Dunbar tối ưu khuyên dùng cho mỗi cá nhân là: Vòng 1 <b>≤ 5 người</b>, Vòng 2 <b>≤ 15 người</b>, và Vòng 3 <b>≤ 50 người</b>. Mối quan hệ rộng hơn xếp vào Acquaintances xã giao.
                </p>
              </div>
            </div>

            {/* Orbital Solar map component */}
            <CircleDiagram 
              relations={relations}
              selectedCircle={selectedCircle}
              onSelectCircle={(circleId) => {
                setSelectedCircle(circleId);
                // Automatically switch to relations directory view for detailed records analysis on selection
                setActiveView('relations');
              }}
              onSelectRelation={(r) => {
                setSelectedRelation(r);
                setIsDetailOpen(true);
              }}
            />

          </div>

        </div>

      </div>

      {/* Add / Edit Contact Modal Overlay */}
      <AddEditModal 
        isOpen={isAddEditOpen}
        onClose={() => {
          setIsAddEditOpen(false);
          setEditingRelation(null);
        }}
        onSave={handleSaveRelation}
        editingRelation={editingRelation}
        relations={relations}
      />

      {/* Contact Profile Detailed Sheet Modal Overlay */}
      <ProfileViewModal 
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedRelation(null);
        }}
        relation={selectedRelation}
        onUpdateRelation={handleSaveRelation}
        onDeleteRelation={handleDeleteRelation}
        onOpenEditModal={handleOpenEditFromProfile}
        myProfile={myProfile}
      />

    </div>
  </div>
  );
}

import React, { useState } from 'react';
import { VendorSidebar } from '../../components/layout/VendorSidebar';
import { CampaignCancellationModal } from './CampaignCancellationModal';
import { BookingDetailModal } from './BookingDetailModal';
import { CreateMenuModal } from '../../components/modals/CreateMenuModal';
import { Page } from '../../types';
import { toast } from 'sonner';
import { 
  Search, 
  Bell, 
  Filter, 
  Plus, 
  Eye, 
  ChevronRight, 
  Activity, 
  CreditCard, 
  XCircle,
  ListFilter,
  ChevronLeft,
  ShoppingCart,
  User
} from 'lucide-react';

interface VendorDashboardPageProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export const VendorDashboardPage: React.FC<VendorDashboardPageProps> = ({ onNavigate, onLogout }) => {
  const [activePage] = useState<Page>('vendorDashboard');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedCampaign, setSelectedCampaign] = useState<string>('Cape Town Gateway Weekend');
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  // --- DATA ---
  const campaigns = [
    { 
      name: 'Cape town - Seaview lodge', 
      goal: 20000, 
      saved: 8000, 
      progress: 75, 
      color: '#8363f2',
      img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80'
    },
    { 
      name: 'Durban gateway - front beach', 
      goal: 20000, 
      saved: 8000, 
      progress: 25, 
      color: '#1e1b4b',
      img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80'
    },
    { 
      name: 'Durban - south coast', 
      goal: 20000, 
      saved: 8000, 
      progress: 50, 
      color: '#8363f2',
      img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80'
    },
  ];

  const claimedVouchers = [
    { 
      id: 'V001', 
      name: '10% Off Accommodation', 
      date: 'September 2, 2025', 
      claimedBy: 'VUsimuzi', 
      img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=100&q=80',
    },
    { 
      id: 'V002', 
      name: '5% Off Food', 
      date: 'August 16, 2025', 
      claimedBy: 'Jayden', 
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&q=80',
    }
  ];

  // Calendar mapping
  const calendarDays = [
    { d: 27, c: 'text-gray-400' }, { d: 28, c: 'text-gray-400' }, { d: 1, c: 'bg-[#8363f2]' },
    { d: 2, c: 'bg-red-500' }, { d: 3, c: 'bg-indigo-600' }, { d: 4, c: 'bg-indigo-600' },
    { d: 5, c: 'bg-red-500' }, { d: 6, c: 'bg-indigo-600' }, { d: 7, c: 'bg-blue-600' },
    { d: 8, c: 'bg-orange-500' }, { d: 9, c: 'bg-indigo-600' }, { d: 10, c: 'bg-[#8363f2]' },
    { d: 11, c: 'bg-blue-600' }, { d: 12, c: 'bg-orange-500' }, { d: 13, c: 'bg-gray-100 text-gray-800' },
    { d: 14, c: 'bg-gray-800' }, { d: 15, c: 'bg-orange-500' }, { d: 16, c: 'bg-gray-100 text-gray-800' },
    { d: 17, c: 'bg-[#8363f2]' }, { d: 18, c: 'bg-gray-100 text-gray-800' }, { d: 19, c: 'bg-gray-800' },
    { d: 20, c: 'bg-gray-100 text-gray-800' }, { d: 21, c: 'bg-gray-100 text-gray-800' }, { d: 22, c: 'bg-gray-100 text-gray-800' },
    { d: 23, c: 'bg-indigo-900' }, { d: 24, c: 'bg-gray-800' }, { d: 25, c: 'bg-gray-100 text-gray-800' },
    { d: 26, c: 'bg-gray-100 text-gray-800' }, { d: 27, c: 'bg-gray-100 text-gray-800' }, { d: 28, c: 'bg-gray-100 text-gray-800' },
    { d: 29, c: 'bg-blue-600' }, { d: 30, c: 'bg-orange-500' }, { d: 31, c: 'bg-gray-100 text-gray-800' }
  ];

  const handleDateClick = (day: number) => {
    setSelectedDate(`March ${day}, 2025`);
    setShowBookingModal(true);
  };

  return (
    <div className="flex min-h-screen bg-white">
      <VendorSidebar activePage={activePage} onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="flex-1 p-8 overflow-y-auto">
        
        {/* --- TOP BAR --- */}
        <div className="flex justify-between items-center mb-10">
          <div className="relative w-96">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-6 pr-12 py-3 bg-gray-50 border border-gray-100 rounded-full text-sm"
            />
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => setShowCreateMenu(true)} className="px-8 py-2.5 bg-[#8363f2] text-white rounded-xl font-semibold shadow-lg shadow-[#8363f2]/20 hover:bg-[#7354e1]">
              Create
            </button>
            <div className="flex items-center gap-4 text-gray-600">
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative">
                <Bell size={22} className="cursor-pointer" />
              </button>
              <button onClick={() => onNavigate('vendorDrafts')} className="">
                <ShoppingCart size={22} className="cursor-pointer" />
              </button>
              <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="relative">
                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white"><User size={20} /></div>
              </button>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Welcome, Vendor name</h1>
          <p className="text-gray-400 text-sm mt-1">This is your overview of your business</p>
        </div>

        {/* --- MAIN 2x2 GRID --- */}
        <div className="grid grid-cols-2 grid-rows-2 gap-6 h-[680px]">
          
          {/* Campaigns Overview */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg text-gray-800">Campaigns Overview</h2>
              <button
                onClick={() => setShowSort(!showSort)}
                className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100 relative"
              >
                <ListFilter size={16} /> Sort by
              </button>
            </div>
            <div className="space-y-5 overflow-y-auto flex-1">
              {campaigns.map((c, i) => (
                <div key={i} className="flex gap-5 items-start group">
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 mb-1">{c.name}</p>
                    <p className="text-xs text-gray-400 mb-3 uppercase tracking-tighter">Goal R{c.goal.toLocaleString()} - Saved R{c.saved.toLocaleString()}</p>
                    <div className="relative pt-1">
                      <div className="overflow-hidden h-2.5 mb-1 flex rounded-full bg-gray-100">
                        <div style={{ width: `${c.progress}%`, backgroundColor: c.color }} className="flex rounded-full transition-all" />
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <button 
                            onClick={() => { setSelectedCampaign(c.name); setShowCancelModal(true); }}
                            className="text-[10px] text-red-500 opacity-0 group-hover:opacity-100 font-bold uppercase"
                        >
                            Cancel
                        </button>
                        <p className="text-[10px] font-bold text-gray-500">{c.progress}%</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-24 h-16 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                    <img src={c.img} alt="" className="w-full h-full object-cover" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Revenue */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg text-gray-800">Monthly revenue</h2>
              <button
                onClick={() => setShowFilter(!showFilter)}
                className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100 relative"
              >
                <Filter size={16} /> Filter By
              </button>
            </div>
            <div className="mb-6">
              <p className="text-[#8363f2] text-2xl font-extrabold">Total - R12 563.00</p>
              <p className="text-gray-400 text-xs mt-1 uppercase font-bold tracking-widest">Target: R20 000</p>
            </div>
            <div className="relative flex-1 w-full">
              <svg viewBox="0 0 400 120" className="w-full h-full">
                <path d="M0,100 Q40,100 70,70 T130,80 T190,50 T270,30 T340,20 L400,20" fill="none" stroke="#8363f2" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-4 px-2 uppercase tracking-tighter">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'Jul', 'Agu', 'Sep', 'Oct', 'Nov'].map(m => (
                    <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Claimed Vouchers */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col">
            <h2 className="font-bold text-lg text-gray-800 mb-6">Claimed Vouchers</h2>
            <div className="space-y-4 overflow-y-auto flex-1">
              {claimedVouchers.map((v, i) => (
                <div key={i} className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 shadow-sm border border-gray-50">
                    <img src={v.img} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                  </div>
                  <div className="flex-1 border-b border-gray-50 pb-4 group-last:border-0">
                    <div className="flex justify-between items-center">
                        <p className="text-sm font-bold text-gray-900 mb-0.5">{v.name}</p>
                        <Eye size={16} className="text-gray-300 group-hover:text-[#8363f2]" />
                    </div>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-tight">
                      {v.date} | <span className="text-gray-500">Claimed By {v.claimedBy}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Calendar */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col">
              <h2 className="font-bold text-lg text-gray-800 mb-6">Booking Calendar</h2>
              <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                     <span className="text-sm font-bold text-gray-600">March</span>
                     <span className="text-sm font-extrabold text-gray-900">2025</span>
                  </div>
                  <div className="flex gap-2">
                    <ChevronLeft size={16} className="text-gray-300 cursor-pointer hover:text-gray-600" />
                    <ChevronRight size={16} className="text-gray-300 cursor-pointer hover:text-gray-600" />
                  </div>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-3">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                     <span key={d} className="text-[9px] font-bold text-gray-400 text-center uppercase tracking-tighter">{d}</span>
                  ))}
              </div>
              <div className="grid grid-cols-7 gap-1 flex-1">
                  {calendarDays.map((day, i) => (
                    <div 
                      key={i} 
                      onClick={() => handleDateClick(day.d)}
                      className={`h-7 w-full rounded-sm flex items-center justify-center text-[10px] font-bold transition-transform hover:scale-110 cursor-pointer
                        ${day.c.includes('bg-') ? 'text-white ' + day.c : 'bg-transparent ' + day.c}`}
                    >
                      {day.d}
                    </div>
                  ))}
              </div>
              <div className="mt-6 pt-4 border-t border-gray-50 space-y-1">
                  <p className="text-xs font-bold text-gray-700 uppercase">Total Booking ~42</p>
                  <p className="text-xs font-bold text-gray-700 uppercase">Total revenue ~R12 586.00</p>
              </div>
          </div>
        </div>

        {/* --- PERFORMANCE BANNER --- */}
        <div className="mt-8 bg-gradient-to-r from-[#8363f2] to-[#a78bfa] rounded-2xl shadow-xl p-8 text-white">
            <div className="flex flex-col md:flex-row justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-2 tracking-tight">Business Performance</h3>
                  <p className="opacity-90 font-medium">Your business is performing well this month</p>
                  <div className="flex items-center gap-10 mt-6">
                      <div>
                        <p className="text-3xl font-extrabold">42</p>
                        <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest mt-1">Total Bookings</p>
                      </div>
                      <div>
                        <p className="text-3xl font-extrabold">R12.5K</p>
                        <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest mt-1">Monthly Revenue</p>
                      </div>
                  </div>
                </div>
                <button 
                  onClick={() => onNavigate('vendorOverview')}
                  className="mt-6 md:mt-0 px-10 py-3.5 bg-white text-[#8363f2] font-extrabold rounded-xl hover:bg-gray-50 transition-all shadow-lg"
                >
                  Detailed Analytics
                </button>
            </div>
        </div>
      </div>

      {/* --- MODALS --- */}
      <BookingDetailModal 
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        date={selectedDate}
        onCancelClick={() => {
          setShowBookingModal(false);
          setShowCancelModal(true);
        }}
        onEditClick={() => onNavigate('editBooking')}
      />

      <CampaignCancellationModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onConfirm={() => setShowCancelModal(false)}
        campaignName={selectedCampaign}
      />

      <CreateMenuModal 
        isOpen={showCreateMenu}
        onClose={() => setShowCreateMenu(false)}
        onNavigate={onNavigate}
      />

      {/* Notifications Popup */}
      {showNotifications && (
        <div className="absolute top-20 right-8 w-80 bg-white rounded-lg shadow-lg p-4 z-50 border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Notifications</h3>
            <button onClick={() => setShowNotifications(false)} className="text-gray-400 hover:text-gray-600">
              <XCircle className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-900">New booking request received</p>
              <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-900">Payment confirmed for Cape Town Gateway</p>
              <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-900">Campaign completed successfully</p>
              <p className="text-xs text-gray-500 mt-1">1 day ago</p>
            </div>
          </div>
        </div>
      )}

      {/* Profile Menu */}
      {showProfileMenu && (
        <div className="absolute top-20 right-8 w-56 bg-white rounded-lg shadow-lg p-2 z-50 border border-gray-200">
          <button
            onClick={() => { onNavigate('vendorProfile'); setShowProfileMenu(false); }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            View Profile
          </button>
          <button
            onClick={() => { onNavigate('vendorHelpSupport'); setShowProfileMenu(false); }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            Help & Support
          </button>
          <div className="border-t border-gray-200 my-1"></div>
          <button
            onClick={() => { onLogout(); setShowProfileMenu(false); }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-red-600"
          >
            Logout
          </button>
        </div>
      )}

      {/* Sort Dropdown */}
      {showSort && (
        <div className="absolute top-56 left-[600px] w-48 bg-white rounded-lg shadow-lg p-2 z-50 border border-gray-200">
          <button
            onClick={() => { toast.success('Sorted by Progress'); setShowSort(false); }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            By Progress
          </button>
          <button
            onClick={() => { toast.success('Sorted by Goal'); setShowSort(false); }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            By Goal Amount
          </button>
          <button
            onClick={() => { toast.success('Sorted by Saved'); setShowSort(false); }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            By Saved Amount
          </button>
        </div>
      )}

      {/* Filter Dropdown */}
      {showFilter && (
        <div className="absolute top-56 right-[500px] w-56 bg-white rounded-lg shadow-lg p-2 z-50 border border-gray-200">
          <button
            onClick={() => { toast.success('Showing This Month'); setShowFilter(false); }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            This Month
          </button>
          <button
            onClick={() => { toast.success('Showing Last Month'); setShowFilter(false); }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            Last Month
          </button>
          <button
            onClick={() => { toast.success('Showing This Year'); setShowFilter(false); }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            This Year
          </button>
          <button
            onClick={() => { toast.success('Showing Custom Range'); setShowFilter(false); }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            Custom Range
          </button>
        </div>
      )}
    </div>
  );
};
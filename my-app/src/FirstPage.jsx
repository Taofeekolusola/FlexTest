import { useState } from 'react'

function FirstPage({ onNavigate }) {
  const [advancedFilterOpen, setAdvancedFilterOpen] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const avatarImages = ['/img1.jpg', '/img2.jpg', '/img3.jpg', '/img4.jpg', '/img1.jpg'];

  // Sample data for the table
  const tableData = [
    { id: 3, seller: "Justin Igwe", price: "₦1,000", location: "Egbeda", mode: "P. Protection, D. Contact", title: "Used Iphone 12", date: "12th Oct. 2025", status: "Pending" },
    { id: 556, seller: "Yinka Adebiyi", price: "₦1,000", location: "Egbeda", mode: "Payment Protection", title: "New Fan Bosch", date: "12th Oct. 2025", status: "Pending" },
    { id: 88, seller: "Jude Abaga", price: "₦1,000", location: "Egbeda", mode: "Direct Contact", title: "Fairly Used phone", date: "12th Oct. 2025", status: "Pending" },
    { id: 89, seller: "Bright Eyegheleme", price: "₦1,000", location: "Egbeda", mode: "Payment Protection", title: "Car Tyres", date: "12th Oct. 2025", status: "Pending" },
    { id: 8, seller: "Bright Eyegheleme", price: "₦1,000", location: "Egbeda", mode: "Direct Contact", title: "Children's Cloth", date: "12th Oct. 2025", status: "Pending" },
    { id: 9, seller: "Bright Eyegheleme", price: "₦1,000", location: "Egbeda", mode: "Payment Protection", title: "Used Curtains", date: "12th Oct. 2025", status: "Pending" },
    { id: 97, seller: "Bright Eyegheleme", price: "₦1,000", location: "Egbeda", mode: "Direct Contact", title: "Used Fridge", date: "12th Oct. 2025", status: "Pending" },
    { id: 4, seller: "Bright Eyegheleme", price: "₦1,000", location: "Egbeda", mode: "Payment Protection", title: "New Freezer", date: "12th Oct. 2025", status: "Pending" },
    { id: 76, seller: "Bright Eyegheleme", price: "₦1,000", location: "Egbeda", mode: "Direct Contact", title: "New Iphone XR", date: "12th Oct. 2025", status: "Pending" },
    { id: 78, seller: "Bright Eyegheleme", price: "₦1,000", location: "Egbeda", mode: "Payment Protection", title: "New Watch", date: "12th Oct. 2025", status: "Pending" },
  ];

  return (
    <div className="relative flex flex-col lg:flex-row min-h-screen bg-gray-100">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0F1F4B] h-screen overflow-y-auto transform transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:transform-none lg:overflow-y-auto ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col`}
      >
        <div className="bg-white px-4 py-5">
          <div className="flex items-center justify-start">
            <img src="/logo.jpg" alt="FLEX Delivery" className="h-8 sm:h-9 w-auto" />
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4">
          <nav className="flex-1 bg-[#162B6C] rounded-3xl p-4 space-y-2 overflow-y-auto">
            <div className="px-3 py-2 rounded-lg text-white bg-[#223C8F] cursor-pointer flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              <span>Dashboard</span>
            </div>

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#34495E] cursor-pointer flex items-center justify-between">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Users</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">5</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#34495E] cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <span>All Listings</span>
                </div>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className="ml-8 space-y-1 mt-3">
                <div 
                  onClick={() => onNavigate && onNavigate('second')}
                  className="px-3 py-1.5 rounded-lg flex items-center justify-between hover:bg-[#233D8C] cursor-pointer"
                >
                  <span className="text-sm">Delivery Jobs</span>
                  <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">5</span>
                </div>
                <div className="px-3 py-1.5 rounded-lg flex items-center justify-between hover:bg-[#233D8C]">
                  <span className="text-sm">Delivery Offers</span>
                </div>
                <div 
                  onClick={() => onNavigate && onNavigate('first')}
                  className="px-3 py-1.5 rounded-lg bg-[#2E4CA5] flex items-center justify-between cursor-pointer"
                >
                  <span className="text-sm font-medium">Marketplace</span>
                  <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">5</span>
                </div>
              </div>
            </div>

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#1D326E] cursor-pointer flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              <span>Flex Reward</span>
            </div>

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#1D326E] cursor-pointer flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span>Disputes</span>
            </div>

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#1D326E] cursor-pointer flex items-center justify-between">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Transactions</span>
              </div>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#1D326E] cursor-pointer flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>User Support Ticket</span>
            </div>

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#1D326E] cursor-pointer flex items-center justify-between">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Settings</span>
              </div>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#1D326E] cursor-pointer flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>
              <span>Blog & Broadcast</span>
            </div>

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#1D326E] cursor-pointer flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Templates</span>
            </div>

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#1D326E] cursor-pointer flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span>Audit Logs</span>
            </div>
          </nav>
        </div>

        {/* Footer */}
        <div className="px-4 py-6 border-t border-[#1D326E] flex flex-col items-center gap-3 bg-[#162B6C]">
          <button className="bg-white text-[#1E273B] px-5 py-1 rounded-full text-sm font-medium shadow">Dev</button>
          <span className="text-white text-sm tracking-wider">v2.0</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-4 flex-1">
              <button
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 text-gray-700"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open sidebar"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="relative flex-1 min-w-[220px] max-w-full md:max-w-md">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search for anything"
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                <span>Quick actions</span>
              </button>
              <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>
              <div className="relative cursor-pointer">
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">2</span>
              </div>
              <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>
              <div className="flex items-center -space-x-2">
                {avatarImages.map((src, index) => (
                  <div
                    key={index}
                    className="w-8 h-8 rounded-full border-2 border-white overflow-hidden cursor-pointer shadow-sm"
                  >
                    <img
                      src={src}
                      alt="Team member"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 cursor-pointer">
                <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold text-xs">BE</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Bright Eyegheleme</div>
                  <div className="text-xs text-gray-500">ADMIN</div>
                </div>
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 p-4 sm:p-6">
          <div className="mb-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Marketplace</h1>
              <button className="w-full sm:w-auto px-0 py-0 bg-transparent text-black flex items-center gap-2 justify-center hover:text-gray-900 text-sm font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export
              </button>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-100 rounded-lg p-5">
                <div className="text-gray-600 text-sm mb-2">Total created</div>
                <div className="text-3xl font-bold text-gray-900">107</div>
              </div>
              <div className="bg-gray-100 rounded-lg p-5">
                <div className="text-gray-600 text-sm mb-2">Total active</div>
                <div className="text-3xl font-bold text-gray-900">70</div>
              </div>
              <div className="bg-gray-100 rounded-lg p-5">
                <div className="text-gray-600 text-sm mb-2">Total Sold with Payment Protection</div>
                <div className="text-3xl font-bold text-gray-900">27</div>
              </div>
              <div className="bg-gray-100 rounded-lg p-5">
                <div className="text-gray-600 text-sm mb-2">Total Sold w/o Payment Protection</div>
                <div className="text-3xl font-bold text-gray-900">10</div>
              </div>
            </div>

            {/* Search and Action Bar */}
            <div className="bg-white rounded-lg p-4 mb-4 flex flex-wrap items-center gap-3 lg:gap-4">
              <div className="relative flex-1 min-w-[200px] max-w-full md:max-w-md">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search assets"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="text-gray-600 hover:text-gray-900 text-sm whitespace-nowrap">Reset</button>
              <button className="text-gray-600 hover:text-gray-900 flex items-center gap-1 text-sm whitespace-nowrap">
                <span>Sort</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </button>
              <button
                onClick={() => setAdvancedFilterOpen(!advancedFilterOpen)}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm whitespace-nowrap ${
                  advancedFilterOpen
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Advanced filter
              </button>
              <button className="text-gray-600 hover:text-gray-900 flex items-center gap-1 text-sm whitespace-nowrap">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                Select Columns
              </button>
              <button className="text-gray-600 hover:text-gray-900 flex items-center gap-1 text-sm whitespace-nowrap">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Date
              </button>
            </div>

            {/* Advanced Filter Section */}
            {advancedFilterOpen && (
              <div className="bg-gray-100 rounded-lg p-4 mb-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Item Title</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white">
                      <option>Any</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white">
                      <option>Any</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ad Selling Mode</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white">
                      <option>Any</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white">
                      <option>Any</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="From: Minimum Amount"
                        className="px-3 py-2 border border-gray-300 rounded-lg bg-white"
                      />
                      <input
                        type="text"
                        placeholder="To: Maximum Amount"
                        className="px-3 py-2 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Creation Date Range</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="From dd/mm/yyyy"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white pr-10"
                        />
                        <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="To dd/mm/yyyy"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white pr-10"
                        />
                        <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400">Reset</button>
                  <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">Apply filter</button>
                </div>
              </div>
            )}

            {/* Table */}
            <div className="bg-white rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        <input type="checkbox" className="rounded border-gray-300" />
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Ad ID</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Seller Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Asking Price</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Item Location</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Selling Mode</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Ad Title</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Creation Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {tableData.map((row) => (
                      <tr key={row.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <input type="checkbox" className="rounded border-gray-300" />
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.id}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.seller}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.price}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.location}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.mode}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.title}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.date}</td>
                        <td className="px-4 py-3 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                            <span className="text-gray-900">{row.status}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 flex items-center gap-1">
                            <span className="text-sm">MORE</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-700">Items per page</span>
                  <select className="px-2 py-1 border border-gray-300 rounded bg-white text-sm">
                    <option>10</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-700">1 - 10 of 50</span>
                  <div className="flex items-center gap-1">
                    <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100">First</button>
                    <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                    <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100">Last</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FirstPage

import { useState } from 'react'

function SecondPage({ onNavigate }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
        {/* Logo */}
        <div className="bg-white px-4 py-3">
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

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#1D326E] cursor-pointer flex items-center justify-between">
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

            <div className="px-3 py-2 rounded-lg text-white hover:bg-[#1D326E] cursor-pointer">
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
                  className="px-3 py-1.5 rounded-lg bg-[#2E4CA5] flex items-center justify-between cursor-pointer"
                >
                  <span className="text-sm font-medium">Delivery Jobs</span>
                  <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">5</span>
                </div>
                <div className="px-3 py-1.5 rounded-lg flex items-center justify-between hover:bg-[#233D8C]">
                  <span className="text-sm">Delivery Offers</span>
                </div>
                <div 
                  onClick={() => onNavigate && onNavigate('first')}
                  className="px-3 py-1.5 rounded-lg flex items-center justify-between hover:bg-[#233D8C] cursor-pointer"
                >
                  <span className="text-sm">Marketplace</span>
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
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mb-4 lg:hidden flex justify-start">
            <button
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 text-gray-700"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Sell Ad Bar */}
          <div className="bg-white rounded-lg p-4 mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-gray-900">Sell Ad: AD-1258</span>
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              <span className="text-sm font-medium text-gray-700">Active</span>
            </div>
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* Top Section - Three Equal Panels Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" style={{ minHeight: '500px' }}>
            {/* Left Panel - Image Div */}
            <div className="bg-white rounded-lg shadow-sm flex flex-col" style={{ minHeight: '500px' }}>
              {/* Views Header - Top Left */}
              <div className="p-4">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  <span className="text-sm font-medium text-gray-700">25 Views</span>
                </div>
              </div>
              
              {/* Main Image - Using the image directly as it contains everything */}
              <div className="px-4 pb-4 flex flex-col flex-1">
                {/* Large Box Image - Just use the image as-is */}
                <div className="flex justify-center mb-4">
                  <img 
                    src="/image.png" 
                    alt="Package Box" 
                    className="max-w-full h-auto object-contain"
                    style={{ maxHeight: '280px' }}
                  />
                </div>
                
                {/* Empty space at bottom */}
                <div className="flex-1"></div>
              </div>
            </div>

            {/* Middle Panel - Pick up & Delivery Details */}
            <div className="bg-white rounded-lg shadow-sm flex flex-col relative" style={{ minHeight: '500px' }}>
              {/* Content at top */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Pick up & Delivery Details</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Created at:</span>
                    <span className="text-sm font-medium text-gray-900 text-right">25th Aug 2025</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Ad Expiry date:</span>
                    <span className="text-sm font-medium text-gray-900 text-right">25th Aug 2027</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Pickup Type:</span>
                    <span className="text-sm font-medium text-gray-900 text-right">From Sender's location</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Delivery Type:</span>
                    <span className="text-sm font-medium text-gray-900 text-right">PP, Direct Contact</span>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <input type="radio" checked readOnly className="text-blue-600" />
                    <span className="text-sm font-medium text-gray-900">Pick up Details:</span>
                  </div>
                  <div className="ml-6 space-y-2">
                    <div className="flex justify-between items-start gap-4">
                          <span className="text-sm text-gray-600">Name:</span>
                      <span className="text-sm font-medium text-gray-900 text-right">Adebayo Ojoba</span>
                        </div>
                    <div className="flex justify-between items-start gap-4">
                          <span className="text-sm text-gray-600">Address:</span>
                      <span className="text-sm font-medium text-gray-900 text-right">24 AKonwonjo Road, Egbeda, Alimoso</span>
                        </div>
                    <div className="flex justify-between items-start gap-4">
                          <span className="text-sm text-gray-600">Phone Number:</span>
                      <span className="text-sm font-medium text-gray-900 text-right">+2348037456908</span>
                    </div>
                  </div>
                </div>
                {/* Edit Icon - positioned after the text content */}
                <div className="flex justify-end mt-4">
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Empty space at bottom */}
              <div className="flex-1"></div>
            </div>

            {/* Right Panel - Package Details */}
            <div className="bg-white rounded-lg shadow-sm flex flex-col relative" style={{ minHeight: '500px' }}>
              {/* Content at top */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Package Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Title:</span>
                    <span className="text-sm font-medium text-gray-900 text-right">New Samsung Galaxy S10</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Category:</span>
                    <span className="text-sm font-medium text-gray-900 text-right">Electronics</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Product category:</span>
                    <span className="text-sm font-medium text-gray-900 text-right">Multi Category (Petroleum/ Liquids/Chemicals/ Agricultural Produce)</span>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Package Weight:</span>
                      <span className="text-sm font-medium text-gray-900 text-right">5kg</span>
                  </div>
                    <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Monetary Worth of Package:</span>
                      <span className="text-sm font-medium text-gray-900 text-right">60,000</span>
                  </div>
                    <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Pickup preference:</span>
                      <span className="text-sm font-medium text-gray-900 text-right">No Vehicle</span>
                  </div>
                    <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Delivery Fee Invoice Recipient:</span>
                      <span className="text-sm font-medium text-gray-900 text-right">Sender</span>
                    </div>
                  </div>
                </div>
                {/* Edit Icon - positioned after the text content */}
                <div className="flex justify-end mt-4">
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Empty space at bottom */}
              <div className="flex-1"></div>
            </div>
          </div>

          {/* Spacer and Divider between Top and Bottom Sections */}
          <div className="my-6">
            <div className="border-t border-gray-100"></div>
          </div>

          {/* Bottom Section - Three Equal Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-2">
            {/* Left Card - Seller */}
            <div className="bg-white rounded-lg p-4 shadow-sm flex flex-col" style={{ minHeight: '280px' }}>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Seller</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-gray-300">
                  <img src="/img1.jpg" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Bright Azu - Sender</div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                    <span className="text-sm text-gray-600 ml-1">4.6</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-1.5 mb-3 justify-start flex-wrap">
                {/* Phone - with checkmark */}
                <div className="relative w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#10b981] rounded-full border-2 border-white flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                {/* Chat/Message - with checkmark */}
                <div className="relative w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#10b981] rounded-full border-2 border-white flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                {/* Calendar */}
                <div className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                {/* House - with checkmark */}
                <div className="relative w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#10b981] rounded-full border-2 border-white flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                {/* Document */}
                <div className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <div className="mt-2">
                <div className="text-sm text-gray-600">Dispatch Details</div>
              </div>
            </div>

            {/* Middle Card - Buyer */}
            <div className="bg-white rounded-lg p-4 shadow-sm flex flex-col" style={{ minHeight: '280px' }}>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Buyer</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-gray-300">
                  <img src="/img1.jpg" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Bright Azu - Receiver</div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                    <span className="text-sm text-gray-600 ml-1">4.6</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-1.5 mb-3 justify-start flex-wrap">
                {/* Phone - with checkmark */}
                <div className="relative w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#10b981] rounded-full border-2 border-white flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                {/* Chat/Message - with checkmark */}
                <div className="relative w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#10b981] rounded-full border-2 border-white flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                {/* Calendar */}
                <div className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                {/* House - with checkmark */}
                <div className="relative w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#10b981] rounded-full border-2 border-white flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                {/* Document */}
                <div className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <div className="mt-2">
                <div className="text-sm text-gray-600 mb-2">Purchase Details</div>
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Purchase Date</span>
                    <span className="text-sm font-medium text-gray-900 text-right">25th Aug 2025</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Purchase mode</span>
                    <span className="text-sm font-medium text-gray-900 text-right">Purchase Protection</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-600">Linked Delivery Job</span>
                    <span className="text-sm font-medium text-gray-900 text-right">PP-5698</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card - Empty */}
            <div className="bg-white rounded-lg p-4 shadow-sm" style={{ minHeight: '280px' }}>
              {/* Empty div */}
            </div>
          </div>

          {/* Footer Section */}
          <div className="bg-white px-4 sm:px-6 py-5 flex items-center justify-between rounded-lg shadow-sm border border-gray-200">
            <span className="text-base font-medium text-gray-700">Views</span>
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SecondPage
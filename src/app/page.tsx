'use client';

import { useState } from 'react';
import { 
  Grid3X3, 
  Home, 
  Building2, 
  FileText, 
  RotateCcw, 
  ClipboardCheck, 
  Folder, 
  CreditCard, 
  Handshake, 
  TrendingUp, 
  Ticket,
  Menu,
  X,
  Copy,
  HelpCircle,
  Bell,
  ChevronDown,
  Plus,
  MapPin,
  DollarSign,
  Building,
  HandCoins,
  CircleDollarSign,
  Percent,
  RefreshCw,
  Mail,
  Banknote
} from 'lucide-react';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pendingTasksView, setPendingTasksView] = useState('process'); // 'process' or 'property'

  // Close sidebar when clicking outside on mobile
  const handleOverlayClick = () => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity duration-300"
          onClick={handleOverlayClick}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed left-0 z-40 min-h-screen
        transform transition-all duration-300 ease-in-out
        ${sidebarOpen 
          ? 'translate-x-0 w-64 bg-white border-r border-gray-200 rounded-tr-2xl rounded-br-2xl mt-2' 
          : '-translate-x-full lg:translate-x-0 w-20 lg:w-20 bg-blue-600 rounded-tr-2xl rounded-br-2xl mt-2'
        }
      `}>
        {/* Close button for mobile */}
        <div className="flex justify-end p-4 lg:hidden">
          <button 
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>
        
        <nav className={`${sidebarOpen ? 'p-4 space-y-2' : 'p-0'}`}>
          {/* Brand Logo / Home Icon - Top Item */}
          <div className="relative group">
            <div 
              className={`
                flex items-center px-3 h-20 border-b transition-all duration-300 cursor-pointer
                ${sidebarOpen 
                  ? 'justify-start border-gray-200' 
                  : 'justify-center border-blue-500 hover:bg-blue-500 text-white rounded-tr-2xl'
                }
              `}
              onClick={() => {
                // Navigate to dashboard when Home is clicked (only in closed state)
                if (!sidebarOpen) {
                  console.log('Home clicked - navigating to dashboard');
                  // Close sidebar on mobile when clicked
                  if (window.innerWidth < 1024) {
                    setSidebarOpen(false);
                  }
                }
              }}
            >
              {sidebarOpen ? (
                <div className="flex flex-col items-center justify-center text-center w-full h-full leading-none">
                  <div className="text-3xl font-black text-blue-600">Property</div>
                  <div className="text-2xl font-bold text-blue-600">Accountant</div>
                </div>
              ) : (
                <Home className="h-5 w-5" />
              )}
            </div>
            {/* Tooltip for collapsed state */}
            {!sidebarOpen && (
              <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                Home
              </div>
            )}
          </div>

          {/* Dashboard - Active */}
          <div className="relative group">
            <div className={`
              flex items-center cursor-pointer transition-all duration-200
              ${sidebarOpen 
                ? 'px-3 py-3 space-x-3 bg-blue-600 text-white rounded-lg' 
                : 'justify-center bg-white text-blue-600 hover:bg-blue-500 hover:text-white w-full h-16'
              }
            `}>
              <Grid3X3 className="h-5 w-5" />
              {sidebarOpen && <span className="font-medium">Dashboard</span>}
            </div>
            {/* Tooltip for collapsed state */}
            {!sidebarOpen && (
              <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                Dashboard
              </div>
            )}
          </div>

          {/* Other Menu Items */}
          {[
            { icon: Home, label: 'Property' },
            { icon: Building2, label: 'Bank' },
            { icon: FileText, label: 'Reports' },
            { icon: RotateCcw, label: 'Transactions' },
            { icon: ClipboardCheck, label: 'Audit Checks' },
            { icon: Folder, label: 'Documents' },
            { icon: CreditCard, label: 'Subscription' },
            { icon: Handshake, label: 'Trusted Advisors' },
            { icon: TrendingUp, label: 'Depreciation' },
            { icon: Ticket, label: 'Support Tickets' }
          ].map((item, index) => (
            <div key={index} className="relative group">
              <div 
                className={`
                  flex items-center cursor-pointer transition-all duration-200
                  ${sidebarOpen 
                    ? 'px-3 py-3 space-x-3 text-gray-600 hover:bg-gray-100 rounded-lg' 
                    : 'justify-center text-blue-100 hover:bg-blue-500 w-full h-16'
                  }
                `}
                onClick={() => {
                  // Close sidebar on mobile when menu item is clicked
                  if (window.innerWidth < 1024) {
                    setSidebarOpen(false);
                  }
                }}
              >
                <item.icon className="h-5 w-5" />
                {sidebarOpen && <span className="font-medium">{item.label}</span>}
              </div>
              {/* Tooltip for collapsed state */}
              {!sidebarOpen && (
                <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content Area (Header + Dashboard) */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-24'}`}>
        {/* Header */}
        <header className={`fixed top-2 right-2 bg-white border border-gray-200 px-4 lg:px-6 py-4 z-30 rounded-2xl transition-all duration-300 ${sidebarOpen ? 'lg:left-64' : 'lg:left-24'}`}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            {/* Left - Menu Button and Unique ID */}
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => {
                  console.log('Menu button clicked, current state:', sidebarOpen);
                  setSidebarOpen(!sidebarOpen);
                }}
                className="p-2 rounded-lg hover:bg-gray-100 transition-all duration-200 transform hover:scale-105"
              >
                <Menu className="h-6 w-6 text-gray-500 transition-transform duration-200" />
              </button>
              <div className="bg-gray-100 px-4 py-2 rounded-lg flex items-center space-x-2 flex-1 lg:flex-none">
                <span className="text-sm text-gray-700 truncate">Unique ID: 61432727888@email.thepa.au</span>
                <Copy className="h-4 w-4 text-gray-500 cursor-pointer flex-shrink-0" />
              </div>
            </div>

            {/* Right - User Actions */}
            <div className="flex items-center space-x-2 lg:space-x-4 order-2 lg:order-3">
              <HelpCircle className="h-6 w-6 text-gray-500 cursor-pointer hidden lg:block" />
              <Bell className="h-6 w-6 text-gray-500 cursor-pointer hidden lg:block" />
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">LC</span>
                </div>
                <div className="flex flex-col hidden lg:flex">
                  <span className="text-sm font-medium text-gray-900">Lee Chin</span>
                  <span className="text-xs text-gray-500">Property Investor</span>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-500 hidden lg:block" />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 w-full pt-28">
          {/* Welcome Message with Action Buttons */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Hey Lee Chin! Welcome to Dashboard</h2>
            <div className="flex items-center space-x-4">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Add Property</span>
              </button>
              <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Add Income / Expense</span>
              </button>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
            {/* Left Column - Financial Summary Cards */}
            <div className="grid grid-cols-2 gap-3">
              {/* Net Income (YTD) */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center">
                <div className="flex items-center space-x-2 w-full">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <HandCoins className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h3 className="text-xs font-medium text-gray-500 mb-1">Net Income (YTD)</h3>
                    <p className="text-lg font-bold text-red-600">-$3,748</p>
                  </div>
                </div>
              </div>

              {/* Net Income (Last FY) */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center">
                <div className="flex items-center space-x-2 w-full">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <HandCoins className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h3 className="text-xs font-medium text-gray-500 mb-1">Net Income (Last FY)</h3>
                    <p className="text-lg font-bold text-red-600">-$16,501</p>
                  </div>
                </div>
              </div>

              {/* Est. Market Value */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center">
                <div className="flex items-center space-x-2 w-full">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Building className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h3 className="text-xs font-medium text-gray-500 mb-1">Est. Market Value</h3>
                    <p className="text-lg font-bold text-gray-900">$455,000</p>
                  </div>
                </div>
              </div>

              {/* Net Equity */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center">
                <div className="flex items-center space-x-2 w-full">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CircleDollarSign className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h3 className="text-xs font-medium text-gray-500 mb-1">Net Equity</h3>
                    <p className="text-lg font-bold text-gray-900">$223,415</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Loan Details Group */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-full">
              <div className="grid grid-rows-2 grid-cols-3 gap-4 h-full">
                {/* Current Loan Balance */}
                <div className="bg-blue-600 p-4 rounded-lg text-white">
                  <h4 className="text-sm font-medium text-blue-100 mb-2">Current Loan Balance</h4>
                  <p className="text-xl font-bold">$231,585</p>
                </div>

                {/* Overall Interest */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Overall Interest</h4>
                  <p className="text-lg font-bold text-gray-900">5.99%</p>
                </div>

                {/* Fixed Interest */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Fixed Interest</h4>
                  <p className="text-lg font-bold text-gray-900">0.00%</p>
                </div>

                {/* Repayment */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Repayment</h4>
                  <p className="text-lg font-bold text-gray-900">$0</p>
                </div>

                {/* Variable Interest */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Variable Interest</h4>
                  <p className="text-lg font-bold text-gray-900">5.99%</p>
                </div>

                {/* Available Redraw */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Available Redraw</h4>
                  <p className="text-lg font-bold text-gray-900">$0</p>
                </div>
              </div>
            </div>
          </div>

          {/* Second Row - Pending Tasks and Recent Transactions */}
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8 mb-8">
            {/* Left Column - Pending Tasks */}
            <div className="flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between mb-3 h-12">
                <h3 className="text-xl font-bold text-gray-900">Pending Tasks</h3>
                <div className="flex space-x-4">
                  <button 
                    onClick={() => setPendingTasksView('process')}
                    className={`font-medium border-b-2 pb-1 text-sm ${
                      pendingTasksView === 'process' 
                        ? 'text-blue-600 border-blue-600' 
                        : 'text-gray-500 border-transparent'
                    }`}
                  >
                    Process View
                  </button>
                  <button 
                    onClick={() => setPendingTasksView('property')}
                    className={`font-medium border-b-2 pb-1 text-sm ${
                      pendingTasksView === 'property' 
                        ? 'text-blue-600 border-blue-600' 
                        : 'text-gray-500 border-transparent'
                    }`}
                  >
                    Property View
                  </button>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1">
                {pendingTasksView === 'process' ? (
                  <div className="space-y-4">
                    {/* Connect Bank Task */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Building2 className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900">Connect Bank</h4>
                            <p className="text-xs text-gray-500">Connect Loan Account for automatic updates of interest and other charges.</p>
                            <div className="flex items-center space-x-1 mt-2">
                              <MapPin className="h-3 w-3 text-gray-400" />
                              <span className="text-xs text-gray-500">63 Harmon Drive</span>
                            </div>
                          </div>
                        </div>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm">
                          Connect
                        </button>
                      </div>
                    </div>

                    {/* Rent Summary Task */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Home className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900">Rent Summary</h4>
                            <p className="text-xs text-gray-500">Advise your property manager to email monthly Rental Summary to Unique ID</p>
                            <div className="flex items-center space-x-1 mt-2">
                              <MapPin className="h-3 w-3 text-gray-400" />
                              <span className="text-xs text-gray-500">63 Harmon Drive</span>
                            </div>
                          </div>
                        </div>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm">
                          Email Now
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-900">63 Harmon Drive</h4>
                    </div>
                    <div className="space-y-4">
                      {/* Rent Summary Task */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <div className="flex flex-col items-center">
                              <Home className="h-6 w-6 text-blue-600" />
                              <span className="text-xs text-blue-600 font-medium">RENT</span>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900">Rent Summary</h4>
                            <p className="text-xs text-gray-500">Advise your property manager to email monthly Rental Summary to Unique ID</p>
                          </div>
                        </div>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm">
                          Email Now
                        </button>
                      </div>

                      {/* Bank Details Task */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Building2 className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900">Bank Details</h4>
                            <p className="text-xs text-gray-500">Connect Loan Account for automatic updates of interest and other charges.</p>
                          </div>
                        </div>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm">
                          Connect
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Recent Transactions */}
            <div className="flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between mb-3 h-12">
                <h3 className="text-xl font-bold text-gray-900">Recent Transaction</h3>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center space-x-1">
                  <Plus className="h-4 w-4" />
                  <span>Add More +</span>
                </button>
              </div>

              {/* Main Content */}
              <div className="flex-1">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
                {[
                  { amount: '$1,111.57', date: '30-09-2025' },
                  { amount: '$1,200.36', date: '31-08-2025' },
                  { amount: '$1,212.34', date: '31-07-2025' },
                  { amount: '$1,233.86', date: '30-06-2025' },
                  { amount: '$1,311.52', date: '31-05-2025' }
                ].map((transaction, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between p-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Building2 className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Interest on loans</p>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3 text-gray-400" />
                            <span className="text-xs text-gray-500">63 Harmon Drive</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-xs text-gray-500">{transaction.date}</span>
                        <span className="text-sm font-bold text-red-600">{transaction.amount}</span>
                      </div>
                    </div>
                    {index < 4 && <div className="border-b border-gray-100 mx-4"></div>}
                  </div>
                ))}
                  <div className="text-center py-4">
                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center space-x-1 mx-auto">
                      <Plus className="h-4 w-4" />
                      <span>View More</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Expenses Comparison Row */}
          <div className="mb-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Key Expenses Comparison</h3>
                <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                  View More
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-blue-50 border-b border-gray-200">
                      <th className="text-center py-3 px-4 text-sm font-bold text-gray-900" rowSpan={2}>Property Name</th>
                      <th className="text-center py-3 px-4 text-sm font-bold text-gray-900" colSpan={2}>Land Tax</th>
                      <th className="text-center py-3 px-4 text-sm font-bold text-gray-900" colSpan={2}>Council rates</th>
                      <th className="text-center py-3 px-4 text-sm font-bold text-gray-900" colSpan={2}>Water Rates</th>
                      <th className="text-center py-3 px-4 text-sm font-bold text-gray-900" colSpan={2}>Repair & Maintenance</th>
                      <th className="text-center py-3 px-4 text-sm font-bold text-gray-900" colSpan={2}>Insurance</th>
                    </tr>
                    <tr className="bg-blue-50 border-b border-gray-200">
                      <th className="text-center py-2 px-4 text-sm font-bold text-blue-600 bg-blue-100">FY 24-25</th>
                      <th className="text-center py-2 px-4 text-sm font-bold text-blue-600 bg-blue-100">FY 23-24</th>
                      <th className="text-center py-2 px-4 text-sm font-bold text-blue-600 bg-blue-100">FY 24-25</th>
                      <th className="text-center py-2 px-4 text-sm font-bold text-blue-600 bg-blue-100">FY 23-24</th>
                      <th className="text-center py-2 px-4 text-sm font-bold text-blue-600 bg-blue-100">FY 24-25</th>
                      <th className="text-center py-2 px-4 text-sm font-bold text-blue-600 bg-blue-100">FY 23-24</th>
                      <th className="text-center py-2 px-4 text-sm font-bold text-blue-600 bg-blue-100">FY 24-25</th>
                      <th className="text-center py-2 px-4 text-sm font-bold text-blue-600 bg-blue-100">FY 23-24</th>
                      <th className="text-center py-2 px-4 text-sm font-bold text-blue-600 bg-blue-100">FY 24-25</th>
                      <th className="text-center py-2 px-4 text-sm font-bold text-blue-600 bg-blue-100">FY 23-24</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-4 text-sm font-bold text-gray-900">63 Harmon Drive</td>
                      <td className="text-center py-3 px-4 text-sm text-red-600 underline">0</td>
                      <td className="text-center py-3 px-4 text-sm text-gray-700">0</td>
                      <td className="text-center py-3 px-4 text-sm text-red-600 underline">0</td>
                      <td className="text-center py-3 px-4 text-sm text-gray-700 underline">1,217</td>
                      <td className="text-center py-3 px-4 text-sm text-red-600 underline">0</td>
                      <td className="text-center py-3 px-4 text-sm text-gray-700 underline">220.85</td>
                      <td className="text-center py-3 px-4 text-sm text-red-600 underline">0</td>
                      <td className="text-center py-3 px-4 text-sm text-gray-700">0</td>
                      <td className="text-center py-3 px-4 text-sm text-red-600 underline">0</td>
                      <td className="text-center py-3 px-4 text-sm text-gray-700">0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
      </main>
      </div>
    </div>
  );
}
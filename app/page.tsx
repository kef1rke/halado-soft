'use client';

import React, { useState, useEffect } from 'react';

// --- MOCK INITIAL DATA STRUCTS ---
const MOCK_PLATFORMS = ['Hardverapró', 'Jófogás'];
const MOCK_CITIES = ['Budapest', 'Debrecen', 'Szeged', 'Miskolc', 'Pécs'];

// Mapped items to ensure logical data generation during the non-deterministic background loop
const MOCK_ITEMS_POOL = [
  { title: 'RTX 4070 Ti Super 16GB', category: 'Computers' },
  { title: 'iPhone 15 Pro Max 256GB', category: 'Electronics' },
  { title: 'PlayStation 5 Slim', category: 'Gaming' },
  { title: 'M2 MacBook Air 16GB', category: 'Computers' },
  { title: 'Mechanical Keyboard Hot-swap', category: 'Computers' },
  { title: 'Sony WH-1000XM5', category: 'Audio' },
  { title: 'Nintendo Switch OLED', category: 'Gaming' },
  { title: 'iPad Pro 11-inch M1', category: 'Electronics' }
];

const INITIAL_LISTINGS = [
  { id: 101, title: 'iPhone 14 Pro 128GB Space Gray', price: 260000, platform: 'Hardverapró', condition: 'used', city: 'Budapest', category: 'Electronics', url: 'https://hardverapro.hu/apros/iphone_14', time: 'Just now' },
  { id: 102, title: 'Brand New PlayStation 5 Slim', price: 165000, platform: 'Jófogás', condition: 'new', city: 'Debrecen', category: 'Gaming', url: 'https://jofogas.hu/apros/ps5_slim', time: '2 mins ago' },
  { id: 103, title: 'RTX 3080 Founders Edition', price: 180000, platform: 'Hardverapró', condition: 'used', city: 'Szeged', category: 'Computers', url: 'https://hardverapro.hu/apros/rtx_3080', time: '10 mins ago' },
  { id: 104, title: 'Sony XM4 Over-Ear Headphones', price: 75000, platform: 'Jófogás', condition: 'used', city: 'Budapest', category: 'Audio', url: 'https://jofogas.hu/apros/sony_xm4', time: '15 mins ago' },
];

const INITIAL_FILTERS = [
  { id: 1, keyword: 'iPhone', maxPrice: 300000, condition: 'any', city: 'Budapest', category: 'Electronics', isActive: true },
  { id: 2, keyword: '', maxPrice: 250000, condition: 'any', city: 'any', category: 'Gaming', isActive: true }
];

export default function MarketplaceDashboard() {
  // --- STATE ---
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'feed' | 'filters' | 'kpis'>('feed');

  // Unified Filter Form States (US5 Targets)
  const [newKeyword, setNewKeyword] = useState('');
  const [newMaxPrice, setNewMaxPrice] = useState('');
  const [newCondition, setNewCondition] = useState('any');
  const [newCity, setNewCity] = useState('any');
  const [newCategory, setNewCategory] = useState('any');

  // Platform Filter for layout separation
  const [selectedPlatformFilter, setSelectedPlatformFilter] = useState('all');

  // --- NON-DETERMINISTIC BACKGROUND SCRAPER SIMULATION ---
  useEffect(() => {
    const interval = setInterval(() => {
      const platform = MOCK_PLATFORMS[Math.floor(Math.random() * MOCK_PLATFORMS.length)];
      const city = MOCK_CITIES[Math.floor(Math.random() * MOCK_CITIES.length)];
      const itemTemplate = MOCK_ITEMS_POOL[Math.floor(Math.random() * MOCK_ITEMS_POOL.length)];
      const condition = Math.random() > 0.3 ? 'used' : 'new';
      const price = Math.floor(Math.random() * (350000 - 60000 + 1) + 60000);
      const id = Date.now();
      const url = `https://${platform.toLowerCase()}.hu/simulated_item_${id}`;

      const newListing = {
        id,
        title: itemTemplate.title,
        category: itemTemplate.category,
        price,
        platform,
        condition,
        city,
        url,
        time: 'Just now'
      };

      // Push into visual real-time stream
      setListings(prev => [newListing, ...prev.slice(0, 19)]);

      // Rules Processing Engine Simulator (Checking against all four user requirements)
      filters.forEach(filter => {
        if (!filter.isActive) return;

        const matchesKeyword = filter.keyword ? itemTemplate.title.toLowerCase().includes(filter.keyword.toLowerCase()) : true;
        const matchesPrice = filter.maxPrice ? price <= filter.maxPrice : true;
        const matchesCondition = filter.condition === 'any' ? true : condition === filter.condition;
        const matchesCity = filter.city === 'any' ? true : city.toLowerCase() === filter.city.toLowerCase();
        const matchesCategory = filter.category === 'any' ? true : itemTemplate.category.toLowerCase() === filter.category.toLowerCase();

        // If it ticks every metric box, trigger transaction relay feedback loop
        if (matchesKeyword && matchesPrice && matchesCondition && matchesCity && matchesCategory) {
          const alertMessage = `📧 [Instant Match] Notification dispatched for "${itemTemplate.title}" [${itemTemplate.category}] (${price.toLocaleString()} HUF) on ${platform}!`;
          setNotifications(prev => [alertMessage, ...prev.slice(0, 9)]);
        }
      });

    }, 5000); // Ticks every 5 seconds for visual layout tracking

    return () => clearInterval(interval);
  }, [filters]);

  // --- HANDLERS ---
  const handleAddFilter = (e: React.FormEvent) => {
    e.preventDefault();

    const newFilter = {
      id: Date.now(),
      keyword: newKeyword,
      maxPrice: newMaxPrice ? parseInt(newMaxPrice) : 9999999,
      condition: newCondition,
      city: newCity,
      category: newCategory,
      isActive: true
    };

    setFilters([...filters, newFilter]);

    // Reset Form Input Layout Matrix
    setNewKeyword('');
    setNewMaxPrice('');
    setNewCondition('any');
    setNewCity('any');
    setNewCategory('any');
  };

  const toggleFilterActive = (id: number) => {
    setFilters(filters.map(f => f.id === id ? { ...f, isActive: !f.isActive } : f));
  };

  const deleteFilter = (id: number) => {
    setFilters(filters.filter(f => f.id !== id));
  };

  const displayedListings = listings.filter(item => {
    if (selectedPlatformFilter === 'all') return true;
    return item.platform.toLowerCase() === selectedPlatformFilter.toLowerCase();
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Top Sticky Dashboard Navigation Layer */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-teal-500 rounded-lg flex items-center justify-center font-bold text-slate-900 animate-pulse">
              MM
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              Marketplace Monitor <span className="text-xs font-semibold text-slate-400 border border-slate-700 px-2 py-0.5 rounded ml-2">US5 Update</span>
            </h1>
          </div>
          <nav className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button
              onClick={() => setActiveTab('feed')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'feed' ? 'bg-teal-500 text-slate-900 shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Aggregated Feed
            </button>
            <button
              onClick={() => setActiveTab('filters')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'filters' ? 'bg-teal-500 text-slate-900 shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Filter Rules ({filters.length})
            </button>
            <button
              onClick={() => setActiveTab('kpis')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'kpis' ? 'bg-teal-500 text-slate-900 shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              System KPIs
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Work Area Column Layout */}
          <div className="lg:col-span-2 space-y-6">

            {/* TAB 1: AGGREGATED FEED VIEW */}
            {activeTab === 'feed' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-slate-800/40 p-4 rounded-xl border border-slate-800">
                  <div>
                    <h2 className="text-lg font-bold text-slate-200">Unified Live Feed</h2>
                    <p className="text-xs text-slate-400">Aggregating multiple structural listings into one telemetry feed.</p>
                  </div>
                  <div className="flex gap-2">
                    {['all', 'hardverapro', 'jofogas'].map(p => (
                      <button
                        key={p}
                        onClick={() => setSelectedPlatformFilter(p)}
                        className={`px-3 py-1 text-xs capitalize font-medium rounded-md border transition-all ${selectedPlatformFilter === p
                            ? 'bg-slate-700 border-teal-500 text-teal-400'
                            : 'bg-slate-900/50 border-slate-700 text-slate-400 hover:text-slate-200'
                          }`}
                      >
                        {p === 'all' ? 'All Platforms' : p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {displayedListings.map(item => (
                    <div key={item.id} className="bg-slate-800/60 p-5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between group">
                      <div>
                        <div className="flex justify-between items-start gap-2 mb-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${item.platform === 'Hardverapró' ? 'bg-blue-950/80 text-blue-400 border border-blue-800' : 'bg-orange-950/80 text-orange-400 border border-orange-800'
                            }`}>
                            {item.platform}
                          </span>
                          <span className="text-[11px] text-slate-500">{item.time}</span>
                        </div>
                        <h3 className="font-bold text-slate-100 group-hover:text-teal-400 transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        {/* Meta Tags (Including Category, Condition, Location) */}
                        <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-300">
                          <span className="bg-slate-900/90 text-teal-400 border border-slate-800 px-2 py-0.5 rounded">🗂️ {item.category}</span>
                          <span className="bg-slate-900/90 px-2 py-0.5 rounded">🔧 {item.condition}</span>
                          <span className="bg-slate-900/90 px-2 py-0.5 rounded">📍 {item.city}</span>
                        </div>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-between items-center">
                        <span className="text-lg font-extrabold text-emerald-400">
                          {item.price.toLocaleString()} <span className="text-xs font-normal text-slate-400">HUF</span>
                        </span>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs bg-slate-900 hover:bg-teal-500 hover:text-slate-900 border border-slate-700 font-medium px-3 py-1.5 rounded-md transition-all flex items-center gap-1"
                        >
                          View Original ↗
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: DETAILED FILTER CONFIGURATION */}
            {activeTab === 'filters' && (
              <div className="space-y-6">
                {/* Rule Constraint Creation Form */}
                <div className="bg-slate-800/40 p-6 rounded-xl border border-slate-800">
                  <h2 className="text-lg font-bold text-slate-200 mb-1">Create Intelligent Rule Matrix</h2>
                  <p className="text-xs text-slate-400 mb-4">Matches items across all four structural domains required for professional traders.</p>

                  <form onSubmit={handleAddFilter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* 1. Keyword Field */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Keyword Match</label>
                      <input
                        type="text"
                        value={newKeyword}
                        onChange={e => setNewKeyword(e.target.value)}
                        placeholder="Optional text filter..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                    {/* 2. Price Field */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Max Price (HUF)</label>
                      <input
                        type="number"
                        value={newMaxPrice}
                        onChange={e => setNewMaxPrice(e.target.value)}
                        placeholder="Max limit constraint..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                      />
                    </div>
                    {/* 3. Category Field (US5 Addition) */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Category Domain</label>
                      <select
                        value={newCategory}
                        onChange={e => setNewCategory(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                      >
                        <option value="any">Any Category</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Computers">Computers</option>
                        <option value="Gaming">Gaming</option>
                        <option value="Audio">Audio</option>
                      </select>
                    </div>
                    {/* 4. Condition Field */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Required Condition</label>
                      <select
                        value={newCondition}
                        onChange={e => setNewCondition(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                      >
                        <option value="any">Any Condition</option>
                        <option value="new">Brand New Only</option>
                        <option value="used">Used Only</option>
                      </select>
                    </div>
                    {/* 5. Geographic Location Field */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Geographic Region</label>
                      <select
                        value={newCity}
                        onChange={e => setNewCity(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                      >
                        <option value="any">All Locations</option>
                        <option value="Budapest">Budapest</option>
                        <option value="Debrecen">Debrecen</option>
                        <option value="Szeged">Szeged</option>
                        <option value="Miskolc">Miskolc</option>
                        <option value="Pécs">Pécs</option>
                      </select>
                    </div>

                    <div className="md:col-span-2 lg:col-span-1 flex items-end">
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-slate-900 font-bold h-[38px] rounded-lg shadow-lg transition-all text-xs uppercase tracking-wide"
                      >
                        Deploy Pipeline Rule
                      </button>
                    </div>
                  </form>
                </div>

                {/* Tracking Rules Grid Matrix */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Active Monitoring Pipelines</h3>
                  {filters.length === 0 ? (
                    <p className="text-sm text-slate-500 bg-slate-800/10 p-4 rounded text-center border border-dashed border-slate-800">No tracking patterns configured.</p>
                  ) : (
                    filters.map(f => (
                      <div key={f.id} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${f.isActive ? 'bg-slate-800/40 border-slate-800' : 'bg-slate-900/40 border-slate-800/50 opacity-60'}`}>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-slate-100 text-sm">{f.keyword || 'All Text Items'}</span>
                            <span className="text-xs bg-slate-900 text-teal-400 border border-slate-800 px-2 py-0.5 rounded font-mono font-bold">
                              ≤ {f.maxPrice.toLocaleString()} HUF
                            </span>
                            <span className="text-xs bg-slate-900 text-emerald-400 border border-slate-800 px-2 py-0.5 rounded capitalize">
                              📂 Category: {f.category}
                            </span>
                          </div>
                          <div className="mt-2 text-xs text-slate-400 space-x-3">
                            <span>📍 Region: <b className="capitalize text-slate-300">{f.city}</b></span>
                            <span>• Condition: <b className="capitalize text-slate-300">{f.condition}</b></span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => toggleFilterActive(f.id)}
                            className={`text-xs font-semibold px-3 py-1 rounded border transition-all ${f.isActive ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-slate-800 text-slate-400 border-slate-700'
                              }`}
                          >
                            {f.isActive ? 'Active' : 'Paused'}
                          </button>
                          <button
                            onClick={() => deleteFilter(f.id)}
                            className="text-xs bg-red-950/40 hover:bg-red-950 border border-red-900/60 text-red-400 px-2.5 py-1 rounded transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: SYSTEM KPIS */}
            {activeTab === 'kpis' && (
              <div className="bg-slate-800/40 p-6 rounded-xl border border-slate-800 space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-200">System KPI Analytics</h2>
                  <p className="text-xs text-slate-400">Aggregated tracking platform status updates.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
                    <span className="text-xs text-slate-400 block mb-1">Daily Active Users (DAU Target: 12)</span>
                    <span className="text-2xl font-black text-teal-400">14 DAU</span>
                    <div className="text-[10px] text-emerald-400 mt-1">▲ Target Achieved (+16%)</div>
                  </div>
                  <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
                    <span className="text-xs text-slate-400 block mb-1">Avg Platform Sync Cycle</span>
                    <span className="text-2xl font-black text-slate-200">4.82 mins</span>
                    <div className="text-[10px] text-slate-400 mt-1">Configured limit: 5.00m</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar Segment */}
          <div className="space-y-6">

            {/* Live Telemetry Email Simulation Log */}
            <div className="bg-slate-800/40 p-5 rounded-xl border border-slate-800 flex flex-col h-[340px]">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
                    Instant Dispatch Alerts Log
                  </h3>
                  <p className="text-[11px] text-slate-400">Simulating real-time automated transactional mailouts.</p>
                </div>
                <button
                  onClick={() => setNotifications([])}
                  className="text-[10px] text-slate-500 hover:text-slate-300 underline"
                >
                  Clear Logs
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 scrollbar-thin">
                {notifications.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-xs text-slate-500 p-4 border border-dashed border-slate-800 rounded-lg bg-slate-900/30">
                    <span>Waiting for background processes to map dynamic listings against your 4 filter domains...</span>
                  </div>
                ) : (
                  notifications.map((note, index) => (
                    <div key={index} className="text-xs p-2.5 rounded-lg bg-slate-900 border border-teal-900/50 text-slate-300 animate-fadeIn font-mono leading-relaxed shadow-sm">
                      {note}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Architectural Mapping Panel */}
            <div className="bg-slate-800/20 p-5 rounded-xl border border-slate-800 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">US5 Verification Checklist</h4>
              <ul className="text-xs space-y-2 text-slate-400 font-mono">
                <li className="flex items-center gap-2 text-emerald-400">
                  <span>✓</span> <span className="text-slate-300">Category Filter Domain</span>
                </li>
                <li className="flex items-center gap-2 text-emerald-400">
                  <span>✓</span> <span className="text-slate-300">Price Target Matrix</span>
                </li>
                <li className="flex items-center gap-2 text-emerald-400">
                  <span>✓</span> <span className="text-slate-300">Condition Constraints</span>
                </li>
                <li className="flex items-center gap-2 text-emerald-400">
                  <span>✓</span> <span className="text-slate-300">Location Mapping Scope</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { AlertTriangle, BarChart3, BookOpen, Check, CheckCircle2, CreditCard, Eye, Flame, Grid2X2, LayoutGrid, Layers, Package, Plus, Receipt, RefreshCw, Search, Settings, ShoppingCart, Sparkles, Truck, Users, Wallet } from 'lucide-react'

export function BoltmanDemo() {
  const [tab, setTab] = useState<'dashboard' | 'pos' | 'daily' | 'products' | 'stores' | 'reports'>('dashboard')
  const [store, setStore] = useState<'Sarkar stores' | 'North Hardware Hub'>('Sarkar stores')
  const [query, setQuery] = useState('')
  const [stockFilter, setStockFilter] = useState<'all' | 'in' | 'low'>('all')
  const [cart, setCart] = useState<Record<string, number>>({ 'BM-101': 2, 'BM-103': 4 })
  const [salesTotal, setSalesTotal] = useState(284650)
  const [txCount, setTxCount] = useState(48)
  const [saleMsg, setSaleMsg] = useState('')

  const [products, setProducts] = useState([
    { id: 'BM-101', name: 'Bosch GSB 500W Impact Drill', brand: 'Bosch · Power Tools', unit: 'Piece', purchase: 2750, selling: 3450, stock: 42 },
    { id: 'BM-102', name: 'Asian Paints Apex Ultima 20L', brand: 'Asian Paints · Paints', unit: 'Bucket', purchase: 4600, selling: 5490, stock: 8 },
    { id: 'BM-103', name: 'Finolex PVC Conduit 25mm', brand: 'Finolex · Plumbing', unit: 'Box/20', purchase: 980, selling: 1280, stock: 120 },
    { id: 'BM-104', name: 'Hilti Anchor Fastener M10', brand: 'Hilti · Fasteners', unit: 'Box/50', purchase: 640, selling: 890, stock: 85 },
    { id: 'BM-105', name: 'Makita 4" Angle Grinder', brand: 'Makita · Power Tools', unit: 'Piece', purchase: 3300, selling: 4100, stock: 6 },
  ])

  const filteredProducts = products.filter(p => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) || p.id.toLowerCase().includes(query.toLowerCase()) || p.brand.toLowerCase().includes(query.toLowerCase())
    if (!matchesQuery) return false
    if (stockFilter === 'low') return p.stock <= 10
    if (stockFilter === 'in') return p.stock > 10
    return true
  })

  const posSubtotal = products.reduce((sum, p) => sum + (cart[p.id] || 0) * p.selling, 0)
  const posGst = Math.round(posSubtotal * 0.18)
  const posGrand = posSubtotal + posGst
  const totalUnits = products.reduce((s, p) => s + p.stock, 0)
  const stockValuation = products.reduce((s, p) => s + p.stock * p.purchase, 0)
  const inStockPct = Math.round((products.filter(p => p.stock > 10).length / products.length) * 100)

  function completeSale() {
    if (posSubtotal === 0) return
    setProducts(prev => prev.map(p => ({ ...p, stock: Math.max(0, p.stock - (cart[p.id] || 0)) })))
    setSalesTotal(s => s + posGrand)
    setTxCount(c => c + 1)
    setSaleMsg(`POS Sale recorded (₹${posGrand.toLocaleString('en-IN')}) — inventory & P&L updated live.`)
    setCart({})
  }

  return (
    <div className="clone-shell bg-[#f8f9fb] text-[#111827]">
      <aside className="w-full md:w-52 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-3">
        <div>
          <div className="pb-3 mb-3 border-b border-slate-100">
            <div className="flex items-center">
              <img src="/boltman-logo.png" alt="Bolt Man" className="h-6 w-auto object-contain -mr-0.5" />
              <strong className="text-base font-extrabold tracking-tight text-[#111827]">olt <span className="text-[#eab308]">Man</span></strong>
            </div>
            <span className="block text-[9px] tracking-widest text-slate-400 font-semibold mt-0.5">MANAGE • SELL • GROW</span>
          </div>

          <span className="block text-[10px] font-bold tracking-wider text-slate-400 px-2 mb-1.5">MAIN MENU</span>
          <nav className="grid gap-1" aria-label="Bolt Man navigation">
            {[
              ['dashboard', 'Dashboard', BarChart3],
              ['pos', 'Sales Management', Receipt],
              ['daily', 'Daily Sales & Excel', Layers],
              ['products', 'Products', Package],
              ['stores', 'Store Management', Truck],
              ['reports', 'Reports & Analytics', Sparkles],
            ].map(([id, label, Icon]) => {
              const NavIcon = Icon as typeof BarChart3
              const active = tab === id
              return (
                <button
                  key={id as string}
                  type="button"
                  onClick={() => setTab(id as typeof tab)}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition-colors ${active ? 'bg-[#f4c430] text-[#111827]' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <NavIcon size={14} />
                  <span>{label as string}</span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="grid gap-2.5">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-2.5">
            <strong className="block text-[11px] font-bold text-slate-900">Grow Your Business</strong>
            <p className="text-[10px] text-slate-600 mt-0.5 leading-snug">Track sales, manage stock and maximize profit.</p>
            <button type="button" onClick={() => setTab('reports')} className="mt-2 w-full rounded-md bg-[#f4c430] py-1.5 text-[11px] font-bold text-[#111827]">
              Financial Analytics &gt;
            </button>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            <span className="grid place-items-center w-7 h-7 rounded-full bg-[#111827] text-white text-[10px] font-bold">Ts</span>
            <div className="leading-tight">
              <strong className="block text-[11px] text-slate-900">Tapati sarkar</strong>
              <span className="text-[10px] text-slate-400">Owner</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="clone-main bg-[#f8f9fb]">
        <div className="clone-topbar bg-white border-b border-slate-200">
          <label className="demo-search bg-slate-50">
            <Search size={13} className="text-slate-400" />
            <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, SKU, sales..." aria-label="Search Bolt Man" />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <select className="demo-select" aria-label="Select store" value={store} onChange={e => setStore(e.target.value as typeof store)}>
              <option>Sarkar stores</option>
              <option>North Hardware Hub</option>
            </select>
            <button type="button" onClick={() => setTab('pos')} className="rounded-lg bg-[#f4c430] px-3 py-1.5 text-xs font-bold text-[#111827] hover:bg-[#eab308]">
              + New Sale (POS)
            </button>
          </div>
        </div>

        {tab === 'dashboard' && (
          <div className="clone-body">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-base font-extrabold text-slate-900">👋 Good Morning, Tapati sarkar!</h4>
                <p className="text-xs text-slate-500">Real-time operations overview for {store}.</p>
              </div>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setTab('pos')} className="rounded-lg bg-[#f4c430] px-3 py-1.5 text-xs font-bold text-[#111827]">Create New Sale</button>
                <button type="button" onClick={() => setTab('products')} className="demo-pill">+ Add Product</button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <span className="text-[10px] font-bold text-slate-400">TOTAL SALES</span>
                <div className="mt-1 flex items-baseline justify-between gap-1">
                  <strong className="font-mono text-base font-extrabold text-slate-900">₹{salesTotal.toLocaleString('en-IN')}</strong>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">{txCount} Tx</span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <span className="text-[10px] font-bold text-slate-400">NET PROFIT / MARGIN</span>
                <div className="mt-1 flex items-baseline justify-between gap-1">
                  <strong className="font-mono text-base font-extrabold text-[#16a34a]">₹{Math.round(salesTotal * 0.22).toLocaleString('en-IN')}</strong>
                  <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">22%</span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <span className="text-[10px] font-bold text-slate-400">STOCK VALUATION</span>
                <div className="mt-1 flex items-baseline justify-between gap-1">
                  <strong className="font-mono text-base font-extrabold text-slate-900">₹{stockValuation.toLocaleString('en-IN')}</strong>
                  <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">{totalUnits} Units</span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <span className="text-[10px] font-bold text-slate-400">TOTAL EXPENSE</span>
                <div className="mt-1 flex items-baseline justify-between gap-1">
                  <strong className="font-mono text-base font-extrabold text-slate-900">₹18,280</strong>
                  <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">6 Vouchers</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-3">
                <div className="flex items-center justify-between mb-2">
                  <strong className="text-xs font-bold text-slate-900">★ Live Hardware &amp; Paint Products</strong>
                  <button type="button" onClick={() => setTab('products')} className="text-[11px] font-semibold text-[#0052ff]">Manage Catalog ({products.length}) &gt;</button>
                </div>
                <table className="demo-table">
                  <thead><tr><th>Product</th><th>Stock</th><th>Selling</th></tr></thead>
                  <tbody>
                    {filteredProducts.slice(0, 4).map(p => (
                      <tr key={p.id}>
                        <td className="text-xs font-medium">{p.name}</td>
                        <td><span className={`table-status ${p.stock <= 10 ? 'bg-amber-100 text-amber-800' : ''}`}>{p.stock} {p.unit}</span></td>
                        <td className="font-mono text-xs font-semibold">₹{p.selling.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-3 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold text-slate-800 mb-2">Inventory Status</span>
                <div className="grid place-items-center w-24 h-24 rounded-full border-8 border-emerald-500/20 border-t-emerald-500 border-r-emerald-500">
                  <div>
                    <strong className="block font-mono text-lg font-extrabold text-slate-900">{inStockPct}%</strong>
                    <span className="text-[9px] font-bold text-slate-400">IN STOCK</span>
                  </div>
                </div>
                <span className="mt-2 text-[11px] text-slate-500">{products.length} Active SKUs</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'pos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3.5">
            <div className="lg:col-span-7 clone-table-wrap bg-white">
              <table className="demo-table">
                <thead><tr><th>Product</th><th>Stock</th><th>Rate</th><th>Qty</th></tr></thead>
                <tbody>
                  {filteredProducts.map(p => {
                    const q = cart[p.id] || 0
                    return (
                      <tr key={p.id}>
                        <td><div className="text-xs font-semibold">{p.name}</div><div className="text-[10px] text-slate-400">{p.brand}</div></td>
                        <td className="font-mono text-xs">{p.stock - q}</td>
                        <td className="font-mono text-xs">₹{p.selling.toLocaleString('en-IN')}</td>
                        <td>
                          <div className="demo-stepper">
                            <button type="button" onClick={() => setCart(c => ({ ...c, [p.id]: Math.max(0, (c[p.id] || 0) - 1) }))}>−</button>
                            <span>{q}</span>
                            <button type="button" onClick={() => setCart(c => ({ ...c, [p.id]: Math.min(p.stock, (c[p.id] || 0) + 1) }))}>+</button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-3">
              <div className="grid gap-1.5 text-xs">
                <strong className="text-sm text-slate-900 border-b border-slate-100 pb-2">POS Checkout · {store}</strong>
                <div className="flex justify-between"><span>Taxable Subtotal</span><span className="font-mono">₹{posSubtotal.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between"><span>GST (18%)</span><span className="font-mono">₹{posGst.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-100">
                  <span>Grand Total</span><span className="font-mono">₹{posGrand.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div className="grid gap-2">
                <button type="button" onClick={completeSale} disabled={posSubtotal === 0} className="w-full rounded-lg bg-[#f4c430] py-2.5 text-xs font-extrabold text-[#111827] disabled:opacity-50">
                  Complete Sale &amp; Print GST Bill
                </button>
                {saleMsg && <p className="form-status form-status-success m-0 py-1.5 text-xs">{saleMsg}</p>}
              </div>
            </div>
          </div>
        )}

        {tab === 'daily' && (
          <div className="clone-body">
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="rounded bg-[#111827] px-2 py-0.5 text-[10px] font-bold text-white">December 2026</span>
                <strong className="block text-sm text-slate-900 mt-1">Calendar Sales, Monthly Rollups &amp; Year-End Engine</strong>
              </div>
              <button type="button" onClick={() => setTab('pos')} className="rounded-lg bg-[#f4c430] px-3 py-1.5 text-xs font-bold text-[#111827]">+ Active Daily Register</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                ['DECEMBER GROSS SALES', `₹${salesTotal.toLocaleString('en-IN')}`],
                ['NET SALES REVENUE', `₹${Math.round(salesTotal * 0.94).toLocaleString('en-IN')}`],
                ['GROSS PROFIT (COGS)', `₹${Math.round(salesTotal * 0.22).toLocaleString('en-IN')}`],
                ['ESTIMATED NET PROFIT', `₹${Math.round(salesTotal * 0.18).toLocaleString('en-IN')}`],
              ].map(([lbl, val]) => (
                <div key={lbl} className="rounded-xl border border-slate-200 bg-white p-3">
                  <span className="block text-[10px] font-bold text-slate-400">{lbl}</span>
                  <strong className="font-mono text-base font-extrabold text-slate-900">{val}</strong>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'products' && (
          <div className="clone-body">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="demo-pills">
                {[['all', 'All Items'], ['in', 'In Stock'], ['low', 'Low Stock']].map(([k, l]) => (
                  <button key={k} type="button" className="demo-pill" aria-pressed={stockFilter === k} onClick={() => setStockFilter(k as typeof stockFilter)}>{l}</button>
                ))}
              </div>
              <span className="text-xs text-slate-500">Showing {filteredProducts.length} products</span>
            </div>
            <div className="clone-table-wrap bg-white">
              <table className="demo-table">
                <thead><tr><th>Product &amp; SKU</th><th>Brand / Category</th><th>Purchase</th><th>Selling</th><th>Stock</th></tr></thead>
                <tbody>
                  {filteredProducts.map(p => (
                    <tr key={p.id}>
                      <td><div className="text-xs font-semibold">{p.name}</div><div className="font-mono text-[10px] text-slate-400">{p.id}</div></td>
                      <td className="text-xs text-slate-600">{p.brand}</td>
                      <td className="font-mono text-xs">₹{p.purchase}</td>
                      <td className="font-mono text-xs font-semibold">₹{p.selling}</td>
                      <td><span className={`table-status ${p.stock <= 10 ? 'bg-amber-100 text-amber-800' : ''}`}>{p.stock} {p.unit}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'stores' && (
          <div className="clone-body">
            <div className="rounded-xl border border-slate-200 bg-white p-4 max-w-sm grid gap-2.5">
              <div className="flex items-center justify-between">
                <div><strong className="text-sm text-slate-900">Sarkar stores</strong><span className="block font-mono text-[11px] text-slate-400">BM-SAR-60</span></div>
                <span className="table-status">active</span>
              </div>
              <div className="text-xs text-slate-500">Maskalaibari Jalpaiguri · +91 9832560193 · Manager: Tapati sarkar</div>
              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 rounded-lg p-2.5">
                <div><span className="text-slate-400 block text-[10px]">TOTAL SALES</span><strong>₹{salesTotal.toLocaleString('en-IN')}</strong></div>
                <div><span className="text-slate-400 block text-[10px]">AVAILABLE STOCK</span><strong>{totalUnits} Units</strong></div>
              </div>
              <button type="button" onClick={() => setTab('dashboard')} className="w-full rounded-lg bg-[#f4c430] py-2 text-xs font-bold text-[#111827]">View Branch Dashboard</button>
            </div>
          </div>
        )}

        {tab === 'reports' && (
          <div className="clone-body">
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-slate-400">CURRENT REPORTING STORE</span>
                <strong className="block text-sm text-slate-900">{store} <span className="ml-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-800">Powered by BoltMan</span></strong>
              </div>
              <span className="font-mono text-xs text-slate-600">GST Collected: ₹{Math.round(salesTotal * 0.18).toLocaleString('en-IN')}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                ['NET SALES REVENUE', `₹${salesTotal.toLocaleString('en-IN')}`],
                ['GROSS PROFIT', `₹${Math.round(salesTotal * 0.22).toLocaleString('en-IN')}`],
                ['OPERATING EXPENSES', '₹18,280'],
                ['NET OPERATING PROFIT', `₹${Math.round(salesTotal * 0.22 - 18280).toLocaleString('en-IN')}`],
              ].map(([lbl, val]) => (
                <div key={lbl} className="rounded-xl border border-slate-200 bg-white p-3">
                  <span className="block text-[10px] font-bold text-slate-400">{lbl}</span>
                  <strong className="font-mono text-base font-extrabold text-slate-900">{val}</strong>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="flex items-center justify-between mb-2">
                  <strong className="text-xs font-bold text-slate-900">Revenue vs. COGS (Last 6 Months)</strong>
                  <span className="font-mono text-[10px] text-emerald-700">+18.4% MoM</span>
                </div>
                <svg viewBox="0 0 320 110" className="w-full h-28 overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="bm-rev" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#eab308" stopOpacity=".35" />
                      <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[25, 55, 85].map(y => <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />)}
                  <motion.polygon points="0,100 0,74 64,62 128,68 192,42 256,34 320,18 320,100" fill="url(#bm-rev)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .6, delay: .15 }} />
                  <motion.polyline points="0,74 64,62 128,68 192,42 256,34 320,18" fill="none" stroke="#eab308" strokeWidth="2.5" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .8, ease: [.16, 1, .3, 1] }} />
                  <motion.polyline points="0,88 64,82 128,84 192,70 256,64 320,56" fill="none" stroke="#0f172a" strokeWidth="1.8" strokeDasharray="4 3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .8, delay: .15 }} />
                  {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
                    <text key={m} x={i * 62 + 4} y="108" fontSize="9" fill="#64748b">{m}</text>
                  ))}
                </svg>
              </div>
              <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-3.5 grid gap-2 content-start">
                <strong className="text-xs font-bold text-slate-900">Category Margin Share</strong>
                {[
                  ['Power Tools', '44%', '#f4c430'],
                  ['Paints & Coatings', '28%', '#111827'],
                  ['Plumbing & PVC', '18%', '#2563eb'],
                  ['Fasteners & Misc', '10%', '#10b981'],
                ].map(([cat, pct, color], i) => (
                  <div key={cat} className="grid gap-1 text-[11px]">
                    <div className="flex justify-between"><span className="text-slate-600">{cat}</span><strong className="font-mono">{pct}</strong></div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden"><motion.div className="h-full rounded-full" style={{ backgroundColor: color }} initial={{ width: 0 }} animate={{ width: pct }} transition={{ duration: .65, delay: i * .08 }} /></div>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-12 rounded-xl border border-slate-200 bg-white p-3.5">
                <strong className="block text-xs font-bold text-slate-900 mb-2">Branch Sales Comparison (₹ Lakhs)</strong>
                <div className="grid grid-cols-3 gap-4 items-end h-20 pt-2">
                  {[['Sarkar stores', 86, '#f4c430'], ['North Hub', 64, '#111827'], ['East Depot', 48, '#2563eb']].map(([name, h, col], i) => (
                    <div key={name as string} className="flex flex-col items-center gap-1 h-full justify-end">
                      <div className="w-full max-w-[64px] h-full flex items-end">
                        <motion.div className="w-full rounded-t" style={{ backgroundColor: col as string }} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ duration: .6, delay: i * .1 }} />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-600">{name as string}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function RestaurantAIDemo() {
  const [cam, setCam] = useState(0)
  const [quadView, setQuadView] = useState(false)
  const [optimized, setOptimized] = useState(true)
  const [seconds, setSeconds] = useState(14)

  useEffect(() => {
    const t = window.setInterval(() => setSeconds(s => (s + 1) % 60), 1000)
    return () => window.clearInterval(t)
  }, [])

  const feeds = [
    {
      id: 'CAM-01',
      title: 'Dining Floor · Zone A',
      boxes: [
        { label: 'T02 · 4 Pax', sub: 'Main · 18m', x: '8%', y: '18%', w: '34%', h: '34%', ok: true },
        { label: 'T05 · Clearing', sub: optimized ? 'Runner sent' : 'Idle 7m', x: '52%', y: '18%', w: '36%', h: '34%', ok: optimized },
        { label: 'T08 · 2 Pax', sub: 'Bill check', x: '24%', y: '60%', w: '36%', h: '28%', ok: true },
      ],
    },
    {
      id: 'CAM-02',
      title: 'Kitchen Pass & Grill',
      boxes: [
        { label: 'Grill · 3 KOT', sub: optimized ? 'Balanced' : 'Backlog +5m', x: '10%', y: '22%', w: '38%', h: '48%', ok: optimized },
        { label: 'Expo · 2 Ready', sub: 'Pickup 35s', x: '56%', y: '26%', w: '34%', h: '42%', ok: true },
      ],
    },
    {
      id: 'CAM-03',
      title: 'Pickup & Takeaway',
      boxes: [
        { label: 'Queue · 3 Guests', sub: optimized ? 'Fast lane' : 'Congested', x: '18%', y: '22%', w: '58%', h: '52%', ok: optimized },
      ],
    },
  ]

  const kots = [
    { id: '#KOT-412', station: 'Grill', items: '2× Tandoori Platter', time: optimized ? '4m 10s' : '9m 45s', ok: optimized },
    { id: '#KOT-413', station: 'Wok', items: '3× Hakka Noodles', time: '3m 20s', ok: true },
    { id: '#KOT-414', station: 'Bar', items: '4× Craft Mocktails', time: '1m 50s', ok: true },
  ]

  const current = feeds[cam]

  return (
    <div className="clone-shell is-dark">
      <aside className="clone-sidebar is-dark">
        <div className="clone-brand">
          <Eye size={16} className="text-[#53d395]" />
          <span>VisionOps NVR</span>
        </div>
        <nav className="clone-nav" aria-label="CCTV Feeds">
          {feeds.map((f, i) => (
            <button key={f.id} type="button" className="clone-nav-btn" aria-pressed={!quadView && cam === i} onClick={() => { setQuadView(false); setCam(i) }}>
              <span className="font-mono text-xs text-[#88aaff]">{f.id}</span>
              <span>{f.title.split('·')[0].trim()}</span>
            </button>
          ))}
          <button type="button" className="clone-nav-btn" aria-pressed={quadView} onClick={() => setQuadView(v => !v)}>
            <Grid2X2 size={14} className="text-[#53d395]" />
            <span>Multi-Cam Grid</span>
          </button>
        </nav>
        <div className="clone-sidebar-metrics">
          <div><span>Table Turn</span><strong>{optimized ? '38m' : '56m'}</strong></div>
          <div><span>Kitchen SLA</span><strong>{optimized ? '97%' : '71%'}</strong></div>
          <div><span>Bottleneck</span><strong className="text-[#83e7ba]">{optimized ? '−41%' : '0%'}</strong></div>
        </div>
        <div className="clone-sidebar-foot">
          <span className="text-[#83e7ba]">● REC 00:14:{String(seconds).padStart(2, '0')}</span>
          <small>YOLOv8 + Queue Routing</small>
        </div>
      </aside>

      <div className="clone-main is-dark">
        <div className="clone-topbar is-dark">
          <span className="font-mono text-xs text-slate-300">{quadView ? 'MULTI-CAM OVERVIEW (3 STREAMS)' : `${current.id} · ${current.title}`}</span>
          <button type="button" className="demo-pill" aria-pressed={optimized} onClick={() => setOptimized(v => !v)}>
            <Sparkles size={13} /> {optimized ? 'AI Routing: ON' : 'AI Routing: OFF'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3.5">
          <div className="lg:col-span-8">
            {quadView ? (
              <div className="grid grid-cols-2 gap-2">
                {feeds.map((f, i) => (
                  <button key={f.id} type="button" className="vision-stage h-32 text-left" onClick={() => { setCam(i); setQuadView(false) }}>
                    <div className="vision-hud"><span>{f.id}</span><span className="demo-live-badge">LIVE</span></div>
                    {f.boxes.slice(0, 2).map(b => (
                      <div key={b.label} className={`vision-box ${b.ok ? 'is-ok' : 'is-warn'}`} style={{ left: b.x, top: b.y, width: b.w, height: b.h }}>
                        <span className="text-[10px]">{b.label}</span>
                      </div>
                    ))}
                  </button>
                ))}
              </div>
            ) : (
              <div className="vision-stage is-tall" aria-label={`Simulated ${current.title} feed`}>
                <div className="vision-hud">
                  <span>INFERENCE · 98.4% CONF · 14 FPS</span>
                  <span className="demo-live-badge">{optimized ? 'AI OPTIMIZED' : 'BASELINE'}</span>
                </div>
                {current.boxes.map(box => (
                  <div key={box.label} className={`vision-box ${box.ok ? 'is-ok' : 'is-warn'}`} style={{ left: box.x, top: box.y, width: box.w, height: box.h }}>
                    <span>{box.label}</span>
                    <small>{box.sub}</small>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 grid gap-2 content-start rounded-lg border border-[#263650] bg-[#0e192c] p-3">
            <span className="font-mono text-[11px] text-[#88aaff]">LIVE KOT QUEUE</span>
            {kots.map(k => (
              <div key={k.id} className="rounded border border-[#263650] bg-[#101b2e] p-2 text-xs">
                <div className="flex justify-between font-mono">
                  <span className="text-white">{k.id} · {k.station}</span>
                  <span className={k.ok ? 'text-[#83e7ba]' : 'text-amber-400'}>{k.time}</span>
                </div>
                <div className="text-slate-400 text-[11px] mt-0.5">{k.items}</div>
              </div>
            ))}
            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-300">
              {optimized ? <CheckCircle2 size={13} className="text-[#53d395]" /> : <AlertTriangle size={13} className="text-amber-400" />}
              <span>{optimized ? 'Station load auto-balanced' : 'Grill bottleneck detected'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

type GasFlowView = 'dashboard' | 'invoice' | 'customers' | 'orders' | 'purchases' | 'expenses' | 'suppliers' | 'inventory' | 'ledger' | 'reports' | 'settings'

export function GasFlowDemo() {
  const [view, setView] = useState<GasFlowView>('dashboard')
  const [customerIdx, setCustomerIdx] = useState(0)
  const [catFilter, setCatFilter] = useState<'All' | 'Cylinders' | 'Accessories' | 'Services'>('All')
  const [prodQuery, setProdQuery] = useState('')
  const [totalSales, setTotalSales] = useState(559340)
  const [totalCash, setTotalCash] = useState(533500)
  const [invoiceCount, setInvoiceCount] = useState(104)
  const [cart, setCart] = useState<Record<string, number>>({ 'CYL-17KG': 1 })
  const [pendingOrders, setPendingOrders] = useState([
    { id: 'ORD/2026/0001', customer: 'ZAIKA DUM BIRIYANI HOUSE (SHANTI PARA)', date: '2026-12-10', items: '1 × 17 KG LPG', total: 2926.35, status: 'Pending Booking' },
  ])
  const [filledStock, setFilledStock] = useState<Record<string, number>>({
    'CYL-12KG': 18,
    'CYL-17KG': 42,
    'CYL-19KGINDA-895': 14,
    'CYL-21KG': 16,
    'CYL-33KG': 6,
  })

  const customers = [
    { name: 'ZAIKA DUM BIRIYANI HOUSE (SHANTI PARA)', code: 'CUS-23C84BF0 · 0000000001', area: 'Shanti Para', due: 81410, cylDue: 0 },
    { name: 'LMB Sweets', code: 'CUS-2B703D2D · 0000000002', area: 'Main Market', due: 61280, cylDue: 0 },
  ]

  const catalog = [
    { id: 'CYL-12KG', type: 'CYLINDER', cat: 'Cylinders', name: '12 KG LPG', hsn: '271119', price: 1150, gst: 12 },
    { id: 'CYL-17KG', type: 'CYLINDER', cat: 'Cylinders', name: '17 KG LPG', hsn: '271119', price: 2787, gst: 5 },
    { id: 'CYL-19KGINDA-895', type: 'CYLINDER', cat: 'Cylinders', name: '19 Kg indane cylinder', hsn: '271119', price: 3000, gst: 18 },
    { id: 'CYL-21KG', type: 'CYLINDER', cat: 'Cylinders', name: '21 KG LPG', hsn: '271119', price: 4583, gst: 5 },
    { id: 'CYL-33KG', type: 'CYLINDER', cat: 'Cylinders', name: '33 KG LPG', hsn: '271119', price: 6593, gst: 5 },
    { id: 'ACC-COOKTOP', type: 'ACCESSORY', cat: 'Accessories', name: '4 KG Cooktop', hsn: '732111', price: 750, gst: 18 },
    { id: 'ACC-CVADAPTER', type: 'ACCESSORY', cat: 'Accessories', name: 'CV Adapter', hsn: '8481', price: 270, gst: 18 },
    { id: 'ACC-LEAKDET', type: 'ACCESSORY', cat: 'Accessories', name: 'Leak Detector', hsn: '9026', price: 5805, gst: 18 },
    { id: 'SRV-DELIVERY', type: 'SERVICE', cat: 'Services', name: 'Delivery Charge', hsn: '9965', price: 100, gst: 18 },
  ]

  const activeCustomer = customers[customerIdx]
  const visibleCatalog = catalog.filter(
    item => (catFilter === 'All' || item.cat === catFilter) && item.name.toLowerCase().includes(prodQuery.toLowerCase()),
  )

  const cartItems = catalog.filter(i => (cart[i.id] || 0) > 0)
  const taxable = cartItems.reduce((s, i) => s + (cart[i.id] || 0) * i.price, 0)
  const totalGst = cartItems.reduce((s, i) => s + Math.round((cart[i.id] || 0) * i.price * (i.gst / 100)), 0)
  const cgst = Math.round(totalGst / 2)
  const sgst = totalGst - cgst
  const grandTotal = taxable + totalGst

  function completeInvoice() {
    if (grandTotal === 0) return
    setTotalSales(s => s + grandTotal)
    setTotalCash(c => c + grandTotal)
    setInvoiceCount(n => n + 1)
    setFilledStock(prev => {
      const next = { ...prev }
      for (const item of cartItems) {
        if (next[item.id] !== undefined) next[item.id] = Math.max(0, next[item.id] - (cart[item.id] || 0))
      }
      return next
    })
    setCart({})
    setView('dashboard')
  }

  function convertOrder(orderId: string, amount: number) {
    setPendingOrders(prev => prev.filter(o => o.id !== orderId))
    setTotalSales(s => s + Math.round(amount))
    setTotalCash(c => c + Math.round(amount))
    setInvoiceCount(n => n + 1)
  }

  return (
    <div className="clone-shell bg-[#f8fafc] text-[#0f172a]">
      <aside className="w-full md:w-52 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-3">
        <div>
          <div className="pb-3 mb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center w-7 h-7 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] text-white">
                <Flame size={15} />
              </span>
              <strong className="text-base font-extrabold tracking-tight text-[#0f172a]">Gas<span className="text-[#0284c7]">Flow</span></strong>
            </div>
            <div className="mt-1 leading-tight">
              <strong className="block text-[10px] font-bold text-slate-500">Distribution &amp; Billing ERP</strong>
            </div>
          </div>

          <nav className="grid gap-0.5" aria-label="GasFlow navigation">
            {[
              ['dashboard', 'Dashboard', LayoutGrid],
              ['invoice', 'Sales', Receipt],
              ['customers', 'Customers', Users],
              ['orders', 'Orders', ShoppingCart],
              ['purchases', 'Purchases', Package],
              ['expenses', 'Expenses', Wallet],
              ['suppliers', 'Suppliers', Truck],
              ['inventory', 'Inventory', Layers],
              ['ledger', 'Ledger', BookOpen],
              ['reports', 'Reports', BarChart3],
              ['settings', 'Settings', Settings],
            ].map(([id, label, Icon]) => {
              const NavIcon = Icon as typeof BarChart3
              const active = view === id
              return (
                <button
                  key={id as string}
                  type="button"
                  onClick={() => setView(id as GasFlowView)}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${active ? 'bg-slate-100 text-[#0f2447]' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <NavIcon size={14} />
                  <span>{label as string}</span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2 pt-2.5 border-t border-slate-100">
          <span className="grid place-items-center w-7 h-7 rounded-full bg-[#0f2447] text-white text-[10px] font-bold">SS</span>
          <div className="leading-tight">
            <strong className="block text-[11px] text-slate-900">Sourav Sarkar</strong>
            <span className="text-[10px] text-slate-400">Administrator</span>
          </div>
        </div>
      </aside>

      <div className="clone-main bg-[#f8fafc]">
        <div className="clone-topbar bg-white border-b border-slate-200">
          <label className="demo-search bg-slate-50">
            <Search size={13} className="text-slate-400" />
            <input type="text" placeholder="Search customer, phone, code or GSTIN..." aria-label="Search GasFlow" />
          </label>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setView('invoice')} className="rounded-lg bg-[#0f2447] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1a3668]">
              + New Invoice
            </button>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
              <CheckCircle2 size={12} /> Secure staff session
            </span>
          </div>
        </div>

        {view === 'dashboard' && (
          <div className="clone-body">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              <div className="rounded-xl border border-blue-200 bg-[#f0f7ff] p-2.5">
                <span className="block text-[10px] text-slate-500">Total Sales</span>
                <strong className="font-mono text-sm font-extrabold text-slate-900">₹{totalSales.toLocaleString('en-IN')}.00</strong>
                <span className="block text-[10px] text-slate-500 mt-0.5">Invoices: {invoiceCount}</span>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-[#f0fdf4] p-2.5">
                <span className="block text-[10px] text-slate-500">Total Cash</span>
                <strong className="font-mono text-sm font-extrabold text-slate-900">₹{totalCash.toLocaleString('en-IN')}.00</strong>
                <span className="block text-[10px] text-emerald-700 mt-0.5">Collections Done</span>
              </div>
              <div className="rounded-xl border border-rose-200 bg-[#fef2f2] p-2.5">
                <span className="block text-[10px] text-slate-500">Total Due</span>
                <strong className="font-mono text-sm font-extrabold text-slate-900">₹1,42,690.00</strong>
                <span className="block text-[10px] text-rose-700 mt-0.5">Customer Balance</span>
              </div>
              <div className="rounded-xl border border-amber-200 bg-[#fefce8] p-2.5">
                <span className="block text-[10px] text-slate-500">Pending Orders</span>
                <strong className="font-mono text-sm font-extrabold text-slate-900">{pendingOrders.length}</strong>
                <button type="button" onClick={() => setView('orders')} className="text-[10px] font-semibold text-amber-700 mt-0.5 hover:underline">View Orders →</button>
              </div>
              <div className="rounded-xl border border-violet-200 bg-[#f5f3ff] p-2.5">
                <span className="block text-[10px] text-slate-500">Total Customers</span>
                <strong className="font-mono text-sm font-extrabold text-slate-900">2</strong>
                <span className="block text-[10px] text-violet-700 mt-0.5">B2B: 2 · B2C: 0</span>
              </div>
              <div className="rounded-xl border border-rose-200 bg-[#fff1f2] p-2.5">
                <span className="block text-[10px] text-slate-500">Total Expense</span>
                <strong className="font-mono text-sm font-extrabold text-slate-900">₹0.00</strong>
                <span className="block text-[10px] text-rose-600 mt-0.5">Business Overheads</span>
              </div>
            </div>

            <div className="rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-800">Customer Cylinders in Circulation:</span>
                <span className="rounded-full bg-[#2563eb] px-2 py-0.5 text-[10px] font-bold text-white">0 Cylinders Due</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button type="button" onClick={() => setView('invoice')} className="rounded bg-[#0f2447] px-2.5 py-1 text-[11px] font-semibold text-white">+ New Invoice</button>
                <button type="button" onClick={() => setView('orders')} className="demo-pill py-1 text-[11px]">Scheduled Orders</button>
                <button type="button" onClick={() => setView('reports')} className="demo-pill py-1 text-[11px]">Business Reports</button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <strong className="block text-xs text-slate-800 mb-2">Cylinder Summary (Filled Cylinder)</strong>
                <div className="grid gap-1.5 text-xs">
                  {Object.entries(filledStock).map(([sku, count]) => (
                    <div key={sku} className="flex items-center justify-between border-b border-slate-100 pb-1 last:border-0">
                      <span className="text-slate-600 truncate pr-2">{sku}</span>
                      <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#1d4ed8]">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <strong className="block text-xs text-slate-800 mb-2">Cylinder Summary (Empty Cylinder)</strong>
                <div className="grid gap-1.5 text-xs">
                  {['12 KG Empty (CYL-12KG)', '17 KG Empty (CYL-17KG)', '19 Kg Empty (CYL-19KG)', '21 KG Empty (CYL-21KG)', '33 KG Empty (CYL-33KG)'].map(item => (
                    <div key={item} className="flex items-center justify-between border-b border-slate-100 pb-1 last:border-0">
                      <span className="text-slate-600 truncate pr-2">{item}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-700">12</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <strong className="block text-xs text-slate-800 mb-2">Non Gas Items</strong>
                <div className="grid gap-1.5 text-xs">
                  {['4 KG Cooktop', 'CV Adapter', 'Delivery Charge', 'Leak Detector', 'Regulator'].map(item => (
                    <div key={item} className="flex items-center justify-between border-b border-slate-100 pb-1 last:border-0">
                      <span className="text-slate-600 truncate pr-2">{item}</span>
                      <span className="rounded bg-purple-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-purple-700">24</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'invoice' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3.5">
            <div className="lg:col-span-8 min-w-0 grid gap-3 content-start">
              <div className="rounded-xl border border-slate-200 bg-white p-3 flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold text-slate-400 block">CUSTOMER</span>
                  <select className="demo-select w-full max-w-full truncate text-xs mt-0.5" value={customerIdx} onChange={e => setCustomerIdx(Number(e.target.value))}>
                    {customers.map((c, i) => <option key={c.code} value={i}>{c.name}</option>)}
                  </select>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-[10px] text-slate-400 block">{activeCustomer.code}</span>
                  <span className="text-xs text-slate-500">Outstanding: <strong className="font-mono text-rose-600">₹{activeCustomer.due.toLocaleString('en-IN')}</strong></span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="demo-pills">
                  {(['All', 'Cylinders', 'Accessories', 'Services'] as const).map(cat => (
                    <button key={cat} type="button" className="demo-pill" aria-pressed={catFilter === cat} onClick={() => setCatFilter(cat)}>{cat}</button>
                  ))}
                </div>
                <input type="text" className="demo-select w-40" placeholder="Search products..." value={prodQuery} onChange={e => setProdQuery(e.target.value)} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {visibleCatalog.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCart(c => ({ ...c, [item.id]: (c[item.id] || 0) + 1 }))}
                    className="rounded-xl border border-slate-200 bg-white p-2.5 text-left hover:border-[#2563eb] transition-colors grid gap-1 min-w-0"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[9px] font-bold text-[#2563eb] truncate">{item.type}</span>
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700 whitespace-nowrap shrink-0">
                        {filledStock[item.id] ?? 24} in stock
                      </span>
                    </div>
                    <strong className="text-xs text-slate-900 truncate">{item.name}</strong>
                    <span className="font-mono text-[10px] text-slate-400">HSN: {item.hsn}</span>
                    <div className="flex items-baseline justify-between pt-1">
                      <strong className="font-mono text-xs text-slate-900">₹{item.price.toLocaleString('en-IN')}</strong>
                      <span className="text-[10px] text-slate-400">GST {item.gst}%</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-3">
              <div className="grid gap-2">
                <strong className="text-xs text-slate-900 border-b border-slate-100 pb-1.5">CURRENT INVOICE ({cartItems.reduce((s, i) => s + (cart[i.id] || 0), 0)})</strong>
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center justify-between text-xs">
                    <span className="truncate pr-1">{cart[item.id]}× {item.name}</span>
                    <span className="font-mono font-semibold">₹{((cart[item.id] || 0) * item.price).toLocaleString('en-IN')}</span>
                  </div>
                ))}
                <div className="border-t border-slate-100 pt-2 text-[11px] grid gap-1 text-slate-600">
                  <div className="flex justify-between"><span>Taxable:</span><span className="font-mono">₹{taxable.toLocaleString('en-IN')}</span></div>
                  <div className="flex justify-between"><span>CGST (Output):</span><span className="font-mono">₹{cgst.toLocaleString('en-IN')}</span></div>
                  <div className="flex justify-between"><span>SGST (Output):</span><span className="font-mono">₹{sgst.toLocaleString('en-IN')}</span></div>
                </div>
                <div className="rounded-lg bg-[#0f2447] px-3 py-2 text-white flex items-center justify-between">
                  <span className="text-[10px] font-bold">GRAND TOTAL</span>
                  <strong className="font-mono text-sm">₹{grandTotal.toLocaleString('en-IN')}</strong>
                </div>
              </div>
              <button type="button" onClick={completeInvoice} disabled={grandTotal === 0} className="button button-cobalt w-full py-2 text-xs">
                Payment &amp; Complete
              </button>
            </div>
          </div>
        )}

        {view === 'orders' && (
          <div className="clone-body">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl border border-amber-200 bg-[#fefce8] p-3"><span className="text-[10px] text-amber-800 block">Today&apos;s Deliveries</span><strong className="text-base font-extrabold">{pendingOrders.length}</strong></div>
              <div className="rounded-xl border border-blue-200 bg-[#f0f7ff] p-3"><span className="text-[10px] text-blue-800 block">Upcoming Orders</span><strong className="text-base font-extrabold">0</strong></div>
              <div className="rounded-xl border border-purple-200 bg-[#f5f3ff] p-3"><span className="text-[10px] text-purple-800 block">Pending Value</span><strong className="text-base font-extrabold font-mono">₹{pendingOrders.reduce((s, o) => s + o.total, 0).toLocaleString('en-IN')}</strong></div>
              <div className="rounded-xl border border-emerald-200 bg-[#f0fdf4] p-3"><span className="text-[10px] text-emerald-800 block">Converted to Sales</span><strong className="text-base font-extrabold">{invoiceCount - 104}</strong></div>
            </div>

            <div className="clone-table-wrap bg-white">
              <table className="demo-table">
                <thead><tr><th>Order #</th><th>Customer</th><th>Items Booked</th><th>Grand Total</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {pendingOrders.length === 0 && (
                    <tr><td colSpan={6} className="text-center text-xs text-slate-400 py-4">All scheduled bookings converted to sales!</td></tr>
                  )}
                  {pendingOrders.map(o => (
                    <tr key={o.id}>
                      <td className="font-mono text-xs">{o.id}</td>
                      <td className="text-xs font-semibold">{o.customer}</td>
                      <td className="text-xs">{o.items}</td>
                      <td className="font-mono text-xs font-bold">₹{o.total.toLocaleString('en-IN')}</td>
                      <td><span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] text-amber-700">{o.status}</span></td>
                      <td>
                        <button type="button" onClick={() => convertOrder(o.id, o.total)} className="rounded-md bg-[#16a34a] px-2.5 py-1 text-[11px] font-semibold text-white">
                          Convert to Sale
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {view === 'reports' && (
          <div className="clone-body">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl border border-slate-200 bg-white p-3"><span className="text-[10px] text-slate-500 block">Total sales</span><strong className="font-mono text-sm font-extrabold">₹{totalSales.toLocaleString('en-IN')}</strong></div>
              <div className="rounded-xl border border-slate-200 bg-white p-3"><span className="text-[10px] text-slate-500 block">Total collections</span><strong className="font-mono text-sm font-extrabold">₹{totalCash.toLocaleString('en-IN')}</strong></div>
              <div className="rounded-xl border border-slate-200 bg-white p-3"><span className="text-[10px] text-slate-500 block">Gas sold</span><strong className="font-mono text-sm font-extrabold">3,716 kg</strong></div>
              <div className="rounded-xl border border-slate-200 bg-white p-3"><span className="text-[10px] text-slate-500 block">GST collected</span><strong className="font-mono text-sm font-extrabold">₹26,635</strong></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="flex items-center justify-between mb-2">
                  <strong className="text-xs text-slate-800">Sales vs. purchases</strong>
                  <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">↗ 12.8%</span>
                </div>
                <svg viewBox="0 0 320 110" className="w-full h-28 overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="gf-sales" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity=".24" />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[25, 55, 85].map(y => <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />)}
                  <motion.polygon points="0,95 0,92 64,34 128,26 192,38 256,74 320,44 320,95" fill="url(#gf-sales)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .6, delay: .15 }} />
                  <motion.polyline points="0,92 64,34 128,26 192,38 256,74 320,44" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .8, ease: [.16, 1, .3, 1] }} />
                  <polyline points="0,95 64,95 128,95 192,95 256,95 320,95" fill="none" stroke="#10b981" strokeWidth="2" />
                  {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
                    <text key={m} x={i * 62 + 4} y="108" fontSize="9" fill="#64748b">{m}</text>
                  ))}
                </svg>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-3.5 flex items-center gap-4">
                <svg viewBox="0 0 100 100" className="w-24 h-24 shrink-0" aria-hidden="true">
                  <circle cx="50" cy="50" r="36" fill="none" stroke="#10b981" strokeWidth="14" />
                  <motion.circle cx="50" cy="50" r="36" fill="none" stroke="#2563eb" strokeWidth="14" strokeDasharray="160 226" transform="rotate(-90 50 50)" initial={{ strokeDashoffset: 160 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: .85, ease: [.16, 1, .3, 1] }} />
                  <text x="50" y="48" textAnchor="middle" fontSize="9" fill="#64748b">Collected</text>
                  <text x="50" y="59" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">₹5.33L</text>
                </svg>
                <div className="grid gap-1.5 text-xs flex-1">
                  <strong className="text-slate-800">Collections by payment</strong>
                  <div className="flex justify-between"><span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-full bg-[#2563eb]" /> Cash</span><strong className="font-mono">70.9%</strong></div>
                  <div className="flex justify-between"><span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-full bg-[#10b981]" /> Bank</span><strong className="font-mono">29.1%</strong></div>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-3.5">
                <strong className="block text-xs text-slate-800 mb-2">Top customers by sales</strong>
                <div className="grid gap-2.5 text-xs">
                  <div>
                    <div className="flex justify-between mb-1"><span>ZAIKA DUM BIRIYANI HOUSE</span><strong className="font-mono">₹3,36,140 (60.1%)</strong></div>
                    <div className="h-2.5 rounded bg-slate-100 overflow-hidden"><motion.div className="h-full rounded bg-[#2563eb]" initial={{ width: 0 }} animate={{ width: '88%' }} transition={{ duration: .7 }} /></div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1"><span>LMB Sweets</span><strong className="font-mono">₹2,23,200 (39.9%)</strong></div>
                    <div className="h-2.5 rounded bg-slate-100 overflow-hidden"><motion.div className="h-full rounded bg-[#10b981]" initial={{ width: 0 }} animate={{ width: '62%' }} transition={{ duration: .7, delay: .1 }} /></div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-3.5">
                <strong className="block text-xs text-slate-800 mb-2">Gas sold by customer (kg)</strong>
                <div className="grid gap-2.5 text-xs">
                  <div>
                    <div className="flex justify-between mb-1"><span>ZAIKA DUM BIRIYANI HOUSE</span><strong className="font-mono">2,204 kg</strong></div>
                    <div className="h-2.5 rounded bg-slate-100 overflow-hidden"><motion.div className="h-full rounded bg-[#f59e0b]" initial={{ width: 0 }} animate={{ width: '92%' }} transition={{ duration: .7 }} /></div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1"><span>LMB Sweets</span><strong className="font-mono">1,512 kg</strong></div>
                    <div className="h-2.5 rounded bg-slate-100 overflow-hidden"><motion.div className="h-full rounded bg-[#f59e0b]" initial={{ width: 0 }} animate={{ width: '64%' }} transition={{ duration: .7, delay: .1 }} /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'customers' && (
          <div className="clone-body">
            <div className="clone-table-wrap bg-white">
              <table className="demo-table">
                <thead><tr><th>Customer</th><th>Code</th><th>Segment</th><th>Current Due</th><th>Action</th></tr></thead>
                <tbody>
                  {customers.map((c, idx) => (
                    <tr key={c.code}>
                      <td className="text-xs font-semibold">{c.name}</td>
                      <td className="font-mono text-xs text-slate-500">{c.code}</td>
                      <td><span className="table-status">B2B</span></td>
                      <td className="font-mono text-xs font-bold text-rose-600">₹{c.due.toLocaleString('en-IN')}</td>
                      <td><button type="button" className="demo-pill" onClick={() => { setCustomerIdx(idx); setView('invoice') }}>Create Invoice</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {view === 'purchases' && (
          <div className="clone-body">
            <div className="clone-table-wrap bg-white">
              <table className="demo-table">
                <thead><tr><th>Purchase #</th><th>Supplier</th><th>Cylinders</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td className="font-mono text-xs">PUR-2026-081</td><td className="text-xs font-medium">SHV Energy Pvt Ltd (SUPERGAS)</td><td className="text-xs">40 × 17 KG · 20 × 12 KG</td><td className="font-mono text-xs font-semibold">₹1,14,200</td><td><span className="table-status">Received</span></td></tr>
                  <tr><td className="font-mono text-xs">PUR-2026-080</td><td className="text-xs font-medium">IndianOil Bottling Plant</td><td className="text-xs">25 × 19 KG</td><td className="font-mono text-xs font-semibold">₹64,500</td><td><span className="table-status">Received</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {view === 'expenses' && (
          <div className="clone-body">
            <div className="clone-table-wrap bg-white">
              <table className="demo-table">
                <thead><tr><th>Voucher</th><th>Category</th><th>Description</th><th>Amount</th></tr></thead>
                <tbody>
                  <tr><td className="font-mono text-xs">EXP-104</td><td className="text-xs font-medium">Delivery Fleet</td><td className="text-xs text-slate-500">Diesel &amp; route upkeep (WB-02)</td><td className="font-mono text-xs font-semibold">₹4,200</td></tr>
                  <tr><td className="font-mono text-xs">EXP-103</td><td className="text-xs font-medium">Staff &amp; Godown</td><td className="text-xs text-slate-500">Loading &amp; cylinder handling</td><td className="font-mono text-xs font-semibold">₹3,500</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {view === 'suppliers' && (
          <div className="clone-body">
            <div className="clone-table-wrap bg-white">
              <table className="demo-table">
                <thead><tr><th>Supplier</th><th>GSTIN</th><th>Payable</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td className="text-xs font-semibold">SHV Energy Pvt Ltd (SUPERGAS)</td><td className="font-mono text-xs text-slate-500">19AAACS4120K1Z2</td><td className="font-mono text-xs">₹0</td><td><span className="table-status">Settled</span></td></tr>
                  <tr><td className="text-xs font-semibold">IndianOil Commercial Depot</td><td className="font-mono text-xs text-slate-500">19AAACI1681G1Z9</td><td className="font-mono text-xs">₹0</td><td><span className="table-status">Settled</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {view === 'inventory' && (
          <div className="clone-body">
            <div className="clone-table-wrap bg-white">
              <table className="demo-table">
                <thead><tr><th>SKU</th><th>Item</th><th>Filled</th><th>Empty</th><th>Rate</th></tr></thead>
                <tbody>
                  {catalog.slice(0, 5).map(item => (
                    <tr key={item.id}>
                      <td className="font-mono text-xs text-slate-500">{item.id}</td>
                      <td className="text-xs font-medium">{item.name}</td>
                      <td><span className="table-status">{filledStock[item.id] ?? 12}</span></td>
                      <td className="font-mono text-xs">12</td>
                      <td className="font-mono text-xs">₹{item.price.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {view === 'ledger' && (
          <div className="clone-body">
            <div className="clone-table-wrap bg-white">
              <table className="demo-table">
                <thead><tr><th>Date</th><th>Party</th><th>Type</th><th>Debit / Credit</th><th>Balance</th></tr></thead>
                <tbody>
                  <tr><td className="text-xs">10 Dec 2026</td><td className="text-xs font-medium">ZAIKA DUM BIRIYANI HOUSE</td><td className="text-xs">Invoice #104</td><td className="font-mono text-xs text-rose-600">+₹14,200</td><td className="font-mono text-xs font-bold">₹81,410</td></tr>
                  <tr><td className="text-xs">09 Dec 2026</td><td className="text-xs font-medium">LMB Sweets</td><td className="text-xs">Cash Receipt</td><td className="font-mono text-xs text-emerald-700">−₹18,000</td><td className="font-mono text-xs font-bold">₹61,280</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {view === 'settings' && (
          <div className="clone-body">
            <div className="rounded-xl border border-slate-200 bg-white p-4 grid gap-2.5 max-w-md text-xs">
              <strong className="text-sm text-slate-900">Distributor &amp; GST Configuration</strong>
              <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-500">Agency Name</span><strong>GasFlow Distribution ERP</strong></div>
              <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-500">Default GST Mode</span><strong>CGST + SGST (Intra-state)</strong></div>
              <div className="flex justify-between"><span className="text-slate-500">Staff Session</span><span className="table-status">Active · Admin</span></div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function ResourceFlowDemo() {
  const [teams, setTeams] = useState([
    { name: 'Platform Engineering', lead: 'S. Roy', headcount: 14, load: 86 },
    { name: 'Applied AI & ML', lead: 'A. Sen', headcount: 8, load: 93 },
    { name: 'Frontend & Product', lead: 'K. Das', headcount: 10, load: 74 },
    { name: 'QA & Cloud SRE', lead: 'R. Bose', headcount: 6, load: 64 },
  ])

  const avg = Math.round(teams.reduce((s, t) => s + t.load, 0) / teams.length)
  const overloaded = teams.filter(t => t.load > 88).length
  const velocity = [62, 68, 71, 76, 80, avg]

  function rebalance() {
    setTeams(t => t.map(team => ({ ...team, load: Math.min(82, Math.max(72, team.load > 85 ? 80 : team.load + 6)) })))
  }

  return (
    <div className="clone-shell">
      <aside className="clone-sidebar">
        <div>
          <div className="clone-brand mb-4">
            <Users size={16} className="text-[#5488ff]" />
            <span>ResourceFlow</span>
          </div>
          <div className="clone-sidebar-metrics">
            <div><span>Active Sprint</span><strong>Sprint 24</strong></div>
            <div><span>Org Utilization</span><strong>{avg}%</strong></div>
            <div><span>Headcount</span><strong>38 Engineers</strong></div>
          </div>
        </div>
        <div className="clone-sidebar-foot">
          <span>Jira Delivery Sync</span>
          <small>Real-time Capacity</small>
        </div>
      </aside>
      <div className="clone-main">
        <div className="clone-topbar">
          <span className="text-sm font-semibold text-slate-800 flex items-center gap-1.5"><BarChart3 size={15} className="text-[#0052ff]" /> Sprint 24 · Workforce Capacity &amp; Velocity</span>
          <div className="demo-pills">
            <button type="button" className="demo-pill" onClick={() => setTeams(t => t.map(x => ({ ...x, load: Math.min(100, x.load + 10) })))}>
              +10% Scope Spike
            </button>
            <button type="button" className="demo-pill" onClick={rebalance}>
              <RefreshCw size={13} /> Auto-Rebalance
            </button>
          </div>
        </div>

        <div className="clone-body">
          <div className="clone-kpis">
            <div className="clone-kpi"><span>Org Utilization</span><strong>{avg}%</strong></div>
            <div className="clone-kpi"><span>Overloaded Squads</span><strong className={overloaded > 0 ? 'text-amber-600' : 'text-[#116842]'}>{overloaded}</strong></div>
            <div className="clone-kpi"><span>Delivery Forecast</span><strong className="text-[#0048dd]">{overloaded > 0 ? '+3d Slip Risk' : 'On Schedule'}</strong></div>
            <div className="clone-kpi"><span>Sprint Velocity</span><strong>{Math.round(avg * 1.15)} pts</strong></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-8 grid gap-3 rounded-lg border border-slate-200 bg-white p-3.5">
              {teams.map((team, idx) => (
                <label key={team.name} className="grid gap-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-800">{team.name} <small className="font-normal text-slate-500">· Lead: {team.lead} ({team.headcount})</small></span>
                    <span className={`font-mono ${team.load > 88 ? 'text-amber-600' : 'text-[#0048dd]'}`}>{team.load}%</span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    value={team.load}
                    onChange={e => {
                      const val = Number(e.target.value)
                      setTeams(prev => prev.map((t, i) => (i === idx ? { ...t, load: val } : t)))
                    }}
                  />
                </label>
              ))}
            </div>

            <div className="md:col-span-4 flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-xs font-bold text-slate-700">6-Sprint Velocity Trend</span>
              <div className="flex items-end gap-2 h-28 pt-4">
                {velocity.map((v, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <motion.div
                      className={`w-full rounded-t ${i === 5 ? 'bg-[#0052ff]' : 'bg-slate-300'}`}
                      initial={{ height: 0 }}
                      animate={{ height: `${v}%` }}
                      transition={{ duration: .5, delay: i * .05 }}
                    />
                    <span className="font-mono text-[10px] text-slate-500">S{19 + i}</span>
                  </div>
                ))}
              </div>
              <span className="text-[11px] text-slate-500 flex items-center gap-1"><Check size={12} className="text-[#116842]" /> Live forecast synced</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

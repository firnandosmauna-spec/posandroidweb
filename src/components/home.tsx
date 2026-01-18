import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ShoppingCart, LayoutDashboard, Zap } from 'lucide-react';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1d24] via-[#0d0f13] to-[#1a1d24] noise-texture">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="font-syne text-7xl font-extrabold text-white mb-6 tracking-tight">
            Modern POS System
          </h1>
          <p className="text-[#8b92a8] font-manrope text-xl max-w-2xl mx-auto leading-relaxed">
            A powerful dual-interface point of sale system with real-time sync, 
            inventory management, and comprehensive analytics.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="p-8 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c] hover:border-[#00d9ff]/50 transition-all duration-200 hover:shadow-lg hover:shadow-[#00d9ff]/10">
            <div className="mb-6">
              <div className="w-16 h-16 rounded-xl bg-[#00d9ff]/10 flex items-center justify-center mb-4">
                <LayoutDashboard className="h-8 w-8 text-[#00d9ff]" />
              </div>
              <h2 className="font-syne text-3xl font-bold text-white mb-3">
                Admin Panel
              </h2>
              <p className="text-[#8b92a8] font-manrope leading-relaxed mb-6">
                Web-based control center for inventory management, sales reporting, 
                user administration, and real-time business analytics.
              </p>
            </div>
            <Link to="/admin">
              <Button className="w-full bg-[#00d9ff] hover:bg-[#00b8d4] text-black font-grotesk font-bold h-12 text-base">
                Access Admin Panel
              </Button>
            </Link>
          </Card>

          <Card className="p-8 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c] hover:border-[#00ff88]/50 transition-all duration-200 hover:shadow-lg hover:shadow-[#00ff88]/10">
            <div className="mb-6">
              <div className="w-16 h-16 rounded-xl bg-[#00ff88]/10 flex items-center justify-center mb-4">
                <ShoppingCart className="h-8 w-8 text-[#00ff88]" />
              </div>
              <h2 className="font-syne text-3xl font-bold text-white mb-3">
                Cashier App
              </h2>
              <p className="text-[#8b92a8] font-manrope leading-relaxed mb-6">
                Mobile-optimized interface for Android devices. Fast transactions, 
                barcode scanning, and offline mode with automatic sync.
              </p>
            </div>
            <Button 
              disabled 
              className="w-full bg-[#8b92a8]/20 text-[#8b92a8] font-grotesk font-bold h-12 text-base cursor-not-allowed"
            >
              Mobile App (Coming Soon)
            </Button>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 bg-[#2d3139]/30 backdrop-blur-xl border-[#4a4f5c]">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-[#00d9ff]/10">
                <Zap className="h-5 w-5 text-[#00d9ff]" />
              </div>
              <div>
                <h3 className="font-grotesk text-white font-bold mb-2">Real-time Sync</h3>
                <p className="text-[#8b92a8] text-sm font-manrope">
                  Inventory and sales data synchronized instantly across all devices
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-[#2d3139]/30 backdrop-blur-xl border-[#4a4f5c]">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-[#00ff88]/10">
                <Zap className="h-5 w-5 text-[#00ff88]" />
              </div>
              <div>
                <h3 className="font-grotesk text-white font-bold mb-2">Offline Mode</h3>
                <p className="text-[#8b92a8] text-sm font-manrope">
                  Continue selling even without internet, auto-sync when reconnected
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-[#2d3139]/30 backdrop-blur-xl border-[#4a4f5c]">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-[#ffb800]/10">
                <Zap className="h-5 w-5 text-[#ffb800]" />
              </div>
              <div>
                <h3 className="font-grotesk text-white font-bold mb-2">Low Stock Alerts</h3>
                <p className="text-[#8b92a8] text-sm font-manrope">
                  Automatic notifications when inventory levels drop below threshold
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-16 p-8 bg-[#ffb800]/10 border border-[#ffb800]/30 rounded-xl">
          <h3 className="font-syne text-2xl font-bold text-white mb-4">
            Setup Instructions
          </h3>
          <ol className="space-y-3 text-[#8b92a8] font-manrope">
            <li className="flex gap-3">
              <span className="font-mono text-[#ffb800] font-bold">1.</span>
              <span>Connect your Supabase project and configure environment variables</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-[#ffb800] font-bold">2.</span>
              <span>Run the database migration: <code className="px-2 py-1 bg-[#1a1d24] rounded font-mono text-sm text-white">supabase/migrations/20240101_create_pos_schema.sql</code></span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-[#ffb800] font-bold">3.</span>
              <span>Create your admin account through Supabase Auth</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-[#ffb800] font-bold">4.</span>
              <span>Log in to the admin panel and start adding products</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default Home

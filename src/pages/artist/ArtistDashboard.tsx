import Navbar from "@/components/layout/Navbar";
import StatsCard from "@/components/ui/stats-card";
import { Palette, DollarSign, Package, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { formatIndianCurrency } from "@/utils/currency";

const ArtistDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-grey">
      <Navbar userType="artist" />
      
      <main className="pt-20 px-4 pb-8">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="mb-12">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Your Creative Canvas Awaits</span> 🎨
            </h1>
            <p className="text-lg text-muted-foreground">
              Transform your inspiration into timeless art. Here's what's happening in your world.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <StatsCard
              title="Total Artworks"
              value="24"
              icon={<Palette className="h-6 w-6" />}
            />
            
            <StatsCard
              title="Total Sales"
              value="18"
              icon={<ShoppingBag className="h-6 w-6" />}
            />
            
            <StatsCard
              title="Earnings"
              value={formatIndianCurrency(273600)}
              icon={<DollarSign className="h-6 w-6" />}
            />
            
            <StatsCard
              title="Pending Orders"
              value="3"
              icon={<Package className="h-6 w-6" />}
            />
          </div>

          {/* Recent Activity */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Recent Sales */}
            <div className="bg-card rounded-xl p-6 shadow-card">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                Recent Sales
              </h3>
              
              <div className="space-y-4">
                {[
                  { artwork: "Jaipur Blues", buyer: "Rohan Sharma", price: 36000, date: "2 days ago" },
                  { artwork: "Ganges Serenity", buyer: "Priya Patel", price: 22400, date: "5 days ago" },
                  { artwork: "Mumbai Pulse", buyer: "Arjun Mehta", price: 25600, date: "1 week ago" },
                ].map((sale, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium">{sale.artwork}</p>
                      <p className="text-sm text-muted-foreground">Sold to {sale.buyer}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">{formatIndianCurrency(sale.price)}</p>
                      <p className="text-xs text-muted-foreground">{sale.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-card rounded-xl p-6 shadow-card">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Palette className="h-5 w-5 text-accent" />
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/artist/my-arts', { state: { openAddForm: true } })}
                  className="w-full text-left p-4 bg-indigo-100 hover:bg-indigo-200 text-grey-800 rounded-lg transition-colors"
                >
                  <div className="font-medium">Upload New Artwork</div>
                  <div className="text-sm opacity-80">Add your latest creation to the gallery</div>
                </button>
                
                <button
                  onClick={() => navigate('/artist/sales')}
                  className="w-full text-left p-4 bg-indigo-100 hover:bg-indigo-200 text-grey-800 rounded-lg transition-colors"
                >
                  <div className="font-medium">View Analytics</div>
                  <div className="text-sm opacity-80">Check your artwork performance</div>
                </button>
                
                <button
                  onClick={() => navigate('/artist/profile')}
                  className="w-full text-left p-4 bg-indigo-100 hover:bg-indigo-200 text-grey-800 rounded-lg transition-colors"
                >
                  <div className="font-medium">Update Profile</div>
                  <div className="text-sm opacity-80">Manage your artist profile</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ArtistDashboard;

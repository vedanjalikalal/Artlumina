import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { User, MapPin, Phone, Mail, Package, Edit } from "lucide-react";
import { useState } from "react";

const CustomerProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Rohan Sharma",
    email: "rohan.sharma@example.com", 
    phone: "+91 98765 43210",
    address: "123 Kala Marg, Kala Ghoda",
    pincode: "400001"
  });

  const orders = [
    {
      id: "ORD-001",
      artwork: "Abstract Symphony",
      artist: "Priya Sharma", 
      price: 36000,
      date: "2024-01-15",
      status: "Delivered",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=100&h=100&fit=crop"
    },
    {
      id: "ORD-002", 
      artwork: "Ocean Dreams",
      artist: "Rohan Gupta",
      price: 25600,
      date: "2024-01-10",
      status: "Delivered", 
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop"
    },
    {
      id: "ORD-003",
      artwork: "Digital Dreams",
      artist: "Anjali Mehta",
      price: 30400,
      date: "2024-01-08",
      status: "In Transit",
      image: "https://images.unsplash.com/photo-1568209865332-a15790aed756?w=100&h=100&fit=crop"
    }
  ];

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would save to backend
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="customer" />
      
      <main className="pt-20 px-4 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <User className="h-8 w-8 text-primary" />
               <span className="text-gradient">Your Profile</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Manage your account information and view your orders
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-1">
              <Card className="p-6 shadow-card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Profile Information</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    {isEditing ? 'Save' : 'Edit'}
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile(prev => ({...prev, name: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile(prev => ({...prev, email: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profile.phone}
                      onChange={(e) => setProfile(prev => ({...prev, phone: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={profile.address}
                      onChange={(e) => setProfile(prev => ({...prev, address: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="pincode">Pin Code</Label>
                    <Input
                      id="pincode"
                      value={profile.pincode}
                      onChange={(e) => setProfile(prev => ({...prev, pincode: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <h4 className="font-medium mb-3">Quick Stats</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-primary/10 rounded-lg">
                      <div className="text-xl font-bold text-primary">{orders.length}</div>
                      <div className="text-sm text-muted-foreground">Orders</div>
                    </div>
                    <div className="text-center p-3 bg-accent/10 rounded-lg">
                      <div className="text-xl font-bold text-accent">
                        ₹{orders.reduce((sum, order) => sum + order.price, 0).toLocaleString('en-IN')}
                      </div>
                      <div className="text-sm text-muted-foreground">Spent</div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Order History */}
            <div className="lg:col-span-2">
              <Card className="p-6 shadow-card">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Your Orders
                </h3>

                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                      <img 
                        src={order.image} 
                        alt={order.artwork}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1">
                        <h4 className="font-semibold">{order.artwork}</h4>
                        <p className="text-muted-foreground text-sm">by {order.artist}</p>
                        <p className="text-xs text-muted-foreground">Order #{order.id}</p>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-bold text-primary">₹{order.price.toLocaleString('en-IN')}</p>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Delivered' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {orders.length === 0 && (
                  <div className="text-center py-8">
                    <Package className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <p className="text-muted-foreground">No orders yet</p>
                    <Button variant="artistic" className="mt-4">
                      Start Shopping
                    </Button>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomerProfile;

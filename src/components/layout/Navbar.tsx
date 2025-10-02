import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Palette, Heart, ShoppingCart, User, Bell, LogOut, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import logoImage from "@/assets/artlumina-logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

interface NavbarProps {
  userType?: 'customer' | 'artist' | null;
  onAboutClick?: () => void;
  onHomeClick?: () => void;
}

const initialNotifications = [
  { id: 1, text: "New sale: 'Jaipur Blues' was sold!", read: false },
  { id: 2, text: "Priya Patel liked your artwork 'Ganges Serenity'.", read: false },
  { id: 3, text: "Your artwork 'Mumbai Pulse' has been published.", read: true },
];

const Navbar = ({ userType = null, onAboutClick, onHomeClick }: NavbarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    navigate('/');
  };

  const handleNotificationClick = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const isActive = (path: string) => location.pathname === path;

  if (userType === 'customer') {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900 border-b border-slate-700 shadow-elegant">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/customer" className="flex items-center gap-3 font-bold text-xl">
            <img src={logoImage} alt="ArtLumina" className="h-12 w-12" />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">ArtLumina</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-6">
              <Link 
                to="/customer/explore-art" 
                className={cn("font-medium transition-colors hover:text-primary", 
                  isActive('/customer/explore-art') ? 'text-primary' : 'text-gray-300'
                )}
              >
                Explore Art
              </Link>
              <Link 
                to="/customer/artists" 
                className={cn("font-medium transition-colors hover:text-primary", 
                  isActive('/customer/artists') ? 'text-primary' : 'text-gray-300'
                )}
              >
                Artists
              </Link>
              <Link 
                to="/customer/wishlist" 
                className={cn("flex items-center gap-1 font-medium transition-colors hover:text-primary", 
                  isActive('/customer/wishlist') ? 'text-primary' : 'text-gray-300'
                )}
              >
                <Heart className="h-4 w-4" />
                Wishlist
              </Link>
              <Link 
                to="/customer/cart" 
                className={cn("flex items-center gap-1 font-medium transition-colors hover:text-primary", 
                  isActive('/customer/cart') ? 'text-primary' : 'text-gray-300'
                )}
              >
                <ShoppingCart className="h-4 w-4" />
                Cart
              </Link>
            </div>

            <div className="flex items-center gap-1">
              <Link to="/customer/profile">
                <Button variant="ghost" size="icon">
                  <User className="h-4 w-4 text-gray-300" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-4 w-4 text-gray-300" />
              </Button>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  if (userType === 'artist') {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900 border-b border-slate-700 shadow-elegant">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/artist" className="flex items-center gap-3 font-bold text-xl">
            <img src={logoImage} alt="ArtLumina" className="h-12 w-12" />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">ArtLumina</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-6">
              <Link 
                to="/artist" 
                className={cn("font-medium transition-colors hover:text-primary", 
                  isActive('/artist') ? 'text-primary' : 'text-gray-300'
                )}
              >
                Home
              </Link>
              <Link 
                to="/artist/my-arts" 
                className={cn("font-medium transition-colors hover:text-primary", 
                  isActive('/artist/my-arts') ? 'text-primary' : 'text-gray-300'
                )}
              >
                My Arts
              </Link>
              <Link 
                to="/artist/sales" 
                className={cn("font-medium transition-colors hover:text-primary", 
                  isActive('/artist/sales') ? 'text-primary' : 'text-gray-300'
                )}
              >
                Sales
              </Link>
            </div>

            <div className="flex items-center gap-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    {unreadCount > 0 && (
                      <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500" />
                    )}
                    <Bell className="h-4 w-4 text-gray-300" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <div className="p-2 font-bold">Notifications</div>
                  <DropdownMenuSeparator />
                  {notifications.map(n => (
                    <DropdownMenuItem key={n.id} onClick={() => handleNotificationClick(n.id)} className={cn(!n.read && 'font-bold')}>
                      <div className="flex items-start gap-3 p-2">
                        <div className={cn("h-2 w-2 rounded-full mt-1.5", !n.read ? "bg-primary" : "bg-transparent")} />
                        <span className="flex-1">{n.text}</span>
                      </div>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={markAllAsRead} className="flex items-center justify-center text-sm text-gray-300">
                    <Check className="h-4 w-4 mr-2" />
                    Mark all as read
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Link to="/artist/profile">
                <Button variant="ghost" size="icon">
                  <User className="h-4 w-4 text-gray-300" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-4 w-4 text-gray-300" />
              </Button>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // Default navbar (landing page)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900 border-b border-slate-700 shadow-elegant">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-bold text-xl">
          <img src={logoImage} alt="ArtLumina" className="h-12 w-12" />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">ArtLumina</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={onHomeClick}
            className="font-medium text-gray-300 hover:text-primary transition-colors"
          >
            Home
          </button>

          <button 
            onClick={onAboutClick}
            className="font-medium text-gray-300 hover:text-primary transition-colors"
          >
            About
          </button>

          <Link to="/login/customer">
            <Button variant="secondary">Customer Login</Button>
          </Link>
          <Link to="/login/artist">
            <Button variant="secondary">Artist Login</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

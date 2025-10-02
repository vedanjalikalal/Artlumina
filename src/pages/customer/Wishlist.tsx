import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/AppContext";
import ArtCard from "@/components/ui/art-card";
import { Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { formatIndianCurrency } from "@/utils/currency";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useAppContext();
  const { toast } = useToast();

  const handleAddToCart = (artwork: any) => {
    addToCart(artwork);
    removeFromWishlist(artwork.id);
    toast({ 
      title: "Added to Cart", 
      description: `${artwork.title} has been moved to your cart.`
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="customer" />
      
      <main className="pt-20 px-4 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Heart className="h-8 w-8 text-primary" />
              <span className="text-gradient">Your Wishlist</span>
            </h1>
            <p className="text-lg text-muted-foreground">{wishlist.length} items</p>
          </div>

          {wishlist.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {wishlist.map((artwork) => (
                <ArtCard
                  key={artwork.id}
                  {...artwork}
                  variant="wishlist"
                  price={formatIndianCurrency(artwork.price)}
                  publicView={false}
                  showPrice={true}
                  showActions={true}
                  onAddToCart={() => handleAddToCart(artwork)}
                  onRemoveFromWishlist={() => removeFromWishlist(artwork.id)}
                  onView={() => {}}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-card rounded-lg shadow-card">
              <Heart className="h-20 w-20 text-muted-foreground/30 mx-auto mb-6"/>
              <h2 className="text-2xl font-semibold mb-2">Your wishlist is empty</h2>
              <p className="text-muted-foreground mb-6">Explore the gallery and save your favorite artworks.</p>
              <Link to="/customer/explore-art">
                  <Button variant="artistic">
                      Find Your Next Favorite
                  </Button>
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Wishlist;

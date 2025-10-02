import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import ArtCard from "@/components/ui/art-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Search, Filter } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import ArtistPalette from "@/assets/artist-palette.jpg";
import ArtLuminaLogo from "@/assets/artlumina-logo.png";

const ExploreArt = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Featured");
  const { toast } = useToast();
  const { cart, wishlist, addToCart, addToWishlist, removeFromWishlist } = useAppContext();

  const artworks = [
    {
      id: "1",
      title: "Abstract Symphony",
      artist: "Priya Sharma", 
      price: 45000,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop",
      category: "Abstract",
      description: "A vibrant exploration of color and form, this piece captures the essence of musical harmony through bold brushstrokes and dynamic composition."
    },
    {
      id: "2",
      title: "Ocean Dreams", 
      artist: "Rohan Gupta",
      price: 32000,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
      
      category: "Landscape",
      description: "Serene seascape that transports viewers to tranquil coastal waters, painted with masterful attention to light and movement."
    },
    {
      id: "3",
      title: "Urban Pulse",
      artist: "Anjali Mehta",
      price: 28000,
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=400&fit=crop", 
      category: "Contemporary",
      description: "Contemporary interpretation of city life, showcasing the energy and rhythm of modern urban environments through mixed media techniques."
    },
    {
        id: "14",
        title: "Crimson Abstract",
        artist: "Rohan Gupta",
        price: 32000,
        image: "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?w=400&h=400&fit=crop",
        category: "Contemporary",
        description: "A bold contemporary piece with a striking crimson color palette."
    },
    {
      id: "4",
      title: "Digital Dreams",
      artist: "Vikram Singh",
      price: 38000,
      image: "https://images.unsplash.com/photo-1568209865332-a15790aed756?w=400&h=400&fit=crop",
      category: "Digital Art",
      description: "Innovative digital artwork that blurs the line between traditional and modern art, created using cutting-edge digital painting techniques."
    },
    {
      id: "5",
      title: "Portrait Study",
      artist: "Sunita Patel",
      price: 52000,
      image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=400&h=400&fit=crop",
      category: "Portrait",
      description: "Expressive portrait that captures deep emotion and character through masterful use of light, shadow, and color."
    },
    {
      id: "13",
      title: "Golden Fields",
      artist: "Ravi Verma",
      price: 35000,
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=400&fit=crop",
      category: "Landscape",
      description: "A beautiful landscape of golden wheat fields under a clear blue sky."
    },
    {
      id: "7",
      title: "Bronze Muse",
      artist: "Anita Desai",
      price: 85000,
      image: "https://images.unsplash.com/photo-1451755032734-ada8d61ecf2f?q=80&w=704&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Sculpture",
      description: "A stunning bronze sculpture capturing the grace and beauty of the female form."
    },
    {
        id: "28",
        title: "Modern Face Sculpture",
        artist: "Anita Desai",
        price: 145000,
        image: "https://images.unsplash.com/photo-1711943665067-a76d4c88f023?q=80&w=737&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: "Sculpture",
        description: "An abstract and modern interpretation of a face, crafted from polished metal."
    },
    {
      id: "8",
      title: "Stone Serenity",
      artist: "Rajesh Kumar",
      price: 95000,
      image: "https://images.unsplash.com/photo-1533162507191-d90c625b2640?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      category: "Sculpture",
      description: "A minimalist stone sculpture that exudes a sense of peace and tranquility."
    },
    {
      id: "9",
      title: "Misty Mountains",
      artist: "Priya Sharma",
      price: 25000,
      image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=400&fit=crop",
      category: "Watercolor",
      description: "An atmospheric watercolor painting of mountains shrouded in mist."
    },
    {
      id: "18",
      title: "Enchanted Forest",
      artist: "Ravi Verma",
      price: 42000,
      image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&h=400&fit=crop",
      category: "Watercolor",
      description: "A whimsical watercolor painting of an enchanted forest."
    },
    {
      id: "21",
      title: "Mountain Reflections",
      artist: "Priya Sharma",
      price: 27000,
      image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=400&h=400&fit=crop",
      category: "Watercolor",
      description: "A beautiful watercolor of mountains reflecting in a still lake."
    },
    {
      id: "11",
      title: "Regal Portrait",
      artist: "Vikram Singh",
      price: 120000,
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
      category: "Oil Painting",
      description: "A majestic oil portrait of a royal figure, painted in a classical style."
    },
    {
      id: "24",
      title: "The Artist\'s Palette",
      artist: "Admin",
      price: 15000,
      image: ArtistPalette,
      category: "Oil Painting",
      description: "A vibrant palette reflecting the artist\'s creative spirit."
    },
    {
      id: "25",
      title: "ArtLumina Logo",
      artist: "Admin",
      price: 0,
      image: ArtLuminaLogo,
      category: "Digital Art",
      description: "The official logo of the ArtLumina application."
    },
    {
      id: "12",
      title: "Country Road",
      artist: "Rohan Gupta",
      price: 75000,
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop",
      category: "Oil Painting",
      description: "A charming oil painting of a winding country road in a lush, green landscape."
    }
  ];

  const handleAddToCart = (id: string) => {
    const artwork = artworks.find(art => art.id === id);
    if (artwork) {
      addToCart(artwork);
      toast({
        title: "Added to Cart",
        description: `Added ${artwork.title} to your cart.`,
      });
    }
  };

  const handleToggleWishlist = (id: string) => {
    const artwork = artworks.find(art => art.id === id);
    if (!artwork) return;

    if (wishlist.some(item => item.id === id)) {
      removeFromWishlist(id);
      toast({
        title: "Removed from Wishlist",
        description: `Removed ${artwork.title} from your wishlist.`,
      });
    } else {
      addToWishlist(artwork);
      toast({
        title: "Added to Wishlist",
        description: `Added ${artwork.title} to your wishlist.`,
      });
    }
  };

  const handleView = (id: string) => {
    console.log(`Viewing: ${id}`);
    toast({
      title: "Viewing Art",
      description: `Displaying details for artwork ${id}.`,
    });
  };

  const categories = [
    "All", "Abstract", "Contemporary", "Landscape", "Portrait", 
    "Digital Art", "Sculpture", "Watercolor", "Oil Painting"
  ];

  const filteredArtworks = artworks.filter(artwork => {
    const matchesCategory = selectedCategory === "All" || artwork.category === selectedCategory;
    const matchesSearch = artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         artwork.artist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedArtworks = [...filteredArtworks].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'recent':
        return parseInt(b.id) - parseInt(a.id);
      default:
        return 0;
    }
  });

  return (
    <div className="bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="customer" />
      
      <main className="pt-20 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4">
               <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Explore Amazing Art</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover unique artworks from talented artists worldwide
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Panel - Categories */}
            <aside className="lg:w-64">
              <div className="bg-card p-6 rounded-xl shadow-card sticky top-24">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Filter className="h-5 w-5 text-primary" />
                  Categories
                </h3>
                
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === category
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right Panel - Artworks */}
            <div className="flex-1">
              {/* Search Bar */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search artworks or artists..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Filter Summary */}
              <div className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">
                  {filteredArtworks.length} artwork(s) found
                  {selectedCategory !== "All" && ` in ${selectedCategory}`}
                </p>
                
                <select 
                  className="px-3 py-2 border border-input rounded-lg bg-background"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="Featured">Sort by: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="recent">Recently Added</option>
                </select>
              </div>

              {/* Artwork Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedArtworks.map((artwork) => (
                  <ArtCard 
                    key={artwork.id} 
                    {...artwork} 
                    publicView={false}
                    showPrice={true}
                    showActions={true}
                    isInWishlist={wishlist.some(item => item.id === artwork.id)}
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={handleToggleWishlist}
                    onView={handleView}
                  />
                ))}
              </div>

              {filteredArtworks.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    No artworks found matching your criteria.
                  </p>
                  <Button 
                    variant="default" 
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    className="mt-4"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExploreArt;

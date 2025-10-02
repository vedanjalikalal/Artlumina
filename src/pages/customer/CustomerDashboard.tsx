import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Palette, Heart, ArrowRight, User, ShoppingBag } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAppContext } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { formatIndianCurrency } from "@/utils/currency";
import { Card, CardContent } from "@/components/ui/card";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const { addToCart, addToWishlist } = useAppContext();
  const { toast } = useToast();

  const featuredArtworks = [
    {
      id: "1",
      title: "Abstract Symphony",
      artist: "Priya Sharma",
      artistId: "1",
      price: 45000,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop",
      category: "Abstract",
      description: "A vibrant exploration of color and form, capturing musical harmony through bold brushstrokes."
    },
    {
      id: "7",
      title: "Golden Fields",
      artist: "Rohan Gupta",
      artistId: "2",
      price: 35000,
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=400&fit=crop",
      category: "Landscape",
      description: "A serene landscape painting of a golden wheat field under a clear blue sky."
    },
    {
      id: "8",
      title: "Mountain Reflections",
      artist: "Vikram Singh",
      artistId: "4",
      price: 42000,
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=400&fit=crop",
      category: "Landscape",
      description: "A breathtaking view of mountains reflected in a still lake."
    }
  ];

    const collectionArtworks = [
    {
      id: "10",
      title: "Varanasi Ghats",
      artist: "Ananya Sharma",
      artistId: "5",
      price: 55000,
      image: "https://i.pinimg.com/736x/3e/6d/77/3e6d776963e5218ea9de555cb4223d80.jpg",
      category: "Cityscape",
      description: "A mesmerizing depiction of the spiritual Varanasi ghats at sunrise."
    },
    {
      id: "11",
      title: "Colors of Rajasthan",
      artist: "Rajat Verma",
      artistId: "6",
      price: 62000,
      image: "https://cdn11.bigcommerce.com/s-x49po/images/stencil/1500x1500/products/74720/112630/1527485190774_Rajasthani__40971.1631535021.jpg?c=2",
      category: "Cultural",
      description: "A vibrant painting capturing the colorful culture and architecture of Rajasthan."
    },
    {
      id: "12",
      title: "Himalayan Solitude",
      artist: "Priya Singh",
      artistId: "1",
      price: 75000,
      image: "https://www.indiaart.com/Paintings/17/Large/21615.jpg",
      category: "Landscape",
      description: "A majestic portrayal of the serene and formidable Himalayas."
    }
  ];


  const featuredArtists = [
    {
      id: "1",
      name: "Priya Sharma",
      speciality: "Abstract Art",
      artworks: 12,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"
    },
    {
      id: "2",
      name: "Rohan Gupta",
      speciality: "Landscapes",
      artworks: 8,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    }
  ];

  const handleAddToCart = (artwork: any) => {
    addToCart(artwork);
    toast({ title: "Added to Cart", description: `${artwork.title} has been added to cart.` });
  };

  const handleAddToWishlist = (artwork: any) => {
    addToWishlist(artwork);
    toast({ title: "Added to Wishlist", description: `${artwork.title} has been added to wishlist.` });
  };

  const handleViewArtist = (artistId: string) => {
      navigate(`/customer/artist/${artistId}`);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <Navbar userType="customer" />
      <main className="pt-20 px-4 pb-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="text-center my-12">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Unique Originals, Perfectly Yours..
                </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover curated artworks from global creators, find inspiring new pieces, and connect with their artists.
            </p>
          </div>

            <section className="mb-16">
                <Drawer>
                    <DrawerTrigger asChild>
                        <Card className="bg-gradient-to-br from-teal-600 to-cyan-600 p-6 rounded-2xl flex items-center gap-6 text-white hover:scale-105 transition-transform duration-300 shadow-lg cursor-pointer">
                            <ShoppingBag className="h-12 w-12"/>
                            <div>
                                <h3 className="text-xl font-bold">Popular Collections</h3>
                                <p className="text-teal-200">Discover curated collections of stunning artworks.</p>
                            </div>
                        </Card>
                    </DrawerTrigger>
                    <DrawerContent className="bg-slate-900 text-white border-slate-700 h-[90vh]">
                        <div className="container mx-auto py-8 overflow-y-auto">
                            <DrawerHeader>
                                <DrawerTitle className="text-3xl font-bold text-center mb-2">Popular Collections</DrawerTitle>
                                <DrawerDescription className="text-lg text-center text-gray-400 max-w-2xl mx-auto">
                                    A curated selection of our most sought-after artworks. Find your next masterpiece here.
                                </DrawerDescription>
                            </DrawerHeader>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                                {collectionArtworks.map((artwork) => (
                                    <Card key={artwork.id} className="bg-slate-800/60 backdrop-blur-lg border border-primary/20 text-white rounded-2xl shadow-lg overflow-hidden">
                                        <CardContent className="p-0">
                                            <img src={artwork.image} alt={artwork.title} className="w-full h-56 object-cover" />
                                            <div className="p-4">
                                                <h3 className="font-bold text-lg">{artwork.title}</h3>
                                                <p className="text-sm text-gray-400">by {artwork.artist}</p>
                                                <p className="text-sm text-gray-300 mt-2 h-16 overflow-hidden">{artwork.description}</p>
                                                <div className="flex justify-between items-center mt-4">
                                                    <p className="font-semibold text-primary">{formatIndianCurrency(artwork.price)}</p>
                                                </div>
                                                <div className="grid grid-cols-2 gap-2 mt-4">
                                                    <Button size="sm" variant="secondary" onClick={() => handleAddToCart(artwork)}>Add to Cart</Button>
                                                    <Button size="sm" variant="ghost" onClick={() => handleAddToWishlist(artwork)}>Wishlist</Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>

                            <DrawerFooter className="pt-6">
                                <DrawerClose asChild>
                                    <Button variant="secondary" size="sm" className="mx-auto w-48">Close</Button>
                                </DrawerClose>
                            </DrawerFooter>
                        </div>
                    </DrawerContent>
                </Drawer>
            </section>

          {/* Explore Art Section */}
          <section id="featured-artworks" className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Featured Artworks
                </span>
              </h2>
              <Link to="/customer/explore-art">
                <Button variant="outline" className="bg-transparent border-primary text-primary hover:bg-primary hover:text-black">
                  Explore More <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredArtworks.map((artwork) => (
                 <Card key={artwork.id} className="bg-slate-800/60 backdrop-blur-lg border border-primary/20 text-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all duration-300 hover:border-primary/60 hover:shadow-primary/20" onClick={() => handleViewArtist(artwork.artistId)}>
                    <CardContent className="p-0">
                        <img src={artwork.image} alt={artwork.title} className="w-full h-56 object-cover" />
                        <div className="p-4">
                            <h3 className="font-bold text-lg">{artwork.title}</h3>
                            <p className="text-sm text-gray-400">by {artwork.artist}</p>
                            <div className="flex justify-between items-center mt-4">
                                <p className="font-semibold text-primary">{formatIndianCurrency(artwork.price)}</p>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="secondary" onClick={(e) => { e.stopPropagation(); handleAddToCart(artwork); }}>Add to Cart</Button>
                                    <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); handleAddToWishlist(artwork); }}>Wishlist</Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Artists Section */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Featured Artists
                </span>
              </h2>
              <Link to="/customer/artists">
                <Button variant="outline" className="bg-transparent border-primary text-primary hover:bg-primary hover:text-black">
                  View All Artists <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredArtists.map((artist) => (
                <Link to={`/customer/artist/${artist.id}`} key={artist.id}>
                    <div className="bg-slate-800/60 backdrop-blur-lg border border-primary/20 p-6 rounded-2xl shadow-lg flex items-center gap-6 hover:border-primary/60 hover:shadow-primary/20 transition-all duration-300">
                    <Avatar className="w-20 h-20 border-2 border-primary/50">
                        <AvatarImage src={artist.avatar} alt={artist.name} />
                        <AvatarFallback>{artist.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <h3 className="font-bold text-xl text-white">{artist.name}</h3>
                        <p className="text-gray-400">{artist.speciality}</p>
                        <p className="text-sm text-primary font-medium mt-1">{artist.artworks} artworks</p>
                    </div>
                    <ArrowRight className="h-6 w-6 text-gray-500"/>
                    </div>
                </Link>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default CustomerDashboard;

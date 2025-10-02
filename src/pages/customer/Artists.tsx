import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import Navbar from '@/components/layout/Navbar';
import { useAppContext } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';

const artists = [
    {
      id: '1',
      name: 'Priya Sharma',
      bio: 'Priya Sharma is a contemporary artist from Mumbai, known for her vibrant and expressive abstract paintings. Her work explores themes of nature, spirituality, and the human condition.',
      profilePicture: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&h=500&fit=crop',
      artworks: [
        {
          id: '1',
          title: 'Abstract Symphony',
          description: 'A vibrant exploration of color and form, this piece captures the essence of musical harmony through bold brushstrokes and dynamic composition.',
          price: 45000,
          image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop',
          category: 'Abstract',
          medium: 'Oil on canvas',
          dimensions: '36x48 in',
        },
        {
          id: '9',
          title: 'Misty Mountains',
          description: 'An atmospheric watercolor painting of mountains shrouded in mist.',
          price: 25000,
          image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=400&fit=crop',
          category: 'Watercolor',
          medium: 'Watercolor on paper',
          dimensions: '18x24 in',
        },
        {
          id: '21',
          title: 'Mountain Reflections',
          description: 'A beautiful watercolor of mountains reflecting in a still lake.',
          price: 27000,
          image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=400&h=400&fit=crop',
          category: 'Watercolor',
          medium: 'Watercolor on paper',
          dimensions: '22x28 in',
        },
      ],
    },
    {
      id: '2',
      name: 'Rohan Gupta',
      bio: 'Rohan Gupta is a landscape painter from Delhi who finds inspiration in the serene beauty of nature. His works are characterized by their realistic details and captivating use of light.',
      profilePicture: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop',
      artworks: [
        {
          id: '2',
          title: 'Ocean Dreams',
          description: 'Serene seascape that transports viewers to tranquil coastal waters, painted with masterful attention to light and movement.',
          price: 32000,
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
          category: 'Landscape',
          medium: 'Acrylic on canvas',
          dimensions: '30x40 in',
        },
        {
          id: '14',
          title: 'Crimson Abstract',
          description: 'A bold contemporary piece with a striking crimson color palette.',
          price: 32000,
          image: 'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?w=400&h=400&fit=crop',
          category: 'Contemporary',
          medium: 'Mixed media',
          dimensions: '24x24 in',
        },
        {
          id: '12',
          title: 'Country Road',
          description: 'A charming oil painting of a winding country road in a lush, green landscape.',
          price: 75000,
          image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop',
          category: 'Oil Painting',
          medium: 'Oil on canvas',
          dimensions: '40x60 in',
        },
      ],
    },
    {
      id: '3',
      name: 'Anjali Mehta',
      bio: 'Anjali Mehta is a contemporary artist based in Bangalore. Her work often reflects on urban life, blending traditional and modern techniques to create visually stunning pieces.',
      profilePicture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop',
      artworks: [
        {
          id: '3',
          title: 'Urban Pulse',
          description: 'Contemporary interpretation of city life, showcasing the energy and rhythm of modern urban environments through mixed media techniques.',
          price: 28000,
          image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=400&fit=crop',
          category: 'Contemporary',
          medium: 'Mixed media on canvas',
          dimensions: '24x36 in',
        },
        {
            id: '29',
            title: 'City at Dusk',
            description: 'A mesmerizing view of the city skyline as day turns to night, capturing the vibrant city lights.',
            price: 48000,
            image: 'https://images.unsplash.com/photo-1719947044587-5cab463bbb6f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            category: 'Contemporary',
            medium: 'Acrylic on canvas',
            dimensions: '30x40 in',
        },
      ],
    },
    {
      id: '4',
      name: 'Vikram Singh',
      bio: 'Vikram Singh is a digital artist from Pune, specializing in creating futuristic and surreal artworks. His unique style has gained him international recognition.',
      profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop',
      artworks: [
        {
          id: '4',
          title: 'Digital Dreams',
          description: 'Innovative digital artwork that blurs the line between traditional and modern art, created using cutting-edge digital painting techniques.',
          price: 38000,
          image: 'https://images.unsplash.com/photo-1568209865332-a15790aed756?w=400&h=400&fit=crop',
          category: 'Digital Art',
          medium: 'Digital painting',
          dimensions: 'N/A',
        },
        {
          id: '11',
          title: 'Regal Portrait',
          description: 'A majestic oil portrait of a royal figure, painted in a classical style.',
          price: 120000,
          image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
          category: 'Oil Painting',
          medium: 'Oil on canvas',
          dimensions: '30x40 in',
        },
      ],
    },
     {
      id: '5',
      name: 'Sunita Patel',
      bio: 'Sunita Patel from Kolkata is a master of portraiture. Her works are celebrated for their emotional depth and lifelike quality, capturing the essence of her subjects.',
      profilePicture: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&h=500&fit=crop',
      artworks: [
        {
          id: '5',
          title: 'Portrait Study',
          description: 'Expressive portrait that captures deep emotion and character through masterful use of light, shadow, and color.',
          price: 52000,
          image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=400&h=400&fit=crop',
          category: 'Portrait',
          medium: 'Charcoal on paper',
          dimensions: '16x20 in',
        },
        {
            id: '30',
            title: 'Gaze of Wisdom',
            description: 'A stunning portrait capturing the profound wisdom and experience in the eyes of an elderly woman.',
            price: 62000,
            image: 'https://images.unsplash.com/photo-1617746167432-b3709f7e94d8?q=80&w=693&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            category: 'Portrait',
            medium: 'Oil on canvas',
            dimensions: '24x30 in',
        },
      ],
    },
  ];

const ArtistsPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { cart, wishlist, addToCart, addToWishlist, removeFromWishlist } = useAppContext();

  const [selectedArtwork, setSelectedArtwork] = useState<any>(null);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [followedArtists, setFollowedArtists] = useState<string[]>([]);

  const handleArtworkClick = (artwork: any) => {
    setSelectedArtwork(artwork);
    setDialogOpen(true);
  };

  const handleFollowToggle = (artistId: string, artistName: string) => {
    setFollowedArtists(prev => {
      if (prev.includes(artistId)) {
        toast({
          title: 'Unfollowed Artist',
          description: `You have unfollowed ${artistName}.`,
        });
        return prev.filter(id => id !== artistId);
      } else {
        toast({
          title: 'Followed Artist',
          description: `You are now following ${artistName}.`,
        });
        return [...prev, artistId];
      }
    });
  };

  const handleAddToCart = () => {
    if (selectedArtwork) {
      addToCart(selectedArtwork);
      setDialogOpen(false);
      toast({
        title: 'Added to Cart',
        description: `${selectedArtwork.title} has been added to your cart.`,
      });
    }
  };

  const handleToggleWishlist = () => {
    if (selectedArtwork) {
      if (wishlist.some(item => item.id === selectedArtwork.id)) {
        removeFromWishlist(selectedArtwork.id);
        toast({
          title: 'Removed from Wishlist',
          description: `${selectedArtwork.title} has been removed from your wishlist.`,
        });
      } else {
        addToWishlist(selectedArtwork);
        toast({
          title: 'Added to Wishlist',
          description: `${selectedArtwork.title} has been added to your wishlist.`,
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-white">
      <Navbar userType="customer" />
      <main className="pt-20 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold tracking-tight mb-4 ">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Meet Our Talented Artists
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the creative minds behind the masterpieces. Each artist brings a unique perspective and style to our collection.
            </p>
          </div>

          <div className="space-y-16">
            {artists.map((artist) => (
              <Card key={artist.id} className="bg-slate-800/60 backdrop-blur-lg border border-primary/40 text-white rounded-2xl shadow-2xl overflow-hidden">
                <CardContent className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="md:w-1/4 flex-shrink-0 text-center">
                    <Link to={`/customer/artist/${artist.id}`}>
                      <img
                        src={artist.profilePicture}
                        alt={artist.name}
                        className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover mx-auto border-4 border-primary/50 shadow-lg"
                      />
                      <h2 className="text-2xl font-bold mt-4">{artist.name}</h2>
                      </Link>
                      <Button
                        className={`mt-4 w-full transition-colors ${
                          followedArtists.includes(artist.id)
                            ? 'bg-blue-800 text-white'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                        onClick={() => handleFollowToggle(artist.id, artist.name)}
                      >
                        {followedArtists.includes(artist.id) ? 'Following' : 'Follow'}
                      </Button>
                    </div>
                    <div className="md:w-3/4">
                      <h3 className="text-xl font-semibold text-primary mb-2">Biography</h3>
                      <p className="text-gray-300 mb-6 text-left">{artist.bio}</p>
                      
                      <h3 className="text-xl font-semibold text-primary mb-4">Featured Artworks</h3>
                      <Carousel
                        opts={{ align: 'start', loop: true }}
                        className="w-full max-w-full"
                      >
                        <CarouselContent>
                          {artist.artworks.map((artwork) => (
                            <CarouselItem key={artwork.id} className="md:basis-1/2 lg:basis-1/3">
                              <div className="p-1">
                                <Card 
                                  className="overflow-hidden cursor-pointer group bg-black/40 backdrop-blur-sm border border-primary/20 rounded-xl transition-all duration-300 hover:border-primary/60"
                                  onClick={() => handleArtworkClick(artwork)}
                                >
                                  <CardContent className="p-0">
                                    <img src={artwork.image} alt={artwork.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                                    <div className="p-4">
                                      <h4 className="font-semibold truncate text-white">{artwork.title}</h4>
                                      <p className="text-sm text-gray-400">₹{artwork.price.toLocaleString('en-IN')}</p>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious className="-left-4 text-white bg-black/50 hover:bg-primary" />
                        <CarouselNext className="-right-4 text-white bg-black/50 hover:bg-primary" />
                      </Carousel>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      {selectedArtwork && (
        <AlertDialog open={isDialogOpen} onOpenChange={setDialogOpen}>
          <AlertDialogContent className="bg-slate-900/70 backdrop-blur-xl border-primary/50 text-white">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-2xl text-primary">{selectedArtwork.title}</AlertDialogTitle>
              <AlertDialogDescription className="text-base text-gray-300">
                by {artists.find(a => a.artworks.some(art => art.id === selectedArtwork.id))?.name}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="py-4">
              <img src={selectedArtwork.image} alt={selectedArtwork.title} className="w-full h-64 object-cover rounded-lg mb-4" />
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <div>
                  <span className="font-semibold">Category: </span>
                  <Badge variant="secondary" className="bg-primary/20 text-primary">{selectedArtwork.category}</Badge>
                </div>
                <div>
                  <span className="font-semibold">Medium: </span>
                  <span className="text-gray-300">{selectedArtwork.medium}</span>
                </div>
                <div>
                  <span className="font-semibold">Dimensions: </span>
                  <span className="text-gray-300">{selectedArtwork.dimensions}</span>
                </div>
              </div>
              
              <p className="text-sm text-gray-300 pt-2">{selectedArtwork.description}</p>
              <p className="font-bold text-lg text-right text-primary">₹{selectedArtwork.price.toLocaleString('en-IN')}</p>
            </div>
            <AlertDialogFooter>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleToggleWishlist}
                className="hover:bg-slate-700/50"
              >
                <Heart className={`h-6 w-6 transition-colors ${wishlist.some(item => item.id === selectedArtwork.id) ? 'text-red-500 fill-current' : 'text-white'}`} />
              </Button>
              <Button 
                onClick={handleAddToCart} 
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
              <AlertDialogCancel className="bg-slate-600/50 hover:bg-slate-700/50">Close</AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  );
};

export default ArtistsPage;

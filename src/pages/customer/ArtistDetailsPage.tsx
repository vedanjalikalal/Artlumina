import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, ShoppingCart, Star, MapPin, Palette, Award, Users, MessageSquare, BookOpen, UserCheck } from "lucide-react";
import { useParams } from "react-router-dom";
import ArtCard from "@/components/ui/art-card";
import { useToast } from "@/hooks/use-toast";
import { useAppContext } from "@/context/AppContext";
import { Instagram, Twitter } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";
import { formatIndianCurrency } from "@/utils/currency";

// Mock data - in a real app, this would be fetched from an API
const artistsData: any = {
  "1": {
    id: "1",
    name: "Priya Sharma",
    speciality: "Abstract Art",
    location: "Mumbai, India",
    bio: "Priya is a celebrated abstract artist known for her vibrant and emotional use of color. Her work explores themes of nature and spirituality, and she has been featured in galleries worldwide.",
    profilePicture: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&h=500&fit=crop",
    rating: 4.9,
    followers: 12500,
    exhibitions: ["India ArtFair", "Kala Ghoda Arts Festival"],
    instagram: "https://www.instagram.com/priya_sharma_art",
    twitter: "https://twitter.com/priya_art",
    about: {
        influences: ["Vasudeo S. Gaitonde", "Tyeb Mehta"],
        education: "Master of Fine Arts, Sir J.J. School of Art, Mumbai",
        statement: "My work is a journey into the spiritual and emotional landscapes of our inner worlds. I use color to express what words cannot."
    },
    reviews: [
        { user: "Aditi", rating: 5, comment: "Absolutely stunning work! The colors are even more vibrant in person." },
        { user: "Bala", rating: 4, comment: "A truly talented artist. I look forward to seeing more of her work." }
    ],
    artworks: [
        { id: "1", title: "Abstract Symphony", price: 45000, image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop", category: "Abstract" },
        { id: "9", title: "Misty Mountains", price: 25000, image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=400&fit=crop", category: "Watercolor" },
        { id: "21", title: "Mountain Reflections", price: 27000, image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=400&h=400&fit=crop", category: "Watercolor" },
    ]
  },
  "2": {
    id: "2",
    name: "Rohan Gupta",
    speciality: "Landscape Photography",
    location: "Delhi, India",
    bio: "Rohan is a landscape photographer who captures the breathtaking beauty of the natural world. His work is characterized by its stunning composition and use of light.",
    profilePicture: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop",
    rating: 4.8,
    followers: 8200,
    exhibitions: ["Delhi Photo Festival", "Jaipur Photo"],
    instagram: "https://www.instagram.com/rohan_gupta_photo",
    twitter: "https://twitter.com/rohan_photo",
    about: {
        influences: ["Raghu Rai", "Dayanita Singh"],
        education: "Self-taught",
        statement: "I seek to capture the fleeting moments of beauty in the wild, to inspire awe and a desire to protect our natural world."
    },
    reviews: [
        { user: "Chandra", rating: 5, comment: "His photographs are simply breathtaking. I feel like I am right there in the landscape." },
        { user: "Deepak", rating: 4, comment: "Amazing eye for composition. I wish he would offer prints for sale." }
    ],
    artworks: [
        { id: "2", title: "Ocean Dreams", price: 32000, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop", category: "Landscape" },
        { id: "14", title: "Crimson Abstract", price: 32000, image: "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?w=400&h=400&fit=crop", category: "Contemporary" },
        { id: "12", title: "Country Road", price: 75000, image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop", category: "Oil Painting" },
    ]
  },
  "3": {
    id: "3",
    name: "Anjali Mehta",
    speciality: "Contemporary Art",
    location: "Bangalore, India",
    bio: "Anjali Mehta is a contemporary artist based in Bangalore. Her work explores the complexities of modern life, using a variety of media to create thought-provoking pieces.",
    profilePicture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop",
    rating: 4.7,
    followers: 9800,
    exhibitions: ["Bangalore Art Festival", "Serendipity Arts Festival"],
    instagram: "https://www.instagram.com/anjali_mehta_art",
    twitter: "https://twitter.com/anjali_art",
    about: {
        influences: ["Atul Dodiya", "Bharti Kher"],
        education: "BFA, College of Art, Delhi",
        statement: "My art is a commentary on the world around us. I strive to create work that is both visually engaging and conceptually rich."
    },
    reviews: [
        { user: "Esha", rating: 5, comment: "Incredible work. So much depth and meaning in every piece." },
        { user: "Farhan", rating: 4, comment: "A rising star in the contemporary art world. Keep an eye on her!" }
    ],
    artworks: [
        { id: "3", title: "Urban Pulse", price: 28000, image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=400&fit=crop", category: "Contemporary" },
        { id: "29", title: "City at Dusk", price: 48000, image: "https://images.unsplash.com/photo-1719947044587-5cab463bbb6f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", category: "Contemporary" },
    ]
  },
  "4": {
    id: "4",
    name: "Vikram Singh",
    speciality: "Digital Art",
    location: "Chennai, India",
    bio: "Vikram Singh is a digital artist and creative technologist from Chennai. His work blends art, technology, and interactivity to create immersive and engaging experiences.",
    profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
    rating: 4.9,
    followers: 25000,
    exhibitions: ["Future of Art Festival", "Cyber Art India"],
    instagram: "https://www.instagram.com/vikram_singh_digital",
    twitter: "https://twitter.com/vikram_art",
    about: {
        influences: ["Rafeeque Ahmed", "Sameer Kulavoor"],
        education: "M.S. in Creative Technologies, IIT Bombay",
        statement: "I believe that art has the power to connect us to each other and to the world in new and meaningful ways. I use technology to explore these connections."
    },
    reviews: [
        { user: "Gita", rating: 5, comment: "Absolutely mind-blowing work. The future of art is here!" },
        { user: "Harsha", rating: 5, comment: "I was lucky enough to experience one of his installations in person. Unforgettable." }
    ],
    artworks: [
        { id: "4", title: "Digital Dreams", price: 38000, image: "https://images.unsplash.com/photo-1568209865332-a15790aed756?w=400&h=400&fit=crop", category: "Digital Art" },
        { id: "11", title: "Regal Portrait", price: 120000, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop", category: "Oil Painting" },
    ]
  },
  "5": {
    id: "5",
    name: "Sunita Patel",
    speciality: "Portraiture",
    location: "Kolkata, India",
    bio: "Sunita Patel from Kolkata is a master of portraiture. Her works are celebrated for their emotional depth and lifelike quality, capturing the essence of her subjects.",
    profilePicture: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&h=500&fit=crop",
    rating: 4.8,
    followers: 15000,
    exhibitions: ["Kolkata Art Fair", "Indian Art Exhibition"],
    instagram: "https://www.instagram.com/sunita_patel_art",
    twitter: "https://twitter.com/sunita_art",
    about: {
        influences: ["Raja Ravi Varma", "Amrita Sher-Gil"],
        education: "Bachelor of Fine Arts, Government College of Art & Craft, Kolkata",
        statement: "I paint people to capture their souls. Each face tells a story, and I want to bring that story to life on my canvas."
    },
    reviews: [
        { user: "Karan", rating: 5, comment: "Her portraits are so realistic, it\\'s like looking at a photograph. Simply breathtaking." },
        { user: "Meera", rating: 4, comment: "A truly gifted artist. She has a unique ability to capture emotion." }
    ],
    artworks: [
        { id: "5", title: "Portrait Study", price: 52000, image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=400&h=400&fit=crop", category: "Portrait" },
        { id: "30", title: "Gaze of Wisdom", price: 62000, image: "https://images.unsplash.com/photo-1617746167432-b3709f7e94d8?q=80&w=693&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", category: "Portrait" },
    ]
  }
};

const ArtistDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const artist = artistsData[id || "1"];
  const { toast } = useToast();
  const { addToCart, addToWishlist } = useAppContext();
  const [reviews, setReviews] = useState(artist.reviews);
  const [newReview, setNewReview] = useState({ rating: 0, comment: "" });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = (artwork: any) => {
    addToCart(artwork);
    toast({ title: "Added to Cart", description: `${artwork.title} has been added to cart.` });
  };

  const handleAddToWishlist = (artwork: any) => {
    addToWishlist(artwork);
    toast({ title: "Added to Wishlist", description: `${artwork.title} has been added to wishlist.` });
  };

  const handleReviewSubmit = () => {
    if (newReview.rating === 0 || newReview.comment.trim() === "") {
      toast({ title: "Error", description: "Please provide a rating and a comment.", variant: "destructive" });
      return;
    }
    const reviewToAdd = { user: "Guest", ...newReview };
    setReviews([...reviews, reviewToAdd]);
    setNewReview({ rating: 0, comment: "" });
    toast({ title: "Success", description: "Your review has been submitted." });
  };

  if (!artist) {
    return <div>Artist not found</div>;
  }

  return (
    <div className="bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="customer" />

      <main className="pt-20 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Artist Header */}
          <header className="bg-card p-8 rounded-xl shadow-card mb-8">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <Avatar className="h-32 w-32 border-4 border-primary/50">
                <AvatarImage src={artist.profilePicture} alt={artist.name} />
                <AvatarFallback>{artist.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-2">{artist.name}</h1>
                <div className="flex gap-4 justify-center md:justify-start mb-3">
                  <Badge variant="default" className="flex items-center gap-1">
                    <Palette className="h-3 w-3" /> {artist.speciality}
                  </Badge>
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {artist.location}
                  </Badge>
                </div>
                <div className="flex items-center gap-6 text-muted-foreground justify-center md:justify-start">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400" />
                    <strong>{artist.rating}</strong> ({reviews.length} reviews)
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <strong>{artist.followers.toLocaleString()}</strong> followers
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2 self-start">
                <a href={artist.instagram} target="_blank" rel="noreferrer">
                  <Button variant="outline" className="w-full">
                    <Instagram className="h-4 w-4 mr-2" />
                    Instagram
                  </Button>
                </a>
                <a href={artist.twitter} target="_blank" rel="noreferrer">
                  <Button variant="outline" className="w-full">
                    <Twitter className="h-4 w-4 mr-2" />
                    Twitter
                  </Button>
                </a>
              </div>
            </div>
            <p className="mt-6 text-muted-foreground max-w-3xl mx-auto md:mx-0">{artist.bio}</p>
          </header>

          {/* Artworks and About */}
          <Tabs defaultValue="artworks" className="bg-card p-6 rounded-xl shadow-card">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="artworks">Artworks ({artist.artworks.length})</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="artworks" className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {artist.artworks.map((artwork: any) => (
                  <ArtCard
                    key={artwork.id}
                    {...artwork}
                    price={formatIndianCurrency(artwork.price)}
                    publicView={false}
                    showPrice={true}
                    showActions={true}
                    onAddToCart={() => handleAddToCart(artwork)}
                    onAddToWishlist={() => handleAddToWishlist(artwork)}
                    onView={() => {}}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="about" className="pt-6">
                <div className="space-y-6">
                    <div>
                        <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><UserCheck className="h-5 w-5"/> Artist Statement</h3>
                        <p className="text-muted-foreground">{artist.about.statement}</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><BookOpen className="h-5 w-5"/> Education</h3>
                        <p className="text-muted-foreground">{artist.about.education}</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Users className="h-5 w-5"/> Influences</h3>
                        <div className="flex gap-2">
                            {artist.about.influences.map((inf: string, i: number) => <Badge key={i} variant="secondary">{inf}</Badge>)}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Award className="h-5 w-5"/> Exhibitions & Awards</h3>
                        <ul className="list-disc list-inside text-muted-foreground">
                            {artist.exhibitions.map((ex: string, i: number) => <li key={i}>{ex}</li>)}
                        </ul>
                </div>
                </div>
            </TabsContent>

            <TabsContent value="reviews" className="pt-6">
                <div className="space-y-6">
                    {reviews.map((review: any, i: number) => (
                        <div key={i} className="flex gap-4">
                            <Avatar>
                                <AvatarFallback>{review.user.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold">{review.user}</span>
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400' : 'text-muted-foreground'}`} />)}
                                    </div>
                                </div>
                                <p className="text-muted-foreground">{review.comment}</p>
                            </div>
                        </div>
                    ))}\
                </div>

                <div className="mt-8 pt-6 border-t">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <MessageSquare className="h-5 w-5" />
                        Write a Review
                    </h3>
                    <div className="flex flex-col gap-4">
                        <Textarea 
                            placeholder="Share your thoughts on the artist\\'s work..." 
                            value={newReview.comment}
                            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        />
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => 
                                    <Star 
                                        key={i} 
                                        className={`h-6 w-6 cursor-pointer ${i < newReview.rating ? 'text-yellow-400' : 'text-muted-foreground'}`} 
                                        onClick={() => setNewReview({ ...newReview, rating: i + 1 })}
                                    />
                                )}\
                            </div>
                            <Button onClick={handleReviewSubmit}>Submit Review</Button>
                        </div>
                    </div>
                </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default ArtistDetailsPage;

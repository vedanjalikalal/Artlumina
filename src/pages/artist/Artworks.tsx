import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Eye, Palette, Plus, Search, Trash2, X, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const initialArtworks = [
  {
    id: "1",
    title: "Jaipur Blues",
    description: "A vibrant piece inspired by the blue pottery of Jaipur.",
    price: 360,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=300&fit=crop",
    artist: "Priya Sharma",
    artistImage: "https://randomuser.me/api/portraits/women/68.jpg",
    category: "Abstract",
    status: "For Sale",
  },
  {
    id: "2",
    title: "Ganges Serenity",
    description: "An impressionistic view of a serene morning on the Ganges.",
    price: 288,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
    artist: "Rohan Gupta",
    artistImage: "https://randomuser.me/api/portraits/men/41.jpg",
    category: "Landscape",
    status: "For Sale",
  },
  {
    id: "3",
    title: "Mumbai Pulse",
    description: "A contemporary piece capturing the dynamic energy of Mumbai.",
    price: 224,
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=300&h=300&fit=crop",
    artist: "Anjali Mehta",
    artistImage: "https://randomuser.me/api/portraits/women/44.jpg",
    category: "Urban",
    status: "Sold",
  },
  {
    id: "4",
    title: "Kathakali Dreams",
    description: "A vibrant depiction of a Kathakali dancer in traditional attire.",
    price: 480,
    image: "https://images.unsplash.com/photo-1599691499599-856c813a483a?w=300&h=300&fit=crop",
    artist: "Priya Sharma",
    artistImage: "https://randomuser.me/api/portraits/women/68.jpg",
    category: "Portrait",
    status: "For Sale",
  },
  {
    id: "5",
    title: "Desert Mirage",
    description: "An abstract representation of the Thar Desert at dusk.",
    price: 336,
    image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=300&h=300&fit=crop",
    artist: "Rohan Gupta",
    artistImage: "https://randomuser.me/api/portraits/men/41.jpg",
    category: "Abstract",
    status: "For Sale",
  },
  {
    id: "6",
    title: "Market Colors",
    description: "A colorful and bustling scene from a local Indian market.",
    price: 272,
    image: "https://images.unsplash.com/photo-1543083477-4f785aeafaa9?w=300&h=300&fit=crop",
    artist: "Anjali Mehta",
    artistImage: "https://randomuser.me/api/portraits/women/44.jpg",
    category: "Urban",
    status: "For Sale",
  },
];


const Artworks = () => {
  const [artworks, setArtworks] = useState(initialArtworks);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [appliedFilters, setAppliedFilters] = useState([]);

  const filters = [
    { id: 'artist', name: 'Artists', options: ['Priya Sharma', 'Rohan Gupta', 'Anjali Mehta'] },
    { id: 'category', name: 'Categories', options: ['Abstract', 'Landscape', 'Urban', 'Portrait'] },
    { id: 'status', name: 'Status', options: ['For Sale', 'Sold'] },
  ];

  const handleFilterChange = (filterId, option) => {
    setAppliedFilters(prev => {
      const existingFilter = prev.find(f => f.id === filterId && f.value === option);
      if (existingFilter) {
        return prev.filter(f => f.id !== filterId || f.value !== option);
      } else {
        return [...prev, { id: filterId, value: option }];
      }
    });
  };

  useEffect(() => {
    let filtered = initialArtworks;
    if (appliedFilters.length > 0) {
      filtered = filtered.filter(artwork => {
        return appliedFilters.every(filter => {
          return artwork[filter.id] === filter.value;
        });
      });
    }
    setArtworks(filtered);
  }, [appliedFilters]);

  const openModal = (artwork) => {
    setSelectedArtwork(artwork);
  };

  const closeModal = () => {
    setSelectedArtwork(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="artist" />
      
      <main className="pt-20 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                <span className="text-gradient">Artworks</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Browse and manage all artworks in the gallery
              </p>
            </div>
            <div className="relative mt-4 md:mt-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search artworks, artists..." 
                className="w-full md:w-64 pl-10 pr-4 py-2 rounded-lg bg-card border border-border focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-wrap gap-4 items-center">
            {filters.map(filter => (
              <div key={filter.id} className="relative">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline">{filter.name} <ChevronDown className="h-4 w-4 ml-2"/></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {filter.options.map(option => (
                          <DropdownMenuItem key={option} onSelect={() => handleFilterChange(filter.id, option)}>
                            <div className={`h-4 w-4 mr-2 border border-foreground rounded-sm flex items-center justify-center`}>
                              {appliedFilters.some(f => f.id === filter.id && f.value === option) && <Check className="h-3 w-3"/>}
                            </div>
                            {option}
                          </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
              </div>
            ))}
            {appliedFilters.length > 0 && (
              <Button variant="ghost" onClick={() => setAppliedFilters([])}>Clear Filters</Button>
            )}
          </div>

          {/* Artwork Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {artworks.map((artwork) => (
              <Card key={artwork.id} className="overflow-hidden shadow-card transition-all duration-500 group hover:scale-[1.04] hover:shadow-[0_0_12px_3px_rgba(255,215,0,0.35)]" onClick={() => openModal(artwork)}>
                <div className="relative aspect-square">
                  <img 
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute top-2 right-2 px-2 py-1 text-xs rounded-full ${artwork.status === 'Sold' ? 'bg-red-500' : 'bg-green-500'} text-white`}>
                    {artwork.status}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{artwork.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                      <img src={artwork.artistImage} className="w-6 h-6 rounded-full"/>
                      <span className="text-sm text-muted-foreground">{artwork.artist}</span>
                  </div>
                  <p className="text-primary font-bold text-lg mt-2">${artwork.price}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>

      {/* Artwork Modal */}
      {selectedArtwork && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={closeModal}>
            <Card className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden relative" onClick={e => e.stopPropagation()}>
              <button onClick={closeModal} className="absolute top-3 right-3 text-white md:text-foreground z-10"><X/></button>
              <div className="relative aspect-square md:aspect-auto">
                <img src={selectedArtwork.image} alt={selectedArtwork.title} className="w-full h-full object-cover"/>
              </div>
              <div className="p-6 flex flex-col">
                <h2 className="text-2xl font-bold mb-2">{selectedArtwork.title}</h2>
                <div className="flex items-center gap-3 mb-4">
                    <img src={selectedArtwork.artistImage} className="w-10 h-10 rounded-full"/>
                    <div>
                      <p className="font-semibold">{selectedArtwork.artist}</p>
                      <p className="text-sm text-muted-foreground">View Profile</p>
                    </div>
                </div>
                <p className="text-muted-foreground mb-4 flex-grow">{selectedArtwork.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm bg-primary/10 text-primary py-1 px-3 rounded-full"><Palette className="inline h-4 w-4 mr-2"/>{selectedArtwork.category}</span>
                  <span className={`font-bold ${selectedArtwork.status === 'Sold' ? 'text-red-500' : 'text-green-500'}`}>{selectedArtwork.status}</span>
                </div>
                <p className="text-3xl font-bold text-primary mb-6">${selectedArtwork.price}</p>
                <div className="flex gap-3">
                  <Button className="flex-1" disabled={selectedArtwork.status === 'Sold'}><Plus className="h-4 w-4 mr-2"/>Add to Collection</Button>
                  <Button variant="outline"><Trash2 className="h-4 w-4"/></Button>
                </div>
              </div>
            </Card>
        </div>
      )}
    </div>
  );
};

export default Artworks;
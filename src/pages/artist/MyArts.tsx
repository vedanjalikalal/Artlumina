import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Edit, Trash2, Eye, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { formatIndianCurrency } from "@/utils/currency";

const initialArtworks = [
  {
    id: "1",
    title: "Jaipur Blues", 
    description: "A vibrant piece inspired by the iconic blue pottery of Jaipur. This artwork captures the intricate floral motifs and the serene cobalt blue, reflecting the city's rich artistic heritage. Perfect for adding a touch of traditional elegance to any modern space.",
    price: 360,
    size: "24x36 inches",
    style: "Indian Contemporary",
    category: "Abstract",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=300&fit=crop",
    views: 182,
    likes: 45,
    status: "Published"
  },
  {
    id: "2",
    title: "Ganges Serenity",
    description: "An impressionistic view of a serene morning on the Ganges. The soft, diffused light captures the spiritual atmosphere of the river, with distant boats and temples creating a sense of peace and timelessness. A calming piece for any room.", 
    price: 288,
    size: "18x24 inches",
    style: "Impressionism",
    category: "Landscape",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
    views: 93,
    likes: 21,
    status: "Published"
  },
  {
    id: "3",
    title: "Mumbai Pulse",
    description: "A contemporary piece capturing the dynamic energy of Mumbai. The artwork uses bold strokes and a vibrant color palette to represent the city's bustling streets, iconic landmarks, and the ceaseless movement of its people. An energetic and modern statement piece.",
    price: 224,
    size: "20x30 inches", 
    style: "Contemporary",
    category: "Urban",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=300&h=300&fit=crop",
    views: 134,
    likes: 33,
    status: "Hidden"
  }
];

const MyArts = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showAddForm, setShowAddForm] = useState(false);
  const [artworks, setArtworks] = useState(() => {
    const savedArtworks = localStorage.getItem("artworks");
    if (savedArtworks) {
      return JSON.parse(savedArtworks);
    }
    return initialArtworks;
  });
  const [editingArt, setEditingArt] = useState<any>(null);
  const [newArt, setNewArt] = useState({
    title: "",
    description: "",
    price: "",
    size: "",
    style: "",
    category: "",
    image: ""
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    localStorage.setItem("artworks", JSON.stringify(artworks));
  }, [artworks]);

  useEffect(() => {
    if (location.state?.openAddForm) {
      setShowAddForm(true);
    }
  }, [location.state]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        if (editingArt) {
          setEditingArt({ ...editingArt, image: imageUrl });
        } else {
          setNewArt(prev => ({...prev, image: imageUrl}));
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleAddArtwork = (e: React.FormEvent) => {
    e.preventDefault();
    const newArtwork = {
      ...newArt,
      id: Date.now().toString(),
      price: parseFloat(newArt.price),
      views: 0,
      likes: 0,
      status: 'Published',
    };
    setArtworks([newArtwork, ...artworks]);
    setShowAddForm(false);
    setNewArt({
      title: "",
      description: "",
      price: "",
      size: "",
      style: "",
      category: "",
      image: ""
    });
  };
  
  const handleUpdateArtwork = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArt) return;
    const updatedArtworks = artworks.map((art:any) => 
      art.id === editingArt.id ? { ...editingArt, price: parseFloat(editingArt.price) } : art
    );
    setArtworks(updatedArtworks);
    setEditingArt(null);
  };

  const toggleVisibility = (id: string, currentStatus: string) => {
    setArtworks(artworks.map((art: any) => 
      art.id === id ? { ...art, status: currentStatus === 'Published' ? 'Hidden' : 'Published' } : art
    ));
  };

  const deleteArtwork = (id: string) => {
    setArtworks(artworks.filter((art: any) => art.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="artist" />
      
      <main className="pt-20 px-4 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-4">
                <span className="text-gradient">My Artworks</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Manage and showcase your creative portfolio
              </p>
            </div>
            
            <Button
              variant="artistic"
              onClick={() => setShowAddForm(true)}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Add New Artwork
            </Button>
          </div>

          {showAddForm && (
            <Card className="p-6 mb-8 shadow-card">
              <h3 className="text-lg font-semibold mb-4">Add New Artwork</h3>
              <form onSubmit={handleAddArtwork} className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={newArt.title}
                    onChange={(e) => setNewArt(prev => ({...prev, title: e.target.value}))}
                    placeholder="Enter artwork title"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="price">Price (₹) *</Label>
                  <Input
                    id="price"
                    type="number"
                    value={newArt.price}
                    onChange={(e) => setNewArt(prev => ({...prev, price: e.target.value}))}
                    placeholder="0.00"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="size">Size</Label>
                  <Input
                    id="size"
                    value={newArt.size}
                    onChange={(e) => setNewArt(prev => ({...prev, size: e.target.value}))}
                    placeholder="e.g., 24x36 inches"
                  />
                </div>
                
                <div>
                  <Label htmlFor="category">Category</Label>
                  <select 
                    className="w-full p-2 border border-input rounded-lg bg-background"
                    value={newArt.category}
                    onChange={(e) => setNewArt(prev => ({...prev, category: e.target.value}))}
                  >
                    <option value="">Select category</option>
                    <option value="Abstract">Abstract</option>
                    <option value="Landscape">Landscape</option>
                    <option value="Portrait">Portrait</option>
                    <option value="Contemporary">Contemporary</option>
                    <option value="Digital Art">Digital Art</option>
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="style">Style</Label>
                  <Input
                    id="style"
                    value={newArt.style}
                    onChange={(e) => setNewArt(prev => ({...prev, style: e.target.value}))}
                    placeholder="e.g., Indian Contemporary"
                  />
                </div>
                
                <div>
                  <Label>Upload Image</Label>
                  <Input type="file" accept="image/*" onChange={handleImageUpload} />
                </div>
                
                <div className="md:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newArt.description}
                    onChange={(e) => setNewArt(prev => ({...prev, description: e.target.value}))}
                    placeholder="Describe your artwork..."
                    rows={3}
                  />
                </div>
                
                <div className="md:col-span-2 flex gap-4">
                  <Button type="submit" variant="artistic">
                    Add Artwork
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Artworks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artworks.map((artwork: any) => (
              <Card key={artwork.id} className="overflow-hidden shadow-card transition-all duration-500 group hover:scale-[1.04] hover:shadow-[0_0_12px_3px_rgba(255,215,0,0.35)]">
                <div className="relative aspect-square" onClick={() => navigate(`/artist/artwork/${artwork.id}`)}>
                  <img 
                    src={artwork.image || 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=300&fit=crop'} 
                    alt={artwork.title}
                    className="w-full h-full object-cover cursor-pointer"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      artwork.status === 'Published' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-yellow-500 text-white'
                    }`}>
                      {artwork.status}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="secondary" size="icon" className="h-8 w-8 bg-black/100 opacity-50 group-hover:opacity-100 transition-opacity">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); navigate(`/artist/artwork/${artwork.id}`) }}>
                          <Eye className="mr-2 h-4 w-4" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setEditingArt(artwork); }}>
                          <Edit className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); toggleVisibility(artwork.id, artwork.status) }}>
                          {artwork.status === 'Published' ? 'Hide' : 'Publish'}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={(e) => { e.stopPropagation(); deleteArtwork(artwork.id) }}>
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{artwork.title}</h3>
                  <p className="text-muted-foreground text-sm mb-2 line-clamp-3">{artwork.description}</p>
                  <p className="text-primary font-bold text-lg mb-2">{formatIndianCurrency(artwork.price)}</p>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {artwork.views}
                    </span>
                    <span>{artwork.size}</span>
                    <span className="flex items-center gap-1">
                      {artwork.category}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {artworks.length === 0 && (
             <div className="text-center py-20">
              <Plus className="h-20 w-20 text-muted-foreground/50 mx-auto mb-6" />
              <h3 className="text-2xl font-semibold mb-4">No artworks yet</h3>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Start building your portfolio by uploading your first artwork.
                Showcase your creativity to the world!
              </p>
              <Button variant="artistic" onClick={() => setShowAddForm(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Artwork
              </Button>
            </div>
          )}
        </div>
      </main>

      {/* Edit Artwork Dialog */}
      <Dialog open={!!editingArt} onOpenChange={() => setEditingArt(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Artwork</DialogTitle>
            <DialogDescription>Update the details of your artwork.</DialogDescription>
          </DialogHeader>
          {editingArt && (
            <form onSubmit={handleUpdateArtwork} className="grid md:grid-cols-2 gap-4 pt-4">
                 <div>
                  <Label htmlFor="edit-title">Title *</Label>
                  <Input
                    id="edit-title"
                    value={editingArt.title}
                    onChange={(e) => setEditingArt({...editingArt, title: e.target.value})}
                    placeholder="Enter artwork title"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="edit-price">Price (₹) *</Label>
                  <Input
                    id="edit-price"
                    type="number"
                    value={editingArt.price}
                    onChange={(e) => setEditingArt({...editingArt, price: e.target.value})}
                    placeholder="0.00"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="edit-size">Size</Label>
                  <Input
                    id="edit-size"
                    value={editingArt.size}
                    onChange={(e) => setEditingArt({...editingArt, size: e.target.value})}
                    placeholder="e.g., 24x36 inches"
                  />
                </div>
                
                <div>
                  <Label htmlFor="edit-category">Category</Label>
                  <select 
                    className="w-full p-2 border border-input rounded-lg bg-background"
                    value={editingArt.category}
                    onChange={(e) => setEditingArt({...editingArt, category: e.target.value})}
                  >
                    <option value="">Select category</option>
                    <option value="Abstract">Abstract</option>
                    <option value="Landscape">Landscape</option>
                    <option value="Portrait">Portrait</option>
                    <option value="Contemporary">Contemporary</option>
                    <option value="Digital Art">Digital Art</option>
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="edit-style">Style</Label>
                  <Input
                    id="edit-style"
                    value={editingArt.style}
                    onChange={(e) => setEditingArt({...editingArt, style: e.target.value})}
                    placeholder="e.g., Indian Contemporary"
                  />
                </div>
                
                <div>
                  <Label>Upload Image</Label>
                  <Input type="file" accept="image/*" onChange={handleImageUpload} />
                </div>
                
                <div className="md:col-span-2">
                  <Label htmlFor="edit-description">Description</Label>
                  <Textarea
                    id="edit-description"
                    value={editingArt.description}
                    onChange={(e) => setEditingArt({...editingArt, description: e.target.value})}
                    placeholder="Describe your artwork..."
                    rows={3}
                  />
                </div>
              
              <DialogFooter className="md:col-span-2">
                <Button type="button" variant="outline" onClick={() => setEditingArt(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="artistic">
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MyArts;

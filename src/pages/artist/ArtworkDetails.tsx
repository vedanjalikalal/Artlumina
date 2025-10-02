import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, DollarSign } from "lucide-react";

const ArtworkDetails = () => {
  const { id } = useParams();
  const [artwork, setArtwork] = useState(null);

  useEffect(() => {
    const savedArtworks = localStorage.getItem("artworks");
    if (savedArtworks) {
      const artworks = JSON.parse(savedArtworks);
      const selectedArtwork = artworks.find(art => art.id === id);
      setArtwork(selectedArtwork);
    }
  }, [id]);

  if (!artwork) {
    return <div>Artwork not found</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="artist" />
      
      <main className="pt-20 px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden shadow-elegant">
            <div className="grid md:grid-cols-2">
              <div className="aspect-square">
                <img 
                  src={artwork.image || 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=800&fit=crop'} 
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-8 flex flex-col">
                <div>
                  <Badge className={`mb-4 ${
                    artwork.status === 'Published' 
                      ? 'bg-green-500' 
                      : 'bg-yellow-500'
                  }`}>
                    {artwork.status}
                  </Badge>
                  <h1 className="text-3xl font-bold mb-2">{artwork.title}</h1>
                  <p className="text-primary font-bold text-2xl mb-4">${artwork.price}</p>
                  <p className="text-muted-foreground mb-6">{artwork.description}</p>
                </div>
                
                <div className="mt-auto space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold">Category:</span>
                    <span>{artwork.category}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold">Style:</span>
                    <span>{artwork.style}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold">Size:</span>
                    <span>{artwork.size}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-muted-foreground mt-4">
                    <span className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {artwork.views} views
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      {artwork.likes} likes
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ArtworkDetails;
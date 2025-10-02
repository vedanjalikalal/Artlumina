import { Button } from "@/components/ui/button";
import { Eye, Heart, ShoppingCart, Trash2 } from "lucide-react";

interface ArtCardProps {
  id: string;
  title: string;
  artist: string;
  price: number;
  image: string;
  category: string;
  description: string;
  publicView?: boolean;
  showPrice?: boolean;
  showActions?: boolean;
  variant?: 'default' | 'wishlist';
  isInWishlist?: boolean;
  onAddToCart?: (id: string) => void;
  onToggleWishlist?: (id: string) => void;
  onRemoveFromWishlist?: (id: string) => void;
  onView?: (id: string) => void;
}

const ArtCard: React.FC<ArtCardProps> = ({
  id,
  title,
  artist,
  price,
  image,
  description,
  showPrice = true,
  showActions = true,
  variant = 'default',
  isInWishlist,
  onAddToCart,
  onToggleWishlist,
  onRemoveFromWishlist,
  onView,
}) => {

  const isWishlistVariant = variant === 'wishlist';

  return (
    <div
      className="relative group bg-white rounded-xl overflow-hidden shadow-lg 
                 transition-all duration-500 hover:scale-[1.04] 
                 hover:shadow-[0_0_12px_3px_rgba(255,215,0,0.35)]"
    >
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {showActions && (
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 scale-90 
                        group-hover:opacity-100 group-hover:scale-100 
                        transition-all duration-300">
          
          {!isWishlistVariant && (
            <>
              <Button
                size="icon"
                className="bg-white text-black hover:bg-primary hover:text-white shadow-md rounded-full"
                onClick={() => onView?.(id)}
              >
                <Eye className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                className='bg-white text-black hover:bg-gray-100 shadow-md rounded-full'
                onClick={() => onToggleWishlist?.(id)}
              >
                <Heart className={`h-5 w-5 transition-colors ${isInWishlist ? 'text-red-500 fill-red-500' : 'text-black'}`} />
              </Button>
            </>
          )}

          {isWishlistVariant && (
            <Button
              size="icon"
              className='bg-white text-black hover:bg-red-600 hover:text-white shadow-md rounded-full'
              onClick={() => onRemoveFromWishlist?.(id)}
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          )}

          <Button
            size="icon"
            className="bg-white text-black hover:bg-green-600 hover:text-white shadow-md rounded-full"
            onClick={() => onAddToCart?.(id)}
          >
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>
      )}

      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm text-gray-600">{artist}</p>
        <p className="text-sm text-gray-500">
          {description}
        </p>
        {showPrice && (
          <p className="text-primary font-bold">
            ₹{price.toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
};

export default ArtCard;

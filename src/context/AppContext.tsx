import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define the shape of an artwork
interface Artwork {
  id: string;
  title: string;
  artist: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

// Define the shape of a cart item
interface CartItem extends Artwork {
  quantity: number;
}

// Define the shape of the context
interface AppContextType {
  cart: CartItem[];
  wishlist: Artwork[];
  addToCart: (artwork: Artwork) => void;
  addToWishlist: (artwork: Artwork) => void;
  removeFromCart: (id: string) => void;
  removeFromWishlist: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
}

// Create the context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Create a provider component
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Artwork[]>([]);

  const addToCart = (artwork: Artwork) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === artwork.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === artwork.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...artwork, quantity: 1 }];
      }
    });
  };

  const addToWishlist = (artwork: Artwork) => {
    setWishlist((prevWishlist) => {
        if (prevWishlist.find((item) => item.id === artwork.id)) {
            return prevWishlist; // Avoid duplicates
        } 
        return [...prevWishlist, artwork];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  return (
    <AppContext.Provider value={{ cart, wishlist, addToCart, addToWishlist, removeFromCart, removeFromWishlist, increaseQuantity, decreaseQuantity }}>
      {children}
    </AppContext.Provider>
  );
};

// Create a custom hook to use the context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

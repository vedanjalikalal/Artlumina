import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/context/AppContext';
import { Trash2, ShoppingCart, Plus, Minus } from 'lucide-react';
import { formatIndianCurrency } from '@/utils/currency';

const Cart = () => {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useAppContext();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cart.length > 0 ? 500 : 0; // Flat rate shipping, but 0 if cart is empty
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="customer" />

      <main className="pt-20 px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center">
            <span className="text-gradient">Your Shopping Cart</span>
          </h1>
          
          {cart.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                  {cart.map(item => (
                      <div key={item.id} className="flex items-center bg-card p-4 rounded-lg shadow-card">
                          <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-md mr-4"/>
                          <div className="flex-grow">
                              <h3 className="font-semibold">{item.title}</h3>
                              <p className="text-sm text-muted-foreground">by {item.artist}</p>
                              <p className="text-primary font-bold mt-1">{formatIndianCurrency(item.price)}</p>
                          </div>
                          <div className="flex items-center gap-2">
                              <Button variant="outline" size="icon" onClick={() => decreaseQuantity(item.id)}>
                                <Minus className="h-4 w-4"/>
                              </Button>
                              <span className="w-10 text-center font-bold">{item.quantity}</span>
                              <Button variant="outline" size="icon" onClick={() => increaseQuantity(item.id)}>
                                <Plus className="h-4 w-4"/>
                              </Button>
                              <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)} className="ml-2">
                                  <Trash2 className="h-5 w-5 text-destructive"/>
                              </Button>
                          </div>
                      </div>
                  ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card p-6 rounded-lg shadow-card sticky top-24">
                  <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{formatIndianCurrency(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>{formatIndianCurrency(shipping)}</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>{formatIndianCurrency(total)}</span>
                      </div>
                    </div>
                  </div>
                  <Link to="/customer/checkout">
                    <Button className="w-full mt-6">
                      Proceed to Checkout
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 bg-card rounded-lg shadow-card">
                <ShoppingCart className="h-24 w-24 mx-auto text-muted-foreground/50 mb-4"/>
                <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
                <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/customer/explore-art">
                    <Button variant="artistic">
                        Start Shopping
                    </Button>
                </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Cart;

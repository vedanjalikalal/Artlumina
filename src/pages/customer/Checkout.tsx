import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Check, CreditCard, Landmark, Truck } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { formatIndianCurrency } from '@/utils/currency';

const Checkout = () => {
  const { cart, setCart } = useAppContext(); // Changed here
  const { toast } = useToast();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cart.length > 0 ? 500 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
        toast({ title: "Error", description: "Your cart is empty.", variant: "destructive" });
        return;
    }
    
    // In a real app, you would handle payment processing here
    toast({ title: "Success!", description: "Your order has been placed successfully." });
    setCart([]); // Changed here
    navigate('/customer/profile');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="customer" />

      <main className="pt-20 px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center">
            <span className="text-gradient">Complete Your Purchase</span>
          </h1>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Shipping & Payment */}
            <div>
              {/* Shipping Information */}
              <Card className="mb-8 p-6 shadow-card">
                <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Rohan Sharma" />
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" defaultValue="123 Kala Marg, Kala Ghoda" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input id="city" defaultValue="Mumbai" />
                    </div>
                    <div>
                      <Label htmlFor="pincode">Pin Code</Label>
                      <Input id="pincode" defaultValue="400001" />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Payment Method */}
              <Card className="p-6 shadow-card">
                <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
                <div className="space-y-3">
                  <button 
                    className={`w-full flex items-center p-4 rounded-lg border-2 ${paymentMethod === 'card' ? 'border-primary' : 'border-border'}`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <CreditCard className="h-5 w-5 mr-3"/>
                    Credit/Debit Card
                  </button>
                  <button 
                    className={`w-full flex items-center p-4 rounded-lg border-2 ${paymentMethod === 'netbanking' ? 'border-primary' : 'border-border'}`}
                    onClick={() => setPaymentMethod('netbanking')}
                  >
                    <Landmark className="h-5 w-5 mr-3"/>
                    Net Banking
                  </button>
                  <button 
                    className={`w-full flex items-center p-4 rounded-lg border-2 ${paymentMethod === 'cod' ? 'border-primary' : 'border-border'}`}
                    onClick={() => setPaymentMethod('cod')}
                  >
                    <Truck className="h-5 w-5 mr-3"/>
                    Cash on Delivery
                  </button>
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="sticky top-24 h-fit">
              <Card className="p-6 shadow-card">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                <div className="space-y-3">
                    {cart.map(item => (
                        <div key={item.id} className="flex justify-between items-center">
                            <div className="flex items-center">
                                <img src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded-md mr-3"/>
                                <div>
                                    <p className="font-medium">{item.title}</p>
                                    <p className="text-sm text-muted-foreground">x{item.quantity}</p>
                                </div>
                            </div>
                            <p>{formatIndianCurrency(item.price * item.quantity)}</p>
                        </div>
                    ))}
                </div>

                {cart.length === 0 && (
                    <p className='text-muted-foreground text-center py-4'>Your cart is empty</p>
                )}

                <div className="mt-4 pt-4 border-t">
                  <div className="flex justify-between mb-2">
                    <p>Subtotal</p>
                    <p>{formatIndianCurrency(subtotal)}</p>
                  </div>
                  <div className="flex justify-between mb-2">
                    <p>Shipping</p>
                    <p>{formatIndianCurrency(shipping)}</p>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <p>Total</p>
                    <p>{formatIndianCurrency(total)}</p>
                  </div>
                </div>
                
                <Button onClick={handlePlaceOrder} className="w-full mt-6">
                  <Check className="h-5 w-5 mr-2" />
                  Place Order
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;

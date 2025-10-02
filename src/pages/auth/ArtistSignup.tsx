import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Palette, ArrowLeft, Brush } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const ArtistSignup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!name || !email || !password || !confirmPassword) {
      toast({ title: "Error", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }

    if (password !== confirmPassword) {
      toast({ title: "Error", description: "Passwords do not match.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/confirm-email`,
          data: {
            full_name: name,
            role: 'artist',
          },
        },
      });

      if (error) {
        toast({ title: "Signup Error", description: error.message, variant: "destructive" });
        return;
      }

      if (data.user) {
        await supabase.from('users').insert([{ 
          id: data.user.id, 
          email: data.user.email, 
          name: name,
          role: 'artist'
        }]);

        toast({
          title: "Confirmation Email Sent",
          description: "Please check your email and click the confirmation link to complete your signup.",
        });
        
        navigate("/auth/confirm-email");
      }

    } catch (err: any) {
      toast({ title: "An Unexpected Error Occurred", description: err.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 bg-card/95 backdrop-blur-sm shadow-elegant">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-black mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Palette className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-gradient">ArtLumina</span>
          </div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Brush className="h-6 w-6 text-accent" />
            <h1 className="text-2xl font-bold">Artist Signup</h1>
          </div>
          <p className="text-muted-foreground">Join our community and start showcasing your art.</p>
        </div>
        <form onSubmit={handleSignup} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" type="text" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input id="confirmPassword" type="password" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
          </div>
          <Button type="submit" variant="artistic" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login/artist" className="text-accent hover:underline">Artist Login</Link>
          </p>
        </div>
        <div className="text-center mt-4">
          <p className="text-sm text-muted-foreground">
            Looking for art?{" "}
            <Link to="/login/customer" className="text-primary hover:underline">Customer Login</Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default ArtistSignup;

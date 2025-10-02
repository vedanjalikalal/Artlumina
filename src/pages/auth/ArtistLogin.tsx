import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logoImage from "@/assets/artlumina-logo.png";

const ArtistLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation for demo
    if (email && password) {
      toast({
        title: "Welcome back, Artist!",
        description: "Successfully logged in to your dashboard.",
      });
      navigate("/artist");
    } else {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 bg-card/95 backdrop-blur-sm shadow-elegant">
        <div className="flex justify-between items-start mb-8">
            <div>
                <img src={logoImage} alt="ArtLumina" className="h-16 w-16" />
            </div>
            <Link to="/" className="inline-flex items-center gap-2 text-black">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
            </Link>
        </div>
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Artist Login</h1>
          <p className="text-muted-foreground">
            Welcome back! Access your creative dashboard.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" variant="hero" className="w-full">
            Access Dashboard
          </Button>
        </form>

        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            New artist?{" "}
            <Link to="/signup/artist" className="text-primary hover:underline">
              Join our community
            </Link>
          </p>
        </div>

        <div className="text-center mt-4">
          <p className="text-sm text-muted-foreground">
            Looking for art?{" "}
            <Link to="/login/customer" className="text-accent hover:underline">
              Customer Login
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default ArtistLogin;

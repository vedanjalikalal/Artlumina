import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { User, Camera, Edit, Palette, MapPin, Mail, Phone } from "lucide-react";

const ArtistProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+91 98765 43210",
    location: "Jaipur, India",
    bio: "Contemporary artist from the vibrant city of Jaipur, specializing in modern interpretations of traditional Indian art forms. My work seeks to capture the rich colors and spiritual essence of India.",
    speciality: "Contemporary Indian Art",
    experience: "10 years",
    website: "www.priyasharmaart.com",
    instagram: "@priyasharmaart"
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would save to backend
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 via-slate-600 to-slate-600 text-black">
      <Navbar userType="artist" />
      
      <main className="pt-20 px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <User className="h-8 w-8 text-primary" />
              <span className="text-gradient">Artist Profile</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Manage your artist profile and showcase your creative identity
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Picture & Quick Info */}
            <div className="lg:col-span-1">
              <Card className="p-6 shadow-card text-center">
                <div className="relative inline-block mb-4">
                  <div className="w-32 h-32 bg-gradient-hero rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold">
                    PS
                  </div>
                  <button className="absolute bottom-0 right-0 bg-primary text-primary-foreground p-2 rounded-full hover:bg-primary/90 transition-colors">
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                
                <h3 className="text-xl font-bold mb-2">{profile.name}</h3>
                <p className="text-primary font-medium mb-1">{profile.speciality}</p>
                <p className="text-muted-foreground text-sm mb-4 flex items-center justify-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {profile.location}
                </p>

                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="truncate">{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{profile.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Palette className="h-4 w-4 text-muted-foreground" />
                    <span>{profile.experience} experience</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-primary/10 rounded-lg">
                      <div className="text-xl font-bold text-primary">24</div>
                      <div className="text-xs text-muted-foreground">Artworks</div>
                    </div>
                    <div className="text-center p-3 bg-accent/10 rounded-lg">
                      <div className="text-xl font-bold text-accent">18</div>
                      <div className="text-xs text-muted-foreground">Sales</div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Profile Details */}
            <div className="lg:col-span-2">
              <Card className="p-6 shadow-card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold">Profile Information</h3>
                  <Button
                    variant="outline"
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    {isEditing ? 'Save Changes' : 'Edit Profile'}
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile(prev => ({...prev, name: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile(prev => ({...prev, email: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profile.phone}
                      onChange={(e) => setProfile(prev => ({...prev, phone: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={profile.location}
                      onChange={(e) => setProfile(prev => ({...prev, location: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="speciality">Art Speciality</Label>
                    <Input
                      id="speciality"
                      value={profile.speciality}
                      onChange={(e) => setProfile(prev => ({...prev, speciality: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="experience">Experience</Label>
                    <Input
                      id="experience"
                      value={profile.experience}
                      onChange={(e) => setProfile(prev => ({...prev, experience: e.target.value}))}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      value={profile.website}
                      onChange={(e) => setProfile(prev => ({...prev, website: e.target.value}))}
                      disabled={!isEditing}
                      placeholder="www.yourwebsite.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input
                      id="instagram"
                      value={profile.instagram}
                      onChange={(e) => setProfile(prev => ({...prev, instagram: e.target.value}))}
                      disabled={!isEditing}
                      placeholder="@yourusername"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="bio">Artist Bio</Label>
                    <Textarea
                      id="bio"
                      value={profile.bio}
                      onChange={(e) => setProfile(prev => ({...prev, bio: e.target.value}))}
                      disabled={!isEditing}
                      rows={4}
                      placeholder="Tell us about your artistic journey and inspiration..."
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="flex gap-4 mt-6">
                    <Button variant="artistic" onClick={handleSave}>
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                )}
              </Card>

              {/* Portfolio Preview */}
              <Card className="p-6 shadow-card mt-6">
                <h3 className="text-xl font-semibold mb-4">Portfolio Preview</h3>
                <p className="text-muted-foreground mb-4">
                  This is how your profile appears to customers
                </p>
                
                <div className="bg-gradient-artistic p-6 rounded-lg">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                      PS
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{profile.name}</h4>
                      <p className="text-primary font-medium">{profile.speciality}</p>
                      <p className="text-muted-foreground text-sm">{profile.location}</p>
                    </div>
                  </div>
                  <p className="text-sm">{profile.bio}</p>
                  
                  <div className="grid grid-cols-3 gap-2 mt-4">
                    {[1,2,3].map((i) => (
                      <div key={i} className="aspect-square bg-white/20 rounded-lg flex items-center justify-center">
                        <Palette className="h-8 w-8 text-white/60" />
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ArtistProfile;

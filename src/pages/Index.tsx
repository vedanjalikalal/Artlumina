import { Button } from "@/components/ui/button";
import { Palette, Star, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-bg.jpg";
import Navbar from "@/components/layout/Navbar";

const Index = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about-section");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  const scrollToHome = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-warm">
      {/* Navbar with both props */}
      <Navbar onAboutClick={scrollToAbout} onHomeClick={scrollToHome} />

      {/* Hero Section */}
      <section
        id="home-section"
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Every painting tells a story.
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Discover yours at ArtLumina.
            </span>
          </h1>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-section" className="py-20 bg-card">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-secondary">
              About Us
            </h2>
            <div className="bg-gradient-professional rounded-2xl p-8 md:p-12 shadow-elegant">
              <p className="text-base md:text-lg leading-relaxed text-black">
                At ArtLumina we celebrate the creativity of artisans and emerging
                artists by offering a welcoming space both online and

offline to showcase their unique handmade works. Our mission is
                to connect art lovers with authentic, locally crafted pieces
                while supporting the talent and traditions that keep art alive.
                From vibrant paintings to intricate crafts, we believe every
                creation tells a story, and we're here to share those stories
                with the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats & Features Section */}
      <section className="py-20 px-4 bg-gradient-professional">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-4xl font-bold mb-12 text-secondary">
            Why Choose ArtLumina?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-xl shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105">
              <Palette className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Curated Collection</h3>
              <p className="text-muted-foreground">
                Discover handpicked artworks from talented artists across
                various styles and mediums.
              </p>
            </div>

            <div className="bg-card p-8 rounded-xl shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105">
              <Star className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Artist Support</h3>
              <p className="text-muted-foreground">
                Empowering artists with tools and platform to showcase and sell
                their creations.
              </p>
            </div>

            <div className="bg-card p-8 rounded-xl shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105">
              <Users className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-muted-foreground">
                Join a vibrant community of art lovers, collectors, and
                creators.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-secondary text-secondary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Discover Amazing Art?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of art lovers and creators in our community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login/customer">
              <Button
                variant="default"
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Users className="h-5 w-5 mr-2" />
                Join as Art Lover
              </Button>
            </Link>
            <Link to="/login/artist">
              <Button
                variant="secondary"
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Palette className="h-5 w-5 mr-2" />
                Showcase Your Art
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card text-card-foreground py-12 px-4 border-t">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Palette className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              ArtLumina
            </span>
          </div>
          <p className="text-muted-foreground mb-4">
            Where creativity meets opportunity
          </p>
          <div className="text-sm text-muted-foreground">
            © 2025 ArtLumina. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

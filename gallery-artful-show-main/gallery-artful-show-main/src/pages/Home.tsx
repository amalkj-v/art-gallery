import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import ArtCard from "@/components/ArtCard";
import { artworks } from "@/data/artworks";
import heroGallery from "@/assets/hero-gallery.jpg";
import { ArrowRight } from "lucide-react";

const Home = () => {
  const featuredArtworks = artworks.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroGallery}
            alt="Gallery Interior"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
            Discover Extraordinary Art
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore our curated collection of fine art from renowned and emerging artists
          </p>
          <Link to="/gallery">
            <Button size="lg" className="text-lg px-8 py-6 group">
              Explore Collection
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Handpicked masterpieces from our current collection
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
            {featuredArtworks.map((artwork) => (
              <ArtCard key={artwork.id} artwork={artwork} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/gallery">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                View All Artworks
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="container mx-auto max-w-4xl text-center animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Our Gallery</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Artisan Gallery is dedicated to showcasing exceptional contemporary and classical art. 
            Our carefully curated collection features works from established masters and promising 
            emerging artists, offering collectors and enthusiasts access to museum-quality pieces. 
            With over two decades of experience in the art world, we pride ourselves on our 
            commitment to authenticity, quality, and fostering meaningful connections between 
            artists and collectors.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;

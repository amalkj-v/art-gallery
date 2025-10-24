import Navigation from "@/components/Navigation";
import ArtCard from "@/components/ArtCard";
import { artworks } from "@/data/artworks";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  
  const categories = ["All", ...Array.from(new Set(artworks.map(art => art.category)))];
  
  const filteredArtworks = selectedCategory === "All" 
    ? artworks 
    : artworks.filter(art => art.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Art Collection</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Browse our complete collection of fine art pieces
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-16 animate-fade-in-up">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="transition-all"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Art Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-fade-in">
            {filteredArtworks.map((artwork) => (
              <ArtCard key={artwork.id} artwork={artwork} />
            ))}
          </div>

          {filteredArtworks.length === 0 && (
            <div className="text-center py-20 animate-fade-in">
              <p className="text-xl text-muted-foreground">No artworks found in this category.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Gallery;

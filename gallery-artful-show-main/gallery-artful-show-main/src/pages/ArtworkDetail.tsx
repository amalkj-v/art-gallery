import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import ArtCard from "@/components/ArtCard";
import { getArtworkById, getSimilarArtworks } from "@/data/artworks";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const ArtworkDetail = () => {
  const { id } = useParams<{ id: string }>();
  const artwork = id ? getArtworkById(id) : undefined;

  if (!artwork) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 pb-20 px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Artwork Not Found</h1>
          <Link to="/gallery">
            <Button variant="outline">Return to Gallery</Button>
          </Link>
        </div>
      </div>
    );
  }

  const similarArtworks = getSimilarArtworks(artwork, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          {/* Back Button */}
          <Link to="/gallery">
            <Button variant="ghost" className="mb-8 group">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Gallery
            </Button>
          </Link>

          {/* Artwork Display */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 animate-fade-in">
            {/* Image */}
            <div className="aspect-square overflow-hidden rounded-lg bg-card">
              <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{artwork.title}</h1>
                <p className="text-2xl text-primary mb-2">{artwork.artist}</p>
                <p className="text-lg text-muted-foreground mb-4">{artwork.year}</p>
                <div className="inline-block px-4 py-2 bg-secondary rounded-full">
                  <span className="text-sm font-medium">{artwork.category}</span>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h2 className="text-2xl font-semibold mb-3">Description</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {artwork.description}
                </p>
              </div>

              {artwork.price && (
                <div className="border-t border-border pt-6">
                  <h2 className="text-2xl font-semibold mb-3">Price</h2>
                  <p className="text-3xl font-bold text-primary">{artwork.price}</p>
                </div>
              )}

              <Button size="lg" className="w-full md:w-auto">
                Inquire About This Piece
              </Button>
            </div>
          </div>

          {/* Similar Artworks */}
          {similarArtworks.length > 0 && (
            <section className="animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Similar Artworks</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {similarArtworks.map((art) => (
                  <ArtCard key={art.id} artwork={art} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default ArtworkDetail;

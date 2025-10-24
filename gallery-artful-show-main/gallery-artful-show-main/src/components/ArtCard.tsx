import { Link } from "react-router-dom";
import { Artwork } from "@/data/artworks";
import { Card, CardContent } from "@/components/ui/card";

interface ArtCardProps {
  artwork: Artwork;
}

const ArtCard = ({ artwork }: ArtCardProps) => {
  return (
    <Link to={`/artwork/${artwork.id}`}>
      <Card className="group overflow-hidden bg-card hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
        <div className="aspect-square overflow-hidden">
          <img
            src={artwork.image}
            alt={artwork.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
            {artwork.title}
          </h3>
          <p className="text-muted-foreground mb-1">{artwork.artist}</p>
          <p className="text-sm text-muted-foreground">{artwork.year}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ArtCard;

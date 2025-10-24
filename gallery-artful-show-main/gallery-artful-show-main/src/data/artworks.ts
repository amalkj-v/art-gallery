export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: number;
  category: string;
  description: string;
  image: string;
  price?: string;
}

import art1 from "@/assets/art-1.jpg";
import art2 from "@/assets/art-2.jpg";
import art3 from "@/assets/art-3.jpg";
import art4 from "@/assets/art-4.jpg";
import art5 from "@/assets/art-5.jpg";
import art6 from "@/assets/art-6.jpg";
import art7 from "@/assets/art-7.jpg";
import art8 from "@/assets/art-8.jpg";

export const artworks: Artwork[] = [
  {
    id: "1",
    title: "Azure Dreams",
    artist: "Isabella Chen",
    year: 2024,
    category: "Abstract",
    description: "A mesmerizing abstract composition exploring the depths of color and emotion. The flowing blues and golds create a dynamic interplay of movement and stillness, inviting viewers to lose themselves in its depths. This piece represents the artist's exploration of fluidity and transformation.",
    image: art1,
    price: "$12,500"
  },
  {
    id: "2",
    title: "Portrait of Grace",
    artist: "Alessandro Rossi",
    year: 2023,
    category: "Classical",
    description: "A stunning classical portrait that captures the timeless elegance and poise of its subject. The masterful use of light and shadow pays homage to the Renaissance masters while maintaining a contemporary sensibility. Every detail, from the fabric textures to the subtle expression, demonstrates exceptional technical skill.",
    image: art2,
    price: "$18,000"
  },
  {
    id: "3",
    title: "Mountain Reverie",
    artist: "Yuki Tanaka",
    year: 2024,
    category: "Landscape",
    description: "An impressionist landscape that captures the ephemeral beauty of mountain peaks at golden hour. The artist's distinctive brushwork creates a sense of atmospheric depth and movement, while the warm color palette evokes a profound sense of peace and contemplation. This piece invites viewers to experience the sublime majesty of nature.",
    image: art3,
    price: "$9,800"
  },
  {
    id: "4",
    title: "Ethereal Form",
    artist: "Marcus Weber",
    year: 2024,
    category: "Contemporary",
    description: "A striking contemporary sculpture captured in dramatic lighting. The piece explores the relationship between solid form and negative space, creating a dialogue between presence and absence. The smooth, flowing lines demonstrate the artist's mastery of form and his ability to make marble appear weightless.",
    image: art4,
    price: "$22,000"
  },
  {
    id: "5",
    title: "Golden Intersection",
    artist: "Sofia Martinez",
    year: 2024,
    category: "Minimalist",
    description: "A bold minimalist composition that explores the power of restraint and precision. The geometric forms and carefully chosen palette create a sense of balance and harmony while maintaining visual tension. This piece exemplifies the philosophy that less is indeed more, inviting contemplation through its elegant simplicity.",
    image: art5,
    price: "$8,500"
  },
  {
    id: "6",
    title: "Crimson Energy",
    artist: "Diego Alvarez",
    year: 2023,
    category: "Abstract",
    description: "An explosive abstract expressionist work that channels raw emotion into powerful visual form. The bold brushstrokes and dynamic color contrasts create a sense of movement and urgency, capturing a moment of pure creative energy frozen in time.",
    image: art6,
    price: "$11,200"
  },
  {
    id: "7",
    title: "Baroque Abundance",
    artist: "Catherine Dubois",
    year: 2023,
    category: "Classical",
    description: "A magnificent still life that celebrates beauty and abundance. This contemporary interpretation of baroque aesthetics showcases the artist's technical prowess and attention to detail, creating a feast for the eyes that rewards prolonged viewing.",
    image: art7,
    price: "$16,500"
  },
  {
    id: "8",
    title: "Lunar Curves",
    artist: "Kenji Nakamura",
    year: 2024,
    category: "Minimalist",
    description: "An elegant line art composition that explores the beauty of curved forms. The interplay between the bold black lines and warm golden tones creates a sophisticated visual rhythm that speaks to both modern sensibilities and timeless aesthetic principles.",
    image: art8,
    price: "$7,800"
  }
];

export const getArtworkById = (id: string): Artwork | undefined => {
  return artworks.find(art => art.id === id);
};

export const getArtworksByCategory = (category: string): Artwork[] => {
  return artworks.filter(art => art.category === category);
};

export const getSimilarArtworks = (artwork: Artwork, count: number = 3): Artwork[] => {
  return artworks
    .filter(art => art.id !== artwork.id && art.category === artwork.category)
    .slice(0, count);
};

export type Artist = {
  slug: string;
  name: string;
  city: string;
  bio: string;
};

export type Artwork = {
  id: string;
  slug: string;
  title: string;
  artist: string; // slug
  artistName: string;
  artistCity: string;
  medium: string;
  size: string;
  description: string;
  year: number;
  price: number;
  width: number;
  height: number;
  image: string;
  featured: boolean;
  likes: number;
};

export function formatPrice(n: number) {
  return "P" + n.toLocaleString("en-US");
}

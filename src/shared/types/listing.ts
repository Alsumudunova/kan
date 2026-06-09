export type Listing = {
  id: number;
  title: string;
  category: string;
  village: string;
  price: number;
  phone?: string;
  description?: string;
  image: string;
};
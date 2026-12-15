export type Recipes = {
    id: number;
    name: string;
    image: string;
    cuisine: string;
    difficulty: string;
    rating: number;
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    mealType: string[];
};

export type Product = {
id: number;
  title: string;
  price: number;
  category: string;
  rating: number;
  thumbnail: string;
};
export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
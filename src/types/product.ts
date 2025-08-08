export enum Category {
  Electronics = 'Electronics',
  Books = 'Books',
  Clothing = 'Clothing',
}

export type Product = {
  id: number;
  name: string;
  price: number;
  available: boolean;
  tags: string[];
  coordinates: [number, number];
  category: Category;
};
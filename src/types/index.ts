export interface Item {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  sellerName: string;
  category: 'kayak' | 'pala' | 'ropa' | 'otros';
  createdAt: string;
}

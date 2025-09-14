export type ProductItemData = {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  rating: {
    rate: number;
    count: number
  }
}

export type ProductPayload = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}
import { AxiosResponse } from "axios";
import { ProductItemData } from "../features/products.type";

export type ProductState = {
  loading: boolean;
  items: ProductItemData[]
}

export type ProductAction = {
  getProducts: () => Promise<void>
  postProduct: (payload: unknown) => Promise<AxiosResponse>
  updateProduct: (id: number, payload: unknown) => Promise<AxiosResponse>
  deleteProduct: (id: number) => Promise<AxiosResponse>
}
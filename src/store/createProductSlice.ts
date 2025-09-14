import { produce } from 'immer';
import { httpGet, httpPost, httpPut, httpDel } from '@/lib/interceptors';
import {StateCreator} from 'zustand';
import { ProductAction, ProductState } from '@/types/store/product-store.type';

export type ProductSlice = ProductAction & ProductState;

export const initialState:ProductState = {
  loading: false,
  items: []
}

const createProductSlice:StateCreator<ProductSlice> = (set) => ({
  ...initialState,
  getProducts: async () => {
    set(produce((state: ProductState) => {state.loading = true}));
    try {
      const res = await httpGet('products');

      if (res) {
        set(produce((state: ProductState) => {
          state.loading = false;
          state.items = res?.data
        }));
      }
    } catch (err) {
      console.log(err)
      set(produce((state: ProductState) => {state.loading = false}));
    }
  },
  postProduct: async (payload: unknown) => {
    return new Promise(async (resolve, reject) => {
      set(produce((state: ProductState) => {state.loading = true}));

      try {
        const res = await httpPost('products', payload);

        if (res) {
          set(produce((state: ProductState) => {state.loading = false}));
          resolve(res);
        }
      } catch (err) {
        set(produce((state: ProductState) => {state.loading = false}));
        reject(err)
      }
    })
  },
  updateProduct: async (id, payload) => {
    return new Promise(async (resolve, reject) => {
      set(produce((state: ProductState) => {state.loading = true}));

      try {
        const res = await httpPut(`products/${id}`, payload);

        if (res) {
          set(produce((state: ProductState) => {state.loading = false}));
          resolve(res);
        }
      } catch (err) {
        set(produce((state: ProductState) => {state.loading = false}));
        reject(err)
      }
    })
  },
  deleteProduct: async (id) => {
    return new Promise(async (resolve, reject) => {
      set(produce((state: ProductState) => {state.loading = true}));

      try {
        const res = await httpDel(`products/${id}`);

        if (res) {
          set(produce((state: ProductState) => {state.loading = false}));
          resolve(res);
        }
      } catch (err) {
        set(produce((state: ProductState) => {state.loading = false}));
        reject(err)
      }
    })
  }
})

export default createProductSlice;